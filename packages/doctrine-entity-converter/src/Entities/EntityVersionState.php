<?php

namespace Apie\DoctrineEntityConverter\Entities;

use Doctrine\ORM\Mapping\Column;
use Doctrine\ORM\Mapping\MappedSuperclass;

#[MappedSuperclass]
class EntityVersionState
{
    public function __construct(
        #[Column(length: 191)]
        public string $boundedContextId,
        #[Column(length: 191)]
        public string $resource,
        #[Column(type: 'integer')]
        public int $version = 0
    ) {
    }
}
