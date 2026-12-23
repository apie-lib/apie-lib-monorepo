<?php
namespace Apie\HtmlBuilders\Components\Layout;

use Apie\Core\Translator\ValueObjects\BrowserTitle;
use Apie\HtmlBuilders\Components\BaseComponent;
use Apie\HtmlBuilders\Configuration\CurrentConfiguration;
use Apie\HtmlBuilders\Interfaces\ComponentInterface;
use Apie\HtmlBuilders\Lists\ComponentHashmap;

/**
 * A page with the scripts and styles of the layout, but without menu or top bar. Used for pages outside the CMS, like a login page.
 */
class BlankPage extends BaseComponent
{
    public function __construct(
        BrowserTitle $pageTitle,
        CurrentConfiguration $currentConfiguration,
        ComponentInterface $contents
    ) {
        parent::__construct(
            [
                'title' => $pageTitle,
                'titleFormat' => $currentConfiguration->getBrowserTitleFormat(),
            ],
            new ComponentHashmap([
                'content' => $contents,
            ])
        );
    }
}
