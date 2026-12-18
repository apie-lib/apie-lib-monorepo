<?php
namespace Apie\OauthServer\Controllers;

use Apie\OauthServer\Login\LoginMethodProvider;
use Apie\OauthServer\Scopes\OauthScopes;
use Apie\OauthServer\Tokens\TokenService;
use Nyholm\Psr7\Factory\Psr17Factory;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;

/**
 * Authorization server metadata (RFC 8414), which is also the OpenID Connect discovery document.
 */
class MetadataController
{
    public function __construct(
        private readonly string $baseUrl,
        private readonly ?TokenService $tokenService = null,
        private readonly ?LoginMethodProvider $loginMethodProvider = null
    ) {
    }

    public function __invoke(ServerRequestInterface $request): ResponseInterface
    {
        $uri = $request->getUri();
        $issuer = $uri->getScheme() . '://' . $uri->getAuthority();
        $base = $issuer . '/' . trim($this->baseUrl, '/');
        $metadata = [
            'issuer' => $issuer,
            'authorization_endpoint' => $base . '/authorize',
            'token_endpoint' => $base . '/token',
            'response_types_supported' => ['code'],
            'grant_types_supported' => [
                'authorization_code',
                'password',
                ...(($this->tokenService?->getRefreshTokenLifetime() ?? 0) > 0 ? ['refresh_token'] : []),
            ],
            'scopes_supported' => [
                OauthScopes::OPENID,
                ...array_map(OauthScopes::forBoundedContext(...), $this->loginMethodProvider?->getBoundedContextIds() ?? []),
            ],
            'userinfo_endpoint' => $base . '/userinfo',
            'jwks_uri' => $base . '/jwks',
            'subject_types_supported' => ['public'],
            'id_token_signing_alg_values_supported' => [$this->tokenService?->getSigningKey()->getAlgorithm() ?? 'HS256'],
            'claims_supported' => ['sub', 'iss', 'aud', 'exp', 'iat', 'auth_time', 'nonce', 'at_hash', 'apie_bounded_context'],
            'code_challenge_methods_supported' => ['S256'],
            'token_endpoint_auth_methods_supported' => ['none', 'client_secret_basic', 'client_secret_post'],
        ];
        $factory = new Psr17Factory();
        return $factory->createResponse(200)
            ->withBody($factory->createStream(json_encode($metadata, JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES)))
            ->withHeader('Content-Type', 'application/json');
    }
}
