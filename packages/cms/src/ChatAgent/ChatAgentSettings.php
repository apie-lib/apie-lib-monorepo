<?php
namespace Apie\Cms\ChatAgent;

use SensitiveParameter;

/**
 * Decides if the chat agent is available. The api key is only kept on the server and never exposed to the frontend.
 */
final class ChatAgentSettings
{
    public const ENDPOINT = '/_chat-agent';

    public function __construct(
        private readonly bool $enableMcpServer = false,
        private readonly bool $enableAiInstructor = false,
        #[SensitiveParameter] private readonly ?string $apiKey = null,
        private readonly ?string $baseUrl = null,
        private readonly string $cmsBaseUrl = '/cms',
        private readonly ?string $chatModel = null
    ) {
    }

    public function isEnabled(): bool
    {
        return $this->enableMcpServer
            && $this->enableAiInstructor
            && $this->apiKey !== null
            && !in_array(trim($this->apiKey), ['', 'no-value', 'No key'], true);
    }

    public function getEndpointUrl(): string
    {
        return rtrim($this->cmsBaseUrl, '/') . self::ENDPOINT;
    }

    public function getApiKey(): string
    {
        return $this->apiKey ?? '';
    }

    public function getChatModel(): string
    {
        return $this->chatModel ?: 'gpt-4o-mini';
    }

    public function getChatCompletionsUrl(): string
    {
        $base = rtrim($this->baseUrl ?: 'https://api.openai.com/v1', '/');
        if (!str_ends_with($base, '/v1')) {
            $base .= '/v1';
        }
        return $base . '/chat/completions';
    }
}
