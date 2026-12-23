<?php
namespace Apie\IntegrationTests\Apie\TypeDemo\Actions;

use Apie\Core\Attributes\Requires;
use Apie\Core\Attributes\StaticCheck;
use Apie\Core\ContextConstants;
use Apie\IntegrationTests\Apie\TypeDemo\Resources\User;
use Apie\Maker\ValueObjects\ClassNameReference;
use Apie\Maker\ValueObjects\VendorValueObject;
use Faker\Generator;

class FakerTest
{
    public function __construct(
        private readonly Generator $faker
    ) {
    }
    public function fake(
        VendorValueObject|ClassNameReference $className
    ): mixed {
        return $this->faker->fakeClass($className->toNative());
    }

    #[StaticCheck(new Requires(ContextConstants::OAUTH))]
    public function verifyAuthentication(string $user, string $password): User
    {
        if ($user === 'random' && $password === 'random') {
            return $this->faker->fakeClass(User::class);
        }
        throw new \LogicException('nope');
    }
}
