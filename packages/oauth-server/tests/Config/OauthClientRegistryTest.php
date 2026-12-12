<?php
namespace Apie\Tests\OauthServer\Config;

use Apie\OauthServer\Config\OauthClientRegistry;
use Apie\OauthServer\Exceptions\OauthException;
use Nyholm\Psr7\ServerRequest;
use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;

class OauthClientRegistryTest extends TestCase
{
    private function createRegistry(): OauthClientRegistry
    {
        return new OauthClientRegistry([
            'public' => ['redirect_uris' => ['https://example.com/cb']],
            'private' => ['redirect_uris' => [], 'secret' => 's3cret'],
        ]);
    }

    #[Test]
    public function it_only_allows_exact_redirect_uris(): void
    {
        $client = $this->createRegistry()->find('public');
        $this->assertTrue($client->isRedirectUriAllowed('https://example.com/cb'));
        $this->assertFalse($client->isRedirectUriAllowed('https://example.com/cb/other'));
        $this->assertNull($this->createRegistry()->find('unknown'));
    }

    #[Test]
    public function it_checks_secret_of_confidential_clients(): void
    {
        $registry = $this->createRegistry();
        $this->assertSame('public', $registry->authenticate('public', null)->id);
        $this->assertSame('private', $registry->authenticate('private', 's3cret')->id);
        $this->assertNull($registry->authenticate('unknown', null));
        $this->expectException(OauthException::class);
        $registry->authenticate('private', 'wrong');
    }

    #[Test]
    public function the_swagger_client_accepts_the_swagger_redirect_of_the_same_host_only(): void
    {
        $client = (new OauthClientRegistry([], true, '/api'))->find('swagger');
        $request = new ServerRequest('GET', 'http://localhost:82/oauth/authorize');
        $this->assertTrue($client->isRedirectUriAllowed('http://localhost:82/api/example/oauth2-redirect.html', $request));
        $this->assertTrue($client->isRedirectUriAllowed('http://localhost:82/api/other/oauth2-redirect.html', $request));
        $this->assertFalse($client->isRedirectUriAllowed('http://evil.example/api/example/oauth2-redirect.html', $request));
        $this->assertFalse($client->isRedirectUriAllowed('http://localhost:82/api/example/other.html', $request));
        $this->assertFalse($client->isRedirectUriAllowed('http://localhost:82/api/example/oauth2-redirect.html?x=1', $request));
        $this->assertFalse($client->isRedirectUriAllowed('http://localhost:82@evil.example/api/example/oauth2-redirect.html', $request));
        $this->assertFalse($client->isRedirectUriAllowed('http://localhost:82/api/example/oauth2-redirect.html'));
    }

    #[Test]
    public function the_swagger_client_is_optional_and_can_be_overridden(): void
    {
        $this->assertNull((new OauthClientRegistry())->find('swagger'));
        $registry = new OauthClientRegistry(['swagger' => ['redirect_uris' => ['https://a.example/cb']]], true);
        $this->assertFalse($registry->find('swagger')->isRedirectUriAllowed(
            'http://localhost/api/x/oauth2-redirect.html',
            new ServerRequest('GET', 'http://localhost/oauth/authorize')
        ));
    }
}
