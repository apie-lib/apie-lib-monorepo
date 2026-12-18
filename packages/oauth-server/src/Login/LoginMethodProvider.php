<?php
namespace Apie\OauthServer\Login;

use Apie\Common\ActionDefinitionProvider;
use Apie\Common\ActionDefinitions\RunGlobalMethodDefinition;
use Apie\Core\BoundedContext\BoundedContext;
use Apie\Core\BoundedContext\BoundedContextHashmap;
use Apie\Core\BoundedContext\BoundedContextId;
use Apie\Core\Context\ApieContext;
use Apie\Core\ContextConstants;
use Apie\Core\Entities\EntityInterface;
use Apie\Serializer\Serializer;
use ReflectionClass;

/**
 * Finds all login methods ('verifyAuthentication' global methods) of all bounded contexts, the same ones LoginService uses.
 */
final class LoginMethodProvider
{
    public function __construct(
        private readonly BoundedContextHashmap $boundedContextHashmap,
        private readonly ActionDefinitionProvider $actionDefinitionProvider,
        private readonly Serializer $serializer
    ) {
    }

    /**
     * @return array<int, string>
     */
    public function getBoundedContextIds(): array
    {
        $result = [];
        foreach ($this->boundedContextHashmap as $boundedContext) {
            $result[] = $boundedContext->getId()->toNative();
        }
        return $result;
    }

    /**
     * @return array<string, LoginMethod>
     */
    public function provide(ApieContext $context, ?BoundedContextId $onlyBoundedContext = null): array
    {
        $result = [];
        foreach ($this->boundedContextHashmap as $boundedContext) {
            if ($onlyBoundedContext !== null && $boundedContext->getId()->toNative() !== $onlyBoundedContext->toNative()) {
                continue;
            }
            $actions = $this->actionDefinitionProvider->provideActionDefinitions(
                $boundedContext,
                $context->withContext(ContextConstants::OAUTH, true),
                runtimeChecks: true
            );
            foreach ($actions as $actionDefinition) {
                if (!$actionDefinition instanceof RunGlobalMethodDefinition
                    || $actionDefinition->getMethod()->getName() !== 'verifyAuthentication') {
                    continue;
                }
                $method = $actionDefinition->getMethod();
                $id = substr(hash('sha256', $boundedContext->getId()->toNative() . '#' . $method->getDeclaringClass()->getName()), 0, 16);
                $result[$id] = new LoginMethod($id, $boundedContext->getId(), $actionDefinition, $this->serializer, $boundedContext);
            }
        }
        return $result;
    }

    /**
     * Checks if the bounded context has any login method, ignoring runtime checks as there is no request context.
     */
    public function hasLoginMethods(BoundedContext $boundedContext): bool
    {
        $actions = $this->actionDefinitionProvider->provideActionDefinitions(
            $boundedContext,
            (new ApieContext())->withContext(ContextConstants::OAUTH, true),
            runtimeChecks: false
        );
        foreach ($actions as $actionDefinition) {
            if ($actionDefinition instanceof RunGlobalMethodDefinition
                && $actionDefinition->getMethod()->getName() === 'verifyAuthentication') {
                return true;
            }
        }
        return false;
    }

    public function find(string $id, ApieContext $context, ?BoundedContextId $onlyBoundedContext = null): ?LoginMethod
    {
        return $this->provide($context, $onlyBoundedContext)[$id] ?? null;
    }

    /**
     * Finds the bounded context a logged in entity belongs to.
     */
    public function findBoundedContextId(EntityInterface $entity, ?BoundedContextId $preferred = null): ?BoundedContextId
    {
        $class = new ReflectionClass($entity);
        if ($preferred !== null && isset($this->boundedContextHashmap[$preferred->toNative()])
            && $this->boundedContextHashmap[$preferred->toNative()]->contains($class)) {
            return $preferred;
        }
        foreach ($this->boundedContextHashmap as $boundedContext) {
            if ($boundedContext->contains($class)) {
                return $boundedContext->getId();
            }
        }
        return null;
    }
}
