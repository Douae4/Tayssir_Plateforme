<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\StudentVerification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $validated = $request->validate([
            'first_name' => 'required|string|max:255',
            'last_name'  => 'required|string|max:255',
            'email'      => 'required|string|email|max:255|unique:users',
            'password'   => 'required|string|min:8|confirmed',
            'role'       => 'required|in:student,client',
            'phone'      => 'nullable|string|max:20',
            
            // Student specific fields
            'school_name'  => 'required_if:role,student|string|max:255',
            'diploma_file' => 'required_if:role,student|file|mimes:pdf,jpg,png|max:2048',
            'student_card' => 'required_if:role,student|file|mimes:pdf,jpg,png|max:2048',
        ]);

        $user = User::create([
            'first_name' => $validated['first_name'],
            'last_name'  => $validated['last_name'],
            'email'      => $validated['email'],
            'password'   => Hash::make($validated['password']),
            'role'       => $validated['role'],
            'phone'      => $validated['phone'] ?? null,
            'status'     => $validated['role'] === 'student' ? 'pending' : 'active',
        ]);

        if ($user->role === 'student') {
            $diplomaPath = $request->file('diploma_file')->store('verifications/diplomas', 'public');
            $cardPath = $request->file('student_card')->store('verifications/cards', 'public');

            StudentVerification::create([
                'user_id' => $user->id,
                'school_name' => $validated['school_name'],
                'diploma_file' => $diplomaPath,
                'student_card' => $cardPath,
                'verification_status' => 'pending'
            ]);
        }

        // Initialize Wallet for everyone
        $user->wallet()->create(['balance' => 0]);

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'User registered successfully',
            'access_token' => $token,
            'token_type' => 'Bearer',
            'user' => $user->load('studentVerification', 'wallet')
        ], 201);
    }

    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json(['message' => 'Invalid login credentials'], 401);
        }

        if ($user->status === 'suspended') {
            return response()->json(['message' => 'Account suspended'], 403);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'access_token' => $token,
            'token_type' => 'Bearer',
            'user' => $user->load('wallet')
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        return response()->json(['message' => 'Successfully logged out']);
    }
    
    public function me(Request $request)
    {
        return response()->json($request->user()->load('studentVerification', 'wallet'));
    }
}
