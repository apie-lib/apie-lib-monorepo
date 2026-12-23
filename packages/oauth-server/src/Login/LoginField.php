<?php
namespace Apie\OauthServer\Login;

final class LoginField
{
    /**
     * @param array<string, string> $options value => label, only used for inputType "select"
     * @param array<int, string> $path parameter name, followed by the property names of composite value objects
     */
    public function __construct(
        public readonly string $name,
        public readonly string $label,
        public readonly string $inputType,
        public readonly bool $required,
        public readonly array $options = [],
        public readonly array $path = []
    ) {
    }

    /**
     * The name of the html input.
     */
    public function getInputName(): string
    {
        $path = $this->path ?: [$this->name];
        return 'fields[' . implode('][', $path) . ']';
    }

    /**
     * @param array<string, mixed> $input
     */
    public function read(array $input): mixed
    {
        $value = $input;
        foreach ($this->path ?: [$this->name] as $part) {
            if (!is_array($value) || !array_key_exists($part, $value)) {
                return null;
            }
            $value = $value[$part];
        }
        return $value;
    }

    /**
     * @param array<string, mixed> $data
     */
    public function write(array &$data, mixed $value): void
    {
        $target = &$data;
        foreach ($this->path ?: [$this->name] as $part) {
            if (!isset($target[$part]) || !is_array($target[$part])) {
                $target[$part] = [];
            }
            $target = &$target[$part];
        }
        $target = $value;
    }
}
