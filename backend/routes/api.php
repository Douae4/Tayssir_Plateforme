<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\MissionController;
use App\Http\Controllers\Api\ContractController;
use App\Http\Controllers\Api\WalletController;
use App\Http\Controllers\Api\MessageController;
use App\Http\Controllers\Api\ReviewController;
use App\Http\Controllers\Api\AdminController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// Public Auth Endpoints
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
});
Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
Route::post('/reset-password', [AuthController::class, 'resetPassword']);

// Sanctum Protected Routes
Route::middleware('auth:sanctum')->group(function () {
    
    // Authenticated User & Profile
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/profile', [AuthController::class, 'updateProfile']);
    Route::put('/settings', [AuthController::class, 'updateSettings']);
    Route::get('/freelancers', [AuthController::class, 'listFreelancers']);
    Route::get('/freelancers/{id}', [AuthController::class, 'showFreelancer']);
    Route::post('/portfolios', [\App\Http\Controllers\Api\PortfolioController::class, 'store']);
    Route::delete('/portfolios/{portfolio}', [\App\Http\Controllers\Api\PortfolioController::class, 'destroy']);

    // Verification submission
    Route::post('/verification/submit', [AuthController::class, 'submitVerification']);
    Route::get('/verifications/file/{type}/{filename}', [AuthController::class, 'getVerificationFile']);

    // Marketplace / Missions (Read-only for all logged users)
    Route::get('/missions', [MissionController::class, 'index']);
    Route::get('/missions/{mission}', [MissionController::class, 'show']);

    // Client-Specific Missions Actions
    Route::middleware('role:client')->group(function () {
        Route::post('/missions', [MissionController::class, 'store']);
        Route::put('/missions/{mission}', [MissionController::class, 'update']);
        Route::delete('/missions/{mission}', [MissionController::class, 'destroy']);
        Route::get('/missions/{mission}/applications', [MissionController::class, 'getApplications']);
        Route::post('/applications/{application}/accept', [MissionController::class, 'acceptApplication']);
        Route::post('/applications/{application}/reject', [MissionController::class, 'rejectApplication']);
        
        // Escrow releases
        Route::post('/contracts/{contract}/confirm', [ContractController::class, 'confirm']);
    });

    // Student-Specific Missions Actions
    Route::middleware('role:student')->group(function () {
        Route::post('/missions/{mission}/apply', [MissionController::class, 'apply']);
        
        // Deliverables
        Route::post('/contracts/{contract}/deliver', [ContractController::class, 'deliver']);
    });

    // Contracts (Shared access, checked via Policy inside controllers)
    Route::get('/contracts', [ContractController::class, 'index']);
    Route::get('/contracts/{contract}', [ContractController::class, 'show']);
    Route::post('/contracts/{contract}/dispute', [ContractController::class, 'dispute']);
    
    // Reviews system (Accessible by both participants upon completion)
    Route::post('/contracts/{contract}/reviews', [ReviewController::class, 'store']);

    // Wallet System
    Route::get('/wallet', [WalletController::class, 'index']);
    Route::post('/wallet/deposit', [WalletController::class, 'deposit']); // simulated deposit gate
    Route::post('/wallet/withdraw', [WalletController::class, 'requestWithdrawal']);

    // Messaging & Conversation Thread
    Route::get('/conversations', [MessageController::class, 'index']);
    Route::post('/conversations', [MessageController::class, 'createConversation']);
    Route::get('/conversations/{conversation}/messages', [MessageController::class, 'show']);
    Route::post('/conversations/{conversation}/messages', [MessageController::class, 'store']);
    Route::post('/messages/{message}/seen', [MessageController::class, 'markAsSeen']);

    // Report account
    Route::post('/reports', [AdminController::class, 'reportUser']);

    // Administrative APIs (Protected by admin role middleware)
    Route::middleware('role:admin')->prefix('admin')->group(function () {
        Route::get('/dashboard', [AdminController::class, 'dashboardStats']);
        Route::get('/users', [AdminController::class, 'listUsers']);
        
        // Student verifications queue
        Route::get('/verifications', [AdminController::class, 'listVerifications']);
        Route::post('/verifications/{verification}/verify', [AdminController::class, 'verifyStudent']);
        Route::post('/verification/{verification}/approve', [AdminController::class, 'approveVerification']);
        Route::post('/verification/{verification}/reject', [AdminController::class, 'rejectVerification']);
        
        // Account moderation
        Route::post('/users/{user}/suspend', [AdminController::class, 'suspendUser']);
        Route::post('/users/{user}/unsuspend', [AdminController::class, 'unsuspendUser']);
        
        // Dispute arbitration
        Route::get('/disputes', [AdminController::class, 'listDisputes']);
        Route::post('/disputes/{dispute}/resolve', [AdminController::class, 'resolveDispute']);
        Route::get('/disputes/{dispute}/messages', [AdminController::class, 'getDisputeMessages']);
        
        // Revenues & Withdrawals
        Route::get('/revenues', [AdminController::class, 'revenueStats']);
        Route::post('/withdrawals/{withdrawal}/approve', [AdminController::class, 'approveWithdrawal']);
        Route::post('/withdrawals/{withdrawal}/reject', [AdminController::class, 'rejectWithdrawal']);
        
        // User logs and reports
        Route::get('/reports', [AdminController::class, 'listReports']);
        Route::get('/logs', [AdminController::class, 'listLogs']);
    });

});
