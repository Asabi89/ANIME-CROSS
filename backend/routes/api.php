<?php

declare(strict_types=1);

use AnimeCross\App\Controller\HealthController;
use AnimeCross\Framework\Core\Container;
use AnimeCross\Framework\Http\Request;
use AnimeCross\Framework\Http\Response;
use AnimeCross\Framework\Routing\Router;

return static function (Router $router, Container $container): void {
    $router->get('/health', static function (
        Request $request,
        array $parameters,
        Container $container,
    ): Response {
        $controller = $container->get(HealthController::class);

        if (!$controller instanceof HealthController) {
            throw new \LogicException('The health controller service has an invalid type.');
        }

        return $controller($request, $parameters);
    });
};
