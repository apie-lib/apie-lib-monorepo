<?php
namespace Apie\Tests\Faker\FileFakers;

use Apie\Faker\FileFakerFactory;
use Apie\Faker\FileFakers\MarkdownFileFaker;
use Faker\Factory;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

class MarkdownFileFakerTest extends TestCase
{
    public static function seeds(): iterable
    {
        foreach (range(1, 10) as $seed) {
            yield [$seed];
        }
    }

    #[DataProvider('seeds')]
    public function test_it_creates_a_markdown_document(int $seed): void
    {
        $faker = Factory::create();
        $faker->seed($seed);
        $testItem = new MarkdownFileFaker();
        $this->assertSame('text/markdown', $testItem->createMimeType());
        $this->assertStringEndsWith('.md', $testItem->createOriginalFilename($faker));
        $resource = $testItem->createResource($faker, 'test.md', 'text/markdown');
        $contents = stream_get_contents($resource, null, 0);
        $this->assertMatchesRegularExpression('/\A# \S/', $contents);
        $this->assertGreaterThan(3, substr_count($contents, "\n\n"));
    }

    public function test_it_is_discovered_by_the_file_faker_factory(): void
    {
        $classes = array_map('get_class', FileFakerFactory::getSupportedFileFakers());
        $this->assertContains(MarkdownFileFaker::class, $classes);
    }
}
