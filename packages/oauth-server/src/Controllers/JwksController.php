<?php
namespace Apie\OauthServer\Controllers;

use Apie\OauthServer\Tokens\TokenService;
use Nyholm\Psr7\Factory\Psr17Factory;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;

/**
 * Publishes the public key to verify id tokens (RFC 7517). Empty if id tokens are signed with the HS256 secret.
 */
class JwksController
{
    public function __construct(private readonly TokenService $tokenService)
    {
    }

    public function __invoke(ServerRequestInterface $request): ResponseInterface
    {
        $jwk = $this->tokenService->getSigningKey()->getJwk();
        $factory = new Psr17Factory();
        return $factory->createResponse(200)
            ->withBody($factory->createStream(json_encode(['keys' => $jwk === null ? [] : [$jwk]], JSON_THROW_ON_ERROR)))
            ->withHeader('Content-Type', 'application/json')
            ->withHeader('Cache-Control', 'public, max-age=3600');
    }
}
