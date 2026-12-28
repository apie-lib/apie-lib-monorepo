<?php
namespace Apie\Cms\ChatAgent;

use Apie\Common\Actions\GetItemAction;
use Apie\Common\Actions\GetListAction;
use Apie\Core\ContextBuilders\ContextBuilderFactory;
use Apie\Core\ContextConstants;
use Apie\McpServer\Tool\ToolFactory;
use Apie\McpServer\Tool\ToolRunner;
use Mcp\Types\TextContent;
use Mcp\Types\Tool;
use Nyholm\Psr7\Response;
use Nyholm\Psr7\Stream;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use Psr\Log\LoggerInterface;
use Symfony\Component\HttpClient\HttpClient;
use Symfony\Contracts\HttpClient\HttpClientInterface;
use Throwable;

/**
 * Proxies chat messages of the CMS chat agent to the configured AI provider and lets it call the MCP tools
 * with the permissions of the current user. The api key never leaves the server.
 */
class ChatAgentController
{
    private const MAX_TOOL_ROUNDS = 5;
    private const MAX_MESSAGES = 40;
    private const MAX_MESSAGE_LENGTH = 8000;
    // an application can have a lot of tools (easily more than 80). Sending all of them overflows the context window of
    // most models, so only the tools that match the conversation are offered.
    private const MAX_FAILED_ROUNDS = 2;
    private const MAX_TOOLS = 8;
    private const PAGE_RESOURCE_BONUS = 1000;
    private const SYNONYMS = [
        'make' => ['create'], 'add' => ['create'], 'new' => ['create'], 'register' => ['create'],
        'delete' => ['remove'], 'update' => ['modify'], 'edit' => ['modify'], 'change' => ['modify'],
        'show' => ['get', 'all'], 'find' => ['all', 'get'], 'list' => ['all'], 'search' => ['all'], 'view' => ['get'],
    ];
    private const SYSTEM_PROMPT = 'You are an assistant embedded in a CMS. The functions you can call are the MCP tools of this application: they read and change its data. '
        . 'When the user asks for data, to run an action or to make an MCP call, call the most suitable function instead of refusing. '
        . 'If a function returns an error, tell the user what went wrong: for example that the id is invalid or that the resource does not exist. Never make up data and do not repeat a failed call with the same arguments. '
        . 'If you are unsure which function fits, tell the user what you can do. Answer concisely.';

    public function __construct(
        private readonly ChatAgentSettings $settings,
        private readonly ContextBuilderFactory $contextBuilder,
        private readonly ?ToolFactory $toolFactory = null,
        private readonly ?ToolRunner $toolRunner = null,
        private readonly ?LoggerInterface $logger = null,
        private readonly ?HttpClientInterface $httpClient = null,
    ) {
    }

    public function __invoke(ServerRequestInterface $request): ResponseInterface
    {
        if (!$this->settings->isEnabled() || !$this->toolFactory || !$this->toolRunner) {
            return $this->json(['error' => 'Chat agent is not enabled.'], 404);
        }
        $context = $this->contextBuilder->createFromRequest(
            $request,
            [
                ChatAgentSettings::class => $this->settings,
                ContextConstants::MCP_SERVER => true,
                ContextConstants::CMS => true,
            ]
        );
        $body = $context->getContext(ContextConstants::RAW_CONTENTS, false);
        if (!is_array($body)) {
            return $this->json(['error' => 'Expected application/json.'], 415);
        }
        
        $messages = $this->sanitizeMessages($body['messages'] ?? null);
        if ($messages === []) {
            return $this->json(['error' => 'No messages given.'], 400);
        }

        try {
            $changed = false;
            $reply = $this->chat($messages, $request, $this->describePage($body['page'] ?? null), $this->pageUrl($body['page'] ?? null), $changed);

            // refresh tells the browser that data could be changed, so the contents of the current page are outdated.
            return $this->json(['reply' => $reply, 'refresh' => $changed]);
        } catch (Throwable $error) {
            $this->logger?->error('Chat agent failed: ' . $error->getMessage(), ['exception' => $error]);
            return $this->json(['error' => 'The chat agent could not answer right now.'], 502);
        }
    }

    /**
     * @return array<int, array{role: string, content: string}>
     */
    private function sanitizeMessages(mixed $input): array
    {
        if (!is_array($input)) {
            return [];
        }
        $messages = [];
        foreach (array_slice($input, -self::MAX_MESSAGES) as $message) {
            if (!is_array($message)
                || !in_array($message['role'] ?? null, ['user', 'assistant'], true)
                || !is_string($message['content'] ?? null)) {
                continue;
            }
            $messages[] = [
                'role' => $message['role'],
                'content' => mb_substr($message['content'], 0, self::MAX_MESSAGE_LENGTH),
            ];
        }
        return $messages;
    }

    private function pageUrl(mixed $page): string
    {
        return is_array($page) && is_string($page['url'] ?? null) ? mb_substr($page['url'], 0, 300) : '';
    }

    /**
     * The page comes from the browser, so it is only used as a hint in the prompt: length limited and without control characters.
     */
    private function describePage(mixed $page): string
    {
        if (!is_array($page) || !is_string($page['url'] ?? null)) {
            return '';
        }
        $clean = static fn (string $value, int $max): string => mb_substr(trim(preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $value) ?? ''), 0, $max);
        $url = $clean($page['url'], 300);
        $title = is_string($page['title'] ?? null) ? $clean($page['title'], 200) : '';
        $description = sprintf(' The user is currently viewing the CMS page "%s"%s.', $url, $title === '' ? '' : sprintf(' with title "%s"', $title))
            . ' CMS urls look like "<bounded context>/resource/<resource name>/<resource id>"; edit, delete or action can follow "resource", for example "<bounded context>/resource/edit/<resource name>/<resource id>".';
        if (preg_match('#(?:^|/)resource/(?:(?:edit|delete|action)/)?([A-Za-z0-9_]+)/([^/?\#]+)#', $url, $matches)) {
            $description .= sprintf(' This page is about the "%s" resource with id "%s": when the user says "this", "it" or "here", use that resource and id as the arguments of the functions.', $matches[1], $matches[2]);
        }

        return $description;
    }

    /**
     * @param array<int, array<string, mixed>> $messages
     */
    private function chat(array $messages, ServerRequestInterface $request, string $pageContext = '', string $pageUrl = '', bool &$changed = false): string
    {
        $tools = [];
        $functions = [];
        foreach ($this->selectTools($this->toolFactory->createList()->tools, $messages, $pageUrl) as $tool) {
            $name = substr(preg_replace('/[^a-zA-Z0-9_-]/', '_', $tool->name), 0, 64);
            $tools[$name] = $tool;
            $functions[] = [
                'type' => 'function',
                'function' => [
                    'name' => $name,
                    'description' => $tool->description ?? '',
                    'parameters' => $this->normalizeSchema($this->compactSchema(json_decode(json_encode($tool->inputSchema), true) ?: [])),
                ],
            ];
        }
        array_unshift($messages, ['role' => 'system', 'content' => self::SYSTEM_PROMPT . $pageContext]);

        $lastToolResult = null;
        $lastError = null;
        $failedRounds = 0;
        for ($round = 0; $round < self::MAX_TOOL_ROUNDS; $round++) {
            $payload = ['model' => $this->settings->getChatModel(), 'messages' => $messages];
            if ($functions) {
                $payload['tools'] = $functions;
            }
            $response = ($this->httpClient ?? HttpClient::create())->request('POST', $this->settings->getChatCompletionsUrl(), [
                'headers' => ['Authorization' => 'Bearer ' . $this->settings->getApiKey()],
                'json' => $payload,
            ])->toArray();
            $message = $response['choices'][0]['message'] ?? [];
            if (empty($message['tool_calls'])) {
                $answer = trim((string) ($message['content'] ?? ''));
                if ($answer !== '') {
                    return $answer;
                }
                // small models sometimes stay silent after a tool failed. The user should still know what happened.
                return $lastError !== null ? $this->errorReply($lastError) : ($lastToolResult ?? 'I did not get an answer, please rephrase your question.');
            }
            $messages[] = $message;
            $allFailed = true;
            foreach ($message['tool_calls'] as $toolCall) {
                $error = null;
                $lastToolResult = $this->runTool($tools, $toolCall['function'] ?? [], $request, $error);
                $calledTool = $tools[$toolCall['function']['name'] ?? ''] ?? null;
                if ($error === null) {
                    $allFailed = false;
                    $lastError = null;
                    if ($calledTool && !$this->isReadOnly($calledTool)) {
                        $changed = true;
                    }
                } else {
                    $lastError = $error;
                }
                $messages[] = [
                    'role' => 'tool',
                    'tool_call_id' => $toolCall['id'] ?? ('call_' . $round),
                    'content' => $lastToolResult,
                ];
            }
            $failedRounds = $allFailed ? $failedRounds + 1 : 0;
            // a model that fails twice in a row will probably repeat the same mistake: tell the user what went wrong instead.
            if ($failedRounds >= self::MAX_FAILED_ROUNDS) {
                return $this->errorReply($lastError ?? 'unknown error');
            }
        }

        return $lastError !== null ? $this->errorReply($lastError) : 'I could not finish this request within the allowed number of steps.';
    }

    private function errorReply(string $error): string
    {
        return 'I could not do that: ' . rtrim($error, '.') . '.';
    }

    /**
     * Picks the tools that fit the user messages best, by comparing the words of the user with the name and description of a tool.
     *
     * Tools of the resource of the current page (for example Company on /resource/edit/Company/1) always come first.
     * The url is only used for ranking and the tools can only be run with the permissions of the user anyway.
     *
     * @param array<int, Tool> $tools
     * @param array<int, array<string, mixed>> $messages
     * @return array<int, Tool>
     */
    private function selectTools(array $tools, array $messages, string $pageUrl = ''): array
    {
        if (count($tools) <= self::MAX_TOOLS) {
            return $tools;
        }
        $weights = [];
        $userMessages = array_values(array_filter($messages, static fn (array $message) => ($message['role'] ?? null) === 'user'));
        foreach ($userMessages as $index => $message) {
            // the last message counts the most.
            $weight = $index === count($userMessages) - 1 ? 3 : 1;
            foreach ($this->words((string) $message['content']) as $word) {
                $weights[$word] = max($weights[$word] ?? 0, $weight);
                foreach (self::SYNONYMS[$word] ?? [] as $synonym) {
                    $weights[$synonym] = max($weights[$synonym] ?? 0, $weight);
                }
            }
        }

        $pageSegments = array_filter(explode('/', $pageUrl));
        $scores = [];
        foreach ($tools as $index => $tool) {
            $score = 0;
            foreach ($this->words($tool->name) as $word) {
                $score += 3 * ($weights[$word] ?? 0);
            }
            foreach ($this->words($tool->description ?? '') as $word) {
                $score += $weights[$word] ?? 0;
            }
            $scores[$index] = $score + (in_array($this->resourceShortName($tool), $pageSegments, true) ? self::PAGE_RESOURCE_BONUS : 0);
        }
        // stable sort: tools with the same score stay in the original order.
        uksort($scores, static fn (int $a, int $b) => ($scores[$b] <=> $scores[$a]) ?: ($a <=> $b));

        return array_map(static fn (int $index) => $tools[$index], array_slice(array_keys($scores), 0, self::MAX_TOOLS));
    }

    private function isReadOnly(Tool $tool): bool
    {
        $definition = ((array) ($tool->_meta ?? []))['x-definition'] ?? null;

        return in_array($definition, [GetItemAction::class, GetListAction::class], true);
    }

    private function resourceShortName(Tool $tool): ?string
    {
        $resourceName = ((array) ($tool->_meta ?? []))['x-fields']['resourceName'] ?? null;

        return is_string($resourceName) ? substr(strrchr('\\' . $resourceName, '\\'), 1) : null;
    }

    /**
     * @return array<int, string>
     */
    private function words(string $text): array
    {
        // also splits camelCase and kebab-case. Short words and common words are no good indicators.
        $text = preg_replace('/(?<=[a-z])(?=[A-Z])/', ' ', $text) ?? $text;
        preg_match_all('/[a-z0-9]{3,}/', strtolower($text), $matches);

        // naive plural handling is enough: both sides are normalized the same way.
        $words = array_map(
            static fn (string $word) => preg_replace(['/ies$/', '/(?<!s)s$/'], ['y', ''], $word),
            $matches[0]
        );

        return array_values(array_diff(array_unique($words), ['the', 'and', 'for', 'with', 'that', 'this', 'object', 'resource', 'instance', 'can', 'you']));
    }

    /**
     * Regular expressions and formats cost a lot of tokens for the model and do not help it to call a function.
     * The tool runner still validates the arguments.
     *
     * @param array<string, mixed> $schema
     * @return array<string, mixed>
     */
    private function compactSchema(array $schema): array
    {
        foreach ($schema as $key => $value) {
            if (in_array($key, ['pattern', 'format', 'nullable', 'example', 'minLength', 'maxLength'], true)) {
                unset($schema[$key]);
            } elseif ($key === 'properties' && is_array($value)) {
                // the keys of properties are field names, they should never be removed.
                $schema[$key] = array_map(fn (mixed $property) => is_array($property) ? $this->compactSchema($property) : $property, $value);
            } elseif (is_array($value)) {
                $schema[$key] = $this->compactSchema($value);
            }
        }

        return $schema;
    }

    /**
     * Empty PHP arrays are serialized as json lists, but json schema requires objects for properties.
     * Providers like Ollama reject the request otherwise.
     *
     * @param array<string, mixed> $schema
     * @return array<string, mixed>
     */
    private function normalizeSchema(array $schema): array
    {
        $schema['type'] ??= 'object';
        $normalize = function (mixed $value, ?string $key = null) use (&$normalize): mixed {
            if (!is_array($value)) {
                return $value;
            }
            if ($value === [] && in_array($key, ['properties', 'patternProperties', '$defs', 'definitions'], true)) {
                return new \stdClass();
            }
            foreach ($value as $childKey => $childValue) {
                $value[$childKey] = $normalize($childValue, is_string($childKey) ? $childKey : null);
            }
            return $value;
        };

        $schema = $normalize($schema);
        $schema['properties'] ??= new \stdClass();

        return $schema;
    }

    /**
     * @param array<string, Tool> $tools
     * @param array<string, mixed> $call
     * @param string|null $error set to the error message if the tool failed, null if it succeeded.
     */
    private function runTool(array $tools, array $call, ServerRequestInterface $request, ?string &$error): string
    {
        $error = null;
        $tool = $tools[$call['name'] ?? ''] ?? null;
        if (!$tool) {
            return $this->errorResult($error, 'Unknown function ' . mb_substr((string) ($call['name'] ?? ''), 0, 100));
        }
        $arguments = $call['arguments'] ?? '{}';
        $arguments = is_string($arguments) ? json_decode($arguments, true) : $arguments;
        try {
            $result = $this->toolRunner->run($tool, is_array($arguments) ? $arguments : [], $request);
        } catch (Throwable $throwable) {
            $this->logger?->error('Chat agent tool failed: ' . $throwable->getMessage(), ['exception' => $throwable]);
            return $this->errorResult($error, 'The function failed unexpectedly');
        }
        $text = '';
        foreach ($result->content as $content) {
            if ($content instanceof TextContent) {
                $text .= $content->text;
            }
        }
        if (!$result->isError) {
            return $text;
        }
        // never hand stack traces of failed tools to the AI provider or the user.
        $decoded = json_decode($text, true);
        if (is_array($decoded)) {
            $message = is_string($decoded['message'] ?? null) ? $decoded['message'] : json_encode($decoded['errors'] ?? $decoded['error'] ?? $decoded);
        } else {
            $message = is_string($decoded) ? $decoded : $text;
        }

        return $this->errorResult($error, mb_substr(trim($message) ?: 'Tool failed', 0, 500));
    }

    // @phpstan-ignore-next-line parameterByRef.unusedType
    private function errorResult(?string &$error, string $message): string
    {
        $error = $message;

        return json_encode([
            'status' => 'error',
            'message' => $message,
            'hint' => 'The function call failed. Do not repeat it with the same arguments. Explain the error to the user, or retry once with corrected arguments.',
        ]);
    }

    /**
     * @param array<string, mixed> $data
     */
    private function json(array $data, int $status = 200): ResponseInterface
    {
        return new Response(
            $status,
            ['Content-Type' => 'application/json'],
            Stream::create(json_encode($data))
        );
    }
}
