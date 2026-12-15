<?php
namespace Apie\JavascriptCdn\Controllers;

use Apie\Core\ValueObjects\Exceptions\InvalidStringForValueObjectException;
use Apie\JavascriptCdn\JavascriptCdnProxy;
use Apie\JavascriptCdn\ValueObjects\JavascriptCdnPath;
use Nyholm\Psr7\Response;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;

class JavascriptCdnProxyController
{
    public function __construct(private readonly JavascriptCdnProxy $proxy)
    {
    }

    public function __invoke(ServerRequestInterface $request): ResponseInterface
    {
        try {
            $path = new JavascriptCdnPath($request->getAttribute('path'));
        } catch (InvalidStringForValueObjectException $e) {
            return new Response(400, ['Content-Type' => 'text/plain'], 'Invalid npm package path.');
        }

        return $this->proxy->getResponse($path);
    }
}
