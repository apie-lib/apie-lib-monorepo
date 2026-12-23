<?php
namespace Apie\OauthServer\Config;

use Psr\Http\Message\ServerRequestInterface;
use SensitiveParameter;

final class OauthClient
{
    /**
     * @param array<int, string> $redirectUris
     * @param string|null $sameOriginRedirectPathPattern regex for the path of redirect uris that are allowed if they are
     *                                                    on the same host as the authorization request. Used for the swagger ui client.
     */
    public function __construct(
        public readonly string $id,
        public readonly array $redirectUris = [],
        #[SensitiveParameter]
        private readonly ?string $secret = null,
        public readonly string $name = '',
        private readonly ?string $sameOriginRedirectPathPattern = null
    ) {
    }

    public function isConfidential(): bool
    {
        return $this->secret !== null && $this->secret !== '';
    }

    public function isRedirectUriAllowed(string $redirectUri, ?ServerRequestInterface $request = null): bool
    {
        if (in_array($redirectUri, $this->redirectUris, true)) {
            return true;
        }
        if ($this->sameOriginRedirectPathPattern === null || $request === null) {
            return false;
        }
        $parts = parse_url($redirectUri);
        if ($parts === false || !in_array($parts['scheme'] ?? '', ['http', 'https'], true) || !isset($parts['host'])
            || isset($parts['user']) || isset($parts['pass']) || isset($parts['query']) || isset($parts['fragment'])) {
            return false;
        }
        $requestHost = strtolower($request->getHeaderLine('Host') ?: $request->getUri()->getAuthority());
        $redirectHost = strtolower($parts['host'] . (isset($parts['port']) ? ':' . $parts['port'] : ''));

        return $requestHost !== '' && $requestHost === $redirectHost
            && preg_match($this->sameOriginRedirectPathPattern, $parts['path'] ?? '') === 1;
    }

    public function verifySecret(#[SensitiveParameter] ?string $secret): bool
    {
        if (!$this->isConfidential()) {
            return true;
        }
        return $secret !== null && hash_equals($this->secret, $secret);
    }
}
