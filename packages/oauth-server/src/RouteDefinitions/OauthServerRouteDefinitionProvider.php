<?php
namespace Apie\OauthServer\RouteDefinitions;

use Apie\Common\Interfaces\GlobalRouteDefinitionProviderInterface;
use Apie\Common\RouteDefinitions\ActionHashmap;
use Apie\Core\BoundedContext\BoundedContext;
use Apie\Core\BoundedContext\BoundedContextHashmap;
use Apie\Core\Context\ApieContext;
use Apie\Core\ContextConstants;
use Apie\Core\Enums\RequestMethod;
use Apie\OauthServer\Controllers\AuthorizeController;
use Apie\OauthServer\Controllers\JwksController;
use Apie\OauthServer\Controllers\MetadataController;
use Apie\OauthServer\Controllers\TokenController;
use Apie\OauthServer\Controllers\UserInfoController;

final class OauthServerRouteDefinitionProvider implements GlobalRouteDefinitionProviderInterface
{
    public function __construct(
        private readonly BoundedContextHashmap $boundedContextHashmap,
        private readonly string $baseUrl = '/oauth'
    ) {
    }

    public function getGlobalRoutes(): ActionHashmap
    {
        $base = '/' . trim($this->baseUrl, '/');
        $routes = $this->createRoutes('', $base, '');
        // the same endpoints also exist per bounded context: /{boundedContextId}/oauth/token
        foreach ($this->boundedContextHashmap as $boundedContext) {
            $id = $boundedContext->getId()->toNative();
            $routes = [...$routes, ...$this->createRoutes('/' . $id, $base, '_' . $id, $id)];
        }
        $routes[] = new OauthRouteDefinition('oauth_metadata', RequestMethod::GET, '/.well-known/oauth-authorization-server', MetadataController::class);
        $routes[] = new OauthRouteDefinition('oauth_openid_configuration', RequestMethod::GET, '/.well-known/openid-configuration', MetadataController::class);
        $routes[] = new OauthRouteDefinition('oauth_jwks', RequestMethod::GET, $base . '/jwks', JwksController::class);
        $result = [];
        foreach ($routes as $route) {
            $result[$route->getOperationId()] = $route;
        }
        return new ActionHashmap($result);
    }

    public function getActionsForBoundedContext(BoundedContext $boundedContext, ApieContext $apieContext): ActionHashmap
    {
        return new ActionHashmap();
    }

    /**
     * @return array<int, OauthRouteDefinition>
     */
    private function createRoutes(string $prefix, string $base, string $suffix, ?string $boundedContextId = null): array
    {
        $attributes = $boundedContextId === null ? [] : [ContextConstants::BOUNDED_CONTEXT_ID => $boundedContextId];
        return [
            new OauthRouteDefinition('oauth_token' . $suffix, RequestMethod::POST, $prefix . $base . '/token', TokenController::class, $attributes),
            new OauthRouteDefinition('oauth_userinfo' . $suffix, RequestMethod::GET, $prefix . $base . '/userinfo', UserInfoController::class, $attributes),
            new OauthRouteDefinition('oauth_userinfo_post' . $suffix, RequestMethod::POST, $prefix . $base . '/userinfo', UserInfoController::class, $attributes),
            new OauthRouteDefinition('oauth_authorize' . $suffix, RequestMethod::GET, $prefix . $base . '/authorize', AuthorizeController::class, $attributes),
            new OauthRouteDefinition('oauth_authorize_login' . $suffix, RequestMethod::POST, $prefix . $base . '/authorize', AuthorizeController::class, $attributes),
        ];
    }
}
