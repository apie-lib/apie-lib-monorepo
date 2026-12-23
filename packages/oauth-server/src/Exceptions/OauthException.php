<?php
namespace Apie\OauthServer\Exceptions;

use Exception;
use Throwable;

/**
 * Error that is returned to the OAuth client with an RFC 6749 error code.
 */
final class OauthException extends Exception
{
    public function __construct(
        public readonly string $error,
        string $description,
        public readonly int $statusCode = 400,
        ?Throwable $previous = null
    ) {
        parent::__construct($description, 0, $previous);
    }

    public static function invalidRequest(string $description): self
    {
        return new self('invalid_request', $description);
    }

    public static function invalidClient(string $description = 'Client authentication failed'): self
    {
        return new self('invalid_client', $description, 401);
    }

    public static function invalidGrant(string $description): self
    {
        return new self('invalid_grant', $description);
    }

    public static function unsupportedGrantType(string $grantType): self
    {
        return new self('unsupported_grant_type', 'Grant type "' . $grantType . '" is not supported');
    }

    public static function invalidScope(string $description): self
    {
        return new self('invalid_scope', $description);
    }
}
