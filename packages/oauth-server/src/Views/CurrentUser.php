<?php
namespace Apie\OauthServer\Views;

/**
 * The user that is already logged in (according to the ApieContext) while visiting the authorize page.
 */
final class CurrentUser
{
    public function __construct(
        public readonly string $label,
        public readonly string $csrfToken
    ) {
    }
}
