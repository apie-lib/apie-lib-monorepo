<?php
namespace Apie\Tests\OauthServer\Controllers;

use Apie\Common\ActionDefinitionProvider;
use Apie\Common\ContextBuilderFactory;
use Apie\Common\LoginService;
use Apie\Common\ValueObjects\DecryptedAuthenticatedUser;
use Apie\Common\Wrappers\TextEncrypter;
use Apie\Core\ApieLib;
use Apie\Core\BoundedContext\BoundedContextHashmap;
use Apie\Core\BoundedContext\BoundedContextId;
use Apie\Core\Context\ApieContext;
use Apie\Core\ContextBuilders\ContextBuilderInterface;
use Apie\Core\ContextConstants;
use Apie\Core\Datalayers\ApieDatalayer;
use Apie\Core\Exceptions\InvalidCsrfTokenException;
use Apie\Fixtures\Actions\FakeLogin;
use Apie\Fixtures\BoundedContextFactory;
use Apie\Fixtures\TestHelpers\TestWithInMemoryDatalayer;
use Apie\OauthServer\Config\OauthClientRegistry;
use Apie\OauthServer\ContextBuilders\OauthBearerContextBuilder;
use Apie\OauthServer\Controllers\AuthorizeController;
use Apie\OauthServer\Controllers\JwksController;
use Apie\OauthServer\Controllers\MetadataController;
use Apie\OauthServer\Controllers\TokenController;
use Apie\OauthServer\Controllers\UserInfoController;
use Apie\OauthServer\Login\LoginMethodProvider;
use Apie\OauthServer\Pkce\PkceVerifier;
use Apie\OauthServer\RouteDefinitions\OauthServerRouteDefinitionProvider;
use Apie\OauthServer\Tokens\IssuedGrant;
use Apie\OauthServer\Tokens\SigningKey;
use Apie\OauthServer\Tokens\TokenService;
use Apie\OauthServer\Views\LoginPageRenderer;
use Apie\Serializer\DecoderHashmap;
use Apie\Serializer\Serializer;
use Beste\Clock\FrozenClock;
use DateTimeImmutable;
use Nyholm\Psr7\ServerRequest;
use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;
use Psr\Clock\ClockInterface;
use Psr\Http\Message\ServerRequestInterface;
use Psr\Log\NullLogger;
use Symfony\Component\Cache\Adapter\ArrayAdapter;
use Symfony\Component\DependencyInjection\ServiceLocator;

class OauthFlowTest extends TestCase
{
    use TestWithInMemoryDatalayer;

    private const VERIFIER = 'dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk';
    private const REDIRECT = 'https://example.com/callback';

    private BoundedContextHashmap $hashmap;
    private TokenService $tokenService;
    private AuthorizeController $authorize;
    private TokenController $token;
    private LoginMethodProvider $loginMethodProvider;
    private ApieContext $baseContext;
    private ClockInterface $originalClock;
    private \Apie\Core\ContextBuilders\ContextBuilderFactory $contextFactory;

    protected function setUp(): void
    {
        $this->originalClock = ApieLib::getPsrClock();
        $time = new DateTimeImmutable('1970-01-01');
        ApieLib::setPsrClock(FrozenClock::at($time));
        $this->hashmap = BoundedContextFactory::createHashmap();
        $serializer = Serializer::create();
        $actions = new ActionDefinitionProvider(new ServiceLocator([]));
        $clients = new OauthClientRegistry([
            'my-app' => ['redirect_uris' => [self::REDIRECT], 'name' => 'My app'],
        ]);
        $encrypter = new TextEncrypter('test-key');
        $datalayer = $this->createStub(ApieDatalayer::class);
        $datalayer->method('find')->willReturnCallback(fn () => FakeLogin::verifyAuthentication('user', 'pass'));
        $this->tokenService = new TokenService(cache: new ArrayAdapter());
        $this->loginMethodProvider = new LoginMethodProvider($this->hashmap, $actions, $serializer);
        $contextFactory = ContextBuilderFactory::create(
            $this->hashmap,
            DecoderHashmap::create(),
            new class($encrypter, $datalayer) implements ContextBuilderInterface {
                public function __construct(private readonly TextEncrypter $encrypter, private readonly ApieDatalayer $datalayer)
                {
                }
                public function process(ApieContext $context): ApieContext
                {
                    // like the CsrfTokenContextBuilder, which rejects form posts without CSRF token
                    $request = $context->getContext(ServerRequestInterface::class, false);
                    if ($request instanceof ServerRequestInterface && $request->getMethod() === 'POST') {
                        throw new InvalidCsrfTokenException();
                    }
                    if ($request instanceof ServerRequestInterface && $request->hasHeader('X-Test-User')) {
                        $context = $context->withContext(ContextConstants::AUTHENTICATED_USER, FakeLogin::verifyAuthentication('user', 'pass'));
                    }
                    // 'ftp' is required by the login method of the fixtures, so a bit hacky here
                    return $context->withContext(TextEncrypter::class, $this->encrypter)
                        ->withContext(ApieDatalayer::class, $this->datalayer)
                        ->withContext('ftp', true);
                }
            },
            new OauthBearerContextBuilder($this->tokenService, new NullLogger())
        );
        $this->contextFactory = $contextFactory;
        $this->baseContext = $contextFactory->createGeneralContext([]);
        $this->authorize = new AuthorizeController(
            $contextFactory,
            $clients,
            $this->loginMethodProvider,
            $this->tokenService,
            new LoginPageRenderer(),
            '/oauth/authorize'
        );
        $this->token = new TokenController(
            $contextFactory,
            $clients,
            new LoginService($this->hashmap, $actions, $serializer),
            $this->loginMethodProvider,
            $this->tokenService
        );
    }

    protected function tearDown(): void
    {
        ApieLib::setPsrClock($this->originalClock);
        parent::tearDown();
    }

    /**
     * @return array<string, string>
     */
    private function authorizeParameters(): array
    {
        return [
            'response_type' => 'code',
            'client_id' => 'my-app',
            'redirect_uri' => self::REDIRECT,
            'state' => 'xyz',
            'code_challenge' => PkceVerifier::createChallenge(self::VERIFIER),
            'code_challenge_method' => 'S256',
        ];
    }

    private function tokenRequest(array $body, array $headers = []): ServerRequest
    {
        return $this->formRequest('https://localhost/oauth/token', $body, $headers);
    }

    private function formRequest(string $url, array $body, array $headers = []): ServerRequest
    {
        return new ServerRequest(
            'POST',
            $url,
            ['Content-Type' => 'application/x-www-form-urlencoded'] + $headers,
            http_build_query($body)
        );
    }

    #[Test]
    public function the_authorize_page_shows_every_login_method_with_its_fields(): void
    {
        $request = (new ServerRequest('GET', 'https://localhost/oauth/authorize'))
            ->withQueryParams($this->authorizeParameters());
        $response = ($this->authorize)($request);
        $html = (string) $response->getBody();

        $this->assertSame(200, $response->getStatusCode());
        $this->assertSame('DENY', $response->getHeaderLine('X-Frame-Options'));
        $this->assertStringContainsString('name="fields[username]"', $html);
        $this->assertStringContainsString('type="password" id="field-', $html);
        $this->assertStringContainsString('name="login_method"', $html);
        $this->assertStringContainsString('name="code_challenge"', $html);
    }

    #[Test]
    public function an_unregistered_redirect_uri_is_never_redirected_to(): void
    {
        $request = (new ServerRequest('GET', 'https://localhost/oauth/authorize'))
            ->withQueryParams(['redirect_uri' => 'https://evil.example/cb'] + $this->authorizeParameters());
        $response = ($this->authorize)($request);
        $this->assertSame(400, $response->getStatusCode());
        $this->assertSame('', $response->getHeaderLine('Location'));
    }

    #[Test]
    public function pkce_is_required(): void
    {
        $parameters = $this->authorizeParameters();
        unset($parameters['code_challenge']);
        $response = ($this->authorize)(
            (new ServerRequest('GET', 'https://localhost/oauth/authorize'))->withQueryParams($parameters)
        );
        $this->assertSame(302, $response->getStatusCode());
        $this->assertStringContainsString('error=invalid_request', $response->getHeaderLine('Location'));
        $this->assertStringContainsString('state=xyz', $response->getHeaderLine('Location'));
    }

    #[Test]
    public function the_authorization_code_flow_with_pkce_returns_a_working_access_token(): void
    {
        $method = array_values($this->loginMethodProvider->provide($this->baseContext))[0];
        $login = fn (string $password) => ($this->authorize)(
            $this->formRequest(
                'https://localhost/oauth/authorize',
                $this->authorizeParameters() + [
                    'login_method' => $method->id,
                    'fields' => ['username' => 'user', 'password' => $password],
                ]
            )
        );

        $failed = $login('wrong');
        $this->assertSame(401, $failed->getStatusCode());
        $this->assertStringContainsString('Login failed', (string) $failed->getBody());

        $success = $login('pass');
        $this->assertSame(302, $success->getStatusCode());
        $location = parse_url($success->getHeaderLine('Location'));
        $this->assertSame('example.com', $location['host']);
        parse_str($location['query'], $query);
        $this->assertSame('xyz', $query['state']);

        $tokenParameters = [
            'grant_type' => 'authorization_code',
            'code' => $query['code'],
            'redirect_uri' => self::REDIRECT,
            'client_id' => 'my-app',
            'code_verifier' => self::VERIFIER,
        ];
        $wrongVerifier = ($this->token)($this->tokenRequest(['code_verifier' => str_repeat('a', 43)] + $tokenParameters));
        $this->assertSame(400, $wrongVerifier->getStatusCode());
        $this->assertSame('invalid_grant', json_decode((string) $wrongVerifier->getBody(), true)['error']);

        $response = ($this->token)($this->tokenRequest($tokenParameters));
        $body = json_decode((string) $response->getBody(), true);
        $this->assertSame(200, $response->getStatusCode(), (string) $response->getBody());
        $this->assertSame('Bearer', $body['token_type']);
        $this->assertSame('no-store', $response->getHeaderLine('Cache-Control'));
        $this->assertBearerTokenAuthenticates($body['access_token']);

        $replay = ($this->token)($this->tokenRequest($tokenParameters));
        $this->assertSame(400, $replay->getStatusCode());
    }

    #[Test]
    public function the_password_grant_uses_login_service(): void
    {
        $response = ($this->token)($this->tokenRequest([
            'grant_type' => 'password',
            'username' => 'user',
            'password' => 'pass',
        ]));
        $body = json_decode((string) $response->getBody(), true);
        $this->assertSame(200, $response->getStatusCode(), (string) $response->getBody());
        $this->assertBearerTokenAuthenticates($body['access_token']);

        $response = ($this->token)($this->tokenRequest([
            'grant_type' => 'password',
            'username' => 'user',
            'password' => 'wrong',
        ]));
        $this->assertSame(400, $response->getStatusCode());
        $this->assertSame('invalid_grant', json_decode((string) $response->getBody(), true)['error']);
    }

    #[Test]
    public function the_password_grant_on_a_bounded_context_url_only_logs_in_on_that_bounded_context(): void
    {
        $parameters = ['grant_type' => 'password', 'username' => 'user', 'password' => 'pass'];
        $response = ($this->token)($this->tokenRequest($parameters)->withAttribute('boundedContextId', 'default'));
        $this->assertSame(200, $response->getStatusCode(), (string) $response->getBody());

        $response = ($this->token)($this->tokenRequest($parameters)->withAttribute('boundedContextId', 'other'));
        $this->assertSame(400, $response->getStatusCode());
        $this->assertSame('invalid_grant', json_decode((string) $response->getBody(), true)['error']);
    }

    #[Test]
    public function the_authorize_form_posts_to_the_bounded_context_url(): void
    {
        $request = (new ServerRequest('GET', 'https://localhost/default/oauth/authorize'))
            ->withQueryParams($this->authorizeParameters())
            ->withAttribute('boundedContextId', 'default');
        $response = ($this->authorize)($request);
        $this->assertStringContainsString('action="/default/oauth/authorize"', (string) $response->getBody());
    }

    #[Test]
    public function a_logged_in_user_can_continue_without_logging_in_again(): void
    {
        $get = (new ServerRequest('GET', 'https://localhost/oauth/authorize', ['X-Test-User' => '1']))
            ->withQueryParams($this->authorizeParameters());
        $html = (string) ($this->authorize)($get)->getBody();
        $this->assertStringContainsString('You are logged in as', $html);
        $this->assertStringContainsString('name="continue"', $html);

        $continue = $this->authorizeParameters() + ['continue' => '1', '_csrf' => 'string'];
        $response = ($this->authorize)($this->formRequest('https://localhost/oauth/authorize', $continue, ['X-Test-User' => '1']));
        $this->assertSame(302, $response->getStatusCode());
        parse_str(parse_url($response->getHeaderLine('Location'), PHP_URL_QUERY), $query);
        $this->assertNotEmpty($query['code']);

        $response = ($this->authorize)($this->formRequest('https://localhost/oauth/authorize', ['_csrf' => 'wrong'] + $continue, ['X-Test-User' => '1']));
        $this->assertSame(400, $response->getStatusCode());

        $response = ($this->authorize)($this->formRequest('https://localhost/oauth/authorize', $continue));
        $this->assertSame(403, $response->getStatusCode());
    }

    #[Test]
    public function a_logged_in_user_can_log_out(): void
    {
        $get = (new ServerRequest('GET', 'https://localhost/oauth/authorize', ['X-Test-User' => '1']))
            ->withQueryParams($this->authorizeParameters());
        $this->assertStringContainsString('name="logout"', (string) ($this->authorize)($get)->getBody());

        $logout = $this->authorizeParameters() + ['logout' => '1', '_csrf' => 'string'];
        $response = ($this->authorize)($this->formRequest('https://localhost/oauth/authorize', $logout, ['X-Test-User' => '1']));
        $this->assertSame(200, $response->getStatusCode());
        $this->assertStringContainsString('_apie_auth=;', $response->getHeaderLine('Set-Cookie'));
        $this->assertStringContainsString('You are logged out.', (string) $response->getBody());

        $response = ($this->authorize)($this->formRequest('https://localhost/oauth/authorize', ['_csrf' => 'wrong'] + $logout, ['X-Test-User' => '1']));
        $this->assertSame(400, $response->getStatusCode());
    }

    #[Test]
    public function a_failed_login_while_logged_in_explains_why(): void
    {
        $method = array_values($this->loginMethodProvider->provide($this->baseContext))[0];
        $response = ($this->authorize)($this->formRequest(
            'https://localhost/oauth/authorize',
            $this->authorizeParameters() + ['login_method' => $method->id, 'fields' => ['username' => 'user', 'password' => 'wrong']],
            ['X-Test-User' => '1']
        ));
        $this->assertSame(403, $response->getStatusCode());
        $this->assertStringContainsString('currently logged in as', (string) $response->getBody());
    }

    #[Test]
    public function unsupported_grant_types_are_rejected(): void
    {
        $response = ($this->token)($this->tokenRequest(['grant_type' => 'client_credentials']));
        $this->assertSame(400, $response->getStatusCode());
        $this->assertSame('unsupported_grant_type', json_decode((string) $response->getBody(), true)['error']);
    }

    #[Test]
    public function it_provides_global_routes_and_metadata(): void
    {
        $routes = (new OauthServerRouteDefinitionProvider($this->hashmap, '/oauth'))->getGlobalRoutes();
        $this->assertSame(
            [
                'oauth_token', 'oauth_userinfo', 'oauth_userinfo_post', 'oauth_authorize', 'oauth_authorize_login',
                'oauth_token_default', 'oauth_userinfo_default', 'oauth_userinfo_post_default', 'oauth_authorize_default', 'oauth_authorize_login_default',
                'oauth_metadata', 'oauth_openid_configuration', 'oauth_jwks',
            ],
            array_keys($routes->toArray())
        );
        $this->assertSame('/default/oauth/token', (string) $routes['oauth_token_default']->getUrl());
        $this->assertSame(['boundedContextId' => 'default', '_apie_verify_user' => false], $routes['oauth_token_default']->getRouteAttributes());
        $this->assertSame('/oauth/token', (string) $routes['oauth_token']->getUrl());
        $response = (new MetadataController('/oauth'))(new ServerRequest('GET', 'https://localhost/.well-known/oauth-authorization-server'));
        $metadata = json_decode((string) $response->getBody(), true);
        $this->assertSame('https://localhost/oauth/token', $metadata['token_endpoint']);
        $this->assertSame(['S256'], $metadata['code_challenge_methods_supported']);
    }

    /**
     * @return array<string, mixed>
     */
    private function passwordGrant(array $extra = []): array
    {
        $response = ($this->token)($this->tokenRequest($extra + ['grant_type' => 'password', 'username' => 'user', 'password' => 'pass']));
        $this->assertSame(200, $response->getStatusCode(), (string) $response->getBody());
        return json_decode((string) $response->getBody(), true);
    }

    /**
     * @return array<string, mixed>
     */
    private function decodeJwt(string $jwt): array
    {
        return json_decode((string) base64_decode(strtr(explode('.', $jwt)[1], '-_', '+/')), true);
    }

    #[Test]
    public function the_default_scope_is_the_bounded_context_of_the_user_and_there_is_a_refresh_token(): void
    {
        $body = $this->passwordGrant();
        $this->assertSame('context:default', $body['scope']);
        $this->assertArrayHasKey('refresh_token', $body);
        $this->assertArrayNotHasKey('id_token', $body);
        $this->assertSame('context:default', $this->decodeJwt($body['access_token'])['scope']);
    }

    #[Test]
    public function a_refresh_token_can_be_used_once_and_gives_new_tokens(): void
    {
        $body = $this->passwordGrant(['client_id' => 'my-app', 'scope' => 'openid']);
        $refresh = fn (string $token, array $extra = []) => ($this->token)($this->tokenRequest(
            $extra + ['grant_type' => 'refresh_token', 'refresh_token' => $token, 'client_id' => 'my-app']
        ));

        $response = $refresh($body['refresh_token']);
        $refreshed = json_decode((string) $response->getBody(), true);
        $this->assertSame(200, $response->getStatusCode(), (string) $response->getBody());
        $this->assertSame('openid context:default', $refreshed['scope']);
        $this->assertArrayHasKey('id_token', $refreshed);
        $this->assertNotSame($body['refresh_token'], $refreshed['refresh_token']);
        $this->assertBearerTokenAuthenticates($refreshed['access_token']);

        $this->assertSame(400, $refresh($body['refresh_token'])->getStatusCode(), 'rotated refresh tokens can not be reused');

        $narrowed = json_decode((string) $refresh($refreshed['refresh_token'], ['scope' => 'context:default'])->getBody(), true);
        $this->assertSame('context:default', $narrowed['scope']);
        $this->assertArrayNotHasKey('id_token', $narrowed);

        $widened = $refresh($narrowed['refresh_token'], ['scope' => 'openid']);
        $this->assertSame('invalid_scope', json_decode((string) $widened->getBody(), true)['error']);
    }

    #[Test]
    public function a_refresh_token_is_bound_to_its_client(): void
    {
        $body = $this->passwordGrant(['client_id' => 'my-app']);
        $response = ($this->token)($this->tokenRequest(['grant_type' => 'refresh_token', 'refresh_token' => $body['refresh_token']]));
        $this->assertSame('invalid_grant', json_decode((string) $response->getBody(), true)['error']);

        $response = ($this->token)($this->tokenRequest(['grant_type' => 'refresh_token']));
        $this->assertSame('invalid_request', json_decode((string) $response->getBody(), true)['error']);
    }

    #[Test]
    public function refresh_tokens_can_be_disabled(): void
    {
        $service = new TokenService(refreshTokenLifetime: 0);
        $grant = new IssuedGrant(
            DecryptedAuthenticatedUser::createFromEntity(FakeLogin::verifyAuthentication('user', 'pass'), new BoundedContextId('default'), 0),
            'my-app',
            ['context:default'],
            time()
        );
        $this->assertArrayNotHasKey('refresh_token', $service->issueTokens($grant, 'https://localhost', $this->baseContext));
    }

    #[Test]
    public function scopes_are_validated_and_limited_to_the_bounded_context_of_the_user(): void
    {
        foreach (['unknown', 'context:other', 'context:unknown'] as $scope) {
            $response = ($this->token)($this->tokenRequest([
                'grant_type' => 'password', 'username' => 'user', 'password' => 'pass', 'scope' => $scope,
            ]));
            $this->assertSame(400, $response->getStatusCode());
            $this->assertSame('invalid_scope', json_decode((string) $response->getBody(), true)['error'], $scope);
        }
        $this->assertSame('openid context:default', $this->passwordGrant(['scope' => 'openid context:default'])['scope']);
    }

    #[Test]
    public function a_token_only_works_in_the_bounded_contexts_of_its_scopes(): void
    {
        $body = $this->passwordGrant();
        foreach (['default' => true, 'other' => false] as $boundedContextId => $allowed) {
            $request = new ServerRequest('GET', 'https://localhost/api', ['Authorization' => 'Bearer ' . $body['access_token']]);
            $context = $this->baseContext->withContext(ServerRequestInterface::class, $request)
                ->withContext(ContextConstants::BOUNDED_CONTEXT_ID, $boundedContextId)
                ->withContext(ApieDatalayer::class, $this->createStub(ApieDatalayer::class));
            $context = (new OauthBearerContextBuilder($this->tokenService, new NullLogger()))->process($context);
            $this->assertSame($allowed, $context->hasContext(OauthBearerContextBuilder::SCOPES_CONTEXT_KEY), $boundedContextId);
        }
    }

    #[Test]
    public function openid_connect_returns_an_id_token_with_the_nonce_and_has_a_userinfo_endpoint(): void
    {
        $method = array_values($this->loginMethodProvider->provide($this->baseContext))[0];
        $success = ($this->authorize)($this->formRequest(
            'https://localhost/oauth/authorize',
            $this->authorizeParameters() + [
                'scope' => 'openid',
                'nonce' => 'n-0S6_WzA2Mj',
                'login_method' => $method->id,
                'fields' => ['username' => 'user', 'password' => 'pass'],
            ]
        ));
        parse_str(parse_url($success->getHeaderLine('Location'), PHP_URL_QUERY), $query);
        $response = ($this->token)($this->tokenRequest([
            'grant_type' => 'authorization_code',
            'code' => $query['code'],
            'redirect_uri' => self::REDIRECT,
            'client_id' => 'my-app',
            'code_verifier' => self::VERIFIER,
        ]));
        $body = json_decode((string) $response->getBody(), true);
        $this->assertSame(200, $response->getStatusCode(), (string) $response->getBody());
        $claims = $this->decodeJwt($body['id_token']);
        $this->assertSame('https://localhost', $claims['iss']);
        $this->assertSame('my-app', $claims['aud']);
        $this->assertSame('n-0S6_WzA2Mj', $claims['nonce']);
        $this->assertSame(FakeLogin::verifyAuthentication('user', 'pass')->getId()->toNative(), $claims['sub']);
        $this->assertSame(
            SigningKey::base64Url(substr(hash('sha256', $body['access_token'], true), 0, 16)),
            $claims['at_hash']
        );

        $userInfo = new UserInfoController($this->contextFactory, $this->tokenService);
        $response = $userInfo(new ServerRequest('GET', 'https://localhost/oauth/userinfo', ['Authorization' => 'Bearer ' . $body['access_token']]));
        $this->assertSame(200, $response->getStatusCode(), (string) $response->getBody());
        $this->assertSame(
            ['sub' => $claims['sub'], 'apie_bounded_context' => 'default'],
            json_decode((string) $response->getBody(), true)
        );

        $withoutOpenId = $this->passwordGrant();
        $response = $userInfo(new ServerRequest('GET', 'https://localhost/oauth/userinfo', ['Authorization' => 'Bearer ' . $withoutOpenId['access_token']]));
        $this->assertSame(403, $response->getStatusCode());
        $response = $userInfo(new ServerRequest('GET', 'https://localhost/oauth/userinfo', ['Authorization' => 'Bearer garbage']));
        $this->assertSame(401, $response->getStatusCode());
        $response = $userInfo(new ServerRequest('GET', 'https://localhost/oauth/userinfo'));
        $this->assertSame(401, $response->getStatusCode());
    }

    #[Test]
    public function an_authorize_request_with_an_unknown_scope_redirects_with_an_error(): void
    {
        $response = ($this->authorize)(
            (new ServerRequest('GET', 'https://localhost/oauth/authorize'))
                ->withQueryParams($this->authorizeParameters() + ['scope' => 'openid context:nope'])
        );
        $this->assertSame(302, $response->getStatusCode());
        $this->assertStringContainsString('error=invalid_scope', $response->getHeaderLine('Location'));
    }

    #[Test]
    public function id_tokens_are_signed_with_rs256_and_published_on_the_jwks_endpoint_when_a_private_key_is_configured(): void
    {
        $pem = '';
        openssl_pkey_export(openssl_pkey_new(['private_key_bits' => 2048, 'private_key_type' => OPENSSL_KEYTYPE_RSA]), $pem);
        $service = new TokenService(signingKey: new SigningKey($pem));
        $grant = new IssuedGrant(
            DecryptedAuthenticatedUser::createFromEntity(FakeLogin::verifyAuthentication('user', 'pass'), new BoundedContextId('default'), 0),
            'my-app',
            ['openid', 'context:default'],
            time()
        );
        $idToken = $service->issueTokens($grant, 'https://localhost', $this->baseContext)['id_token'];
        [$header, $payload, $signature] = explode('.', $idToken);
        $this->assertSame('RS256', json_decode((string) base64_decode(strtr($header, '-_', '+/')), true)['alg']);

        $response = (new JwksController($service))(new ServerRequest('GET', 'https://localhost/oauth/jwks'));
        $jwk = json_decode((string) $response->getBody(), true)['keys'][0];
        $this->assertSame(json_decode((string) base64_decode(strtr($header, '-_', '+/')), true)['kid'], $jwk['kid']);
        $details = openssl_pkey_get_details(openssl_pkey_get_private($pem));
        $this->assertSame($details['rsa']['e'], base64_decode(strtr($jwk['e'], '-_', '+/')));
        $this->assertSame($details['rsa']['n'], base64_decode(strtr($jwk['n'], '-_', '+/')));
        $this->assertSame(
            1,
            openssl_verify($header . '.' . $payload, base64_decode(strtr($signature, '-_', '+/')), openssl_pkey_get_public($details['key']), OPENSSL_ALGO_SHA256)
        );
        $this->assertSame(['keys' => []], json_decode((string) (new JwksController($this->tokenService))(new ServerRequest('GET', '/'))->getBody(), true));
    }

    #[Test]
    public function the_metadata_describes_the_openid_connect_endpoints(): void
    {
        $metadata = json_decode((string) (new MetadataController('/oauth', $this->tokenService, $this->loginMethodProvider))(
            new ServerRequest('GET', 'https://localhost/.well-known/openid-configuration')
        )->getBody(), true);
        $this->assertContains('refresh_token', $metadata['grant_types_supported']);
        $this->assertContains('openid', $metadata['scopes_supported']);
        $this->assertContains('context:default', $metadata['scopes_supported']);
        $this->assertSame('https://localhost/oauth/userinfo', $metadata['userinfo_endpoint']);
        $this->assertSame('https://localhost/oauth/jwks', $metadata['jwks_uri']);
        $this->assertSame(['HS256'], $metadata['id_token_signing_alg_values_supported']);
    }

    private function assertBearerTokenAuthenticates(string $accessToken): void
    {
        $decryptedToken = $this->tokenService->decodeAccessToken($accessToken, $this->baseContext);

        $this->assertNotNull($decryptedToken);
        $this->assertSame('default', $decryptedToken->getBoundedContextId()->toNative());
        $this->assertSame(
            FakeLogin::verifyAuthentication('user', 'pass')->getId()->toNative(),
            $decryptedToken->getId()->toNative()
        );
        $this->assertFalse($decryptedToken->isExpired());
    }

    #[Test]
    public function invalid_bearer_tokens_do_not_authenticate(): void
    {
        $request = new ServerRequest('GET', 'https://localhost/api', ['Authorization' => 'Bearer garbage']);
        $context = $this->baseContext->withContext(ServerRequestInterface::class, $request)
            ->withContext(ApieDatalayer::class, $this->givenAnInMemoryDataLayer(new BoundedContextId('default')));

        $actual = (new OauthBearerContextBuilder($this->tokenService, new NullLogger()))->process($context);

        $this->assertFalse($actual->hasContext(ContextConstants::AUTHENTICATED_USER));
    }
}
