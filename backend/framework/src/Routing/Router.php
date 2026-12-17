<?php

declare(strict_types=1);

namespace AnimeCross\Framework\Routing;

use AnimeCross\Framework\Core\Container;
use AnimeCross\Framework\Http\Request;
use AnimeCross\Framework\Http\Response;
use Closure;
use UnexpectedValueException;

final class Router
{
    /**
     * @var list<array{
     *     method: string,
     *     pattern: string,
     *     parameterNames: list<string>,
     *     handler: Closure
     * }>
     */
    private array $routes = [];

    public function get(string $path, callable $handler): void
    {
        $this->add('GET', $path, $handler);
    }

    public function post(string $path, callable $handler): void
    {
        $this->add('POST', $path, $handler);
    }

    public function patch(string $path, callable $handler): void
    {
        $this->add('PATCH', $path, $handler);
    }

    public function delete(string $path, callable $handler): void
    {
        $this->add('DELETE', $path, $handler);
    }

    public function dispatch(Request $request, Container $container): Response
    {
        $allowedMethods = [];

        foreach ($this->routes as $route) {
            if (preg_match($route['pattern'], $request->path(), $matches) !== 1) {
                continue;
            }

            $allowedMethods[] = $route['method'];

            if ($route['method'] !== $request->method()) {
                continue;
            }

            $parameters = [];

            foreach ($route['parameterNames'] as $name) {
                $parameters[$name] = rawurldecode($matches[$name]);
            }

            $response = ($route['handler'])($request, $parameters, $container);

            if (!$response instanceof Response) {
                throw new UnexpectedValueException('Route handlers must return an HTTP response.');
            }

            return $response;
        }

        if ($allowedMethods !== []) {
            return Response::json([
                'success' => false,
                'error' => [
                    'code' => 'METHOD_NOT_ALLOWED',
                    'message' => 'The HTTP method is not allowed for this route.',
                ],
            ], 405, ['Allow' => implode(', ', array_unique($allowedMethods))]);
        }

        return Response::json([
            'success' => false,
            'error' => [
                'code' => 'NOT_FOUND',
                'message' => 'The requested resource was not found.',
            ],
        ], 404);
    }

    private function add(string $method, string $path, callable $handler): void
    {
        if ($path === '' || $path[0] !== '/') {
            throw new \InvalidArgumentException('Route paths must start with "/".');
        }

        $parameterNames = [];
        $segments = explode('/', trim($path, '/'));
        $patternSegments = [];

        foreach ($segments as $segment) {
            if (preg_match('/^\{([A-Za-z][A-Za-z0-9_]*)\}$/', $segment, $matches) === 1) {
                $parameterNames[] = $matches[1];
                $patternSegments[] = '(?P<' . $matches[1] . '>[^/]+)';
                continue;
            }

            $patternSegments[] = preg_quote($segment, '~');
        }

        $patternPath = $path === '/' ? '/' : '/' . implode('/', $patternSegments);

        $this->routes[] = [
            'method' => $method,
            'pattern' => '~^' . $patternPath . '/?$~D',
            'parameterNames' => $parameterNames,
            'handler' => Closure::fromCallable($handler),
        ];
    }
}
