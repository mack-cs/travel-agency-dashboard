<?php

namespace App\Exceptions;

use Throwable;

class Handler {
    public function render($request, Throwable $e)
{
    if ($request->expectsJson()) {
        return response()->json([
            'status' => 'error',
            'message' => $e->getMessage(),
        ], 500);
    }

    return parent::render($request, $e);
}
}

