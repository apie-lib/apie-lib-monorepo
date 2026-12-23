<?php
namespace Apie\IntegrationTests;

use Apie\IntegrationTests\Config\ApplicationConfig;
use Apie\IntegrationTests\Config\Enums\DatalayerImplementation;

/**
 * Helper for tests that require the twig bundle (the CMS).
 *
 * @codeCoverageIgnore
 */
class CmsTestHelper extends IntegrationTestHelper
{
    public function createFullFrameworkConfig(DatalayerImplementation $datalayerImplementation): ApplicationConfig
    {
        return new ApplicationConfig(
            true,
            true,
            $datalayerImplementation
        );
    }
}
