<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);
    
    // Publicly accessible missions (with sanctum for user auth context if needed, but here it's inside sanctum middleware)
    Route::get('/missions', [\App\Http\Controllers\Api\MissionController::class, 'index']);
    Route::get('/missions/{mission}', [\App\Http\Controllers\Api\MissionController::class, 'show']);

    // Admin Routes
    Route::middleware('role:admin')->prefix('admin')->group(function () {
        // ... admin routes
    });

    // Student Routes
    Route::middleware('role:student')->prefix('student')->group(function () {
        Route::post('/missions/{mission}/apply', [\App\Http\Controllers\Api\MissionController::class, 'apply']);
    });

    // Client Routes
    Route::middleware('role:client')->prefix('client')->group(function () {
        Route::post('/missions', [\App\Http\Controllers\Api\MissionController::class, 'store']);
    });
});
