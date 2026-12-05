<?php
namespace Apie\JavascriptCdn;

use Apie\ServiceProviderGenerator\UseGeneratedMethods;
use Illuminate\Support\ServiceProvider;

/**
 * This file is generated with apie/service-provider-generator from file: javascript_cdn.yaml
 * @codeCoverageIgnore
 */
class JavascriptCdnServiceProvider extends ServiceProvider
{
    use UseGeneratedMethods;

    public function register()
    {
        $this->registerSingleton(
            \Apie\JavascriptCdn\RouteDefinitions\JavascriptCdnRouteDefinitionProvider::class,
            function ($app) {
                return new \Apie\JavascriptCdn\RouteDefinitions\JavascriptCdnRouteDefinitionProvider(
                
                );
            }
        );
        \Apie\ServiceProviderGenerator\TagMap::register(
            $this->app,
            \Apie\JavascriptCdn\RouteDefinitions\JavascriptCdnRouteDefinitionProvider::class,
            array (
              0 => 
              array (
                'name' => 'apie.common.route_definition',
              ),
            )
        );
        $this->app->tag([\Apie\JavascriptCdn\RouteDefinitions\JavascriptCdnRouteDefinitionProvider::class], 'apie.common.route_definition');
        $this->registerSingleton(
            \Apie\JavascriptCdn\JavascriptCdnProxy::class,
            function ($app) {
                return new \Apie\JavascriptCdn\JavascriptCdnProxy(
                    $app->make(\Psr\Cache\CacheItemPoolInterface::class),
                    $app->bound('http_client') ? $app->make('http_client') : null
                );
            }
        );
        $this->registerSingleton(
            \Apie\JavascriptCdn\Controllers\JavascriptCdnProxyController::class,
            function ($app) {
                return new \Apie\JavascriptCdn\Controllers\JavascriptCdnProxyController(
                    $app->make(\Apie\JavascriptCdn\JavascriptCdnProxy::class)
                );
            }
        );
        \Apie\ServiceProviderGenerator\TagMap::register(
            $this->app,
            \Apie\JavascriptCdn\Controllers\JavascriptCdnProxyController::class,
            array (
              0 => 'controller.service_arguments',
            )
        );
        $this->app->tag([\Apie\JavascriptCdn\Controllers\JavascriptCdnProxyController::class], 'controller.service_arguments');
        
    }
}
