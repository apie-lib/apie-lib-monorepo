<?php
namespace Apie\IntegrationTests;

use Apie\DoctrineEntityDatalayer\DoctrineEntityDatalayer;
use Apie\Faker\Datalayers\FakerDatalayer;
use Apie\IntegrationTests\Concerns\CreatesApieBoundedContext;
use Apie\IntegrationTests\Concerns\CreatesApplications;
use Apie\IntegrationTests\Config\ApplicationConfig;
use Apie\IntegrationTests\Config\Enums\DatalayerImplementation;
use Apie\IntegrationTests\Requests\QueryRequestDecorator;
use Apie\IntegrationTests\Requests\TestRequestInterface;

/**
 * @codeCoverageIgnore
 */
class IntegrationTestHelper
{
    use CreatesApplications;
    use CreatesApieBoundedContext;

    public function createDbLayerImplementation(): ?DatalayerImplementation
    {
        return class_exists(DoctrineEntityDatalayer::class) ? DatalayerImplementation::DB_DATALAYER : null;
    }

    public function createFakerLayerImplementation(): ?DatalayerImplementation
    {
        return class_exists(FakerDatalayer::class) ? DatalayerImplementation::FAKER : null;
    }

    public function createInMemoryLayerImplementation(): DatalayerImplementation
    {
        return DatalayerImplementation::IN_MEMORY;
    }

    public function createSessionLayerImplementation(): DatalayerImplementation
    {
        return DatalayerImplementation::SESSION;
    }

    public function createFullFrameworkConfig(DatalayerImplementation $datalayerImplementation): ApplicationConfig
    {
        return new ApplicationConfig(
            false,
            true,
            $datalayerImplementation
        );
    }

    public function createMinimalFrameworkConfig(): ApplicationConfig
    {
        return new ApplicationConfig(
            false,
            false,
            DatalayerImplementation::IN_MEMORY
        );
    }

    public function createEmptySearch(): SearchTerm
    {
        return new SearchTerm('');
    }

    public function createSpacebarSearch(): SearchTerm
    {
        return new SearchTerm(' ');
    }

    public function createRegularSearch(): SearchTerm
    {
        return new SearchTerm('search');
    }

    public function createLikeSearch(): SearchTerm
    {
        return new SearchTerm('%');
    }

    public function createQueryResourceListRequest(): TestRequestInterface
    {
        return new QueryRequestDecorator($this->getObjectWithRestrictionListTestRequest());
    }
}
