<?php
namespace Apie\OauthServer\Config;

use Apie\OauthServer\Exceptions\OauthException;
use SensitiveParameter;

final class OauthClientRegistry
{
    public const SWAGGER_CLIENT_ID = 'swagger';

    /** @var array<string, OauthClient> */
    private array $clients = [];

    /**
     * @param array<string, array{redirect_uris?: array<int, string>, secret?: ?string, name?: string}> $clients
     * @param bool $swaggerClient adds a public client 'swagger' for the swagger ui of the rest api. Its redirect uri can have any
     *                            host as long as it is the same host as the one used for the authorization request.
     */
    public function __construct(
        array $clients = [],
        bool $swaggerClient = false,
        string $restApiBaseUrl = '/api'
    ) {
        foreach ($clients as $id => $config) {
            $id = (string) $id;
            $this->clients[$id] = new OauthClient(
                $id,
                array_values($config['redirect_uris'] ?? []),
                $config['secret'] ?? null,
                $config['name'] ?? $id
            );
        }
        if ($swaggerClient && !isset($this->clients[self::SWAGGER_CLIENT_ID])) {
            $this->addSwaggerClient($restApiBaseUrl);
        }
    }

    private function addSwaggerClient(string $restApiBaseUrl): void
    {
        $base = '/' . trim($restApiBaseUrl, '/');
        $this->clients[self::SWAGGER_CLIENT_ID] = new OauthClient(
            self::SWAGGER_CLIENT_ID,
            [],
            null,
            'Swagger UI',
            '#^' . ($base === '/' ? '' : preg_quote($base, '#')) . '/[^/]+/oauth2-redirect\.html$#'
        );
    }

    public function find(?string $clientId): ?OauthClient
    {
        if ($clientId === null || $clientId === '') {
            return null;
        }
        return $this->clients[$clientId] ?? null;
    }

    /**
     * Authenticates a client on the token endpoint. Public clients do not need a secret.
     */
    public function authenticate(?string $clientId, #[SensitiveParameter] ?string $secret): ?OauthClient
    {
        $client = $this->find($clientId);
        if ($client === null) {
            return null;
        }
        if (!$client->verifySecret($secret)) {
            throw OauthException::invalidClient();
        }
        return $client;
    }
}
