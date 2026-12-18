<?php
namespace Apie\OauthServer\Tokens;

use Apie\Common\ValueObjects\DecryptedAuthenticatedUser;

/**
 * What a client is allowed to do after an authorization code, password or refresh token was accepted.
 */
final class IssuedGrant
{
    /**
     * @param array<int, string> $scopes
     */
    public function __construct(
        public readonly DecryptedAuthenticatedUser $user,
        public readonly string $clientId,
        public readonly array $scopes,
        public readonly int $authTime,
        public readonly ?string $nonce = null
    ) {
    }

    /**
     * @param array<int, string> $scopes
     */
    public function withScopes(array $scopes): self
    {
        return new self($this->user, $this->clientId, $scopes, $this->authTime, $this->nonce);
    }
}
