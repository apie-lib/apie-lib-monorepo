<?php
namespace Apie\JavascriptCdn\ValueObjects;

use Apie\CommonValueObjects\SemanticVersion;
use Apie\Core\ValueObjects\Interfaces\HasRegexValueObjectInterface;
use Apie\Core\ValueObjects\IsStringWithRegexValueObject;
use Apie\Core\ValueObjects\Utils;
use Apie\JavascriptCdn\Enums\Latest;

class JavascriptCdnPath implements HasRegexValueObjectInterface
{
    use IsStringWithRegexValueObject {
        __construct as private __constructString;
    }

    private string $packageName;

    private SemanticVersion|Latest $version;

    // we store null as '' because isset() returns false for null, but true for ''.
    private string $path;

    public function __construct(string $internal, SemanticVersion|Latest|null $version = null, ?string $path = null)
    {
        if (func_num_args() === 1) {
            $this->__constructString($internal);
        } else {
            $this->packageName = $internal;
            $this->version = $version ?? Latest::Latest;
            $this->path = $path ? : '';
            $this->__constructString($internal . '@' . Utils::toString($this->version) . ($path ? ('/' . $path) : ''));
        }
    }

    public function getRelativePath(): string
    {
        $path = $this->getPath();
        return $this->getPackageName() . DIRECTORY_SEPARATOR . Utils::toString($this->getVersion()) . DIRECTORY_SEPARATOR . ($path ? $path : '/root.js');
    }

    public static function getRegularExpression(): string
    {
        $semanticVersion = '(latest|(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(-((0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(\.(0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(\+([0-9a-zA-Z-]+(\.[0-9a-zA-Z-]+)*))?)';
        return '/^(|@)[^@]+@' . $semanticVersion  .'(|\/(?!(.*\/)?\.\.(\/|$)).*)$/';
    }

    public function getPackageName(): string
    {
        if (isset($this->packageName)) {
            return $this->packageName;
        }
        $startsWithAt = str_starts_with($this->internal, '@');
        $parts = explode('@', substr($this->internal, $startsWithAt ? 1 : 0), 2);
        assert(count($parts) === 2);
        $this->packageName = ($startsWithAt ? '@' : '') . $parts[0];
        return $this->packageName;
    }

    public function getVersion(): SemanticVersion|Latest
    {
        if (isset($this->version)) {
            return $this->version;
        }
        $packageName = $this->getPackageName();
        $parts = explode('/', substr($this->internal, strlen($packageName) + 1), 2);
        $this->version = Latest::tryFrom($parts[0]) ?? new SemanticVersion($parts[0]);
        return $this->version;
    }

    public function isLatestVersion(): bool
    {
        return $this->getVersion() instanceof Latest;
    }

    public function getPath(): ?string
    {
        if (isset($this->path)) {
            return $this->path ? : null;
        }
        $prefix = $this->getPackageName() . '@' . Utils::toString($this->getVersion());
        $this->path = ltrim(substr($this->internal, strlen($prefix)), '/');
        return $this->path ? : null;
    }
}
