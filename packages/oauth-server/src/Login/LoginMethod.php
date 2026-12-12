<?php
namespace Apie\OauthServer\Login;

use Apie\Core\Attributes\Context;
use Apie\Core\BoundedContext\BoundedContext;
use Apie\Core\BoundedContext\BoundedContextId;
use Apie\Core\Context\ApieContext;
use Apie\Core\ContextConstants;
use Apie\Core\Entities\EntityInterface;
use Apie\Core\Lists\ItemHashmap;
use Apie\Core\ValueObjects\CompositeValueObject;
use Apie\Serializer\Serializer;
use BackedEnum;
use ReflectionClass;
use ReflectionEnum;
use ReflectionMethod;
use ReflectionNamedType;
use ReflectionParameter;
use SensitiveParameter;

/**
 * A single 'verifyAuthentication' method that can be used to log in, including the input fields it requires.
 */
final class LoginMethod
{
    public function __construct(
        public readonly string $id,
        public readonly BoundedContextId $boundedContextId,
        private readonly ReflectionMethod $method,
        private readonly Serializer $serializer,
        private readonly ?BoundedContext $boundedContext = null
    ) {
    }

    public function getMethod(): ReflectionMethod
    {
        return $this->method;
    }

    public function getLabel(): string
    {
        return $this->humanize($this->method->getDeclaringClass()->getShortName());
    }

    public function getDescription(): string
    {
        return $this->boundedContextId->toNative() . ': ' . $this->method->getDeclaringClass()->getName();
    }

    /**
     * @return array<int, LoginField>
     */
    public function getFields(): array
    {
        $fields = [];
        foreach ($this->method->getParameters() as $parameter) {
            if ($this->isProvidedByContext($parameter)) {
                continue;
            }
            array_push($fields, ...$this->createFields($parameter));
        }
        return $fields;
    }

    /**
     * @param array<string, mixed> $input
     */
    public function authorize(array $input, ApieContext $context): ?EntityInterface
    {
        $data = [];
        foreach ($this->getFields() as $field) {
            $value = $field->read($input);
            if ($field->inputType === 'checkbox') {
                $field->write($data, $value !== null && $value !== '' && $value !== '0' && $value !== 'false');
                continue;
            }
            if (!is_string($value) || ($value === '' && !$field->required)) {
                continue;
            }
            $field->write($data, $value);
        }
        return $this->call($data, $context);
    }

    /**
     * Authorizes with input in the structure of the html builders forms: form[parameter][property].
     *
     * @param array<string, mixed> $form
     */
    public function authorizeForm(array $form, ApieContext $context): ?EntityInterface
    {
        return $this->call($form, $context);
    }

    /**
     * @return array<int, ReflectionParameter> the parameters that need input from the user
     */
    public function getInputParameters(): array
    {
        return array_values(array_filter(
            $this->method->getParameters(),
            fn (ReflectionParameter $parameter) => !$this->isProvidedByContext($parameter)
        ));
    }

    /**
     * @param array<string, mixed> $data
     */
    private function call(array $data, ApieContext $context): ?EntityInterface
    {
        // login methods can ask for the bounded context, which is not in the context on the general oauth url.
        if ($this->boundedContext !== null && !$context->hasContext(BoundedContext::class)) {
            $context = $context->withContext(BoundedContext::class, $this->boundedContext);
        }
        if (!$context->hasContext(ContextConstants::BOUNDED_CONTEXT_ID)) {
            $context = $context->withContext(ContextConstants::BOUNDED_CONTEXT_ID, $this->boundedContextId->toNative());
        }
        // like the RunAction of apie: non static login methods are called on the service from the context.
        $object = null;
        if (!$this->method->isStatic()) {
            $object = $context->getContext($this->method->getDeclaringClass()->getName(), false);
            if (!is_object($object)) {
                return null;
            }
        }
        $response = $this->serializer->denormalizeOnMethodCall(new ItemHashmap($data), $object, $this->method, $context);

        return $response instanceof EntityInterface ? $response : null;
    }

    private function isProvidedByContext(ReflectionParameter $parameter): bool
    {
        if ($parameter->getAttributes(Context::class)) {
            return true;
        }
        $type = $parameter->getType();
        return $type instanceof ReflectionNamedType && is_a($type->getName(), ApieContext::class, true);
    }

    /**
     * @param array<int, string> $path
     * @return array<int, LoginField>
     */
    private function createFields(ReflectionParameter $parameter, array $path = [], string $labelPrefix = '', bool $optional = false, int $depth = 0): array
    {
        $path[] = $parameter->getName();
        $type = $parameter->getType();
        $typeName = $type instanceof ReflectionNamedType ? $type->getName() : '';
        $optional = $optional || $parameter->isOptional() || ($type?->allowsNull() ?? false);
        $label = $labelPrefix . $this->humanize($parameter->getName());
        if ($typeName !== '' && $depth < 3 && $this->isCompositeValueObject($typeName)) {
            $fields = [];
            $constructor = (new ReflectionClass($typeName))->getConstructor();
            foreach ($constructor?->getParameters() ?? [] as $child) {
                array_push($fields, ...$this->createFields($child, $path, $label . ' - ', $optional, $depth + 1));
            }
            return $fields;
        }
        $required = !$optional;
        $options = [];
        $inputType = 'text';
        if ($parameter->getAttributes(SensitiveParameter::class)
            || preg_match('/pass(word|phrase)?|secret|pin$/i', $parameter->getName() . ' ' . $typeName)) {
            $inputType = 'password';
        } elseif ($typeName === 'bool') {
            $inputType = 'checkbox';
            $required = false;
        } elseif ($typeName === 'int' || $typeName === 'float') {
            $inputType = 'number';
        } elseif ($typeName !== '' && enum_exists($typeName) && is_a($typeName, BackedEnum::class, true)) {
            $inputType = 'select';
            foreach ((new ReflectionEnum($typeName))->getCases() as $case) {
                $value = (string) $case->getBackingValue();
                $options[$value] = $this->humanize($case->getName());
            }
        }

        return [new LoginField(implode('.', $path), $label, $inputType, $required, $options, $path)];
    }

    private function isCompositeValueObject(string $typeName): bool
    {
        if (!class_exists($typeName)) {
            return false;
        }
        $class = new ReflectionClass($typeName);
        do {
            if (in_array(CompositeValueObject::class, array_keys($class->getTraits()), true)) {
                return true;
            }
        } while ($class = $class->getParentClass());

        return false;
    }

    private function humanize(string $name): string
    {
        $words = preg_replace('/(?<=[a-z0-9])(?=[A-Z])|_+/', ' ', $name) ?? $name;
        return ucfirst(strtolower(trim($words)));
    }
}
