<?php

declare(strict_types=1);

use AnimeCross\Framework\Core\Application;
use AnimeCross\Framework\Core\Container;
use AnimeCross\Framework\Exception\ExceptionHandler;
use AnimeCross\Framework\Http\ClientRequestException;
use AnimeCross\Framework\Http\Request;
use AnimeCross\Framework\Http\Response;
use AnimeCross\Framework\Routing\RouteLoader;
use AnimeCross\Framework\Routing\Router;

require dirname(__DIR__) . '/vendor/autoload.php';

function assertSameValue(mixed $expected, mixed $actual, string $message): void
{
    if ($expected !== $actual) {
        throw new RuntimeException(sprintf(
            "%s\nExpected: %s\nActual: %s",
            $message,
            var_export($expected, true),
            var_export($actual, true),
        ));
    }
}

function assertThrows(callable $callback, string $expectedClass, string $message): Throwable
{
    try {
        $callback();
    } catch (Throwable $exception) {
        if ($exception instanceof $expectedClass) {
            return $exception;
        }

        throw new RuntimeException(
            sprintf('%s Expected %s, got %s.', $message, $expectedClass, $exception::class),
            0,
            $exception,
        );
    }

    throw new RuntimeException(sprintf('%s Expected %s to be thrown.', $message, $expectedClass));
}

$container = new Container();
$router = new Router();
$router->get('/api/v1/matches/{matchId}', static fn (
    Request $request,
    array $parameters,
    Container $container,
): Response =>
    Response::json(['matchId' => $parameters['matchId']])
);

$matchedResponse = $router->dispatch(new Request('GET', '/api/v1/matches/match-123'), $container);
assertSameValue(200, $matchedResponse->statusCode(), 'A matching route should return HTTP 200.');
assertSameValue(
    '{"matchId":"match-123"}',
    $matchedResponse->body(),
    'Route parameters should be decoded and passed to the handler.',
);

$missingResponse = $router->dispatch(new Request('GET', '/api/v1/unknown'), $container);
assertSameValue(404, $missingResponse->statusCode(), 'An unknown route should return HTTP 404.');

$methodResponse = $router->dispatch(new Request('POST', '/api/v1/matches/match-123'), $container);
assertSameValue(405, $methodResponse->statusCode(), 'A known route with the wrong method should return HTTP 405.');
assertSameValue('GET', $methodResponse->header('Allow'), 'The allowed method should be returned.');

$request = new Request(
    'POST',
    '/echo',
    ['Content-Type' => 'application/json; charset=utf-8'],
    '{"name":"ANIME-CROSS","profile":{"rank":1},"tags":["one","two"]}',
    ['page' => '2'],
);
assertSameValue('2', $request->query('page'), 'Query parameters should be available by name.');
assertSameValue('fallback', $request->query('missing', 'fallback'), 'Query parameters should support defaults.');
assertSameValue(
    ['name' => 'ANIME-CROSS', 'profile' => ['rank' => 1], 'tags' => ['one', 'two']],
    $request->json(),
    'A JSON object with an application/json content type should be parsed.',
);

$unsupportedType = assertThrows(
    static fn (): array => (new Request('POST', '/echo', ['Content-Type' => 'text/plain'], '{}'))->json(),
    ClientRequestException::class,
    'Non-JSON request content types should be rejected.',
);
assertSameValue(415, $unsupportedType->statusCode(), 'Unsupported content types should return HTTP 415.');

$invalidJson = assertThrows(
    static fn (): array => (new Request('POST', '/echo', ['Content-Type' => 'application/json'], '{'))->json(),
    ClientRequestException::class,
    'Malformed JSON should be rejected.',
);
assertSameValue(400, $invalidJson->statusCode(), 'Malformed JSON should return HTTP 400.');

$nonObjectJson = assertThrows(
    static fn (): array => (new Request('POST', '/echo', ['Content-Type' => 'application/json'], '[]'))->json(),
    ClientRequestException::class,
    'The API should reject non-object JSON request bodies.',
);
assertSameValue(400, $nonObjectJson->statusCode(), 'A non-object JSON body should return HTTP 400.');

assertThrows(
    static fn (): Response => new Response('', 200, ['X-Test' => "ok\r\nX-Injected: yes"]),
    InvalidArgumentException::class,
    'Response headers must reject CRLF injection.',
);
assertThrows(
    static fn (): Response => new Response('', 200, ['Bad Header' => 'value']),
    InvalidArgumentException::class,
    'Response headers must reject invalid names.',
);
assertSameValue(
    'application/json; charset=utf-8',
    Response::json(['success' => true])->header('Content-Type'),
    'JSON responses should retain their content type.',
);

$loggedExceptions = [];
$exceptionHandler = new ExceptionHandler(static function (Throwable $exception) use (&$loggedExceptions): void {
    $loggedExceptions[] = $exception;
});
$clientErrorResponse = $exceptionHandler->handle($invalidJson);
assertSameValue(400, $clientErrorResponse->statusCode(), 'Client errors should retain their HTTP status.');
$internalErrorResponse = $exceptionHandler->handle(new RuntimeException('private server detail'));
assertSameValue(500, $internalErrorResponse->statusCode(), 'Unexpected errors should return HTTP 500.');
assertSameValue(1, count($loggedExceptions), 'Unexpected server errors should be logged once.');
assertSameValue(
    false,
    str_contains($internalErrorResponse->body(), 'private server detail'),
    'Internal exception details must not be sent to clients.',
);

$factoryCalls = 0;
$container->factory('service', static function () use (&$factoryCalls): stdClass {
    $factoryCalls++;

    return new stdClass();
});
$service = $container->get('service');
assertSameValue($service, $container->get('service'), 'Factories should be cached after their first resolution.');
assertSameValue(1, $factoryCalls, 'A cached factory should only run once.');

$container->factory('first', static fn (Container $container): object => $container->get('second'));
$container->factory('second', static fn (Container $container): object => $container->get('first'));
assertThrows(
    static fn (): object => $container->get('first'),
    LogicException::class,
    'Circular service dependencies should be reported.',
);

$applicationContainer = new Container();
$registerServices = require dirname(__DIR__) . '/config/services.php';
$registerServices($applicationContainer);

$applicationRouter = new Router();
(new RouteLoader(dirname(__DIR__) . '/routes'))->load($applicationRouter, $applicationContainer);

$application = new Application($applicationRouter, $applicationContainer, $exceptionHandler);
$healthResponse = $application->handle(new Request('GET', '/health'));
assertSameValue(200, $healthResponse->statusCode(), 'The technical health route should load from its route file.');
assertSameValue(
    '{"success":true,"data":{"status":"ok"}}',
    $healthResponse->body(),
    'The health route should resolve its controller through the container.',
);
$missingResponse = $application->handle(new Request('GET', '/not-registered'));
assertSameValue(404, $missingResponse->statusCode(), 'Unknown application routes should return HTTP 404.');

fwrite(STDOUT, "Backend foundation tests passed.\n");
