<?php
namespace Apie\OauthServer;

use Apie\ServiceProviderGenerator\UseGeneratedMethods;
use Illuminate\Support\ServiceProvider;

/**
 * This file is generated with apie/service-provider-generator from file: oauth_server.yaml
 * @codeCoverageIgnore
 */
class OauthServerServiceProvider extends ServiceProvider
{
    use UseGeneratedMethods;

    public function register()
    {
        $this->registerSingleton(
            \Apie\OauthServer\Config\OauthClientRegistry::class,
            function ($app) {
                return new \Apie\OauthServer\Config\OauthClientRegistry(
                    $this->parseArgument('%apie.oauth_server.clients%', \Apie\OauthServer\Config\OauthClientRegistry::class, 0),
                    $this->parseArgument('%apie.oauth_server.swagger_client%', \Apie\OauthServer\Config\OauthClientRegistry::class, 1),
                    $this->parseArgument('%apie.rest_api.base_url%', \Apie\OauthServer\Config\OauthClientRegistry::class, 2)
                );
            }
        );
        $this->registerSingleton(
            \Apie\OauthServer\Tokens\TokenService::class,
            function ($app) {
                return new \Apie\OauthServer\Tokens\TokenService(
                    $this->parseArgument('%apie.oauth_server.access_token_lifetime%', \Apie\OauthServer\Tokens\TokenService::class, 0),
                    $this->parseArgument('%apie.oauth_server.authorization_code_lifetime%', \Apie\OauthServer\Tokens\TokenService::class, 1),
                    $app->bound(\Psr\Cache\CacheItemPoolInterface::class) ? $app->make(\Psr\Cache\CacheItemPoolInterface::class) : null,
                    $this->parseArgument('%apie.oauth_server.refresh_token_lifetime%', \Apie\OauthServer\Tokens\TokenService::class, 3),
                    $app->make(\Apie\OauthServer\Tokens\SigningKey::class)
                );
            }
        );
        $this->registerSingleton(
            \Apie\OauthServer\Tokens\SigningKey::class,
            function ($app) {
                return new \Apie\OauthServer\Tokens\SigningKey(
                    $this->parseArgument('%apie.oauth_server.private_key%', \Apie\OauthServer\Tokens\SigningKey::class, 0)
                );
            }
        );
        $this->registerSingleton(
            \Apie\OauthServer\Login\LoginMethodProvider::class,
            function ($app) {
                return new \Apie\OauthServer\Login\LoginMethodProvider(
                    $app->make(\Apie\Core\BoundedContext\BoundedContextHashmap::class),
                    $app->make(\Apie\Common\ActionDefinitionProvider::class),
                    $app->make(\Apie\Serializer\Serializer::class)
                );
            }
        );
        $this->registerSingleton(
            \Apie\OauthServer\Views\HtmlBuildersFormRenderer::class,
            function ($app) {
                return new \Apie\OauthServer\Views\HtmlBuildersFormRenderer(
                    $app->bound(\Apie\HtmlBuilders\Factories\FormComponentFactory::class) ? $app->make(\Apie\HtmlBuilders\Factories\FormComponentFactory::class) : null,
                    $app->bound(\Apie\HtmlBuilders\Interfaces\ComponentRendererInterface::class) ? $app->make(\Apie\HtmlBuilders\Interfaces\ComponentRendererInterface::class) : null,
                    $app->bound(\Apie\HtmlBuilders\Factories\ComponentFactory::class) ? $app->make(\Apie\HtmlBuilders\Factories\ComponentFactory::class) : null
                );
            }
        );
        $this->registerSingleton(
            \Apie\OauthServer\Views\LoginPageRenderer::class,
            function ($app) {
                return new \Apie\OauthServer\Views\LoginPageRenderer(
                    $app->make(\Apie\OauthServer\Views\HtmlBuildersFormRenderer::class)
                );
            }
        );
        $this->registerSingleton(
            \Apie\OauthServer\Controllers\TokenController::class,
            function ($app) {
                return new \Apie\OauthServer\Controllers\TokenController(
                    $app->make(\Apie\Core\ContextBuilders\ContextBuilderFactory::class),
                    $app->make(\Apie\OauthServer\Config\OauthClientRegistry::class),
                    $app->make(\Apie\Common\LoginService::class),
                    $app->make(\Apie\OauthServer\Login\LoginMethodProvider::class),
                    $app->make(\Apie\OauthServer\Tokens\TokenService::class)
                );
            }
        );
        \Apie\ServiceProviderGenerator\TagMap::register(
            $this->app,
            \Apie\OauthServer\Controllers\TokenController::class,
            array(
              0 => 'controller.service_arguments',
            )
        );
        $this->app->tag([\Apie\OauthServer\Controllers\TokenController::class], 'controller.service_arguments');
        $this->registerSingleton(
            \Apie\OauthServer\Controllers\AuthorizeController::class,
            function ($app) {
                return new \Apie\OauthServer\Controllers\AuthorizeController(
                    $app->make(\Apie\Core\ContextBuilders\ContextBuilderFactory::class),
                    $app->make(\Apie\OauthServer\Config\OauthClientRegistry::class),
                    $app->make(\Apie\OauthServer\Login\LoginMethodProvider::class),
                    $app->make(\Apie\OauthServer\Tokens\TokenService::class),
                    $app->make(\Apie\OauthServer\Views\LoginPageRenderer::class),
                    $this->parseArgument('%apie.oauth_server.base_url%/authorize', \Apie\OauthServer\Controllers\AuthorizeController::class, 5)
                );
            }
        );
        \Apie\ServiceProviderGenerator\TagMap::register(
            $this->app,
            \Apie\OauthServer\Controllers\AuthorizeController::class,
            array(
              0 => 'controller.service_arguments',
            )
        );
        $this->app->tag([\Apie\OauthServer\Controllers\AuthorizeController::class], 'controller.service_arguments');
        $this->registerSingleton(
            \Apie\OauthServer\Controllers\MetadataController::class,
            function ($app) {
                return new \Apie\OauthServer\Controllers\MetadataController(
                    $this->parseArgument('%apie.oauth_server.base_url%', \Apie\OauthServer\Controllers\MetadataController::class, 0),
                    $app->make(\Apie\OauthServer\Tokens\TokenService::class),
                    $app->make(\Apie\OauthServer\Login\LoginMethodProvider::class)
                );
            }
        );
        \Apie\ServiceProviderGenerator\TagMap::register(
            $this->app,
            \Apie\OauthServer\Controllers\MetadataController::class,
            array(
              0 => 'controller.service_arguments',
            )
        );
        $this->app->tag([\Apie\OauthServer\Controllers\MetadataController::class], 'controller.service_arguments');
        $this->registerSingleton(
            \Apie\OauthServer\Controllers\JwksController::class,
            function ($app) {
                return new \Apie\OauthServer\Controllers\JwksController(
                    $app->make(\Apie\OauthServer\Tokens\TokenService::class)
                );
            }
        );
        \Apie\ServiceProviderGenerator\TagMap::register(
            $this->app,
            \Apie\OauthServer\Controllers\JwksController::class,
            array(
              0 => 'controller.service_arguments',
            )
        );
        $this->app->tag([\Apie\OauthServer\Controllers\JwksController::class], 'controller.service_arguments');
        $this->registerSingleton(
            \Apie\OauthServer\Controllers\UserInfoController::class,
            function ($app) {
                return new \Apie\OauthServer\Controllers\UserInfoController(
                    $app->make(\Apie\Core\ContextBuilders\ContextBuilderFactory::class),
                    $app->make(\Apie\OauthServer\Tokens\TokenService::class)
                );
            }
        );
        \Apie\ServiceProviderGenerator\TagMap::register(
            $this->app,
            \Apie\OauthServer\Controllers\UserInfoController::class,
            array(
              0 => 'controller.service_arguments',
            )
        );
        $this->app->tag([\Apie\OauthServer\Controllers\UserInfoController::class], 'controller.service_arguments');
        $this->registerSingleton(
            \Apie\OauthServer\RouteDefinitions\OauthServerRouteDefinitionProvider::class,
            function ($app) {
                return new \Apie\OauthServer\RouteDefinitions\OauthServerRouteDefinitionProvider(
                    $app->make(\Apie\Core\BoundedContext\BoundedContextHashmap::class),
                    $this->parseArgument('%apie.oauth_server.base_url%', \Apie\OauthServer\RouteDefinitions\OauthServerRouteDefinitionProvider::class, 1)
                );
            }
        );
        \Apie\ServiceProviderGenerator\TagMap::register(
            $this->app,
            \Apie\OauthServer\RouteDefinitions\OauthServerRouteDefinitionProvider::class,
            array(
              0 =>
              array(
                'name' => 'apie.common.route_definition',
              ),
            )
        );
        $this->app->tag([\Apie\OauthServer\RouteDefinitions\OauthServerRouteDefinitionProvider::class], 'apie.common.route_definition');
        $this->registerSingleton(
            \Apie\OauthServer\ContextBuilders\OauthBearerContextBuilder::class,
            function ($app) {
                return new \Apie\OauthServer\ContextBuilders\OauthBearerContextBuilder(
                    $app->make(\Apie\OauthServer\Tokens\TokenService::class),
                    $app->make(\Psr\Log\LoggerInterface::class)
                );
            }
        );
        \Apie\ServiceProviderGenerator\TagMap::register(
            $this->app,
            \Apie\OauthServer\ContextBuilders\OauthBearerContextBuilder::class,
            array(
              0 => 'apie.core.context_builder',
            )
        );
        $this->app->tag([\Apie\OauthServer\ContextBuilders\OauthBearerContextBuilder::class], 'apie.core.context_builder');
        $this->registerSingleton(
            \Apie\OauthServer\OpenApi\AddOauthToOpenApiSubscriber::class,
            function ($app) {
                return new \Apie\OauthServer\OpenApi\AddOauthToOpenApiSubscriber(
                    $this->parseArgument('%apie.oauth_server.base_url%', \Apie\OauthServer\OpenApi\AddOauthToOpenApiSubscriber::class, 0),
                    $this->parseArgument('%apie.oauth_server.add_to_openapi%', \Apie\OauthServer\OpenApi\AddOauthToOpenApiSubscriber::class, 1),
                    $app->make(\Apie\OauthServer\Login\LoginMethodProvider::class)
                );
            }
        );
        \Apie\ServiceProviderGenerator\TagMap::register(
            $this->app,
            \Apie\OauthServer\OpenApi\AddOauthToOpenApiSubscriber::class,
            array(
              0 => 'kernel.event_subscriber',
            )
        );
        $this->app->tag([\Apie\OauthServer\OpenApi\AddOauthToOpenApiSubscriber::class], 'kernel.event_subscriber');
        
    }
}
