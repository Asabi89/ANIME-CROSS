<?php

declare(strict_types=1);

namespace AnimeCross\Framework\Core;

use Closure;
use LogicException;
use UnexpectedValueException;

final class Container
{
    /** @var array<string, object> */
    private array $instances = [];

    /** @var array<string, Closure> */
    private array $factories = [];

    /** @var array<string, true> */
    private array $resolving = [];

    public function set(string $id, object $service): void
    {
        $this->assertIdentifier($id);
        unset($this->factories[$id]);
        $this->instances[$id] = $service;
    }

    public function factory(string $id, Closure $factory): void
    {
        $this->assertIdentifier($id);
        unset($this->instances[$id]);
        $this->factories[$id] = $factory;
    }

    public function get(string $id): object
    {
        if (array_key_exists($id, $this->instances)) {
            return $this->instances[$id];
        }

        if (!array_key_exists($id, $this->factories)) {
            throw new LogicException(sprintf('Service "%s" is not registered.', $id));
        }

        if (isset($this->resolving[$id])) {
            $dependencies = implode(' -> ', [...array_keys($this->resolving), $id]);
            throw new LogicException(sprintf('Circular service dependency detected: %s.', $dependencies));
        }

        $this->resolving[$id] = true;

        try {
            $service = ($this->factories[$id])($this);
            if (!is_object($service)) {
                throw new UnexpectedValueException(sprintf('Factory for "%s" must return an object.', $id));
            }

            $this->instances[$id] = $service;

            return $service;
        } finally {
            unset($this->resolving[$id]);
        }
    }

    private function assertIdentifier(string $id): void
    {
        if (trim($id) === '') {
            throw new LogicException('Service identifiers must not be empty.');
        }
    }
}
