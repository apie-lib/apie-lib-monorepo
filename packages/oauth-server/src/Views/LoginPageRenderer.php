<?php
namespace Apie\OauthServer\Views;

use Apie\Core\BoundedContext\BoundedContextId;
use Apie\Core\Context\ApieContext;
use Apie\Core\ContextConstants;
use Apie\Core\Session\CsrfTokenProvider;
use Apie\Core\Session\FakeTokenProvider;
use Apie\OauthServer\Login\LoginField;
use Apie\OauthServer\Login\LoginMethod;

/**
 * Renders the login page as plain HTML so the oauth server works without a CMS or template engine.
 */
final class LoginPageRenderer
{
    // uses the colors of the active layout when it exposes them (ionic) and falls back to neutral colors.
    private const PAGE_STYLE = <<<'CSS'
<style>
.oauth-login{--oauth-accent:var(--ion-color-primary,#3b5bdb);--oauth-border:var(--ion-color-step-150,#d9dce3);color:var(--ion-text-color,inherit)}
.oauth-login h1{margin:0 0 .25rem;font-size:1.6rem}
.oauth-login .oauth-client{margin:0 0 1.25rem;opacity:.75}
.oauth-login .login-method{border:1px solid var(--oauth-border);border-radius:.75rem;margin:0 0 .75rem;padding:0;overflow:hidden}
.oauth-login .login-method h2{margin:0;font-size:1rem}
.oauth-login .login-method-toggle{display:flex;justify-content:space-between;align-items:center;padding:.9rem 1rem;color:inherit;text-decoration:none;font-weight:600}
.oauth-login .login-method-toggle::after{content:"\203A";font-size:1.4rem;transition:transform .15s}
.oauth-login .login-method-toggle:hover{background:rgba(127,127,127,.08)}
.oauth-login .login-method.open{border-color:var(--oauth-accent)}
.oauth-login .login-method.open .login-method-toggle{color:var(--oauth-accent)}
.oauth-login .login-method.open .login-method-toggle::after{transform:rotate(90deg)}
.oauth-login .login-method-form{padding:.25rem 1rem 1rem}
.oauth-login .current-user{background:rgba(127,127,127,.08);border-radius:.75rem;padding:1rem;margin:0 0 1.25rem}
.oauth-login .current-user h2{margin:0 0 .25rem;font-size:1rem}
.oauth-login .current-user form{display:inline-block;margin:.5rem .5rem 0 0}
.oauth-login button{cursor:pointer;border-radius:.5rem;padding:.55rem 1rem;border:1px solid var(--oauth-accent);background:var(--oauth-accent);color:#fff;font:inherit}
.oauth-login button[value]{background:transparent;color:var(--oauth-accent)}
.oauth-login .or{display:flex;align-items:center;gap:.75rem;margin:1rem 0;opacity:.6;font-size:.9rem}
.oauth-login .or::before,.oauth-login .or::after{content:"";flex:1;border-top:1px solid var(--oauth-border)}
.oauth-login .error{color:#c92a2a}
.oauth-login .notice{background:rgba(250,176,5,.15);border-radius:.5rem;padding:.6rem .8rem;margin:0 0 1rem}
</style>
CSS;

    // the html-builders form posts to the current url, so the chosen login method is stored in the url when it is opened.
    private const SELECT_SCRIPT = <<<'JS'
<script>
(function () {
    document.querySelectorAll('.login-method-toggle').forEach(function (link) {
        link.addEventListener('click', function (event) {
            event.preventDefault();
            document.querySelectorAll('.login-method').forEach(function (section) {
                section.classList.remove('open');
                section.querySelector('.login-method-form').hidden = true;
            });
            link.closest('section').classList.add('open');
            link.closest('section').querySelector('.login-method-form').hidden = false;
            var url = new URL(window.location.href);
            url.searchParams.set('login_method', link.dataset.loginMethod);
            url.hash = '';
            history.replaceState(null, '', url.toString());
        });
    });
}());
</script>
JS;

    public function __construct(private readonly ?HtmlBuildersFormRenderer $formRenderer = null)
    {
    }

    /**
     * @param array<string, string> $hiddenParameters OAuth request parameters that are posted back
     * @param array<int, LoginMethod> $methods
     * @param array<string, string> $previousValues previously filled in non-sensitive values of the failed login method
     */
    public function renderLogin(
        string $action,
        array $hiddenParameters,
        array $methods,
        string $clientName,
        ?string $failedMethodId = null,
        array $previousValues = [],
        ?CurrentUser $currentUser = null,
        ?string $notice = null,
        ?ApieContext $context = null,
        array $previousForm = []
    ): string {
        $sections = '';
        $htmlBuilders = $this->formRenderer?->isAvailable() && $context !== null;
        $selected = $htmlBuilders ? ($failedMethodId ?? $hiddenParameters['login_method'] ?? (count($methods) === 1 ? $methods[array_key_first($methods)]->id : null)) : null;
        foreach ($methods as $method) {
            $sections .= $this->renderMethod(
                $action,
                $hiddenParameters,
                $method,
                $failedMethodId === $method->id,
                $failedMethodId === $method->id ? $previousValues : [],
                $context,
                $failedMethodId === $method->id ? $previousForm : [],
                $htmlBuilders ? $selected === $method->id : true
            );
        }
        if ($htmlBuilders && $sections !== '') {
            $sections .= self::SELECT_SCRIPT;
        }
        if ($sections === '') {
            $sections = '<p class="error">There are no login methods available.</p>';
        }
        $intro = '<p class="oauth-client"><strong>' . $this->e($clientName) . '</strong> wants to access your account.</p>';
        if ($notice !== null) {
            $intro .= '<p class="notice" role="alert">' . $this->e($notice) . '</p>';
        }
        if ($currentUser !== null) {
            $intro .= $this->renderContinue($action, $hiddenParameters, $currentUser);
            $sections = '<div class="or">or log in with another method</div>' . $sections;
        }
        $body = $intro . $sections;
        if ($this->formRenderer?->isAvailable() && $context !== null) {
            $boundedContextId = $context->getContext(ContextConstants::BOUNDED_CONTEXT_ID, false);
            return $this->formRenderer->renderPage(
                self::PAGE_STYLE . '<div class="oauth-login"><h1>Sign in</h1>' . $body . '</div>',
                $context,
                is_string($boundedContextId) ? new BoundedContextId($boundedContextId) : null
            );
        }
        return $this->layout('Sign in', $body);
    }

    /**
     * @param array<string, string> $hiddenParameters
     */
    private function renderContinue(string $action, array $hiddenParameters, CurrentUser $currentUser): string
    {
        $html = '<section class="current-user"><h2>You are already logged in</h2>';
        $html .= '<p>You are logged in as <strong>' . $this->e($currentUser->label) . '</strong>.</p>';
        $html .= '<form method="post" action="' . $this->e($action) . '">';
        foreach ($hiddenParameters as $name => $value) {
            if ($name === 'login_method') {
                continue;
            }
            $html .= '<input type="hidden" name="' . $this->e($name) . '" value="' . $this->e($value) . '">';
        }
        $html .= '<input type="hidden" name="continue" value="1">';
        $html .= '<input type="hidden" name="_csrf" value="' . $this->e($currentUser->csrfToken) . '">';
        $html .= '<button type="submit">Continue as ' . $this->e($currentUser->label) . '</button></form>';
        $html .= '<form method="post" action="' . $this->e($action) . '">';
        foreach ($hiddenParameters as $name => $value) {
            if ($name !== 'login_method') {
                $html .= '<input type="hidden" name="' . $this->e($name) . '" value="' . $this->e($value) . '">';
            }
        }
        $html .= '<input type="hidden" name="logout" value="1">';
        $html .= '<input type="hidden" name="_csrf" value="' . $this->e($currentUser->csrfToken) . '">';
        return $html . '<button type="submit">Log out</button></form></section>';
    }

    public function renderError(string $title, string $message): string
    {
        return $this->layout($title, '<p class="error">' . $this->e($message) . '</p>');
    }

    /**
     * @param array<string, string> $hiddenParameters
     * @param array<string, string> $previousValues
     */
    private function renderMethod(string $action, array $hiddenParameters, LoginMethod $method, bool $failed, array $previousValues, ?ApieContext $context = null, array $previousForm = [], bool $open = true): string
    {
        $html = '<section class="login-method' . ($open && $this->formRenderer?->isAvailable() && $context !== null ? ' open' : '') . '" id="method-' . $this->e($method->id) . '">';
        if ($this->formRenderer?->isAvailable() && $context !== null) {
            $html .= '<h2><a href="#method-' . $this->e($method->id) . '" class="login-method-toggle" data-login-method="'
                . $this->e($method->id) . '">' . $this->e($method->getLabel()) . '</a></h2>';
            $html .= '<div class="login-method-form"' . ($open ? '' : ' hidden') . '>';
            $csrfProvider = $context->getContext(CsrfTokenProvider::class, false);
            $csrfProvider = $csrfProvider instanceof CsrfTokenProvider ? $csrfProvider : new FakeTokenProvider();
            // the form has no action, so it is posted to the current url, which still has the oauth parameters.
            return $html . $this->formRenderer->render(
                $method,
                $context,
                $previousForm,
                $failed ? 'Login failed. Please check your input.' : null,
                $csrfProvider->createToken()
            ) . '</div></section>';
        }
        $html .= '<h2>' . $this->e($method->getLabel()) . '</h2>';
        $html .= '<form method="post" action="' . $this->e($action) . '" autocomplete="on">';
        foreach ($hiddenParameters as $name => $value) {
            if ($name === 'login_method') {
                continue;
            }
            $html .= '<input type="hidden" name="' . $this->e($name) . '" value="' . $this->e($value) . '">';
        }
        $html .= '<input type="hidden" name="login_method" value="' . $this->e($method->id) . '">';
        if ($failed) {
            $html .= '<p class="error" role="alert">Login failed. Please check your input.</p>';
        }
        foreach ($method->getFields() as $field) {
            $html .= $this->renderField($method, $field, $previousValues[$field->name] ?? '');
        }
        $html .= '<button type="submit">Sign in with ' . $this->e($method->getLabel()) . '</button>';
        return $html . '</form></section>';
    }

    private function renderField(LoginMethod $method, LoginField $field, string $value): string
    {
        $id = 'field-' . $method->id . '-' . $field->name;
        $name = $field->getInputName();
        $required = $field->required ? ' required' : '';
        $html = '<div class="field">';
        $label = '<label for="' . $this->e($id) . '">' . $this->e($field->label) . '</label>';
        if ($field->inputType === 'checkbox') {
            $html .= '<input type="checkbox" id="' . $this->e($id) . '" name="' . $this->e($name) . '" value="1"'
                . ($value !== '' ? ' checked' : '') . '>' . $label;
        } elseif ($field->inputType === 'select') {
            $html .= $label . '<select id="' . $this->e($id) . '" name="' . $this->e($name) . '"' . $required . '>';
            if (!$field->required) {
                $html .= '<option value=""></option>';
            }
            foreach ($field->options as $optionValue => $optionLabel) {
                $html .= '<option value="' . $this->e((string) $optionValue) . '"'
                    . ((string) $optionValue === $value ? ' selected' : '') . '>' . $this->e($optionLabel) . '</option>';
            }
            $html .= '</select>';
        } else {
            $autocomplete = $field->inputType === 'password' ? ' autocomplete="current-password"' : '';
            $html .= $label . '<input type="' . $field->inputType . '" id="' . $this->e($id) . '" name="' . $this->e($name) . '"'
                . ($field->inputType === 'password' ? '' : ' value="' . $this->e($value) . '"')
                . ($field->inputType === 'number' ? ' step="any"' : '')
                . $autocomplete . $required . '>';
        }
        return $html . '</div>';
    }

    private function layout(string $title, string $body): string
    {
        return '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">'
            . '<meta name="viewport" content="width=device-width, initial-scale=1">'
            . '<title>' . $this->e($title) . '</title>'
            . '<style>body{font-family:sans-serif;max-width:28rem;margin:2rem auto;padding:0 1rem}'
            . 'section{border:1px solid #ccc;border-radius:.5rem;padding:0 1rem 1rem;margin-bottom:1rem}'
            . '.field{margin:.75rem 0}.field label{display:block;margin-bottom:.25rem}'
            . '.field input[type=checkbox]+label{display:inline}.field input:not([type=checkbox]),.field select{width:100%;box-sizing:border-box}'
            . '.error{color:#b00020}</style></head><body><h1>' . $this->e($title) . '</h1>' . $body . '</body></html>';
    }

    private function e(string $value): string
    {
        return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    }
}
