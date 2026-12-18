<?php
namespace Apie\OauthServer\Scopes;

use Apie\Core\BoundedContext\BoundedContextId;
use Apie\OauthServer\Exceptions\OauthException;

/**
 * Scopes of the oauth server:
 * - "openid" requests an OpenID Connect id token and allows the userinfo endpoint.
 * - "context:{boundedContextId}" limits the access token to a single bounded context.
 */
final class OauthScopes
{
    public const OPENID = 'openid';
    public const CONTEXT_PREFIX = 'context:';

    private function __construct()
    {
    }

    public static function forBoundedContext(BoundedContextId|string $boundedContextId): string
    {
        return self::CONTEXT_PREFIX . (is_string($boundedContextId) ? $boundedContextId : $boundedContextId->toNative());
    }

    /**
     * @return array<int, string>
     */
    public static function parse(?string $scope): array
    {
        return array_values(array_unique(array_filter(preg_split('/\s+/', trim($scope ?? '')) ?: [], fn (string $item) => $item !== '')));
    }

    /**
     * @param array<int, string> $scopes
     */
    public static function format(array $scopes): string
    {
        return implode(' ', $scopes);
    }

    /**
     * @param array<int, string> $scopes
     * @return array<int, string> bounded context ids
     */
    public static function boundedContextIds(array $scopes): array
    {
        $result = [];
        foreach ($scopes as $scope) {
            if (str_starts_with($scope, self::CONTEXT_PREFIX)) {
                $result[] = substr($scope, strlen(self::CONTEXT_PREFIX));
            }
        }
        return $result;
    }

    /**
     * @param array<int, string> $scopes
     */
    public static function allowsBoundedContext(array $scopes, string $boundedContextId): bool
    {
        $allowed = self::boundedContextIds($scopes);
        return $allowed === [] || in_array($boundedContextId, $allowed, true);
    }

    /**
     * @param array<int, string> $scopes
     * @param array<int, string> $knownBoundedContextIds
     */
    public static function validate(array $scopes, array $knownBoundedContextIds): void
    {
        foreach ($scopes as $scope) {
            if ($scope === self::OPENID) {
                continue;
            }
            if (str_starts_with($scope, self::CONTEXT_PREFIX)
                && in_array(substr($scope, strlen(self::CONTEXT_PREFIX)), $knownBoundedContextIds, true)) {
                continue;
            }
            throw OauthException::invalidScope('Unknown scope "' . $scope . '"');
        }
    }

    /**
     * Resolves the scopes that are granted to a user that is logged in in a bounded context. A user can only get a token for the
     * bounded context he belongs to, so that bounded context is always the only context scope of the result.
     *
     * @param array<int, string> $requested
     * @return array<int, string>
     */
    public static function grant(array $requested, BoundedContextId $userBoundedContextId): array
    {
        $requestedContexts = self::boundedContextIds($requested);
        if ($requestedContexts !== [] && !in_array($userBoundedContextId->toNative(), $requestedContexts, true)) {
            throw OauthException::invalidScope(
                'The requested bounded contexts are not available for this user: ' . implode(', ', $requestedContexts)
            );
        }
        $granted = array_values(array_filter($requested, fn (string $scope) => !str_starts_with($scope, self::CONTEXT_PREFIX)));
        $granted[] = self::forBoundedContext($userBoundedContextId);
        return $granted;
    }

    /**
     * Narrowing down an existing grant (refresh token): the requested scopes must all be part of the original scopes.
     *
     * @param array<int, string> $requested
     * @param array<int, string> $original
     * @return array<int, string>
     */
    public static function narrow(array $requested, array $original): array
    {
        if ($requested === []) {
            return $original;
        }
        foreach ($requested as $scope) {
            if (!in_array($scope, $original, true)) {
                throw OauthException::invalidScope('The scope "' . $scope . '" was not granted originally');
            }
        }
        return $requested;
    }
}
