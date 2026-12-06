<?php
namespace Apie\Tests\IntegrationTests\Cms;

use Apie\Common\ApieFacade;
use Apie\Core\BoundedContext\BoundedContextId;
use Apie\Core\ValueObjects\NonEmptyString;
use Apie\Faker\Datalayers\FakerDatalayer;
use Apie\IntegrationTests\Apie\TypeDemo\Entities\OrderLine;
use Apie\IntegrationTests\Apie\TypeDemo\Identifiers\UserIdentifier;
use Apie\IntegrationTests\Apie\TypeDemo\Lists\OrderLineList;
use Apie\IntegrationTests\Apie\TypeDemo\Resources\Order;
use Apie\IntegrationTests\Apie\TypeDemo\Resources\User;
use Apie\IntegrationTests\CmsTestHelper;
use Apie\IntegrationTests\Interfaces\TestApplicationInterface;
use Apie\PhpunitMatrixDataProvider\MakeDataProviderMatrix;
use Generator;
use PHPUnit\Framework\TestCase;
use ReflectionMethod;

class CmsResourceRenderTest extends TestCase
{
    use MakeDataProviderMatrix;

    public static function it_renders_a_resource_detail_page_provider(): Generator
    {
        yield from self::createDataProviderFrom(
            new ReflectionMethod(__CLASS__, 'it_renders_a_resource_detail_page'),
            new CmsTestHelper(),
        );
    }

    public static function it_renders_a_resource_detail_page_with_a_list_of_entities_provider(): Generator
    {
        yield from self::createDataProviderFrom(
            new ReflectionMethod(__CLASS__, 'it_renders_a_resource_detail_page_with_a_list_of_entities'),
            new CmsTestHelper(),
        );
    }

    #[\PHPUnit\Framework\Attributes\DataProvider('it_renders_a_resource_detail_page_provider')]
    #[\PHPUnit\Framework\Attributes\RunInSeparateProcess]
    #[\PHPUnit\Framework\Attributes\Test]
    public function it_renders_a_resource_detail_page(
        TestApplicationInterface $testApplication
    ) {
        $testApplication->bootApplication();
        /** @var ApieFacade $apie */
        $apie = $testApplication->getServiceContainer()->get('apie');
        $apie->persistNew(
            new User(new UserIdentifier('test@example.com')),
            new BoundedContextId('types')
        );
        $response = $testApplication->httpRequestGet('/cms/types/resource/User/test@example.com');
        $this->assertEquals(200, $response->getStatusCode());
        
        $this->assertStringContainsString('test@example.com', (string) $response->getBody());
    }

    #[\PHPUnit\Framework\Attributes\DataProvider('it_renders_a_resource_detail_page_with_a_list_of_entities_provider')]
    #[\PHPUnit\Framework\Attributes\RunInSeparateProcess]
    #[\PHPUnit\Framework\Attributes\Test]
    public function it_renders_a_resource_detail_page_with_a_list_of_entities(
        TestApplicationInterface $testApplication
    ) {
        $testApplication->bootApplication();
        /** @var ApieFacade $apie */
        $apie = $testApplication->getServiceContainer()->get('apie');
        $order = new Order(new OrderLineList());
        $order->addOrderLine(new OrderLine(new NonEmptyString('test order line')));
        $order = $apie->persistNew($order, new BoundedContextId('types'));

        $response = $testApplication->httpRequestGet(
            '/cms/types/resource/Order/' . $order->getId()->toNative()
        );

        $this->assertEquals(200, $response->getStatusCode());
        if ($testApplication->getApplicationConfig()->getDatalayerImplementation()->name !== FakerDatalayer::class) {
            $this->assertStringContainsString('test order line', (string) $response->getBody());
        }
    }
}
