<?php
namespace Apie\Tests\IntegrationTests\JavascriptCdn;

use Apie\IntegrationTests\IntegrationTestHelper;
use Apie\IntegrationTests\Interfaces\TestApplicationInterface;
use Apie\PhpunitMatrixDataProvider\MakeDataProviderMatrix;
use Generator;
use PHPUnit\Framework\TestCase;
use ReflectionMethod;

class JavascriptCdnProxyTest extends TestCase
{
    use MakeDataProviderMatrix;

    public static function it_serves_content_from_the_cdn_proxy_provider(): Generator
    {
        yield from self::createDataProviderFrom(
            new ReflectionMethod(__CLASS__, 'it_serves_content_from_the_cdn_proxy'),
            new IntegrationTestHelper()
        );
    }

    #[\PHPUnit\Framework\Attributes\DataProvider('it_serves_content_from_the_cdn_proxy_provider')]
    #[\PHPUnit\Framework\Attributes\RunInSeparateProcess]
    #[\PHPUnit\Framework\Attributes\Test]
    public function it_serves_content_from_the_cdn_proxy(TestApplicationInterface $testApplication)
    {
        $testApplication->bootApplication();
        $response = $testApplication->httpRequestGet('/npm/apie-stacktrace@0.1.7');
        $this->assertEquals(200, $response->getStatusCode(), 'Body is ' . $response->getBody());
        $this->assertStringStartsWith('application/javascript', $response->getHeaderLine('Content-Type'));
        $this->assertEquals('nosniff', $response->getHeaderLine('X-Content-Type-Options'));
        $this->assertEquals(
            file_get_contents(__DIR__ . '/../../../javascript-cdn/apie-cdn/apie-stacktrace/0.1.7/root.js'),
            (string) $response->getBody()
        );
        $testApplication->cleanApplication();
    }

    public static function it_returns_bad_request_for_invalid_path_provider(): Generator
    {
        yield from self::createDataProviderFrom(
            new ReflectionMethod(__CLASS__, 'it_returns_bad_request_for_invalid_path'),
            new IntegrationTestHelper()
        );
    }

    #[\PHPUnit\Framework\Attributes\DataProvider('it_returns_bad_request_for_invalid_path_provider')]
    #[\PHPUnit\Framework\Attributes\RunInSeparateProcess]
    #[\PHPUnit\Framework\Attributes\Test]
    public function it_returns_bad_request_for_invalid_path(TestApplicationInterface $testApplication)
    {
        $testApplication->bootApplication();
        $response = $testApplication->httpRequestGet('/npm/not-a-valid-path');
        $this->assertEquals(400, $response->getStatusCode(), 'Body is ' . $response->getBody());
        $testApplication->cleanApplication();
    }
}
