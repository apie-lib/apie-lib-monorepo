<?php

namespace Apie\DoctrineEntityConverter\CodeGenerators;

use Apie\DoctrineEntityConverter\Entities\EntityVersionState;
use Apie\StorageMetadataBuilder\Interfaces\RunGeneratedCodeContextInterface;
use Apie\StorageMetadataBuilder\Mediators\GeneratedCodeContext;
use Doctrine\ORM\Mapping\Table;
use Doctrine\ORM\Mapping\UniqueConstraint;
use Nette\PhpGenerator\ClassType;
use Nette\PhpGenerator\Literal;

class AddEntityVersion implements RunGeneratedCodeContextInterface
{
    public function run(GeneratedCodeContext $generatedCodeContext): void
    {
        $versionTableName = 'apie_version';
        $table = new ClassType($versionTableName);
        // required for the atomic increment in DoctrineEntityDatalayer
        $table->addAttribute(Table::class, [
            'uniqueConstraints' => [
                new Literal('new \\' . UniqueConstraint::class . '(fields: ?)', [['boundedContextId', 'resource']]),
            ],
        ]);
        $table->setExtends(EntityVersionState::class);
        // @phpstan-ignore assign.propertyProtectedSet
        $generatedCodeContext->generatedCode->generatedCodeHashmap[$versionTableName] = $table;
    }
}
