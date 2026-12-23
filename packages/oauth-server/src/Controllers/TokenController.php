<?php
namespace Apie\OauthServer\Controllers;

use Apie\Common\Exceptions\CanNotLoginException;
use Apie\Common\Interfaces\CheckLoginStatusInterface;
use Apie\Common\LoginService;
use Apie\Common\ValueObjects\DecryptedAuthenticatedUser;
use Apie\Core\ApieLib;
use Apie\Core\BoundedContext\BoundedContextId;
use Apie\Core\Context\ApieContext;
use Apie\Core\ContextBuilders\ContextBuilderFactory;
use Apie\Core\ContextConstants;
use Apie\Core\Datalayers\ApieDatalayer;
use Apie\OauthServer\Config\OauthClientRegistry;
use Apie\OauthServer\Exceptions\OauthException;
use Apie\OauthServer\Http\RequestInput;
use Apie\OauthServer\Login\LoginMethodProvider;
use Apie\OauthServer\Scopes\OauthScopes;
use Apie\OauthServer\Tokens\IssuedGrant;
use Apie\OauthServer\Tokens\TokenService;
use Nyholm\Psr7\Factory\Psr17Factory;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use Throwable;

/**
 * Token endpoint. Supports the password grant (with LoginService), the authorization_code grant with PKCE and the refresh_token grant.
 */
class TokenController
{
    public function __construct(
        private readonly ContextBuilderFactory $contextBuilderFactory,
        private readonly OauthClientRegistry $clients,
        private readonly LoginService $loginService,
        private readonly LoginMethodProvider $loginMethodProvider,
        private readonly TokenService $tokenService
    ) {
    }

    public function __invoke(ServerRequestInterface $request): ResponseInterface
    {
        try {
            $parameters = RequestInput::body($request);
            try {
                $context = $this->contextBuilderFactory->createFromRequest($this->withoutBodyParsing($request), $request->getAttributes())
                    ->withContext(ContextConstants::OAUTH, true);
            } catch (Throwable $error) {
                throw new OauthException('invalid_request', 'The request could not be processed', 400, $error);
            }
            [$clientId, $clientSecret] = $this->getClientCredentials($request, $parameters);
            $client = $this->clients->authenticate($clientId, $clientSecret);
            $grantType = RequestInput::string($parameters, 'grant_type');
            $grant = match ($grantType) {
                'password' => $this->passwordGrant($parameters, $client?->id, $context),
                'authorization_code' => $this->authorizationCodeGrant($parameters, $client?->id, $context),
                'refresh_token' => $this->refreshTokenGrant($parameters, $client?->id, $context),
                null => throw OauthException::invalidRequest('The grant_type parameter is required'),
                default => throw OauthException::unsupportedGrantType($grantType),
            };
            $uri = $request->getUri();
            return $this->json(200, $this->tokenService->issueTokens($grant, $uri->getScheme() . '://' . $uri->getAuthority(), $context));
        } catch (OauthException $error) {
            $response = $this->json($error->statusCode, [
                'error' => $error->error,
                'error_description' => $error->getMessage(),
            ]);
            return $error->statusCode === 401 ? $response->withHeader('WWW-Authenticate', 'Basic realm="oauth"') : $response;
        }
    }

    /**
     * @param array<string, mixed> $parameters
     * @return array{string|null, string|null}
     */
    /**
     * The body is read by RequestInput. Apie's body decoding and CSRF check are meant for the cms forms and would reject
     * oauth requests: clients of the oauth server can not provide a CSRF token and requests are not cookie authenticated.
     */
    private function withoutBodyParsing(ServerRequestInterface $request): ServerRequestInterface
    {
        return $request->withMethod('GET')->withCookieParams([]);
    }

    private function getClientCredentials(ServerRequestInterface $request, array $parameters): array
    {
        $header = $request->getHeaderLine('Authorization');
        if (str_starts_with($header, 'Basic ')) {
            $decoded = base64_decode(substr($header, 6), true);
            if ($decoded !== false && str_contains($decoded, ':')) {
                [$id, $secret] = explode(':', $decoded, 2);
                return [urldecode($id), urldecode($secret)];
            }
        }
        return [RequestInput::string($parameters, 'client_id'), RequestInput::string($parameters, 'client_secret')];
    }

    private function getBoundedContextId(ApieContext $context): ?BoundedContextId
    {
        $id = $context->getContext(ContextConstants::BOUNDED_CONTEXT_ID, false);
        return is_string($id) ? new BoundedContextId($id) : null;
    }

    /**
     * @param array<string, mixed> $parameters
     */
    private function passwordGrant(array $parameters, ?string $clientId, ApieContext $context): IssuedGrant
    {
        $username = RequestInput::string($parameters, 'username');
        $password = RequestInput::string($parameters, 'password');
        if ($username === null || $password === null) {
            throw OauthException::invalidRequest('The username and password parameters are required');
        }
        $preferred = $this->getBoundedContextId($context);
        try {
            $user = $this->loginService->authorize(
                $username,
                $password,
                $preferred === null ? $context : $context->withContext(BoundedContextId::class, $preferred)
            );
        } catch (CanNotLoginException) {
            throw OauthException::invalidGrant('Invalid username or password');
        }
        $boundedContextId = $this->loginMethodProvider->findBoundedContextId($user, $preferred);
        if ($preferred !== null && $boundedContextId?->toNative() !== $preferred->toNative()) {
            // login service falls back on other bounded contexts, but this endpoint is only for one bounded context.
            throw OauthException::invalidGrant('Invalid username or password');
        }
        if ($boundedContextId === null) {
            throw new OauthException('server_error', 'The logged in user does not belong to a bounded context', 500);
        }

        $requestedScopes = OauthScopes::parse(RequestInput::string($parameters, 'scope'));
        OauthScopes::validate($requestedScopes, $this->loginMethodProvider->getBoundedContextIds());

        return new IssuedGrant(
            DecryptedAuthenticatedUser::createFromEntity($user, $boundedContextId, 0),
            $clientId ?? '',
            OauthScopes::grant($requestedScopes, $boundedContextId),
            ApieLib::getPsrClock()->now()->getTimestamp()
        );
    }

    /**
     * @param array<string, mixed> $parameters
     */
    private function authorizationCodeGrant(array $parameters, ?string $clientId, ApieContext $context): IssuedGrant
    {
        if ($clientId === null) {
            throw OauthException::invalidClient('Unknown client');
        }
        $code = RequestInput::string($parameters, 'code');
        $redirectUri = RequestInput::string($parameters, 'redirect_uri');
        $codeVerifier = RequestInput::string($parameters, 'code_verifier');
        if ($code === null || $redirectUri === null || $codeVerifier === null) {
            throw OauthException::invalidRequest('The code, redirect_uri and code_verifier parameters are required');
        }
        return $this->tokenService->redeemAuthorizationCode($code, $clientId, $redirectUri, $codeVerifier, $context);
    }

    /**
     * @param array<string, mixed> $parameters
     */
    private function refreshTokenGrant(array $parameters, ?string $clientId, ApieContext $context): IssuedGrant
    {
        $refreshToken = RequestInput::string($parameters, 'refresh_token');
        if ($refreshToken === null) {
            throw OauthException::invalidRequest('The refresh_token parameter is required');
        }
        $requestedScopes = OauthScopes::parse(RequestInput::string($parameters, 'scope'));
        OauthScopes::validate($requestedScopes, $this->loginMethodProvider->getBoundedContextIds());
        $grant = $this->tokenService->redeemRefreshToken($refreshToken, $clientId ?? '', $context);
        $preferred = $this->getBoundedContextId($context);
        if ($preferred !== null && $preferred->toNative() !== $grant->user->getBoundedContextId()->toNative()) {
            throw OauthException::invalidGrant('The refresh token was not issued for this bounded context');
        }
        $this->assertUserCanStillLogin($grant->user, $context);

        return $grant->withScopes(OauthScopes::narrow($requestedScopes, $grant->scopes));
    }

    private function assertUserCanStillLogin(DecryptedAuthenticatedUser $user, ApieContext $context): void
    {
        $datalayer = $context->getContext(ApieDatalayer::class, false);
        if (!$datalayer instanceof ApieDatalayer) {
            throw new OauthException('server_error', 'No datalayer available to verify the user', 500);
        }
        try {
            $entity = $datalayer->find($user->getId(), $user->getBoundedContextId());
        } catch (Throwable) {
            throw OauthException::invalidGrant('The user of the refresh token does not exist anymore');
        }
        if ($entity instanceof CheckLoginStatusInterface && $entity->isDisabled()) {
            throw OauthException::invalidGrant('The user of the refresh token is disabled');
        }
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
            ->withHeader('Cache-Control', 'no-store')
            ->withHeader('Pragma', 'no-cache');
    }
}
