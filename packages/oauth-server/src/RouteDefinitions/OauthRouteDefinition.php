<?php
namespace Apie\OauthServer\RouteDefinitions;

use Apie\Common\Interfaces\HasRouteDefinition;
use Apie\Common\Lists\UrlPrefixList;
use Apie\Core\Enums\RequestMethod;
use Apie\Core\ValueObjects\UrlRouteDefinition;

/**
 * Global route of the oauth server. These routes do not have a bounded context or a cms/api url prefix.
 */
final class OauthRouteDefinition implements HasRouteDefinition
{
    /**
     * @param class-string<object> $controller
     * @param array<string, string> $routeAttributes
     */
    public function __construct(
        private readonly string $operationId,
        private readonly RequestMethod $method,
        private readonly string $url,
        private readonly string $controller,
        private readonly array $routeAttributes = []
    ) {
    }

    public function getOperationId(): string
    {
        return $this->operationId;
    }

    public function getMethod(): RequestMethod
    {
        return $this->method;
    }

    public function getUrl(): UrlRouteDefinition
    {
        return new UrlRouteDefinition($this->url);
    }

    public function getController(): string
    {
        return $this->controller;
    }

    public function getRouteAttributes(): array
    {
        // the oauth controllers create the apie context themselves, as login forms and the token endpoint are not apie forms.
        return $this->routeAttributes + ['_apie_verify_user' => false];
    }

    public function getUrlPrefixes(): UrlPrefixList
    {
        return new UrlPrefixList([]);
    }
}
