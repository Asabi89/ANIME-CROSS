<?php

declare(strict_types=1);

namespace AnimeCross\Framework\Exception;

use AnimeCross\Framework\Http\Response;
use AnimeCross\Framework\Http\ClientRequestException;
use Closure;
use Throwable;

final class ExceptionHandler
{
    public function __construct(private readonly ?Closure $logger = null)
    {
    }

    public function handle(Throwable $exception): Response
    {
        if ($exception instanceof ClientRequestException) {
            return Response::json([
                'success' => false,
                'error' => [
                    'code' => $exception->errorCode(),
                    'message' => $exception->getMessage(),
                ],
            ], $exception->statusCode());
        }

        if ($this->logger === null) {
            error_log($exception->__toString());
        } else {
            ($this->logger)($exception);
        }

        return Response::json([
            'success' => false,
            'error' => [
                'code' => 'INTERNAL_SERVER_ERROR',
                'message' => 'An internal error occurred.',
            ],
        ], 500);
    }
}
