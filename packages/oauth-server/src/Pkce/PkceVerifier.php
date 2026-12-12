<?php
namespace Apie\OauthServer\Pkce;

/**
 * Implements the S256 method of RFC 7636 (Proof Key for Code Exchange).
 */
final class PkceVerifier
{
    public const METHOD_S256 = 'S256';

    private function __construct()
    {
    }

    public static function isValidVerifier(string $codeVerifier): bool
    {
        return preg_match('/^[A-Za-z0-9\-._~]{43,128}$/', $codeVerifier) === 1;
    }

    public static function isValidChallenge(string $codeChallenge): bool
    {
        return preg_match('/^[A-Za-z0-9\-_]{43}$/', $codeChallenge) === 1;
    }

    public static function createChallenge(string $codeVerifier): string
    {
        return rtrim(strtr(base64_encode(hash('sha256', $codeVerifier, true)), '+/', '-_'), '=');
    }

    public static function verify(string $codeVerifier, string $codeChallenge): bool
    {
        return self::isValidVerifier($codeVerifier)
            && hash_equals($codeChallenge, self::createChallenge($codeVerifier));
    }
}
