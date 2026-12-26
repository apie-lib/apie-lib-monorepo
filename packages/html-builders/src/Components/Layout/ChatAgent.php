<?php
namespace Apie\HtmlBuilders\Components\Layout;

use Apie\HtmlBuilders\Components\BaseComponent;

/**
 * Floating chat widget. It only knows the url of the chat endpoint, the AI api key stays on the server.
 */
class ChatAgent extends BaseComponent
{
    public function __construct(string $endpoint)
    {
        parent::__construct(['endpoint' => $endpoint]);
    }
}
