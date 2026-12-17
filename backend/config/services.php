<?php

declare(strict_types=1);

use AnimeCross\App\Controller\HealthController;
use AnimeCross\Framework\Core\Container;

return static function (Container $container): void {
    $container->factory(
        HealthController::class,
        static fn (Container $container): HealthController => new HealthController(),
    );
};
