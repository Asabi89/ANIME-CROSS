<?php

declare(strict_types=1);

namespace AnimeCross\Framework\Http;

use RuntimeException;
use Throwable;

final class ClientRequestException extends RuntimeException
{
    public function __construct(
        private readonly int $statusCode,
        private readonly string $errorCode,
        string $message,
        ?Throwable $previous = null,
    ) {
        if ($statusCode < 400 || $statusCode > 499) {
            throw new \InvalidArgumentException('Client request exceptions must use a 4xx status code.');
        }

        parent::__construct($message, 0, $previous);
    }

    public function statusCode(): int
    {
        return $this->statusCode;
    }

    public function errorCode(): string
    {
        return $this->errorCode;
    }
}
