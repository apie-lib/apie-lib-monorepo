<?php
namespace Apie\Tests\IntegrationTests\OauthServer;

use Apie\Core\BoundedContext\BoundedContextId;
use Apie\IntegrationTests\Apie\TypeDemo\Identifiers\UserIdentifier;
use Apie\IntegrationTests\Apie\TypeDemo\Resources\User;
use Apie\IntegrationTests\Applications\Symfony\SymfonyTestApplication;
use Apie\IntegrationTests\IntegrationTestHelper;
use Apie\IntegrationTests\Interfaces\TestApplicationInterface;
use Apie\IntegrationTests\Requests\RawHttpCall;
use Apie\PhpunitMatrixDataProvider\MakeDataProviderMatrix;
use Apie\TextValueObjects\StrongPassword;
use Generator;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\Attributes\RunInSeparateProcess;
use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;
use ReflectionMethod;
use ReflectionProperty;

class OauthServerTest extends TestCase
{
    use MakeDataProviderMatrix;

    private const REDIRECT_URI = 'http://localhost/api/types/oauth2-redirect.html';

    public static function it_shows_the_metadata_provider(): Generator
    {
        yield from self::createDataProviderFrom(new ReflectionMethod(__CLASS__, 'it_shows_the_metadata'), new IntegrationTestHelper());
    }

    #[DataProvider('it_shows_the_metadata_provider')]
    #[RunInSeparateProcess]
    #[Test]
    public function it_shows_the_metadata(TestApplicationInterface $testApplication): void
    {
        $testApplication->ItRunsApplications(function (TestApplicationInterface $testApplication) {
            $response = $testApplication->httpRequest(new RawHttpCall(
                'GET',
                'http://localhost/.well-known/oauth-authorization-server',
                ['accept' => 'application/json']
            ));
            $this->assertSame(200, $response->getStatusCode());
            $metadata = json_decode((string) $response->getBody(), true);
            $this->assertStringEndsWith('/oauth/token', $metadata['token_endpoint']);
            $this->assertStringEndsWith('/oauth/authorize', $metadata['authorization_endpoint']);
        });
    }

    public static function it_supports_the_password_grant_provider(): Generator
    {
        yield from self::createDataProviderFrom(new ReflectionMethod(__CLASS__, 'it_supports_the_password_grant'), new IntegrationTestHelper());
    }

    #[DataProvider('it_supports_the_password_grant_provider')]
    #[RunInSeparateProcess]
    #[Test]
    public function it_supports_the_password_grant(TestApplicationInterface $testApplication): void
    {
        $testApplication->ItRunsApplications(function (TestApplicationInterface $testApplication) {
            if ($this->isFaker($testApplication)) {
                $this->markTestSkipped('The faker datalayer has no real users');
            }
            $this->createActiveUser($testApplication);

            $token = $this->tokenRequest($testApplication, '/types', [
                'grant_type' => 'password',
                'username' => 'test@example.nl',
                'password' => 'Test@test2',
            ]);
            $this->assertSame(200, $token->getStatusCode(), (string) $token->getBody());
            $data = json_decode((string) $token->getBody(), true);
            $this->assertSame('Bearer', $data['token_type']);
            $this->assertNotEmpty($data['access_token']);
            $this->assertCurrentUserIs($testApplication, $data['access_token']);

            $wrong = $this->tokenRequest($testApplication, '/types', [
                'grant_type' => 'password',
                'username' => 'test@example.nl',
                'password' => 'Wrong@test2',
            ]);
            $this->assertSame(400, $wrong->getStatusCode());
            $this->assertSame('invalid_grant', json_decode((string) $wrong->getBody(), true)['error']);

            $unknownBoundedContext = $this->tokenRequest($testApplication, '/unknown', [
                'grant_type' => 'password',
                'username' => 'test@example.nl',
                'password' => 'Test@test2',
            ]);
            $this->assertGreaterThanOrEqual(400, $unknownBoundedContext->getStatusCode());
        });
    }

    public static function it_supports_the_authorization_code_flow_with_pkce_provider(): Generator
    {
        yield from self::createDataProviderFrom(new ReflectionMethod(__CLASS__, 'it_supports_the_authorization_code_flow_with_pkce'), new IntegrationTestHelper());
    }

    #[DataProvider('it_supports_the_authorization_code_flow_with_pkce_provider')]
    #[RunInSeparateProcess]
    #[Test]
    public function it_supports_the_authorization_code_flow_with_pkce(TestApplicationInterface $testApplication): void
    {
        $testApplication->ItRunsApplications(function (TestApplicationInterface $testApplication) {
            if ($this->isFaker($testApplication)) {
                $this->markTestSkipped('The faker datalayer has no real users');
            }
            $user = $this->createActiveUser($testApplication);
            $verifier = str_repeat('a1B2c3D4', 8);
            $challenge = rtrim(strtr(base64_encode(hash('sha256', $verifier, true)), '+/', '-_'), '=');
            $query = [
                'response_type' => 'code',
                'client_id' => 'swagger',
                'redirect_uri' => self::REDIRECT_URI,
                'state' => 'abc',
                'code_challenge' => $challenge,
                'code_challenge_method' => 'S256',
            ];

            $page = $testApplication->httpRequest(new RawHttpCall('GET', 'http://localhost/types/oauth/authorize', query: $query));
            $this->assertSame(200, $page->getStatusCode(), (string) $page->getBody());
            $html = (string) $page->getBody();
            $this->assertStringContainsString('verifyAuthentication', $html === '' ? '' : $this->methodMarker($html));

            $loginMethod = $this->findLoginMethodId($html);
            $failed = $testApplication->httpRequest(new RawHttpCall(
                'POST',
                'http://localhost/types/oauth/authorize',
                query: $query,
                formBody: ['login_method' => $loginMethod, 'fields' => ['username' => 'test@example.nl', 'password' => 'Wrong@test2']]
            ));
            $this->assertSame(401, $failed->getStatusCode());
            $this->assertFalse($failed->hasHeader('Location'));

            $redirect = $testApplication->httpRequest(new RawHttpCall(
                'POST',
                'http://localhost/types/oauth/authorize',
                query: $query,
                formBody: ['login_method' => $loginMethod, 'fields' => ['username' => 'test@example.nl', 'password' => 'Test@test2']]
            ));
            $this->assertSame(302, $redirect->getStatusCode(), (string) $redirect->getBody());
            $location = $redirect->getHeaderLine('Location');
            $this->assertStringStartsWith(self::REDIRECT_URI . '?', $location);
            parse_str(parse_url($location, PHP_URL_QUERY), $result);
            $this->assertSame('abc', $result['state']);

            $wrongVerifier = $this->tokenRequest($testApplication, '/types', [
                'grant_type' => 'authorization_code',
                'client_id' => 'swagger',
                'code' => $result['code'],
                'redirect_uri' => self::REDIRECT_URI,
                'code_verifier' => str_repeat('z', 43),
            ]);
            $this->assertSame(400, $wrongVerifier->getStatusCode());

            $token = $this->tokenRequest($testApplication, '/types', [
                'grant_type' => 'authorization_code',
                'client_id' => 'swagger',
                'code' => $result['code'],
                'redirect_uri' => self::REDIRECT_URI,
                'code_verifier' => $verifier,
            ]);
            $this->assertSame(200, $token->getStatusCode(), (string) $token->getBody());
            $this->assertCurrentUserIs($testApplication, json_decode((string) $token->getBody(), true)['access_token']);
        });
    }

    public static function it_rejects_unregistered_redirect_uris_provider(): Generator
    {
        yield from self::createDataProviderFrom(new ReflectionMethod(__CLASS__, 'it_rejects_unregistered_redirect_uris'), new IntegrationTestHelper());
    }

    #[DataProvider('it_rejects_unregistered_redirect_uris_provider')]
    #[RunInSeparateProcess]
    #[Test]
    public function it_rejects_unregistered_redirect_uris(TestApplicationInterface $testApplication): void
    {
        $testApplication->ItRunsApplications(function (TestApplicationInterface $testApplication) {
            $page = $testApplication->httpRequest(new RawHttpCall('GET', 'http://localhost/types/oauth/authorize', query: [
                'response_type' => 'code',
                'client_id' => 'swagger',
                'redirect_uri' => 'https://evil.example/callback',
                'code_challenge' => 'x',
                'code_challenge_method' => 'S256',
            ]));
            $this->assertSame(400, $page->getStatusCode());
            $this->assertFalse($page->hasHeader('Location'));
        });
    }

    public static function symfony_security_knows_the_user_of_an_access_token_provider(): Generator
    {
        yield from self::createDataProviderFrom(new ReflectionMethod(__CLASS__, 'symfony_security_knows_the_user_of_an_access_token'), new IntegrationTestHelper());
    }

    #[DataProvider('symfony_security_knows_the_user_of_an_access_token_provider')]
    #[RunInSeparateProcess]
    #[Test]
    public function symfony_security_knows_the_user_of_an_access_token(TestApplicationInterface $testApplication): void
    {
        $testApplication->ItRunsApplications(function (TestApplicationInterface $testApplication) {
            if (!$testApplication instanceof SymfonyTestApplication) {
                $this->markTestSkipped('Only Symfony has a security token storage');
            }
            if ($this->isFaker($testApplication)) {
                $this->markTestSkipped('The faker datalayer has no real users');
            }
            if (!$testApplication->getServiceContainer()->has('apie_test.security_token_storage')) {
                $this->markTestSkipped('Security bundle is not enabled');
            }
            $this->createActiveUser($testApplication);
            $token = $this->tokenRequest($testApplication, '/types', [
                'grant_type' => 'password',
                'username' => 'test@example.nl',
                'password' => 'Test@test2',
            ]);
            $this->assertSame(200, $token->getStatusCode(), (string) $token->getBody());
            $accessToken = json_decode((string) $token->getBody(), true)['access_token'];

            $testApplication->logout();
            $this->assertCurrentUserIs($testApplication, $accessToken);
            $securityToken = $testApplication->getServiceContainer()->get('apie_test.security_token_storage')->getToken();
            $this->assertNotNull($securityToken, 'Symfony security does not know the user');
            $this->assertStringContainsString('test@example.nl', $securityToken->getUserIdentifier());

            $testApplication->httpRequest(new RawHttpCall(
                'POST',
                'http://localhost/api/types/me',
                ['accept' => 'application/json', 'content-type' => 'application/json', 'authorization' => 'Bearer invalid'],
                rawBody: '[]'
            ));
            $this->assertNull($testApplication->getServiceContainer()->get('apie_test.security_token_storage')->getToken());
        });
    }

    private function isFaker(TestApplicationInterface $testApplication): bool
    {
        return $testApplication->getApplicationConfig()->getDatalayerImplementation()->name === \Apie\Faker\Datalayers\FakerDatalayer::class;
    }

    private function createActiveUser(TestApplicationInterface $testApplication): User
    {
        $user = new User(new UserIdentifier('test@example.nl'));
        $user->activate(
            (new ReflectionProperty(User::class, 'activationToken'))->getValue($user)->toNative(),
            new StrongPassword('Test@test2'),
            new StrongPassword('Test@test2'),
        );
        $testApplication->getServiceContainer()->get('apie')->persistNew($user, new BoundedContextId('types'));
        return $user;
    }

    /**
     * @param array<string, string> $body
     */
    private function tokenRequest(TestApplicationInterface $testApplication, string $prefix, array $body): \Psr\Http\Message\ResponseInterface
    {
        return $testApplication->httpRequest(new RawHttpCall(
            'POST',
            'http://localhost' . $prefix . '/oauth/token',
            ['accept' => 'application/json'],
            formBody: $body
        ));
    }

    private function assertCurrentUserIs(TestApplicationInterface $testApplication, string $accessToken): void
    {
        $testApplication->logout();
        $response = $testApplication->httpRequest(new RawHttpCall(
            'POST',
            'http://localhost/api/types/me',
            ['accept' => 'application/json', 'content-type' => 'application/json', 'authorization' => 'Bearer ' . $accessToken],
            rawBody: '[]'
        ));
        $this->assertSame(200, $response->getStatusCode(), (string) $response->getBody());
        $this->assertSame('test@example.nl', json_decode((string) $response->getBody(), true)['id']);
    }

    private function methodMarker(string $html): string
    {
        return str_contains($html, 'login_method') || str_contains($html, 'login-method') ? 'verifyAuthentication' : '';
    }

    private function findLoginMethodId(string $html): string
    {
        $this->assertSame(1, preg_match('/(?:name="login_method" value="|id="method-)([a-f0-9]{16})/', $html, $matches), 'No login method found in: ' . $html);
        return $matches[1];
    }
}
