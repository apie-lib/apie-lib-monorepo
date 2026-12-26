<?php
namespace Apie\Cms\ChatAgent;

use Apie\Common\Interfaces\GlobalRouteDefinitionProviderInterface;
use Apie\Common\RouteDefinitions\ActionHashmap;
use Apie\Core\BoundedContext\BoundedContext;
use Apie\Core\Context\ApieContext;

class ChatAgentRouteDefinitionProvider implements GlobalRouteDefinitionProviderInterface
{
    public function __construct(private readonly ChatAgentSettings $settings)
    {
    }

    public function getGlobalRoutes(): ActionHashmap
    {
        if (!$this->settings->isEnabled()) {
            return new ActionHashmap([]);
        }
        return new ActionHashmap(['cms_chat_agent' => new ChatAgentRouteDefinition($this->settings->getEndpointUrl())]);
    }

    public function getActionsForBoundedContext(BoundedContext $boundedContext, ApieContext $apieContext): ActionHashmap
    {
        return new ActionHashmap([]);
    }
}
