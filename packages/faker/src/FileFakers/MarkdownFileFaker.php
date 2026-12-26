<?php
namespace Apie\Faker\FileFakers;

use Apie\Faker\Interfaces\ApieFileFaker;
use Apie\Faker\Tabular\RandomRecords;
use DateTimeImmutable;
use Faker\Generator;
use Nyholm\Psr7\Stream;

/**
 * Generates a markdown document with a title and a random selection of blocks (lists, tables, code, quotes, ...).
 */
final class MarkdownFileFaker implements ApieFileFaker
{
    private const BLOCKS = ['paragraph', 'bulletList', 'numberedList', 'taskList', 'table', 'codeBlock', 'quote', 'section'];
    private const LANGUAGES = ['php', 'typescript', 'json', 'bash'];

    public function createOriginalFilename(Generator $faker): string
    {
        return $faker->word() . '.md';
    }

    public function createMimeType(): string
    {
        return 'text/markdown';
    }

    public static function isSupported(): bool
    {
        return true;
    }

    /** @return resource */
    public function createResource(Generator $faker, string $originalFilename, string $mimeType): mixed
    {
        return Stream::create($this->createMarkdown($faker))->detach();
    }

    private function createMarkdown(Generator $faker): string
    {
        $markdown = '# ' . ucfirst(rtrim($faker->sentence($faker->numberBetween(2, 5)), '.')) . "\n\n"
            . $this->paragraph($faker);
        foreach ($faker->randomElements(self::BLOCKS, $faker->numberBetween(3, 6)) as $block) {
            $markdown .= $this->$block($faker);
        }

        return $markdown;
    }

    private function inline(Generator $faker): string
    {
        $sentence = $faker->sentence($faker->numberBetween(8, 16));
        $words = explode(' ', $sentence);
        $words[$faker->numberBetween(0, count($words) - 1)] = '**' . $faker->word() . '**';
        $words[$faker->numberBetween(0, count($words) - 1)] = '*' . $faker->word() . '*';
        $words[$faker->numberBetween(0, count($words) - 1)] = '`' . $faker->word() . '`';
        if ($faker->boolean(40)) {
            $words[] = '[' . $faker->word() . '](' . $faker->url() . ')';
        }

        return implode(' ', $words);
    }

    private function paragraph(Generator $faker): string
    {
        return $this->inline($faker) . "\n\n";
    }

    private function heading(Generator $faker): string
    {
        return '## ' . ucfirst($faker->words($faker->numberBetween(1, 3), true)) . "\n\n";
    }

    private function section(Generator $faker): string
    {
        return $this->heading($faker) . $this->paragraph($faker) . '### ' . ucfirst($faker->words(2, true)) . "\n\n" . $this->paragraph($faker);
    }

    private function bulletList(Generator $faker): string
    {
        $list = $this->heading($faker);
        for ($i = 0, $n = $faker->numberBetween(3, 6); $i < $n; $i++) {
            $list .= '- ' . $faker->sentence(5) . "\n";
            if ($faker->boolean(20)) {
                $list .= '  - ' . $faker->sentence(3) . "\n";
            }
        }

        return $list . "\n";
    }

    private function numberedList(Generator $faker): string
    {
        $list = $this->heading($faker);
        for ($i = 1, $n = $faker->numberBetween(3, 6); $i <= $n; $i++) {
            $list .= $i . '. ' . $faker->sentence(5) . "\n";
        }

        return $list . "\n";
    }

    private function taskList(Generator $faker): string
    {
        $list = $this->heading($faker);
        for ($i = 0, $n = $faker->numberBetween(3, 5); $i < $n; $i++) {
            $list .= '- [' . ($faker->boolean() ? 'x' : ' ') . '] ' . $faker->sentence(4) . "\n";
        }

        return $list . "\n";
    }

    private function table(Generator $faker): string
    {
        $records = RandomRecords::create($faker, 3, 8);
        $names = $records->getColumnNames();
        $table = $this->heading($faker)
            . '| ' . implode(' | ', array_map($this->cell(...), $names)) . " |\n"
            . '|' . str_repeat(' --- |', count($names)) . "\n";
        foreach ($records as $record) {
            $cells = [];
            foreach ($record as $value) {
                $cells[] = $this->cell($value instanceof DateTimeImmutable ? $value->format('Y-m-d') : (string) $value);
            }
            $table .= '| ' . implode(' | ', $cells) . " |\n";
        }

        return $table . "\n";
    }

    private function cell(mixed $value): string
    {
        return str_replace(['|', "\r", "\n"], ['\\|', ' ', ' '], (string) $value);
    }

    private function codeBlock(Generator $faker): string
    {
        $language = $faker->randomElement(self::LANGUAGES);
        $name = $faker->word();
        $code = match ($language) {
            'php' => '<?php' . "\n" . 'function ' . $name . '(string $value): string' . "\n{\n    return strtoupper(\$value);\n}",
            'typescript' => 'export function ' . $name . '(value: string): string {' . "\n    return value.toUpperCase();\n}",
            'json' => json_encode([$name => $faker->words(3), 'enabled' => $faker->boolean()], JSON_PRETTY_PRINT),
            default => 'echo "' . $faker->sentence(3) . '"' . "\n" . $name . ' --verbose',
        };

        return $this->heading($faker) . '```' . $language . "\n" . $code . "\n```\n\n";
    }

    private function quote(Generator $faker): string
    {
        return '> ' . $faker->sentence(12) . "\n> \n> — " . $faker->name() . "\n\n";
    }
}
