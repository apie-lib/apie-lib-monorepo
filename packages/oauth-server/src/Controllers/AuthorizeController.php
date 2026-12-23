<?php
namespace Apie\OauthServer\Controllers;

use Apie\Common\ContextBuilders\Exceptions\WrongTokenException;
use Apie\Common\Events\AddAuthenticationCookie;
use Apie\Common\ValueObjects\DecryptedAuthenticatedUser;
use Apie\Core\BoundedContext\BoundedContextId;
use Apie\Core\Context\ApieContext;
use Apie\Core\ContextBuilders\ContextBuilderFactory;
use Apie\Core\ContextConstants;
use Apie\Core\Entities\EntityInterface;
use Apie\Core\Session\CsrfTokenProvider;
use Apie\Core\Session\FakeTokenProvider;
use Apie\OauthServer\Config\OauthClient;
use Apie\OauthServer\Config\OauthClientRegistry;
use Apie\OauthServer\Exceptions\OauthException;
use Apie\OauthServer\Http\RequestInput;
use Apie\OauthServer\Login\LoginMethod;
use Apie\OauthServer\Login\LoginMethodProvider;
use Apie\OauthServer\Pkce\PkceVerifier;
use Apie\OauthServer\Scopes\OauthScopes;
use Apie\OauthServer\Tokens\TokenService;
use Apie\OauthServer\Views\CurrentUser;
use Apie\OauthServer\Views\LoginPageRenderer;
use Nyholm\Psr7\Factory\Psr17Factory;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use ReflectionClass;
use ReflectionParameter;
use Stringable;
use Throwable;

/**
 * Authorization endpoint for the authorization code flow with PKCE.
 *
 * GET shows all login methods that can be used, POST tries a login method and redirects back to the client.
 */
class AuthorizeController
{
    private const OAUTH_PARAMETERS = [
        'response_type',
        'client_id',
        'redirect_uri',
        'state',
        'scope',
        'nonce',
        'code_challenge',
        'code_challenge_method',
    ];

    public function __construct(
        private readonly ContextBuilderFactory $contextBuilderFactory,
        private readonly OauthClientRegistry $clients,
        private readonly LoginMethodProvider $loginMethodProvider,
        private readonly TokenService $tokenService,
        private readonly LoginPageRenderer $renderer,
        private readonly string $authorizeUrl
    ) {
    }

    public function __invoke(ServerRequestInterface $request): ResponseInterface
    {
        $isPost = strtoupper($request->getMethod()) === 'POST';
        // forms rendered by the html builders have no action, so the oauth parameters can still be in the query string.
        $parameters = $isPost ? [...$request->getQueryParams(), ...RequestInput::body($request)] : $request->getQueryParams();

        try {
            $client = $this->validateClient($parameters, $request);
        } catch (OauthException $error) {
            return $this->html(400, $this->renderer->renderError('Invalid request', $error->getMessage()));
        }
        $redirectUri = $parameters['redirect_uri'];
        $state = RequestInput::string($parameters, 'state');

        $problem = $this->validateAuthorizationRequest($parameters);
        if ($problem !== null) {
            return $this->redirect($redirectUri, ['error' => $problem[0], 'error_description' => $problem[1]], $state);
        }

        $staleSession = false;
        try {
            $context = $this->contextBuilderFactory->createFromRequest($this->withoutBodyParsing($request), $request->getAttributes());
        } catch (WrongTokenException) {
            // an expired or invalid login cookie would otherwise make every login attempt fail with a 401.
            $staleSession = true;
            $context = $this->contextBuilderFactory->createFromRequest(
                $this->withoutBodyParsing($request)->withCookieParams([]),
                $request->getAttributes()
            );
        }
        $context = $context->withContext(ContextConstants::OAUTH, true);
        $boundedContextId = $context->getContext(ContextConstants::BOUNDED_CONTEXT_ID, false);
        $boundedContextId = is_string($boundedContextId) ? new BoundedContextId($boundedContextId) : null;
        $hidden = $this->getHiddenParameters($parameters);

        $currentUser = $this->findCurrentUser($context, $boundedContextId);

        if (!$isPost) {
            return $this->showLoginPage(
                $context,
                $hidden,
                $client,
                $boundedContextId,
                $currentUser,
                200,
                $staleSession ? 'Your existing session is expired or invalid. Please log in again.' : null
            );
        }

        if (RequestInput::string($parameters, 'logout') !== null) {
            return $this->logout($request, $parameters, $context, $hidden, $client, $boundedContextId, $currentUser);
        }

        if (RequestInput::string($parameters, 'continue') !== null) {
            return $this->continueAsCurrentUser($parameters, $context, $hidden, $client, $boundedContextId, $currentUser);
        }

        $loginMethodId = RequestInput::string($parameters, 'login_method');
        $loginMethod = $loginMethodId === null ? null : $this->loginMethodProvider->find($loginMethodId, $context, $boundedContextId);
        if ($loginMethod === null && $loginMethodId === null) {
            $loginMethod = $this->guessLoginMethod($parameters, $context, $boundedContextId);
        }
        if ($loginMethod === null) {
            return $this->showLoginPage(
                $context,
                $hidden,
                $client,
                $boundedContextId,
                $currentUser,
                400,
                'This login method is not available' . ($currentUser === null ? '.' : ' while you are logged in as ' . $currentUser->label . '.')
            );
        }
        $fields = is_array($parameters['fields'] ?? null) ? $parameters['fields'] : [];
        $form = is_array($parameters['form'] ?? null) ? $parameters['form'] : null;
        try {
            $user = $form !== null ? $loginMethod->authorizeForm($form, $context) : $loginMethod->authorize($fields, $context);
        } catch (Throwable) {
            $user = null;
        }
        if ($user === null) {
            $previous = [];
            foreach ($loginMethod->getFields() as $field) {
                $previousValue = $field->read($fields);
                if ($field->inputType !== 'password' && is_string($previousValue)) {
                    $previous[$field->name] = $previousValue;
                }
            }
            return $this->html(
                $currentUser === null ? 401 : 403,
                $this->renderer->renderLogin(
                    $this->getAuthorizeUrl($boundedContextId),
                    $hidden,
                    array_values($this->loginMethodProvider->provide($context, $boundedContextId)),
                    $client->name,
                    $loginMethod->id,
                    $previous,
                    $currentUser,
                    $currentUser === null
                        ? ($staleSession ? 'Your existing session is expired or invalid. ' : '') . 'Login failed. Check your input.'
                        : 'Login failed. Check your input. You are currently logged in as ' . $currentUser->label . ', which can also be the reason you are not allowed to use this login method.',
                    $context,
                    $form ?? []
                )
            );
        }
        $userBoundedContextId = $this->loginMethodProvider->findBoundedContextId($user, $loginMethod->boundedContextId)
            ?? $loginMethod->boundedContextId;

        return $this->redirectWithCode($user, $userBoundedContextId, $client, $parameters, $context);
    }

    /**
     * Forms that are posted without the chosen login method are matched on the field names they contain.
     *
     * @param array<string, mixed> $parameters
     */
    private function guessLoginMethod(array $parameters, ApieContext $context, ?BoundedContextId $boundedContextId): ?LoginMethod
    {
        $submitted = is_array($parameters['form'] ?? null) ? $parameters['form'] : (is_array($parameters['fields'] ?? null) ? $parameters['fields'] : null);
        if ($submitted === null) {
            return null;
        }
        $candidates = [];
        foreach ($this->loginMethodProvider->provide($context, $boundedContextId) as $method) {
            $names = array_map(fn (ReflectionParameter $parameter) => $parameter->getName(), $method->getInputParameters());
            if (count(array_diff(array_keys($submitted), $names)) === 0 && count(array_diff($names, array_keys($submitted))) === 0) {
                $candidates[] = $method;
            }
        }
        return count($candidates) === 1 ? $candidates[0] : null;
    }

    /**
     * Removes the apie login cookie and shows the login page again.
     *
     * @param array<string, mixed> $parameters
     * @param array<string, string> $hidden
     */
    private function logout(
        ServerRequestInterface $request,
        array $parameters,
        ApieContext $context,
        array $hidden,
        OauthClient $client,
        ?BoundedContextId $boundedContextId,
        ?CurrentUser $currentUser
    ): ResponseInterface {
        try {
            $csrfProvider = $context->getContext(CsrfTokenProvider::class, false);
            ($csrfProvider instanceof CsrfTokenProvider ? $csrfProvider : new FakeTokenProvider())
                ->validateToken(RequestInput::string($parameters, '_csrf') ?? '');
        } catch (Throwable) {
            return $this->showLoginPage($context, $hidden, $client, $boundedContextId, $currentUser, 400, 'The page expired. Please try again.');
        }
        $loggedOutContext = $this->contextBuilderFactory->createFromRequest(
            $this->withoutBodyParsing($request)->withCookieParams([]),
            $request->getAttributes()
        )->withContext(ContextConstants::OAUTH, true);

        return $this->showLoginPage($loggedOutContext, $hidden, $client, $boundedContextId, null, 200, 'You are logged out.')
            ->withAddedHeader('Set-Cookie', AddAuthenticationCookie::COOKIE_NAME . '=; Expires=Thu, 01 Jan 1970 00:00:00 GMT; Max-Age=0; Path=/; Secure; HttpOnly; SameSite=Lax');
    }

    /**
     * @param array<string, mixed> $parameters
     * @param array<string, string> $hidden
     */
    private function continueAsCurrentUser(
        array $parameters,
        ApieContext $context,
        array $hidden,
        OauthClient $client,
        ?BoundedContextId $boundedContextId,
        ?CurrentUser $currentUser
    ): ResponseInterface {
        $user = $context->getContext(ContextConstants::AUTHENTICATED_USER, false);
        // the user can be logged in in another bounded context than the one of the current url.
        $decrypted = $context->getContext(DecryptedAuthenticatedUser::class, false);
        $userBoundedContextId = $decrypted instanceof DecryptedAuthenticatedUser
            ? $decrypted->getBoundedContextId()
            : ($user instanceof EntityInterface ? $this->loginMethodProvider->findBoundedContextId($user, $boundedContextId) : null);
        if ($currentUser === null || $userBoundedContextId === null) {
            return $this->showLoginPage($context, $hidden, $client, $boundedContextId, $currentUser, 403, 'You are not logged in.');
        }
        try {
            $csrfProvider = $context->getContext(CsrfTokenProvider::class, false);
            ($csrfProvider instanceof CsrfTokenProvider ? $csrfProvider : new FakeTokenProvider())
                ->validateToken(RequestInput::string($parameters, '_csrf') ?? '');
        } catch (Throwable) {
            return $this->showLoginPage($context, $hidden, $client, $boundedContextId, $currentUser, 400, 'The page expired. Please try again.');
        }

        return $this->redirectWithCode($user, $userBoundedContextId, $client, $parameters, $context);
    }

    /**
     * @param array<string, mixed> $parameters
     */
    private function redirectWithCode(EntityInterface $user, BoundedContextId $boundedContextId, OauthClient $client, array $parameters, ApieContext $context): ResponseInterface
    {
        try {
            $scopes = OauthScopes::grant(OauthScopes::parse(RequestInput::string($parameters, 'scope')), $boundedContextId);
        } catch (OauthException $error) {
            return $this->redirect($parameters['redirect_uri'], ['error' => $error->error, 'error_description' => $error->getMessage()], RequestInput::string($parameters, 'state'));
        }
        $code = $this->tokenService->createAuthorizationCode(
            $user,
            $boundedContextId,
            $client->id,
            $parameters['redirect_uri'],
            $parameters['code_challenge'],
            $context,
            $scopes,
            RequestInput::string($parameters, 'nonce')
        );

        return $this->redirect($parameters['redirect_uri'], ['code' => $code], RequestInput::string($parameters, 'state'));
    }

    private function findCurrentUser(ApieContext $context, ?BoundedContextId $boundedContextId): ?CurrentUser
    {
        $user = $context->getContext(ContextConstants::AUTHENTICATED_USER, false);
        if (!$user instanceof EntityInterface) {
            return null;
        }
        $label = (new ReflectionClass($user))->getShortName();
        $id = $user->getId();
        if ($id instanceof Stringable || is_scalar($id) || (is_object($id) && method_exists($id, 'toNative') && is_scalar($id->toNative()))) {
            $label .= ' ' . (is_object($id) && method_exists($id, 'toNative') ? $id->toNative() : (string) $id);
        }
        $csrfProvider = $context->getContext(CsrfTokenProvider::class, false);
        $csrfProvider = $csrfProvider instanceof CsrfTokenProvider ? $csrfProvider : new FakeTokenProvider();

        return new CurrentUser($label, $csrfProvider->createToken());
    }

    /**
     * @param array<string, mixed> $parameters
     */
    /**
     * The body is read by RequestInput. Apie's body decoding and CSRF check are meant for the cms forms and would reject
     * oauth requests: clients of the oauth server can not provide a CSRF token and requests are not cookie authenticated.
     */
    private function withoutBodyParsing(ServerRequestInterface $request): ServerRequestInterface
    {
        return $request->withMethod('GET');
    }

    private function validateClient(array $parameters, ServerRequestInterface $request): OauthClient
    {
        $client = $this->clients->find(RequestInput::string($parameters, 'client_id'));
        if ($client === null) {
            throw OauthException::invalidRequest('Unknown client_id');
        }
        $redirectUri = RequestInput::string($parameters, 'redirect_uri');
        if ($redirectUri === null || !$client->isRedirectUriAllowed($redirectUri, $request)) {
            throw OauthException::invalidRequest('The redirect_uri is not registered for this client: ' . ($redirectUri ?? '(missing)'));
        }
        return $client;
    }

    /**
     * @param array<string, mixed> $parameters
     * @return array{string, string}|null
     */
    private function validateAuthorizationRequest(array $parameters): ?array
    {
        if (RequestInput::string($parameters, 'response_type') !== 'code') {
            return ['unsupported_response_type', 'Only response_type "code" is supported'];
        }
        $challenge = RequestInput::string($parameters, 'code_challenge');
        if ($challenge === null || !PkceVerifier::isValidChallenge($challenge)) {
            return ['invalid_request', 'A valid code_challenge is required (PKCE)'];
        }
        if (RequestInput::string($parameters, 'code_challenge_method') !== PkceVerifier::METHOD_S256) {
            return ['invalid_request', 'The code_challenge_method must be S256'];
        }
        try {
            OauthScopes::validate(
                OauthScopes::parse(RequestInput::string($parameters, 'scope')),
                $this->loginMethodProvider->getBoundedContextIds()
            );
        } catch (OauthException $error) {
            return [$error->error, $error->getMessage()];
        }
        return null;
    }

    /**
     * @param array<string, mixed> $parameters
     * @return array<string, string>
     */
    private function getHiddenParameters(array $parameters): array
    {
        $hidden = [];
        foreach ([...self::OAUTH_PARAMETERS, 'login_method'] as $name) {
            $value = RequestInput::string($parameters, $name);
            if ($value !== null) {
                $hidden[$name] = $value;
            }
        }
        return $hidden;
    }

    /**
     * @param array<string, string> $hidden
     */
    private function getAuthorizeUrl(?BoundedContextId $boundedContextId): string
    {
        return $boundedContextId === null ? $this->authorizeUrl : '/' . $boundedContextId->toNative() . $this->authorizeUrl;
    }

    /**
     * @param array<string, string> $hidden
     */
    private function showLoginPage(
        ApieContext $context,
        array $hidden,
        OauthClient $client,
        ?BoundedContextId $boundedContextId,
        ?CurrentUser $currentUser,
        int $status = 200,
        ?string $notice = null
    ): ResponseInterface {
        return $this->html(
            $status,
            $this->renderer->renderLogin(
                $this->getAuthorizeUrl($boundedContextId),
                $hidden,
                array_values($this->loginMethodProvider->provide($context, $boundedContextId)),
                $client->name,
                null,
                [],
                $currentUser,
                $notice,
                $context
            )
        );
    }

    private function html(int $status, string $html): ResponseInterface
    {
        $factory = new Psr17Factory();
        return $factory->createResponse($status)
            ->withBody($factory->createStream($html))
            ->withHeader('Content-Type', 'text/html; charset=utf-8')
            ->withHeader('Cache-Control', 'no-store')
            ->withHeader('X-Frame-Options', 'DENY')
            ->withHeader('Content-Security-Policy', "frame-ancestors 'none'")
            ->withHeader('Referrer-Policy', 'no-referrer');
    }

    /**
     * @param array<string, string> $parameters
     */
    private function redirect(string $redirectUri, array $parameters, ?string $state): ResponseInterface
    {
        if ($state !== null) {
            $parameters['state'] = $state;
        }
        $separator = str_contains($redirectUri, '?') ? '&' : '?';
        $factory = new Psr17Factory();
        return $factory->createResponse(302)
            ->withHeader('Location', $redirectUri . $separator . http_build_query($parameters))
            ->withHeader('Cache-Control', 'no-store')
            ->withHeader('Referrer-Policy', 'no-referrer');
    }
}
