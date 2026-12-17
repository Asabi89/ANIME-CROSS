<?php

declare(strict_types=1);

use AnimeCross\Framework\Core\Application;
use AnimeCross\Framework\Core\Container;
use AnimeCross\Framework\Exception\ExceptionHandler;
use AnimeCross\Framework\Http\Request;
use AnimeCross\Framework\Routing\RouteLoader;
use AnimeCross\Framework\Routing\Router;

require dirname(__DIR__) . '/vendor/autoload.php';

$container = new Container();
$registerServices = require dirname(__DIR__) . '/config/services.php';
$registerServices($container);

$router = new Router();
(new RouteLoader(dirname(__DIR__) . '/routes'))->load($router, $container);

$application = new Application($router, $container, new ExceptionHandler());
$application->run(Request::fromGlobals());
