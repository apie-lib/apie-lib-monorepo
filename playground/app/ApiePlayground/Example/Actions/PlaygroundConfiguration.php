<?php
namespace App\ApiePlayground\Example\Actions;

use Apie\Core\Attributes\Internal;
use Apie\Core\Attributes\PrefillMethod;
use Apie\HtmlBuilders\Interfaces\ComponentRendererInterface;
use App\ApiePlayground\Example\Dtos\ApieConfiguration;
use App\ApiePlayground\Example\Enums\SelectedLayout;
use Symfony\Component\Yaml\Yaml;

class PlaygroundConfiguration
{
    public const SF_CONFIG_FILE = '/var/www/html/config/packages/apie.yaml';

    public const LV_CONFIG_FILE = '/var/www/html/config/apie.php';

    // Laravel's config sanitizer drops unknown keys, so the selected layout is stored separately.
    public const LV_LAYOUT_FILE = '/var/www/html/var/playground-layout.txt';

    #[Internal]
    public static function readLaravelLayout(): SelectedLayout
    {
        $layout = is_file(self::LV_LAYOUT_FILE) ? trim((string) file_get_contents(self::LV_LAYOUT_FILE)) : '';

        return SelectedLayout::tryFrom($layout) ?? SelectedLayout::Ionic;
    }

    public static function getConfigFile(): string
    {
        return file_exists(self::SF_CONFIG_FILE) ? self::SF_CONFIG_FILE : self::LV_CONFIG_FILE;
    }

    public static function readRawConfiguration(): array
    {
        $configFile = PlaygroundConfiguration::getConfigFile();
        if ($configFile === self::SF_CONFIG_FILE) {
            return Yaml::parseFile(self::SF_CONFIG_FILE);
        } else {
            return ['apie' => require(self::LV_CONFIG_FILE)];
        }
    }

    #[Internal]
    public static function fillInConfiguration()
    {
        return [
            'apieConfiguration' => ApieConfiguration::createFromConfig(),
        ];
    }

    #[PrefillMethod('fillInConfiguration')]
    public function applyConfiguration(
        ApieConfiguration $apieConfiguration
    ): ApieConfiguration {
        $contents = self::readRawConfiguration();
        $configFile = PlaygroundConfiguration::getConfigFile();
        if ($configFile === self::SF_CONFIG_FILE) {
            $doSave = function () use (&$contents) {
                file_put_contents(self::SF_CONFIG_FILE, Yaml::dump($contents));
            };
        } else {
            $doSave = function () use (&$contents, $apieConfiguration) {
                file_put_contents(self::LV_LAYOUT_FILE, $apieConfiguration->layout->value);
                file_put_contents(
                    self::LV_CONFIG_FILE,
                    '<?php' . PHP_EOL . 'use Apie\LaravelApie\Config\ValidateAndSanitizeConfig;' . PHP_EOL . 'return ValidateAndSanitizeConfig::process(' . var_export($contents['apie'], true) . ');'
                );
            };
        }
        
        $contents['apie']['datalayers']['default_datalayer'] = $apieConfiguration->datalayerImplementation->toClass()->name;
        $contents['apie']['doctrine'] = $apieConfiguration->usedDatabaseConnection->toDoctrineSetting();
        $contents['apie']['ai']['chat_model'] = $apieConfiguration->aiModel->value;
        $contents['services'][ComponentRendererInterface::class] = $apieConfiguration->layout->toServiceDefinition();
        $doSave();
        return ApieConfiguration::createFromConfig();
    }

    public function resetConfiguration(): ApieConfiguration
    {
        $configFile = self::getConfigFile();
        if (is_file(self::LV_LAYOUT_FILE)) {
            unlink(self::LV_LAYOUT_FILE);
        }
        file_put_contents(
            $configFile,
            file_get_contents('/var/www/html/' . basename($configFile))
        );
        return ApieConfiguration::createFromConfig();
    }
}