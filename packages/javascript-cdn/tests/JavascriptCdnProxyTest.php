<?php
namespace Apie\Tests\JavascriptCdn;

use Apie\Core\ValueObjects\Exceptions\InvalidStringForValueObjectException;
use Apie\JavascriptCdn\JavascriptCdnProxy;
use Apie\JavascriptCdn\ValueObjects\JavascriptCdnPath;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Cache\Adapter\ArrayAdapter;
use Symfony\Component\HttpClient\MockHttpClient;
use Symfony\Component\HttpClient\Response\MockResponse;

class JavascriptCdnProxyTest extends TestCase
{
    public function test_it_reads_a_fake_package_file_before_requesting_the_cdn(): void
    {
        $directory = sys_get_temp_dir() . '/apie-javascript-cdn-' . uniqid('', true);
        $filePath = $directory . '/apie-stacktrace/0.1.6/dist/apie-stacktrace/apie-stacktrace.esm.js';
        mkdir(dirname($filePath), 0777, true);
        file_put_contents($filePath, 'export const local = true;');
        $client = new MockHttpClient(static function (): never {
            self::fail('A local fake package should not trigger a CDN request.');
        });

        try {
            $proxy = new JavascriptCdnProxy(new ArrayAdapter(), $client, $directory);
            $response = $proxy->getResponse(new JavascriptCdnPath('apie-stacktrace@0.1.6/dist/apie-stacktrace/apie-stacktrace.esm.js'));

            self::assertContains($response->getHeaderLine('Content-Type'), ['text/javascript', 'application/javascript']);
            self::assertSame('export const local = true;', (string) $response->getBody());
        } finally {
            unlink($filePath);
            $path = dirname($filePath);
            while ($path !== $directory) {
                rmdir($path);
                $path = dirname($path);
            }
            rmdir($directory);
        }
    }

    public function test_it_does_not_call_the_cdn_when_the_version_folder_exists_but_file_is_missing(): void
    {
        $directory = sys_get_temp_dir() . '/apie-javascript-cdn-' . uniqid('', true);
        mkdir($directory . '/apie-stacktrace/0.1.6', 0777, true);
        $client = new MockHttpClient(static function (): never {
            self::fail('A local package folder should not trigger a CDN request.');
        });

        try {
            $proxy = new JavascriptCdnProxy(new ArrayAdapter(), $client, $directory);
            $response = $proxy->getResponse(new JavascriptCdnPath('apie-stacktrace@0.1.6/missing.js'));

            self::assertSame(404, $response->getStatusCode());
        } finally {
            rmdir($directory . '/apie-stacktrace/0.1.6');
            rmdir($directory . '/apie-stacktrace');
            rmdir($directory);
        }
    }

    public function test_it_serves_the_highest_local_version_for_latest(): void
    {
        $directory = sys_get_temp_dir() . '/apie-javascript-cdn-' . uniqid('', true);
        foreach (['0.9.0' => 'old', '0.10.0' => 'new'] as $version => $content) {
            mkdir($directory . '/apie-x/' . $version, 0777, true);
            file_put_contents($directory . '/apie-x/' . $version . '/a.js', $content);
        }
        $client = new MockHttpClient(static function (): never {
            self::fail('A local package folder should not trigger a CDN request.');
        });

        try {
            $proxy = new JavascriptCdnProxy(new ArrayAdapter(), $client, $directory);
            $response = $proxy->getResponse(new JavascriptCdnPath('apie-x@latest/a.js'));

            self::assertSame('new', (string) $response->getBody());
        } finally {
            foreach (['0.9.0', '0.10.0'] as $version) {
                unlink($directory . '/apie-x/' . $version . '/a.js');
                rmdir($directory . '/apie-x/' . $version);
            }
            rmdir($directory . '/apie-x');
            rmdir($directory);
        }
    }

    public function test_it_proxies_valid_scoped_package_paths_to_jsdelivr(): void
    {
        $requestedUrl = null;
        $client = new MockHttpClient(static function (string $method, string $url) use (&$requestedUrl): MockResponse {
            $requestedUrl = $url;

            return new MockResponse('remote asset', [
                'http_code' => 200,
                'response_headers' => ['content-type: text/javascript'],
            ]);
        });
        $proxy = new JavascriptCdnProxy(new ArrayAdapter(), $client);

        $response = $proxy->getResponse(new JavascriptCdnPath('@ionic/core@7.0.0/dist/ionic/ionic.esm.js'));

        self::assertSame(
            'https://cdn.jsdelivr.net/npm/@ionic/core@7.0.0/dist/ionic/ionic.esm.js',
            $requestedUrl
        );
        self::assertSame('remote asset', (string) $response->getBody());
        self::assertSame('public, max-age=63072000, immutable', $response->getHeaderLine('Cache-Control'));
        self::assertSame('text/javascript', $response->getHeaderLine('Content-Type'));
    }

    public function test_it_rejects_traversal_paths_without_requesting_the_cdn(): void
    {
        $client = new MockHttpClient(static function (): never {
            self::fail('Invalid package paths must not be sent to the CDN.');
        });
        $this->expectException(InvalidStringForValueObjectException::class);

        new JavascriptCdnPath('package@1.0.0/../../secret.js');
    }

    public function test_it_caches_responses_for_versioned_packages(): void
    {
        $requestCount = 0;
        $client = new MockHttpClient(static function () use (&$requestCount): MockResponse {
            $requestCount++;

            return new MockResponse('cached asset', [
                'http_code' => 200,
                'response_headers' => ['content-type: text/javascript'],
            ]);
        });
        $proxy = new JavascriptCdnProxy(new ArrayAdapter(), $client);

        $firstResponse = $proxy->getResponse(new JavascriptCdnPath('package@1.2.3/dist/index.js'));
        $secondResponse = $proxy->getResponse(new JavascriptCdnPath('package@1.2.3/dist/index.js'));

        self::assertSame(1, $requestCount);
        self::assertSame('cached asset', (string) $firstResponse->getBody());
        self::assertSame('cached asset', (string) $secondResponse->getBody());
        self::assertSame('text/javascript', $secondResponse->getHeaderLine('Content-Type'));
    }

    public function test_it_caches_latest_packages_for_a_short_time(): void
    {
        $requestCount = 0;
        $client = new MockHttpClient(static function () use (&$requestCount): MockResponse {
            $requestCount++;

            return new MockResponse('latest asset ' . $requestCount, [
                'http_code' => 200,
                'response_headers' => ['content-type: text/javascript'],
            ]);
        });
        $cache = new ArrayAdapter();
        $proxy = new JavascriptCdnProxy($cache, $client);

        $firstResponse = $proxy->getResponse(new JavascriptCdnPath('package@latest/dist/index.js'));
        $secondResponse = $proxy->getResponse(new JavascriptCdnPath('package@latest/dist/index.js'));

        self::assertSame(1, $requestCount);
        $expiry = $cache->getItem('apie_javascript_cdn.' . hash('sha256', 'package@latest/dist/index.js'))->getMetadata()['expiry'];
        self::assertEqualsWithDelta(time() + 600, $expiry, 5);
        self::assertSame('latest asset 1', (string) $firstResponse->getBody());
        self::assertSame('latest asset 1', (string) $secondResponse->getBody());
    }

    public function test_it_caches_a_rewritten_redirect_for_latest_packages(): void
    {
        $requestCount = 0;
        $client = new MockHttpClient(static function () use (&$requestCount): MockResponse {
            $requestCount++;

            return new MockResponse('', [
                'http_code' => 302,
                'response_headers' => ['location: https://cdn.jsdelivr.net/npm/package@1.2.3/dist/index.js'],
            ]);
        });
        $proxy = new JavascriptCdnProxy(new ArrayAdapter(), $client);

        $proxy->getResponse(new JavascriptCdnPath('package@latest/dist/index.js'));
        $response = $proxy->getResponse(new JavascriptCdnPath('package@latest/dist/index.js'));

        self::assertSame(1, $requestCount);
        self::assertSame(302, $response->getStatusCode());
        self::assertSame('/npm/package@1.2.3/dist/index.js', $response->getHeaderLine('Location'));
    }

    public function test_it_rejects_redirects_to_other_hosts(): void
    {
        $client = new MockHttpClient(new MockResponse('', [
            'http_code' => 302,
            'response_headers' => ['location: https://evil.example/x.js'],
        ]));
        $proxy = new JavascriptCdnProxy(new ArrayAdapter(), $client);

        self::assertSame(502, $proxy->getResponse(new JavascriptCdnPath('package@latest/a.js'))->getStatusCode());
    }
}
