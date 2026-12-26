<?php
namespace Apie\Tests\Cms\ChatAgent;

use Apie\Cms\ChatAgent\ChatAgentRouteDefinitionProvider;
use Apie\Cms\ChatAgent\ChatAgentSettings;
use PHPUnit\Framework\TestCase;

class ChatAgentRouteDefinitionProviderTest extends TestCase
{
    public function test_route_is_under_cms_base_url_when_enabled(): void
    {
        $testItem = new ChatAgentRouteDefinitionProvider(new ChatAgentSettings(true, true, 'key', null, '/cms'));
        $routes = $testItem->getGlobalRoutes();
        $this->assertCount(1, $routes);
        $this->assertSame('/cms/_chat-agent', $routes['cms_chat_agent']->getUrl()->toNative());
    }

    public function test_no_route_when_disabled(): void
    {
        $testItem = new ChatAgentRouteDefinitionProvider(new ChatAgentSettings(true, true, 'no-value'));
        $this->assertCount(0, $testItem->getGlobalRoutes());
    }
}
