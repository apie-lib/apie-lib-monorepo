<?php
namespace Apie\RestApi\Controllers;

use Apie\Common\ApieFacade;
use Apie\Common\Events\ResponseDispatcher;
use Apie\Common\Exceptions\EntityNotModifiedException;
use Apie\Common\StreamFactory\StreamFactoryInterface;
use Apie\Core\Actions\ActionResponse;
use Apie\Core\BoundedContext\BoundedContextHashmap;
use Apie\Core\BoundedContext\BoundedContextId;
use Apie\Core\ContextBuilders\ContextBuilderFactory;
use Apie\Core\ContextConstants;
use Apie\Core\Entities\EntityInterface;
use Nyholm\Psr7\Response;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use ReflectionClass;

class RestApiController
{
    public function __construct(
        private readonly ContextBuilderFactory $contextBuilderFactory,
        private readonly ApieFacade $apieFacade,
        private readonly StreamFactoryInterface $streamFactory,
        private readonly ResponseDispatcher $responseDispatcher,
        private readonly ?BoundedContextHashmap $boundedContextHashmap = null,
        private readonly string $baseUrl = '/api'
    ) {
    }

    public function __invoke(ServerRequestInterface $request): ResponseInterface
    {
        $context = $this->contextBuilderFactory->createFromRequest($request, [ContextConstants::REST_API => true]);

        $action = $this->apieFacade->createAction($context);
        try {
            $data = ($action)($context, $context->getContext(ContextConstants::RAW_CONTENTS));
        } catch (EntityNotModifiedException $exception) {
            $response = new Response(304, [
                'ETag' => $exception->etag,
                'Cache-Control' => 'no-cache',
            ]);
            return $this->responseDispatcher->triggerResponseCreated($response, $context);
        }

        return $this->createResponse($request, $data);
    }

    private function createResponse(ServerRequestInterface $request, ActionResponse $output): ResponseInterface
    {
        $response = $this->streamFactory->createStream($request, $output) ?? new Response();
        $location = $this->createLocation($output);
        if ($location !== null && !$response->hasHeader('Location')) {
            $response = $response->withHeader('Location', $location);
        }
        $response = $this->responseDispatcher->triggerResponseCreated($response, $output->apieContext);

        return $response;
    }

    /**
     * Returns the url of the returned entity, but only if it is a resource of a bounded context.
     */
    private function createLocation(ActionResponse $output): ?string
    {
        if ($this->boundedContextHashmap === null || $output->getStatusCode() >= 300 || !isset($output->result)) {
            return null;
        }
        $result = $output->result;
        if (!$result instanceof EntityInterface) {
            return null;
        }
        $currentId = $output->apieContext->getContext(ContextConstants::BOUNDED_CONTEXT_ID, false);
        $boundedContext = $this->boundedContextHashmap->getBoundedContextFromClassName(
            new ReflectionClass($result),
            is_string($currentId) ? new BoundedContextId($currentId) : null
        );
        if ($boundedContext === null) {
            return null;
        }
        $resourceClass = null;
        foreach ($boundedContext->resources as $resource) {
            if ($result instanceof $resource->name) {
                $resourceClass = $resource;
                break;
            }
        }

        return rtrim($this->baseUrl, '/')
            . '/' . $boundedContext->getId()->toNative()
            . '/' . ($resourceClass ?? new ReflectionClass($result))->getShortName()
            . '/' . rawurlencode($result->getId()->toNative());
    }
}
