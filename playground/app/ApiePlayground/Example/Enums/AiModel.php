<?php
namespace App\ApiePlayground\Example\Enums;

/**
 * Small ollama models for the chat agent of the CMS that can run on a cpu.
 */
enum AiModel: string
{
    case Qwen25 = 'qwen2.5:1.5b';
    case Qwen3 = 'qwen3:0.6b';
    case FunctionGemma = 'functiongemma:270m';

    public static function fromConfig(array $config): self
    {
        return self::tryFrom($config['apie']['ai']['chat_model'] ?? '') ?? self::Qwen25;
    }
}
