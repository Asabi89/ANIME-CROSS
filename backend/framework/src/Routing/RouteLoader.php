<?php

declare(strict_types=1);

namespace AnimeCross\Framework\Routing;

use AnimeCross\Framework\Core\Container;
use Closure;
use InvalidArgumentException;
use RuntimeException;
use UnexpectedValueException;

final class RouteLoader
{
    public function __construct(private readonly string $routeDirectory)
    {
    }

    public function load(Router $router, Container $container): void
    {
        if (!is_dir($this->routeDirectory)) {
            throw new InvalidArgumentException(sprintf(
                'Route directory "%s" does not exist.',
                $this->routeDirectory,
            ));
        }

        $routeFiles = glob($this->routeDirectory . DIRECTORY_SEPARATOR . '*.php');

        if ($routeFiles === false) {
            throw new RuntimeException(sprintf(
                'Unable to list route files in "%s".',
                $this->routeDirectory,
            ));
        }

        sort($routeFiles, SORT_STRING);

        foreach ($routeFiles as $routeFile) {
            $registerRoutes = require $routeFile;

            if (!$registerRoutes instanceof Closure) {
                throw new UnexpectedValueException(sprintf(
                    'Route file "%s" must return a closure.',
                    $routeFile,
                ));
            }

            $registerRoutes($router, $container);
        }
    }
}
