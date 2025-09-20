<?php

namespace App\Exceptions;
use Throwable;
use Illuminate\Foundation\Exceptions\Handler as ExceptionHandler;
use Illuminate\Auth\Access\AuthorizationException;

class Handler extends ExceptionHandler {
   public function render($request, Throwable $exception)
{
    if ($exception instanceof AuthorizationException) {
        if ($request->inertia()) {
            return response()->json([
                'message' => $exception->getMessage().'Forbidden-403' ?: 'You are not authorized to perform this action.'
            ], 403);
        }
    }

    return parent::render($request, $exception);
}

 public function register(): void
    {
        // 👇 Put it right here
        $this->renderable(function (AuthorizationException $e, $request) {
            if ($request->inertia() || $request->expectsJson()) {
                return response()->json([
                    'error' => 'You are not authorized to perform this action.'
                ], 422); // 👈 Inertia will now pass this to router.onError()
            }
        });
    }
}

