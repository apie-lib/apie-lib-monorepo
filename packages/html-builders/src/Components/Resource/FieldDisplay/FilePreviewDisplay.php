<?php
namespace Apie\HtmlBuilders\Components\Resource\FieldDisplay;

use Apie\HtmlBuilders\Components\BaseComponent;

/**
 * Shows an uploaded file with the apie-file-preview web component.
 */
class FilePreviewDisplay extends BaseComponent
{
    public function __construct(string $link)
    {
        parent::__construct(['link' => $link]);
    }
}
