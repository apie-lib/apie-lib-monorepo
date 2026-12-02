<?php
namespace Apie\Tests\JavascriptCdn\ValueObjects;

use Apie\Fixtures\TestHelpers\ObjectTestCase;
use Apie\JavascriptCdn\ValueObjects\JavascriptCdnPath;

class JavascriptCdnPathTest extends ObjectTestCase
{
    public static function className(): string
    {
        return JavascriptCdnPath::class;
    }

    public static function getOpenApiSchemaForCreation(): array
    {
        return [
            'type' => 'string',
            'pattern' => true,
            'format'=> 'javascriptcdnpath',
        ];
    }
}
