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
use Psr\Cache\CacheItemPoolInterface;
use Throwable;

/**
 * Creates and reads stateless tokens. Access tokens are HS256 signed JWTs and authorization codes are encrypted, both with a key
 * derived from the encryption key of Apie, so no storage is needed. If a cache is available authorization codes can only be used once.
 */
final class TokenService
{
    private const TYPE_CODE = 'code';

    public function __construct(
        private readonly int $accessTokenLifetime = 3600,
        private readonly int $authorizationCodeLifetime = 60,
        private readonly ?CacheItemPoolInterface $cache = null
    ) {
    }

    public function getAccessTokenLifetime(): int
    {
        return $this->accessTokenLifetime;
    }

    /**
     * @return array{access_token: string, token_type: string, expires_in: int}
     */
    public function createAccessToken(EntityInterface $user, BoundedContextId $boundedContextId, ApieContext $context): array
    {
        return $this->createAccessTokenForAuthenticatedUser(
            DecryptedAuthenticatedUser::createFromEntity($user, $boundedContextId, ApieLib::getPsrClock()->now()->getTimestamp() + $this->accessTokenLifetime),
            $context
        );
    }

    /**
     * @return array{access_token: string, token_type: string, expires_in: int}
     */
    public function createAccessTokenForAuthenticatedUser(DecryptedAuthenticatedUser $user, ApieContext $context): array
    {
        // always restart the expiry so a redeemed code yields a full-lifetime token
        $authenticated = new DecryptedAuthenticatedUser(
            $user->getIdentifierClassName()
            . '/' . $user->getBoundedContextId()
            . '/' . $user->getId()
            . '/' . (ApieLib::getPsrClock()->now()->getTimestamp() + $this->accessTokenLifetime)
        );

        $now = ApieLib::getPsrClock()->now()->getTimestamp();
        return [
            'access_token' => $this->createJwt($context, [
                'sub' => (string) $authenticated->getId()->toNative(),
                'iat' => $now,
                'exp' => $authenticated->getExpireTime(),
                'apie_user' => $authenticated->toNative(),
            ]),
            'token_type' => 'Bearer',
            'expires_in' => $this->accessTokenLifetime,
        ];
    }

    public function decodeAccessToken(string $token, ApieContext $context): ?DecryptedAuthenticatedUser
    {
        try {
            $payload = $this->readJwt($context, $token);
            $user = new DecryptedAuthenticatedUser($payload['apie_user']);
            return $user->isExpired() ? null : $user;
        } catch (Throwable) {
            return null;
        }
    }

    public function createAuthorizationCode(
        EntityInterface $user,
        BoundedContextId $boundedContextId,
        string $clientId,
        string $redirectUri,
        string $codeChallenge,
        ApieContext $context
    ): string {
        $authenticated = DecryptedAuthenticatedUser::createFromEntity(
            $user,
            $boundedContextId,
            ApieLib::getPsrClock()->now()->getTimestamp() + $this->accessTokenLifetime
        );

        return $this->encrypt($context, [
            't' => self::TYPE_CODE,
            'u' => $authenticated->toNative(),
            'c' => $clientId,
            'r' => $redirectUri,
            'h' => $codeChallenge,
            'e' => ApieLib::getPsrClock()->now()->getTimestamp() + $this->authorizationCodeLifetime,
            'j' => bin2hex(random_bytes(16)),
        ]);
    }

    /**
     * Validates the code and the PKCE code verifier and returns the user the code was issued for.
     */
    public function redeemAuthorizationCode(
        string $code,
        string $clientId,
        string $redirectUri,
        string $codeVerifier,
        ApieContext $context
    ): DecryptedAuthenticatedUser {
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
        $this->markAsUsed((string) $payload['j']);

        return $user;
    }

    private function markAsUsed(string $codeId): void
    {
        if ($this->cache === null) {
            return;
        }
        $item = $this->cache->getItem('apie_oauth_code_' . $codeId);
        if ($item->isHit()) {
            throw OauthException::invalidGrant('The authorization code was already used');
        }
        $item->set(true)->expiresAfter($this->authorizationCodeLifetime + 60);
        $this->cache->save($item);
    }

    /**
     * @param array<string, mixed> $claims
     */
    private function createJwt(ApieContext $context, array $claims): string
    {
        $encode = fn (string $data): string => rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
        $signingInput = $encode(json_encode(['alg' => 'HS256', 'typ' => 'JWT'], JSON_THROW_ON_ERROR))
            . '.' . $encode(json_encode($claims, JSON_THROW_ON_ERROR));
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
