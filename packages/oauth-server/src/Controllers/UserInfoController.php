<?php
namespace Apie\OauthServer\Controllers;

use Apie\Core\ContextBuilders\ContextBuilderFactory;
use Apie\Core\ContextConstants;
use Apie\Core\Entities\EntityInterface;
use Apie\OauthServer\ContextBuilders\OauthBearerContextBuilder;
use Apie\OauthServer\Scopes\OauthScopes;
use Apie\OauthServer\Tokens\TokenService;
use Nyholm\Psr7\Factory\Psr17Factory;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use Throwable;

/**
 * OpenID Connect userinfo endpoint. Requires an access token with the openid scope.
 */
class UserInfoController
{
    public function __construct(
        private readonly ContextBuilderFactory $contextBuilderFactory,
        private readonly TokenService $tokenService
    ) {
    }

    public function __invoke(ServerRequestInterface $request): ResponseInterface
    {
        $header = $request->getHeaderLine('Authorization');
        if (!str_starts_with($header, 'Bearer ')) {
            return $this->error(401, 'invalid_token', 'A bearer access token is required');
        }
        $token = trim(substr($header, 7));
        try {
            // cookies are ignored, only the access token may authenticate this request.
            $context = $this->contextBuilderFactory->createFromRequest(
                $request->withMethod('GET')->withCookieParams([]),
                $request->getAttributes()
            )->withContext(ContextConstants::OAUTH, true);
        } catch (Throwable) {
            return $this->error(400, 'invalid_request', 'The request could not be processed');
        }
        $grant = $this->tokenService->readAccessToken($token, $context);
        $user = $context->getContext(ContextConstants::AUTHENTICATED_USER, false);
        // the bearer context builder also checks the bounded context scope and if the user still exists.
        if ($grant === null || !$user instanceof EntityInterface || !is_array($context->getContext(OauthBearerContextBuilder::SCOPES_CONTEXT_KEY, false))) {
            return $this->error(401, 'invalid_token', 'The access token is invalid or expired');
        }
        if (!in_array(OauthScopes::OPENID, $grant->scopes, true)) {
            return $this->error(403, 'insufficient_scope', 'The access token has no openid scope');
        }

        return $this->json(200, [
            'sub' => (string) $grant->user->getId()->toNative(),
            'apie_bounded_context' => $grant->user->getBoundedContextId()->toNative(),
        ]);
    }

    private function error(int $status, string $error, string $description): ResponseInterface
    {
        return $this->json($status, ['error' => $error, 'error_description' => $description])
            ->withHeader('WWW-Authenticate', 'Bearer error="' . $error . '"');
    }

    /**
     * @param array<string, mixed> $data
     */
    private function json(int $status, array $data): ResponseInterface
    {
        $factory = new Psr17Factory();
        return $factory->createResponse($status)
            ->withBody($factory->createStream(json_encode($data, JSON_THROW_ON_ERROR)))
            ->withHeader('Content-Type', 'application/json')
            ->withHeader('Cache-Control', 'no-store');
    }
}
