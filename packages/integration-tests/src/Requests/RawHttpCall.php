<?php
namespace Apie\IntegrationTests\Requests;

use Nyholm\Psr7\ServerRequest;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;

/**
 * Plain http request for endpoints that are not apie actions, like the oauth endpoints.
 */
class RawHttpCall implements TestRequestInterface
{
    /**
     * @param array<string, string> $headers
     * @param array<string, mixed> $query
     * @param array<string, mixed>|null $formBody
     * @param string|null $rawBody
     */
    public function __construct(
        private readonly string $method,
        private readonly string $url,
        private readonly array $headers = [],
        private readonly array $query = [],
        private readonly ?array $formBody = null,
        private readonly ?string $rawBody = null
    ) {
    }

    public function getRequest(): ServerRequestInterface
    {
        $url = $this->url . ($this->query ? '?' . http_build_query($this->query) : '');
        $headers = $this->headers;
        $body = $this->rawBody;
        if ($this->formBody !== null) {
            $headers['content-type'] = 'application/x-www-form-urlencoded';
            $body = http_build_query($this->formBody);
        }
        $request = new ServerRequest($this->method, $url, $headers, $body);
        return $this->formBody === null ? $request : $request->withParsedBody($this->formBody);
    }

    public function verifyValidResponse(ResponseInterface $response): void
    {
    }

    public function shouldDoRequestValidation(): bool
    {
        return false;
    }

    public function shouldDoResponseValidation(): bool
    {
        return false;
    }
}
