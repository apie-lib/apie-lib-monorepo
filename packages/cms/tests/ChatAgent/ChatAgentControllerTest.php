<?php
namespace Apie\Tests\Cms\ChatAgent;

use Apie\Cms\ChatAgent\ChatAgentController;
use Apie\Cms\ChatAgent\ChatAgentSettings;
use Apie\Common\Actions\CreateObjectAction;
use Apie\Common\Actions\GetListAction;
use Apie\Common\ContextBuilderFactory;
use Apie\Core\BoundedContext\BoundedContextHashmapFactory;
use Apie\Fixtures\BoundedContextFactory;
use Apie\Serializer\DecoderHashmap;
use Apie\Core\ContextBuilders\ContextBuilderFactory as ContextBuildersContextBuilderFactory;
use Apie\McpServer\Tool\ToolFactory;
use Apie\McpServer\Tool\ToolRunner;
use Mcp\Types\CallToolResult;
use Mcp\Types\ListToolsResult;
use Mcp\Types\TextContent;
use Mcp\Types\Tool;
use Mcp\Types\ToolInputSchema;
use Nyholm\Psr7\ServerRequest;
use Nyholm\Psr7\Stream;
use PHPUnit\Framework\TestCase;
use ReflectionMethod;
use Symfony\Component\HttpClient\MockHttpClient;
use Symfony\Component\HttpClient\Response\MockResponse;

class ChatAgentControllerTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        if (!class_exists(\Mcp\Types\Tool::class)) {
            $this->markTestSkipped('MCP is not installed');
        }
    }

    private function createContextBuilderFactory(): ContextBuildersContextBuilderFactory
    {
        return ContextBuilderFactory::create(
            BoundedContextFactory::createHashmapWithMultipleContexts(),
            DecoderHashmap::create(),
        );
    }

    public function test_empty_properties_are_json_objects_for_the_ai_provider(): void
    {
        $testItem = new ChatAgentController(
            new ChatAgentSettings(),
            $this->createContextBuilderFactory(),
        );
        $method = new ReflectionMethod($testItem, 'normalizeSchema');
        $schema = $method->invoke($testItem, [
            'type' => 'object',
            'properties' => ['nested' => ['type' => 'object', 'properties' => []]],
        ]);
        $this->assertSame(
            '{"type":"object","properties":{"nested":{"type":"object","properties":{}}}}',
            json_encode($schema)
        );
        $this->assertSame('{"type":"object","properties":{}}', json_encode($method->invoke($testItem, [])));
    }

    public function test_page_is_described_as_prompt_hint(): void
    {
        $testItem = new ChatAgentController(
            new ChatAgentSettings(),
            $this->createContextBuilderFactory()
        );
        $method = new ReflectionMethod($testItem, 'describePage');
        $description = $method->invoke($testItem, ['url' => "types/resource/Foo/1", 'title' => "Foo\n\n1"]);
        $this->assertStringStartsWith(' The user is currently viewing the CMS page "types/resource/Foo/1" with title "Foo 1".', $description);
        $this->assertStringContainsString('<bounded context>/resource/<resource name>/<resource id>', $description);
        $this->assertStringContainsString('"Foo" resource with id "1"', $description);
        $this->assertStringContainsString('"Foo" resource with id "abc-1"', $method->invoke($testItem, ['url' => 'types/resource/edit/Foo/abc-1']));
        $this->assertStringNotContainsString('with id', $method->invoke($testItem, ['url' => 'types/resource/Foo']));
        $this->assertSame('', $method->invoke($testItem, ['title' => 'no url']));
        $this->assertSame('', $method->invoke($testItem, 'garbage'));
    }

    public function test_only_tools_that_match_the_conversation_are_offered(): void
    {
        $tools = [];
        foreach (['company', 'order', 'invoice', 'product', 'user', 'invoice-line', 'customer', 'shipment', 'warehouse', 'category'] as $resource) {
            foreach (['all', 'get', 'create', 'modify'] as $action) {
                $tools[] = new Tool($action . '-object-' . $resource, new ToolInputSchema(), 'Does ' . $action . ' on a ' . $resource);
            }
        }
        $testItem = new ChatAgentController(
            new ChatAgentSettings(),
            $this->createContextBuilderFactory()
        );
        $method = new ReflectionMethod($testItem, 'selectTools');
        $selected = $method->invoke($testItem, $tools, [
            ['role' => 'user', 'content' => 'hello'],
            ['role' => 'assistant', 'content' => 'Hi!'],
            ['role' => 'user', 'content' => 'Can you make an admin user?'],
        ]);
        $this->assertCount(8, $selected);
        $this->assertSame('create-object-user', $selected[0]->name);
        $few = array_slice($tools, 0, 3);
        $this->assertSame($few, $method->invoke($testItem, $few, []));
    }

    public function test_tools_of_the_resource_on_the_current_page_come_first(): void
    {
        $tools = [];
        foreach (['Company', 'Order', 'Invoice', 'Product', 'User', 'Customer', 'Shipment', 'Warehouse', 'Category', 'Tag'] as $resource) {
            foreach (['all', 'get', 'create', 'modify'] as $action) {
                $tool = new Tool($action . '-object-' . strtolower($resource), new ToolInputSchema(), 'Does ' . $action . ' on a ' . strtolower($resource));
                $tool->_meta = ['x-fields' => ['resourceName' => 'App\\Example\\Resources\\' . $resource]];
                $tools[] = $tool;
            }
        }
        $testItem = new ChatAgentController(
            new ChatAgentSettings(),
            $this->createContextBuilderFactory()
        );
        $method = new ReflectionMethod($testItem, 'selectTools');
        $selected = $method->invoke($testItem, $tools, [['role' => 'user', 'content' => 'create something new']], 'types/resource/edit/Warehouse/1');
        $this->assertSame(
            ['create-object-warehouse', 'all-object-warehouse', 'get-object-warehouse', 'modify-object-warehouse'],
            array_map(fn (Tool $tool) => $tool->name, array_slice($selected, 0, 4))
        );
        $withoutPage = $method->invoke($testItem, $tools, [['role' => 'user', 'content' => 'create something new']]);
        $this->assertNotSame('create-object-warehouse', $withoutPage[0]->name);
    }

    /**
     * @return iterable<string, array{class-string, bool}>
     */
    public static function toolDefinitions(): iterable
    {
        yield 'create changes data' => [CreateObjectAction::class, true];
        yield 'reading a list does not change data' => [GetListAction::class, false];
    }

    #[\PHPUnit\Framework\Attributes\DataProvider('toolDefinitions')]
    public function test_response_tells_if_a_tool_changed_data(string $definition, bool $expectedRefresh): void
    {
        $tool = new Tool('my-tool', new ToolInputSchema(), 'A tool');
        $tool->_meta = ['x-definition' => $definition];
        $toolFactory = $this->createMock(ToolFactory::class);
        $toolFactory->method('createList')->willReturn(new ListToolsResult([$tool]));
        $toolRunner = $this->createMock(ToolRunner::class);
        $toolRunner->method('run')->willReturn(new CallToolResult([new TextContent('{"id":"1"}')]));
        $httpClient = new MockHttpClient([
            new MockResponse(json_encode(['choices' => [['message' => ['role' => 'assistant', 'content' => null, 'tool_calls' => [
                ['id' => 'call_1', 'type' => 'function', 'function' => ['name' => 'my-tool', 'arguments' => '{}']],
            ]]]]])),
            new MockResponse(json_encode(['choices' => [['message' => ['role' => 'assistant', 'content' => 'Done']]]])),
        ]);
        $testItem = new ChatAgentController(
            new ChatAgentSettings(true, true, 'secret', 'http://ai.example'),
            $this->createContextBuilderFactory(),
            $toolFactory,
            $toolRunner,
            null,
            $httpClient
        );
        $request = (new ServerRequest('POST', '/cms/_chat-agent', ['Content-Type' => 'application/json']))
            ->withBody(Stream::create(json_encode(['messages' => [['role' => 'user', 'content' => 'do it']]])));

        $response = $testItem($request);
        $this->assertSame(['reply' => 'Done', 'refresh' => $expectedRefresh], json_decode((string) $response->getBody(), true));
    }

    /**
     * @param array<int, array<string, mixed>> $aiMessages
     * @return array{0: array<string, mixed>, 1: array<int, array<string, mixed>>}
     */
    private function chatWithFailingTool(array $aiMessages): array
    {
        $tool = new Tool('get-customer', new ToolInputSchema(), 'Gets a customer');
        $tool->_meta = ['x-definition' => CreateObjectAction::class];
        $toolFactory = $this->createMock(ToolFactory::class);
        $toolFactory->method('createList')->willReturn(new ListToolsResult([$tool]));
        $toolRunner = $this->createMock(ToolRunner::class);
        $toolRunner->method('run')->willReturn(new CallToolResult([new TextContent(json_encode([
            'status' => 'error',
            'message' => 'Value "123" is not valid for value object of type: Uuid',
            'trace' => '#0 secret.php(1)',
        ]))], true));
        $sent = [];
        $responses = array_map(fn (array $message) => new MockResponse(json_encode(['choices' => [['message' => $message]]])), $aiMessages);
        $httpClient = new MockHttpClient(function (string $method, string $url, array $options) use (&$sent, &$responses) {
            $sent[] = json_decode($options['body'], true);

            return array_shift($responses);
        });
        $testItem = new ChatAgentController(
            new ChatAgentSettings(true, true, 'secret', 'http://ai.example'),
            $this->createContextBuilderFactory(),
            $toolFactory,
            $toolRunner,
            null,
            $httpClient
        );
        $request = (new ServerRequest('POST', '/cms/_chat-agent', ['Content-Type' => 'application/json']))
            ->withBody(Stream::create(json_encode(['messages' => [['role' => 'user', 'content' => 'show customer 123']]])));

        return [json_decode((string) $testItem($request)->getBody(), true), $sent];
    }

    private static function toolCall(string $id): array
    {
        return ['role' => 'assistant', 'content' => null, 'tool_calls' => [
            ['id' => $id, 'type' => 'function', 'function' => ['name' => 'get-customer', 'arguments' => '{"id":"123"}']],
        ]];
    }

    public function test_model_gets_the_error_of_a_failed_tool_and_can_explain_it(): void
    {
        [$response, $sent] = $this->chatWithFailingTool([
            self::toolCall('call_1'),
            ['role' => 'assistant', 'content' => 'That id is not a valid uuid.'],
        ]);
        $this->assertSame(['reply' => 'That id is not a valid uuid.', 'refresh' => false], $response);
        $this->assertCount(2, $sent);
        $toolMessage = end($sent[1]['messages']);
        $this->assertSame('tool', $toolMessage['role']);
        $this->assertStringContainsString('is not valid for value object of type: Uuid', $toolMessage['content']);
        $this->assertStringContainsString('Do not repeat', $toolMessage['content']);
        $this->assertStringNotContainsString('secret.php', $toolMessage['content']);
    }

    public function test_user_gets_the_error_if_the_model_keeps_failing_or_stays_silent(): void
    {
        [$response, $sent] = $this->chatWithFailingTool([self::toolCall('call_1'), self::toolCall('call_2'), ['role' => 'assistant', 'content' => 'never reached']]);
        $this->assertSame('I could not do that: Value "123" is not valid for value object of type: Uuid.', $response['reply']);
        $this->assertCount(2, $sent);

        [$response] = $this->chatWithFailingTool([self::toolCall('call_1'), ['role' => 'assistant', 'content' => '']]);
        $this->assertSame('I could not do that: Value "123" is not valid for value object of type: Uuid.', $response['reply']);
    }

    public function test_schema_is_compacted_but_keeps_fields_named_like_keywords(): void
    {
        $testItem = new ChatAgentController(
            new ChatAgentSettings(),
            $this->createContextBuilderFactory()
        );
        $method = new ReflectionMethod($testItem, 'compactSchema');
        $this->assertSame(
            ['type' => 'object', 'properties' => ['pattern' => ['type' => 'string', 'description' => 'A pattern'], 'name' => ['type' => 'string']]],
            $method->invoke($testItem, ['type' => 'object', 'properties' => [
                'pattern' => ['type' => 'string', 'pattern' => '^a+$', 'description' => 'A pattern'],
                'name' => ['type' => 'string', 'format' => 'name', 'nullable' => true],
            ]])
        );
    }
}
