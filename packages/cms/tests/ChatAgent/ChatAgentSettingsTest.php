<?php
namespace Apie\Tests\Cms\ChatAgent;

use Apie\Cms\ChatAgent\ChatAgentSettings;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

class ChatAgentSettingsTest extends TestCase
{
    #[DataProvider('enabledProvider')]
    public function test_is_enabled(bool $expected, bool $mcp, bool $ai, ?string $key): void
    {
        $this->assertSame($expected, (new ChatAgentSettings($mcp, $ai, $key))->isEnabled());
    }

    public static function enabledProvider(): iterable
    {
        yield 'all set' => [true, true, true, 'sk-123'];
        yield 'no mcp' => [false, false, true, 'sk-123'];
        yield 'no ai instructor' => [false, true, false, 'sk-123'];
        yield 'no key' => [false, true, true, null];
        yield 'default key' => [false, true, true, 'no-value'];
    }

    public function test_urls(): void
    {
        $testItem = new ChatAgentSettings(true, true, 'key', 'http://ollama:11434', '/cms/');
        $this->assertSame('/cms/_chat-agent', $testItem->getEndpointUrl());
        $this->assertSame('http://ollama:11434/v1/chat/completions', $testItem->getChatCompletionsUrl());
    }
}
