<?php
namespace Apie\OauthServer\Http;

use Psr\Http\Message\ServerRequestInterface;

final class RequestInput
{
    private function __construct()
    {
    }

    /**
     * Returns the form or json body as array.
     *
     * @return array<string, mixed>
     */
    public static function body(ServerRequestInterface $request): array
    {
        $parsed = $request->getParsedBody();
        if (is_array($parsed)) {
            return $parsed;
        }
        $body = $request->getBody();
        if ($body->isSeekable()) {
            $body->rewind();
        }
        $contents = (string) $body;
        if ($contents === '') {
            return [];
        }
        if (str_contains($request->getHeaderLine('Content-Type'), 'json')) {
            $decoded = json_decode($contents, true);
            return is_array($decoded) ? $decoded : [];
        }
        parse_str($contents, $result);
        return $result;
    }

    /**
     * Returns a request parameter as string or null if missing or not a string.
     *
     * @param array<string, mixed> $parameters
     */
    public static function string(array $parameters, string $key): ?string
    {
        $value = $parameters[$key] ?? null;
        return is_string($value) && $value !== '' ? $value : null;
    }
}
