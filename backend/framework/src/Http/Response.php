<?php

declare(strict_types=1);

namespace AnimeCross\Framework\Http;

use InvalidArgumentException;
use JsonException;

final class Response
{
    /**
     * @param array<string, string> $headers
     */
    public function __construct(
        private readonly string $body,
        private readonly int $statusCode = 200,
        private readonly array $headers = [],
    ) {
        if ($statusCode < 100 || $statusCode > 599) {
            throw new InvalidArgumentException('HTTP status code must be between 100 and 599.');
        }

        self::validateHeaders($headers);
    }

    /**
     * @param array<string, mixed> $data
     * @throws JsonException
     */
    public static function json(array $data, int $statusCode = 200, array $headers = []): self
    {
        return new self(
            json_encode($data, JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES),
            $statusCode,
            ['Content-Type' => 'application/json; charset=utf-8'] + $headers,
        );
    }

    public function body(): string
    {
        return $this->body;
    }

    public function statusCode(): int
    {
        return $this->statusCode;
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

    public function send(): void
    {
        http_response_code($this->statusCode);

        foreach ($this->headers as $name => $value) {
            header($name . ': ' . $value);
        }

        echo $this->body;
    }

    /**
     * @param array<string, string> $headers
     */
    private static function validateHeaders(array $headers): void
    {
        foreach ($headers as $name => $value) {
            if (
                !is_string($name)
                || preg_match('/^[!#$%&\'*+.^_`|~0-9A-Za-z-]+$/D', $name) !== 1
            ) {
                throw new InvalidArgumentException('HTTP header names must use valid token characters.');
            }

            if (
                !is_string($value)
                || preg_match('/[\x00-\x08\x0A-\x1F\x7F]/', $value) === 1
            ) {
                throw new InvalidArgumentException('HTTP header values must not contain control characters.');
            }
        }
    }
}
