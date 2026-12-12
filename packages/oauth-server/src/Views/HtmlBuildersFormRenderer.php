<?php
namespace Apie\OauthServer\Views;

use Apie\Core\BoundedContext\BoundedContextId;
use Apie\Core\Context\ApieContext;
use Apie\Core\ContextConstants;
use Apie\Core\Enums\RequestMethod;
use Apie\Core\Translator\ValueObjects\BrowserTitle;
use Apie\HtmlBuilders\Components\Dashboard\RawContents;
use Apie\HtmlBuilders\Components\Forms\Csrf;
use Apie\HtmlBuilders\Components\Forms\Form;
use Apie\HtmlBuilders\Factories\ComponentFactory;
use Apie\HtmlBuilders\Factories\FormComponentFactory;
use Apie\HtmlBuilders\Interfaces\ComponentRendererInterface;
use Apie\OauthServer\Login\LoginMethod;

/**
 * Renders the form of a login method with the same html builders as the CMS uses, so every type (value objects,
 * enums, lists...) gets a proper input. Only available if the html builders are active (for example when the CMS is).
 */
final class HtmlBuildersFormRenderer
{
    public function __construct(
        private readonly ?FormComponentFactory $formComponentFactory = null,
        private readonly ?ComponentRendererInterface $renderer = null,
        private readonly ?ComponentFactory $componentFactory = null
    ) {
    }

    public function isAvailable(): bool
    {
        return $this->formComponentFactory !== null && $this->renderer !== null && $this->componentFactory !== null;
    }

    /**
     * @param array<string, mixed> $filledIn
     */
    public function render(LoginMethod $method, ApieContext $context, array $filledIn, ?string $validationError, string $csrfToken): string
    {
        assert($this->isAvailable());
        $context = $context
            ->withContext(ContextConstants::SERVICE_CLASS, $method->getMethod()->getDeclaringClass()->getName())
            ->withContext(ContextConstants::METHOD_NAME, $method->getMethod()->getName())
            ->withContext(ContextConstants::BOUNDED_CONTEXT_ID, $method->boundedContextId->toNative());
        $formBuildContext = $this->formComponentFactory->createFormBuildContext($context, $filledIn);
        $fields = [
            '_csrf' => new Csrf($csrfToken),
            'login_method' => new RawContents('<input type="hidden" name="login_method" value="' . htmlspecialchars($method->id, ENT_QUOTES) . '">'),
        ];
        foreach ($method->getInputParameters() as $parameter) {
            $fields[$parameter->name] = $this->formComponentFactory->createFromParameter($parameter, $formBuildContext);
        }
        $form = new Form(
            RequestMethod::POST,
            $validationError,
            $formBuildContext->getValidationErrorsInContext(),
            $filledIn,
            $formBuildContext->isMultipart(),
            ...$fields
        );

        return $this->renderer->render($form, $context);
    }

    /**
     * Wraps the contents in a blank CMS page (no menu), which loads the scripts and styles the form components need.
     */
    public function renderPage(string $contents, ApieContext $context, ?BoundedContextId $boundedContextId): string
    {
        assert($this->isAvailable());
        $page = $this->componentFactory->createBlankPage(
            BrowserTitle::createAction($boundedContextId, 'login'),
            $boundedContextId,
            $context,
            new RawContents($contents)
        );

        return $this->renderer->render($page, $context);
    }
}
