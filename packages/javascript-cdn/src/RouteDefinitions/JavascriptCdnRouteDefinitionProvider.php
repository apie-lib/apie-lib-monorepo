<?php
namespace Apie\JavascriptCdn\RouteDefinitions;

use Apie\Common\Interfaces\GlobalRouteDefinitionProviderInterface;
use Apie\Common\RouteDefinitions\ActionHashmap;
use Apie\Core\BoundedContext\BoundedContext;
use Apie\Core\Context\ApieContext;

class JavascriptCdnRouteDefinitionProvider implements GlobalRouteDefinitionProviderInterface
{
    public function getGlobalRoutes(): ActionHashmap
    {
        $route = new JavascriptCdnRouteDefinition();
        
        return new ActionHashmap([$route->getOperationId() => $route]);
    }

    public function getActionsForBoundedContext(BoundedContext $boundedContext, ApieContext $apieContext): ActionHashmap
    {
        return new ActionHashmap();
    }
}
