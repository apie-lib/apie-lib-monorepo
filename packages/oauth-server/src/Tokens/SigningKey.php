<?php
namespace Apie\OauthServer\Tokens;

use InvalidArgumentException;
use OpenSSLAsymmetricKey;
use SensitiveParameter;

/**
 * Key to sign OpenID Connect id tokens. With an RSA private key id tokens are signed with RS256 and the public key is published on
 * the jwks endpoint. Without a key the id tokens are signed with HS256 using the key derived from the encryption key of Apie, which
 * can not be published.
 */
final class SigningKey
{
    private ?OpenSSLAsymmetricKey $key = null;

    /**
     * @param string|null $privateKey PEM contents or a path to a PEM file (optionally with file:// prefix)
     */
    public function __construct(#[SensitiveParameter] ?string $privateKey = null)
    {
        if ($privateKey === null || trim($privateKey) === '') {
            return;
        }
        $privateKey = str_replace('\n', "\n", trim($privateKey));
        if (!str_contains($privateKey, '-----BEGIN')) {
            $privateKey = 'file://' . preg_replace('#^file://#', '', $privateKey);
        }
        $key = openssl_pkey_get_private($privateKey);
        if ($key === false) {
            throw new InvalidArgumentException('The oauth_server private_key is not a valid private key');
        }
        $details = openssl_pkey_get_details($key);
        if (($details['type'] ?? null) !== OPENSSL_KEYTYPE_RSA) {
            throw new InvalidArgumentException('The oauth_server private_key must be an RSA key');
        }
        $this->key = $key;
    }

    public function isAsymmetric(): bool
    {
        return $this->key !== null;
    }

    public function getAlgorithm(): string
    {
        return $this->isAsymmetric() ? 'RS256' : 'HS256';
    }

    public function sign(string $input): string
    {
        assert($this->key !== null);
        if (!openssl_sign($input, $signature, $this->key, OPENSSL_ALGO_SHA256)) {
            throw new InvalidArgumentException('Could not sign with the oauth_server private_key');
        }
        return $signature;
    }

    public function getKeyId(): ?string
    {
        if ($this->key === null) {
            return null;
        }
        $rsa = openssl_pkey_get_details($this->key)['rsa'];
        $thumbprint = json_encode(
            ['e' => self::base64Url($rsa['e']), 'kty' => 'RSA', 'n' => self::base64Url($rsa['n'])],
            JSON_THROW_ON_ERROR
        );
        return substr(self::base64Url(hash('sha256', $thumbprint, true)), 0, 16);
    }

    /**
     * @return array{kty: string, n: string, e: string, use: string, alg: string, kid: string|null}|null
     */
    public function getJwk(): ?array
    {
        if ($this->key === null) {
            return null;
        }
        $rsa = openssl_pkey_get_details($this->key)['rsa'];
        return [
            'kty' => 'RSA',
            'n' => self::base64Url($rsa['n']),
            'e' => self::base64Url($rsa['e']),
            'use' => 'sig',
            'alg' => 'RS256',
            'kid' => $this->getKeyId(),
        ];
    }

    public static function base64Url(string $data): string
    {
        return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
    }
}
