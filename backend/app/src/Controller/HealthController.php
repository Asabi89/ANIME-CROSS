<?php

declare(strict_types=1);

namespace AnimeCross\App\Controller;

use AnimeCross\Framework\Http\Request;
use AnimeCross\Framework\Http\Response;

final class HealthController
{
    /**
     * @param array<string, string> $parameters
     */
    public function __invoke(Request $request, array $parameters): Response
    {
        return Response::json([
            'success' => true,
            'data' => [
                'status' => 'ok',
            ],
        ]);
    }
}
