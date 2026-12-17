<?php

declare(strict_types=1);

namespace AnimeCross\Framework\Http;

use JsonException;
use RuntimeException;
use stdClass;

final class Request
{
    /**
     * @param array<string, string> $headers
     * @param array<string, mixed> $queryParameters
     */
    public function __construct(
        private readonly string $method,
        private readonly string $path,
        private readonly array $headers = [],
        private readonly string $body = '',
        private readonly array $queryParameters = [],
    ) {
    }

    public static function fromGlobals(): self
    {
        $requestUri = $_SERVER['REQUEST_URI'] ?? '/';
        $path = parse_url($requestUri, PHP_URL_PATH);
        $body = file_get_contents('php://input');

        if ($body === false) {
            throw new RuntimeException('Unable to read the HTTP request body.');
        }

        $headers = function_exists('getallheaders') ? getallheaders() : [];

        return new self(
            strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET'),
            is_string($path) ? $path : '/',
            is_array($headers) ? $headers : [],
            $body,
            is_array($_GET) ? $_GET : [],
        );
    }

    public function method(): string
    {
        return $this->method;
    }

    public function path(): string
    {
        return $this->path;
    }

    public function body(): string
    {
        return $this->body;
    }

    /**
     * @return array<string, mixed>
     */
    public function queryParameters(): array
    {
        return $this->queryParameters;
    }

    public function query(string $name, mixed $default = null): mixed
    {
        return array_key_exists($name, $this->queryParameters)
            ? $this->queryParameters[$name]
            : $default;
    }

    /**
     * @return array<string, mixed>
     * @throws ClientRequestException
     */
    public function json(): array
    {
        $contentType = $this->header('Content-Type');
        $mediaType = strtolower(trim(explode(';', $contentType ?? '', 2)[0]));

        if (preg_match('~^application/(?:[a-z0-9][a-z0-9.+-]*\+)?json$~', $mediaType) !== 1) {
            throw new ClientRequestException(
                415,
                'UNSUPPORTED_MEDIA_TYPE',
                'The request content type must be JSON.',
            );
        }

        try {
            $decoded = json_decode($this->body, false, 512, JSON_THROW_ON_ERROR);
        } catch (JsonException $exception) {
            throw new ClientRequestException(
                400,
                'INVALID_JSON',
                'The request body contains invalid JSON.',
                $exception,
            );
        }

        if (!$decoded instanceof stdClass) {
            throw new ClientRequestException(
                400,
                'INVALID_JSON',
                'The JSON request body must be an object.',
            );
        }

        return self::normalizeJsonValue($decoded);
    }

    public function header(string $name): ?string
    {
        foreach ($this->headers as $headerName => $value) {
            if (strcasecmp($headerName, $name) === 0) {
                return $value;
            }
        }

        return null;
    }

    private static function normalizeJsonValue(mixed $value): mixed
    {
        if ($value instanceof stdClass) {
            $normalized = [];

            foreach (get_object_vars($value) as $key => $nestedValue) {
                $normalized[$key] = self::normalizeJsonValue($nestedValue);
            }

            return $normalized;
        }

        if (is_array($value)) {
            return array_map(self::normalizeJsonValue(...), $value);
        }

        return $value;
    }
}
