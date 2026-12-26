<?php
namespace Apie\Cms\ChatAgent;

use Apie\Common\Enums\UrlPrefix;
use Apie\Common\Interfaces\HasRouteDefinition;
use Apie\Common\Lists\UrlPrefixList;
use Apie\Core\Enums\RequestMethod;
use Apie\Core\ValueObjects\UrlRouteDefinition;

class ChatAgentRouteDefinition implements HasRouteDefinition
{
    public function __construct(private readonly string $url = ChatAgentSettings::ENDPOINT)
    {
    }

    public function getOperationId(): string
    {
        return 'cms_chat_agent';
    }

    public function getMethod(): RequestMethod
    {
        return RequestMethod::POST;
    }

    public function getUrl(): UrlRouteDefinition
    {
        return new UrlRouteDefinition($this->url);
    }

    public function getController(): string
    {
        return ChatAgentController::class;
    }

    public function getRouteAttributes(): array
    {
        return [];
    }

    public function getUrlPrefixes(): UrlPrefixList
    {
        return new UrlPrefixList([UrlPrefix::CMS]);
    }
}
