<?php
namespace Apie\OauthServer\Tokens;

use Apie\Common\ValueObjects\DecryptedAuthenticatedUser;
use Apie\Common\Wrappers\TextEncrypter;
use Apie\Core\ApieLib;
use Apie\Core\BoundedContext\BoundedContextId;
use Apie\Core\Context\ApieContext;
use Apie\Core\Entities\EntityInterface;
use Apie\OauthServer\Exceptions\OauthException;
use Apie\OauthServer\Pkce\PkceVerifier;
use Apie\OauthServer\Scopes\OauthScopes;
use Psr\Cache\CacheItemPoolInterface;
use Throwable;

/**
 * Creates and reads stateless tokens. Access tokens are HS256 signed JWTs, authorization codes and refresh tokens are encrypted, both
 * with a key derived from the encryption key of Apie, so no storage is needed. If a cache is available authorization codes and
 * refresh tokens can only be used once (refresh tokens are rotated).
 */
final class TokenService
{
    private const TYPE_CODE = 'code';
    private const TYPE_REFRESH = 'refresh';

    public function __construct(
        private readonly int $accessTokenLifetime = 3600,
        private readonly int $authorizationCodeLifetime = 60,
        private readonly ?CacheItemPoolInterface $cache = null,
        private readonly int $refreshTokenLifetime = 2592000,
        private readonly SigningKey $signingKey = new SigningKey()
    ) {
    }

    public function getAccessTokenLifetime(): int
    {
        return $this->accessTokenLifetime;
    }

    public function getRefreshTokenLifetime(): int
    {
        return $this->refreshTokenLifetime;
    }

    public function getSigningKey(): SigningKey
    {
        return $this->signingKey;
    }

    /**
     * Creates the response of the token endpoint: access token, refresh token (if enabled) and id token (if the openid scope is granted).
     *
     * @return array<string, mixed>
     */
    public function issueTokens(IssuedGrant $grant, string $issuer, ApieContext $context): array
    {
        $now = ApieLib::getPsrClock()->now()->getTimestamp();
        $user = $grant->user;
        // always restart the expiry so a redeemed code or refresh token yields a full-lifetime token
        $authenticated = new DecryptedAuthenticatedUser(
            $user->getIdentifierClassName()
            . '/' . $user->getBoundedContextId()
            . '/' . $user->getId()
            . '/' . ($now + $this->accessTokenLifetime)
        );
        $accessToken = $this->createJwt($context, [
            'iss' => $issuer,
            'sub' => (string) $authenticated->getId()->toNative(),
            'iat' => $now,
            'exp' => $authenticated->getExpireTime(),
            'jti' => bin2hex(random_bytes(8)),
            'client_id' => $grant->clientId,
            'scope' => OauthScopes::format($grant->scopes),
            'apie_user' => $authenticated->toNative(),
        ]);
        $result = [
            'access_token' => $accessToken,
            'token_type' => 'Bearer',
            'expires_in' => $this->accessTokenLifetime,
            'scope' => OauthScopes::format($grant->scopes),
        ];
        if ($this->refreshTokenLifetime > 0) {
            $result['refresh_token'] = $this->encrypt($context, [
                't' => self::TYPE_REFRESH,
                'u' => $authenticated->toNative(),
                'c' => $grant->clientId,
                's' => $grant->scopes,
                'a' => $grant->authTime,
                'e' => $now + $this->refreshTokenLifetime,
                'j' => bin2hex(random_bytes(16)),
            ]);
        }
        if (in_array(OauthScopes::OPENID, $grant->scopes, true)) {
            $claims = [
                'iss' => $issuer,
                'sub' => (string) $authenticated->getId()->toNative(),
                'aud' => $grant->clientId,
                'iat' => $now,
                'exp' => $authenticated->getExpireTime(),
                'auth_time' => $grant->authTime,
                'at_hash' => SigningKey::base64Url(substr(hash('sha256', $accessToken, true), 0, 16)),
                'apie_bounded_context' => $user->getBoundedContextId()->toNative(),
            ];
            if ($grant->nonce !== null) {
                $claims['nonce'] = $grant->nonce;
            }
            $result['id_token'] = $this->createJwt($context, $claims, $this->signingKey);
        }

        return $result;
    }

    /**
     * Reads the access token. Returns null if the token is invalid or expired.
     */
    public function readAccessToken(string $token, ApieContext $context): ?IssuedGrant
    {
        try {
            $payload = $this->readJwt($context, $token);
            $user = new DecryptedAuthenticatedUser($payload['apie_user']);
            if ($user->isExpired()) {
                return null;
            }
            return new IssuedGrant(
                $user,
                (string) ($payload['client_id'] ?? ''),
                // tokens without scope claim (created before scopes existed) have no restrictions
                array_key_exists('scope', $payload) ? OauthScopes::parse((string) $payload['scope']) : [],
                (int) ($payload['iat'] ?? 0)
            );
        } catch (Throwable) {
            return null;
        }
    }

    public function decodeAccessToken(string $token, ApieContext $context): ?DecryptedAuthenticatedUser
    {
        return $this->readAccessToken($token, $context)?->user;
    }

    /**
     * @param array<int, string> $scopes
     */
    public function createAuthorizationCode(
        EntityInterface $user,
        BoundedContextId $boundedContextId,
        string $clientId,
        string $redirectUri,
        string $codeChallenge,
        ApieContext $context,
        array $scopes = [],
        ?string $nonce = null
    ): string {
        $now = ApieLib::getPsrClock()->now()->getTimestamp();
        $authenticated = DecryptedAuthenticatedUser::createFromEntity($user, $boundedContextId, $now + $this->accessTokenLifetime);

        return $this->encrypt($context, [
            't' => self::TYPE_CODE,
            'u' => $authenticated->toNative(),
            'c' => $clientId,
            'r' => $redirectUri,
            'h' => $codeChallenge,
            's' => $scopes === [] ? [OauthScopes::forBoundedContext($boundedContextId)] : $scopes,
            'n' => $nonce,
            'a' => $now,
            'e' => $now + $this->authorizationCodeLifetime,
            'j' => bin2hex(random_bytes(16)),
        ]);
    }

    /**
     * Validates the code and the PKCE code verifier and returns what the code was issued for.
     */
    public function redeemAuthorizationCode(
        string $code,
        string $clientId,
        string $redirectUri,
        string $codeVerifier,
        ApieContext $context
    ): IssuedGrant {
        try {
            $payload = $this->decrypt($context, $code);
            $user = new DecryptedAuthenticatedUser($payload['u'] ?? '');
        } catch (Throwable $error) {
            throw OauthException::invalidGrant('The authorization code is invalid');
        }
        if (($payload['t'] ?? null) !== self::TYPE_CODE || ($payload['e'] ?? 0) < ApieLib::getPsrClock()->now()->getTimestamp()) {
            throw OauthException::invalidGrant('The authorization code is invalid or expired');
        }
        if (!hash_equals((string) $payload['c'], $clientId) || !hash_equals((string) $payload['r'], $redirectUri)) {
            throw OauthException::invalidGrant('The authorization code was issued for another client or redirect uri');
        }
        if (!PkceVerifier::verify($codeVerifier, (string) $payload['h'])) {
            throw OauthException::invalidGrant('The PKCE code verifier does not match the code challenge');
        }
        $this->markAsUsed('code', (string) $payload['j'], $this->authorizationCodeLifetime + 60);

        return new IssuedGrant(
            $user,
            $clientId,
            array_values($payload['s'] ?? []),
            (int) ($payload['a'] ?? ApieLib::getPsrClock()->now()->getTimestamp()),
            $payload['n'] ?? null
        );
    }

    /**
     * Validates a refresh token. It is bound to the client it was issued for.
     */
    public function redeemRefreshToken(string $refreshToken, string $clientId, ApieContext $context): IssuedGrant
    {
        try {
            $payload = $this->decrypt($context, $refreshToken);
            $user = new DecryptedAuthenticatedUser($payload['u'] ?? '');
        } catch (Throwable) {
            throw OauthException::invalidGrant('The refresh token is invalid');
        }
        if (($payload['t'] ?? null) !== self::TYPE_REFRESH || ($payload['e'] ?? 0) < ApieLib::getPsrClock()->now()->getTimestamp()) {
            throw OauthException::invalidGrant('The refresh token is invalid or expired');
        }
        if (!hash_equals((string) $payload['c'], $clientId)) {
            throw OauthException::invalidGrant('The refresh token was issued for another client');
        }
        $this->markAsUsed('refresh', (string) $payload['j'], max(0, (int) $payload['e'] - ApieLib::getPsrClock()->now()->getTimestamp()) + 60);

        return new IssuedGrant($user, $clientId, array_values($payload['s'] ?? []), (int) ($payload['a'] ?? 0));
    }

    private function markAsUsed(string $type, string $id, int $lifetime): void
    {
        if ($this->cache === null) {
            return;
        }
        $item = $this->cache->getItem('apie_oauth_' . $type . '_' . $id);
        if ($item->isHit()) {
            throw OauthException::invalidGrant('The ' . ($type === 'code' ? 'authorization code' : 'refresh token') . ' was already used');
        }
        $item->set(true)->expiresAfter($lifetime);
        $this->cache->save($item);
    }

    /**
     * @param array<string, mixed> $claims
     */
    private function createJwt(ApieContext $context, array $claims, ?SigningKey $signingKey = null): string
    {
        $asymmetric = $signingKey?->isAsymmetric() ?? false;
        $header = ['alg' => $asymmetric ? 'RS256' : 'HS256', 'typ' => 'JWT'];
        if ($asymmetric) {
            $header['kid'] = $signingKey->getKeyId();
        }
        $encode = SigningKey::base64Url(...);
        $signingInput = $encode(json_encode($header, JSON_THROW_ON_ERROR))
            . '.' . $encode(json_encode($claims, JSON_THROW_ON_ERROR));
        if ($asymmetric) {
            return $signingInput . '.' . $encode($signingKey->sign($signingInput));
        }
        $encrypter = $context->getContext(TextEncrypter::class);
        assert($encrypter instanceof TextEncrypter);
        return $signingInput . '.' . $encode($encrypter->sign($signingInput));
    }

    /**
     * @return array<string, mixed>
     */
    private function readJwt(ApieContext $context, string $token): array
    {
        $parts = explode('.', $token);
        if (count($parts) !== 3) {
            throw new \UnexpectedValueException('Not a JWT');
        }
        $decode = fn (string $data): string|false => base64_decode(strtr($data, '-_', '+/'), true);
        $encrypter = $context->getContext(TextEncrypter::class);
        assert($encrypter instanceof TextEncrypter);
        $header = json_decode((string) $decode($parts[0]), true);
        $signature = $decode($parts[2]);
        if (($header['alg'] ?? null) !== 'HS256' || $signature === false
            || !hash_equals($encrypter->sign($parts[0] . '.' . $parts[1]), $signature)) {
            throw new \UnexpectedValueException('Invalid JWT signature');
        }
        $payload = json_decode((string) $decode($parts[1]), true, flags: JSON_THROW_ON_ERROR);
        if (!is_array($payload) || !isset($payload['apie_user'])) {
            throw new \UnexpectedValueException('Invalid token payload');
        }
        return $payload;
    }

    /**
     * @param array<string, mixed> $payload
     */
    private function encrypt(ApieContext $context, array $payload): string
    {
        $encrypter = $context->getContext(TextEncrypter::class);
        assert($encrypter instanceof TextEncrypter);
        return $encrypter->encrypt(json_encode($payload, JSON_THROW_ON_ERROR));
    }

    /**
     * @return array<string, mixed>
     */
    private function decrypt(ApieContext $context, string $token): array
    {
        $encrypter = $context->getContext(TextEncrypter::class);
        assert($encrypter instanceof TextEncrypter);
        $payload = json_decode($encrypter->decrypt($token), true, flags: JSON_THROW_ON_ERROR);
        if (!is_array($payload)) {
            throw new \UnexpectedValueException('Invalid token payload');
        }
        return $payload;
    }
}
