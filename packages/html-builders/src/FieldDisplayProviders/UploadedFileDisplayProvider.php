<?php
namespace Apie\HtmlBuilders\FieldDisplayProviders;

use Apie\Core\ContextConstants;
use Apie\Core\Entities\EntityInterface;
use Apie\HtmlBuilders\Components\Resource\FieldDisplay\FilePreviewDisplay;
use Apie\HtmlBuilders\FieldDisplayBuildContext;
use Apie\HtmlBuilders\Interfaces\ComponentInterface;
use Apie\HtmlBuilders\Interfaces\FieldDisplayComponentProviderInterface;
use Psr\Http\Message\UploadedFileInterface;
use ReflectionClass;

final class UploadedFileDisplayProvider implements FieldDisplayComponentProviderInterface
{
    public function supports(mixed $object, FieldDisplayBuildContext $context): bool
    {
        return $context->getResource() instanceof EntityInterface
            && ($object instanceof UploadedFileInterface || is_resource($object));
    }
    public function createComponentFor(mixed $object, FieldDisplayBuildContext $context): ComponentInterface
    {
        $resource = $context->getResource();
        assert($resource instanceof EntityInterface);
        $resourceName = (new ReflectionClass($context->getApieContext()->getContext(ContextConstants::RESOURCE_NAME)))->getShortName();
        return new FilePreviewDisplay('../action/' . $resourceName . '/' . $resource->getId()->toNative() . '/download/' . implode('/', $context->getVisitedNodes()));
    }
}
