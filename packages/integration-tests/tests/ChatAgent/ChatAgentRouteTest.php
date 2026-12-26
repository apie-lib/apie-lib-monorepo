<?php
namespace Apie\Tests\IntegrationTests\ChatAgent;

use Apie\IntegrationTests\IntegrationTestHelper;
use Apie\IntegrationTests\Interfaces\TestApplicationInterface;
use Apie\IntegrationTests\Requests\TestRequestInterface;
use Apie\PhpunitMatrixDataProvider\MakeDataProviderMatrix;
use Generator;
use Nyholm\Psr7\ServerRequest;
use Nyholm\Psr7\Stream;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\Attributes\RunInSeparateProcess;
use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;
use Psr\Http\Message\ServerRequestInterface;
use ReflectionMethod;

class ChatAgentRouteTest extends TestCase
{
    use MakeDataProviderMatrix;

    public static function it_registers_the_chat_agent_route_provider(): Generator
    {
        yield from self::createDataProviderFrom(
            new ReflectionMethod(__CLASS__, 'it_registers_the_chat_agent_route'),
            new IntegrationTestHelper()
        );
    }

    #[DataProvider('it_registers_the_chat_agent_route_provider')]
    #[RunInSeparateProcess]
    #[Test]
    public function it_registers_the_chat_agent_route(TestApplicationInterface $testApplication)
    {
        $testApplication->bootApplication();
        try {
            $post = static fn (string $contentType, string $body): TestRequestInterface => new class($contentType, $body) implements TestRequestInterface {
                public function __construct(private string $contentType, private string $body)
                {
                }

                public function getRequest(): ServerRequestInterface
                {
                    return (new ServerRequest('POST', '/cms/_chat-agent', ['Host' => 'localhost', 'Content-Type' => $this->contentType]))
                        ->withBody(Stream::create($this->body));
                }

                public function verifyValidResponse(\Psr\Http\Message\ResponseInterface $response): void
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
            };
            $response = $testApplication->httpRequest($post('text/plain', 'hello'));
            $this->assertSame(415, $response->getStatusCode(), (string) $response->getBody());
            $response = $testApplication->httpRequest($post('application/json', '{"messages":[]}'));
            $this->assertSame(400, $response->getStatusCode(), (string) $response->getBody());
        } finally {
            $testApplication->cleanApplication();
        }
    }
}
