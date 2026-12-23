<?php
namespace Apie\Tests\OauthServer\OpenApi;

use Apie\Common\ActionDefinitionProvider;
use Apie\Fixtures\BoundedContextFactory;
use Apie\OauthServer\Login\LoginMethodProvider;
use Apie\OauthServer\OpenApi\AddOauthToOpenApiSubscriber;
use Apie\RestApi\Events\OpenApiSchemaGeneratedEvent;
use Apie\Serializer\Serializer;
use cebe\openapi\spec\OpenApi;
use cebe\openapi\Writer;
use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;
use Symfony\Component\DependencyInjection\ServiceLocator;

class AddOauthToOpenApiSubscriberTest extends TestCase
{
    private function createEvent(): OpenApiSchemaGeneratedEvent
    {
        return new OpenApiSchemaGeneratedEvent(
            new OpenApi(['openapi' => '3.0.2', 'info' => ['title' => 'test', 'version' => '1'], 'paths' => []]),
            BoundedContextFactory::createExample()
        );
    }

    #[Test]
    public function it_adds_oauth2_flows(): void
    {
        $event = $this->createEvent();
        (new AddOauthToOpenApiSubscriber('/oauth/'))->onOpenApiSchemaGenerated($event);
        $spec = json_decode(Writer::writeToJson($event->openApi), true);
        $flows = $spec['components']['securitySchemes']['OAuth2']['flows'];
        $id = $event->boundedContext->getId()->toNative();
        $this->assertSame('/' . $id . '/oauth/authorize', $flows['authorizationCode']['authorizationUrl']);
        $this->assertSame('/' . $id . '/oauth/token', $flows['authorizationCode']['tokenUrl']);
        $this->assertSame('/' . $id . '/oauth/token', $flows['password']['tokenUrl']);
        $this->assertContains(['OAuth2' => []], $spec['security']);
    }

    #[Test]
    public function it_can_be_disabled(): void
    {
        $event = $this->createEvent();
        (new AddOauthToOpenApiSubscriber('/oauth', false))->onOpenApiSchemaGenerated($event);
        $this->assertArrayNotHasKey('OAuth2', $event->openApi->components->securitySchemes ?? []);
    }

    #[Test]
    public function it_links_to_the_general_urls_if_the_bounded_context_has_no_login_methods(): void
    {
        $hashmap = BoundedContextFactory::createHashmapWithMultipleContexts();
        $event = new OpenApiSchemaGeneratedEvent(
            new OpenApi(['openapi' => '3.0.2', 'info' => ['title' => 'test', 'version' => '1'], 'paths' => []]),
            $hashmap['other']
        );
        $provider = new LoginMethodProvider(
            $hashmap,
            new ActionDefinitionProvider(new ServiceLocator([])),
            Serializer::create()
        );
        (new AddOauthToOpenApiSubscriber('/oauth', true, $provider))->onOpenApiSchemaGenerated($event);
        $spec = json_decode(Writer::writeToJson($event->openApi), true);
        $this->assertSame('/oauth/token', $spec['components']['securitySchemes']['OAuth2']['flows']['password']['tokenUrl']);

        $event = $this->createEvent();
        (new AddOauthToOpenApiSubscriber('/oauth', true, $provider))->onOpenApiSchemaGenerated($event);
        $spec = json_decode(Writer::writeToJson($event->openApi), true);
        $this->assertSame('/default/oauth/token', $spec['components']['securitySchemes']['OAuth2']['flows']['password']['tokenUrl']);
    }
}
