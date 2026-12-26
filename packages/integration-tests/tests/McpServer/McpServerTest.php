<?php
namespace Apie\Tests\IntegrationTests\McpServer;

use Apie\Common\IntegrationTestLogger;
use Apie\IntegrationTests\IntegrationTestHelper;
use Apie\IntegrationTests\Interfaces\TestApplicationInterface;
use Apie\IntegrationTests\Requests\TestRequestInterface;
use Apie\PhpunitMatrixDataProvider\MakeDataProviderMatrix;
use Generator;
use Mcp\Server\Transport\Http\HttpSession;
use Nyholm\Psr7\ServerRequest;
use Nyholm\Psr7\Stream;
use PHPUnit\Framework\TestCase;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use ReflectionMethod;

class McpServerTest extends TestCase
{
    use MakeDataProviderMatrix;

    public static function it_can_run_mcp_server_provider(): Generator
    {
        yield from self::createDataProviderFrom(
            new ReflectionMethod(__CLASS__, 'it_can_run_mcp_server'),
            new IntegrationTestHelper()
        );
    }

    #[\PHPUnit\Framework\Attributes\DataProvider('it_can_run_mcp_server_provider')]
    #[\PHPUnit\Framework\Attributes\RunInSeparateProcess]
    #[\PHPUnit\Framework\Attributes\Test]
    public function it_can_run_mcp_server(TestApplicationInterface $testApplication)
    {
        $testApplication->bootApplication();
        
        $sessionStore = $testApplication->getServiceContainer()->get('apie.mcp_store');

        $session = new HttpSession();
        $sessionId = $session->getId();
        $sessionStore->save($session);

        try {
            $createRequest = static function (array $jsonRpcPayload) use ($sessionId, $testApplication): TestRequestInterface {
                return new class($sessionId, $testApplication, $jsonRpcPayload) implements TestRequestInterface {
                    public function __construct(
                        private string $sessionId,
                        private TestApplicationInterface $testApplication,
                        private array $jsonRpcPayload
                    ) {
                    }

                    public function getRequest(): ServerRequestInterface
                    {
                        return new ServerRequest(
                            'POST',
                            '/mcp',
                            [
                                'Host' => 'localhost',
                                'Content-Type' => 'application/json',
                                'Mcp-Session-Id' => $this->sessionId,
                            ],
                            Stream::create(json_encode($this->jsonRpcPayload))
                        );
                    }

                    public function verifyValidResponse(ResponseInterface $response): void
                    {
                        $statusCode = $response->getStatusCode();
                        if ($statusCode === 500) {
                            IntegrationTestLogger::failTestShowError();
                        }
                        $responseBody = (string) $response->getBody();
                        TestCase::assertEquals(200, $statusCode, 'Expect status code 200, got: ' . $responseBody);
                        TestCase::assertEquals('application/json', $response->getHeaderLine('Content-Type'));

                        $decodedResponse = json_decode($responseBody, true);
                        TestCase::assertIsArray($decodedResponse, 'Response is ' . $responseBody  . ' ' . json_last_error_msg());

                        $fixturePath = __DIR__
                            . '/../../fixtures/mcp_server_tools_list_'
                            . $this->testApplication->getApplicationConfig()->getDatalayerImplementation()->getShortName()
                            . '_'
                            . (new \ReflectionClass($this->testApplication))->getShortName()
                            . '.json';
                        // file_put_contents($fixturePath, json_encode($decodedResponse, JSON_PRETTY_PRINT));
                        $expectedResponse = json_decode(file_get_contents($fixturePath), true);
                        TestCase::assertEquals($expectedResponse, $decodedResponse);
                    }

                    public function shouldDoRequestValidation(): bool
                    {
                        return false;
                    }

                    public function shouldDoResponseValidation(): bool
                    {
                        return false;
                    }
                };
            };

            $initializeResponse = $testApplication->httpRequest($createRequest([
                'jsonrpc' => '2.0',
                'method' => 'initialize',
                'id' => 1,
                'params' => [
                    'clientInfo' => [
                        'name' => 'Integration test',
                        'version' => '0.1.0',
                    ],
                    'capabilities' => (object) [],
                    'protocolVersion' => '2025-11-25',
                ],
            ]));
            self::assertSame(200, $initializeResponse->getStatusCode(), (string) $initializeResponse->getBody());

            $initializedResponse = $testApplication->httpRequest($createRequest([
                'jsonrpc' => '2.0',
                'method' => 'notifications/initialized',
            ]));
            self::assertSame(202, $initializedResponse->getStatusCode(), (string) $initializedResponse->getBody());

            $request = $createRequest([
                'jsonrpc' => '2.0',
                'method' => 'tools/list',
                'id' => 2,
            ]);
            $response = $testApplication->httpRequest($request);
            $request->verifyValidResponse($response);
        } finally {
            $sessionStore->delete($sessionId);
            $testApplication->cleanApplication();
        }
    }
}
