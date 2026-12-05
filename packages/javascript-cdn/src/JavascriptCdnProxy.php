<?php
namespace Apie\JavascriptCdn;

use Apie\Core\FileStorage\StoredFile;
use Apie\Core\ValueObjects\Exceptions\InvalidStringForValueObjectException;
use Apie\Core\ValueObjects\Utils;
use Apie\JavascriptCdn\ValueObjects\JavascriptCdnPath;
use Nyholm\Psr7\Response;
use Psr\Cache\CacheItemPoolInterface;
use Psr\Http\Message\ResponseInterface;
use Symfony\Component\HttpClient\HttpClient;
use Symfony\Contracts\HttpClient\HttpClientInterface;

class JavascriptCdnProxy
{
    private const CDN_BASE_URL = 'https://cdn.jsdelivr.net/npm/';

    private const LATEST_TTL = 600;
    private const VERSIONED_TTL = 63072000;

    private const FORWARDED_HEADERS = [
        'cache-control',
        'content-type',
        'etag',
        'expires',
        'last-modified',
    ];

    private readonly HttpClientInterface $httpClient;
    private readonly string $fakePackagesDirectory;

    public function __construct(
        private readonly CacheItemPoolInterface $cache,
        ?HttpClientInterface $httpClient = null,
        ?string $fakePackagesDirectory = null
    ) {
        $this->httpClient = $httpClient ?? HttpClient::create();
        $fakePackagesDirectory ??= __DIR__ . '/../apie-cdn';
        $this->fakePackagesDirectory = $fakePackagesDirectory;
    }

    public function getResponse(JavascriptCdnPath $packagePath): ResponseInterface
    {
        $fakePackage = $this->readFakePackage($packagePath);
        if ($fakePackage instanceof StoredFile) {
            return new Response(200, [
                'Content-Type' => $this->guessMimeType($packagePath) ?? $fakePackage->getServerMimeType(),
                'Cache-Control' => 'no-cache',
                'X-Content-Type-Options' => 'nosniff',
            ], $fakePackage->getStream());
        }

        if (
            $this->resolveFakeVersion($packagePath) !== null
            || is_dir($this->fakePackagesDirectory . DIRECTORY_SEPARATOR . $packagePath->getPackageName())
        ) {
            return new Response(404, ['Content-Type' => 'text/plain', 'X-Content-Type-Options' => 'nosniff'], 'File not found.');
        }

        $cacheItem = $this->cache->getItem('apie_javascript_cdn.' . hash('sha256', $packagePath->toNative()));
        if ($cacheItem->isHit()) {
            $cachedResponse = $cacheItem->get();
            if ($this->isCachedResponse($cachedResponse)) {
                return $this->createResponse(
                    $cachedResponse['status'],
                    $cachedResponse['headers'],
                    $cachedResponse['body']
                );
            }
        }

        $cdnResponse = $this->httpClient->request('GET', self::CDN_BASE_URL . $packagePath, [
            'max_redirects' => 0,
            'timeout' => 30,
        ]);
        $headers = [];
        foreach (self::FORWARDED_HEADERS as $header) {
            $values = $cdnResponse->getHeaders(false)[$header] ?? [];
            if ($values !== []) {
                $headers[$header] = $values;
            }
        }
        $headers['X-Content-Type-Options'] = 'nosniff';
        $status = $cdnResponse->getStatusCode();
        $body = $cdnResponse->getContent(false);

        $isRedirect = in_array($status, [301, 302, 307, 308], true);
        if ($isRedirect) {
            $location = $this->rewriteRedirectLocation($cdnResponse->getHeaders(false)['location'][0] ?? null);
            if ($location === null) {
                return new Response(502, ['Content-Type' => 'text/plain'], 'Invalid redirect from the CDN.');
            }
            $headers = ['Location' => $location, 'X-Content-Type-Options' => 'nosniff'];
            $body = '';
        }

        if ($isRedirect || ($status >= 200 && $status < 300)) {
            if (!$packagePath->isLatestVersion()) {
                // versioned assets never change: let the browser use its own cache without revalidating
                unset($headers['expires'], $headers['Expires']);
                $headers['Cache-Control'] = 'public, max-age=' . self::VERSIONED_TTL . ', immutable';
            }
            $cacheItem->expiresAfter($packagePath->isLatestVersion() ? self::LATEST_TTL : self::VERSIONED_TTL);
            $cacheItem->set([
                'status' => $status,
                'headers' => $headers,
                'body' => $body,
            ]);
            if (!$this->cache->save($cacheItem)) {
                throw new \RuntimeException('Unable to cache the JavaScript CDN response.');
            }
        }

        return $this->createResponse($status, $headers, $body);
    }

    /**
     * Content sniffing reports javascript as text/x-java, which browsers refuse for module scripts.
     */
    private function guessMimeType(JavascriptCdnPath $packagePath): ?string
    {
        return match (strtolower(pathinfo($packagePath->getRelativePath(), PATHINFO_EXTENSION))) {
            'js', 'mjs', 'cjs' => 'application/javascript',
            'css' => 'text/css',
            'json', 'map' => 'application/json',
            default => null,
        };
    }

    /**
     * For 'latest' the local 'latest' folder is used if it exists, otherwise the highest local version folder.
     */
    private function resolveFakeVersion(JavascriptCdnPath $packagePath): ?string
    {
        $packageDirectory = $this->fakePackagesDirectory . DIRECTORY_SEPARATOR . $packagePath->getPackageName();
        $version = Utils::toString($packagePath->getVersion());
        if (is_dir($packageDirectory . DIRECTORY_SEPARATOR . $version)) {
            return $version;
        }
        if (!$packagePath->isLatestVersion() || !is_dir($packageDirectory)) {
            return null;
        }
        $versions = [];
        foreach (scandir($packageDirectory) ?: [] as $entry) {
            if ($entry[0] !== '.' && is_dir($packageDirectory . DIRECTORY_SEPARATOR . $entry)) {
                $versions[] = $entry;
            }
        }
        usort($versions, 'version_compare');

        return $versions === [] ? null : end($versions);
    }

    private function readFakePackage(JavascriptCdnPath $packagePath): ?StoredFile
    {
        $version = $this->resolveFakeVersion($packagePath);
        if ($version === null) {
            return null;
        }
        $filePath = realpath(
            $this->fakePackagesDirectory . DIRECTORY_SEPARATOR . $packagePath->getPackageName()
            . DIRECTORY_SEPARATOR . $version . DIRECTORY_SEPARATOR . ($packagePath->getPath() ?: 'root.js')
        );
        if (
            $filePath === false
            || !is_file($filePath)
        ) {
            return null;
        }

        return StoredFile::createFromLocalFile($filePath);
    }

    /**
     * Rewrites a CDN redirect to the same-origin proxy route, so the browser never leaves this host.
     */
    private function rewriteRedirectLocation(?string $location): ?string
    {
        if ($location === null) {
            return null;
        }
        foreach ([self::CDN_BASE_URL, '/npm/'] as $prefix) {
            if (str_starts_with($location, $prefix)) {
                $target = substr($location, strlen($prefix));
                try {
                    new JavascriptCdnPath($target);
                } catch (InvalidStringForValueObjectException) {
                    return null;
                }

                return '/npm/' . $target;
            }
        }

        return null;
    }

    /**
     * @phpstan-assert-if-true array{status: int, headers: array<string, list<string>|string>, body: string} $response
     */
    private function isCachedResponse(mixed $response): bool
    {
        if (
            !is_array($response)
            || !isset($response['status'], $response['headers'], $response['body'])
            || !is_int($response['status'])
            || !is_array($response['headers'])
            || !is_string($response['body'])
        ) {
            return false;
        }
        foreach ($response['headers'] as $name => $values) {
            if (
                !is_string($name)
                || !(is_string($values) || (is_array($values) && array_is_list($values)))
            ) {
                return false;
            }
            if (is_array($values) && array_filter($values, static fn ($value) => !is_string($value)) !== []) {
                return false;
            }
        }

        return true;
    }

    /**
     * @param array<string, list<string>|string> $headers
     */
    private function createResponse(int $status, array $headers, string $body): ResponseInterface
    {
        return new Response($status, $headers, $body);
    }
}
