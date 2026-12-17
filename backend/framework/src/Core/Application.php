<?php

declare(strict_types=1);

namespace AnimeCross\Framework\Core;

use AnimeCross\Framework\Exception\ExceptionHandler;
use AnimeCross\Framework\Http\Request;
use AnimeCross\Framework\Http\Response;
use AnimeCross\Framework\Routing\Router;
use Throwable;

final class Application
{
    public function __construct(
        private readonly Router $router,
        private readonly Container $container,
        private readonly ExceptionHandler $exceptionHandler,
    ) {
    }

    public function handle(Request $request): Response
    {
        try {
            return $this->router->dispatch($request, $this->container);
        } catch (Throwable $exception) {
            return $this->exceptionHandler->handle($exception);
        }
    }

    public function run(Request $request): void
    {
        $this->handle($request)->send();
    }
}
