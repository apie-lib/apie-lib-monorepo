<?php

use Apie\LaravelApie\Config\ValidateAndSanitizeConfig;

return ValidateAndSanitizeConfig::process([
        // Laravel has no equivalent of symfony's LogoutEvent, so this route must be hit
        // directly to log a user out and clear the authentication cookie apie set (see
        // routes/web.php and Apie\LaravelApie\Apie::logout()).
        'logout_url' => '/logout',
        'cms' => [
           'dashboard_template' => 'apie/dashboard',
        ],
        'doctrine' => [
            // 'build_once' => true,
            'connection_params' => [
                'dbname'   => 'project',
                'host'     => 'mysql',
                'port'     => 3306,
                'user'     => 'project',
                'password' => 'project',
                'driver'   => 'pdo_mysql',
            ],
        ],
        'maker' => [
            'target_path' => base_path('generated/'),
            'target_namespace' => 'App\\Apie\\Maker',
        ],
        'datalayers' => [
            'default_datalayer' => 'Apie\\DoctrineEntityDatalayer\\DoctrineEntityDatalayer',
        ],
        'scan_bounded_contexts' => [
            'search_path' => base_path('generated/'),
            'search_namespace' => 'App\\Apie\\Maker',
        ],
        'remote_mcp_path' => '/mcp',
        // chat agent in the CMS, uses the ollama container. small models that support tool calling (tinyllama does not). The model can be switched in the playground configuration.
        'ai' => [
            'base_url' => 'http://ollama:11434',
            'api_key' => 'ollama', // ollama ignores the key, but the chat agent is only enabled if one is set
            'chat_model' => 'qwen2.5:1.5b',
        ],
        'enable_oauth_server' => true,
        'oauth_server' => [
            'base_url' => '/oauth',
            'add_to_openapi' => true,
        ],
        'bounded_contexts' => [
            'make' => [
                'entities_folder' => '/packages/maker/src/BoundedContext/Resources',
                'entities_namespace' => 'Apie\\Maker\\BoundedContext\\Resources',
                'actions_folder' => '/packages/maker/src/BoundedContext/Actions',
                'actions_namespace' => 'Apie\\Maker\\BoundedContext\\Actions',
            ],
            'example' => [
                'entities_folder' => base_path('app/ApiePlayground/Example/Resources/'),
                'entities_namespace' => 'App\\ApiePlayground\\Example\\Resources',
                'actions_folder' => base_path('app/ApiePlayground/Example/Actions/'),
                'actions_namespace' => 'App\\ApiePlayground\\Example\\Actions',
            ],
            'permission' => [
                'entities_folder' => base_path('app/ApiePlayground/Permission/Resources/'),
                'entities_namespace' => 'App\\ApiePlayground\\Permission\\Resources',
                'actions_folder' => base_path('app/ApiePlayground/Permission/Actions/'),
                'actions_namespace' => 'App\\ApiePlayground\\Permission\\Actions',
            ],
            'types' => [
                'entities_folder' => base_path('app/ApiePlayground/Types/Resources/'),
                'entities_namespace' => 'App\\ApiePlayground\\Types\\Resources',
                'actions_folder' => base_path('app/ApiePlayground/Types/Actions/'),
                'actions_namespace' => 'App\\ApiePlayground\\Types\\Actions',
            ],
        ],
]);