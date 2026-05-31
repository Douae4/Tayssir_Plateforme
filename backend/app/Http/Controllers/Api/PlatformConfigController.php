<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\AdminNotificationService;

class PlatformConfigController extends Controller
{
    public function publicConfig()
    {
        return response()->json([
            'support_email' => AdminNotificationService::supportEmail(),
            'admin_email' => AdminNotificationService::adminEmail(),
            'app_name' => config('app.name', 'TAYSSIR'),
        ]);
    }

    public function contact(\Illuminate\Http\Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:120',
            'email' => 'required|email|max:255',
            'message' => 'required|string|max:5000',
        ]);

        AdminNotificationService::contactMessage(
            $validated['name'],
            $validated['email'],
            $validated['message']
        );

        return response()->json([
            'message' => 'Votre message a été transmis à notre équipe.',
        ]);
    }
}
