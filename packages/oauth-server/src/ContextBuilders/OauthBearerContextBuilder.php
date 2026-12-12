<?php
namespace Apie\OauthServer\ContextBuilders;

use Apie\Common\Interfaces\CheckLoginStatusInterface;
use Apie\Core\Context\ApieContext;
use Apie\Core\ContextBuilders\ContextBuilderInterface;
use Apie\Core\ContextConstants;
use Apie\Core\Datalayers\ApieDatalayer;
use Apie\OauthServer\Tokens\TokenService;
use Psr\Http\Message\ServerRequestInterface;
use Psr\Log\LoggerInterface;
use Throwable;

/**
 * Authenticates a request that has an OAuth access token in the 'Authorization: Bearer' header.
 */
class OauthBearerContextBuilder implements ContextBuilderInterface
{
    public function __construct(
        private readonly TokenService $tokenService,
        private readonly LoggerInterface $logger
    ) {
    }

    public function process(ApieContext $context): ApieContext
    {
        if ($context->hasContext(ContextConstants::AUTHENTICATED_USER)) {
            return $context;
        }
        $request = $context->getContext(ServerRequestInterface::class, false);
        $datalayer = $context->getContext(ApieDatalayer::class, false);
        if (!$request instanceof ServerRequestInterface || !$datalayer instanceof ApieDatalayer) {
            return $context;
        }
        $header = $request->getHeaderLine('Authorization');
        if (!str_starts_with($header, 'Bearer ')) {
            return $context;
        }
        $user = $this->tokenService->decodeAccessToken(trim(substr($header, 7)), $context);
        if ($user === null) {
            $this->logger->debug('Ignoring invalid or expired bearer token');
            return $context;
        }
        try {
            $authenticated = $datalayer->find($user->getId(), $user->getBoundedContextId());
        } catch (Throwable $error) {
            $this->logger->error('Could not find user of bearer token: ' . $error->getMessage(), ['error' => $error]);
            return $context;
        }
        if ($authenticated instanceof CheckLoginStatusInterface && $authenticated->isDisabled()) {
            return $context;
        }

        return $context
            ->withContext(ContextConstants::AUTHENTICATED_USER, $authenticated)
            ->registerInstance($authenticated);
    }
}
