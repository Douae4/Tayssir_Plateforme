<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\RegisterRequest;
use App\Http\Requests\LoginRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use App\Models\StudentVerification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Carbon\Carbon;
use Exception;

class AuthController extends Controller
{
    /**
     * Register a new Student or Client
     */
    public function register(RegisterRequest $request)
    {
        $validated = $request->validated();

        try {
            return DB::transaction(function () use ($request, $validated) {
                $role = $validated['role'];

                // Create user
                $user = User::create([
                    'first_name' => $validated['first_name'],
                    'last_name' => $validated['last_name'],
                    'email' => $validated['email'],
                    'password' => Hash::make($validated['password']),
                    'role' => $role,
                    'phone' => $validated['phone'] ?? null,
                    'date_of_birth' => $validated['date_of_birth'] ?? null,
                    'company_name' => $validated['company_name'] ?? null,
                    'company_website' => $validated['company_website'] ?? null,
                    'city' => $validated['city'] ?? null,
                    'status' => $role === 'student' ? 'pending' : 'active',
                ]);

                // Handle student-specific documents or create placeholder
                if ($user->role === 'student') {
                    $schoolName = $validated['school_name'] ?? 'Établissement à renseigner';
                    $diplomaPath = $request->hasFile('diploma_file') ? $request->file('diploma_file')->store('verifications/diplomas') : null;
                    $cardPath = $request->hasFile('student_card') ? $request->file('student_card')->store('verifications/cards') : null;

                    StudentVerification::create([
                        'user_id' => $user->id,
                        'school_name' => $schoolName,
                        'diploma_file' => $diplomaPath,
                        'student_card' => $cardPath,
                        'verification_status' => 'pending'
                    ]);
                }

                // Initialize Wallet
                $user->wallet()->create(['balance' => 0.00]);

                // Create sanctum token
                $token = $user->createToken('auth_token')->plainTextToken;

                return response()->json([
                    'message' => 'User registered successfully',
                    'access_token' => $token,
                    'token_type' => 'Bearer',
                    'user' => new UserResource($user->load('studentVerification', 'wallet'))
                ], 201);
            });
        } catch (Exception $e) {
            return response()->json([
                'message' => 'Registration failed: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Submit student verification documents
     */
    public function submitVerification(Request $request)
    {
        $user = $request->user();
        if ($user->role !== 'student') {
            return response()->json(['message' => 'Only student accounts require verification.'], 403);
        }

        $validated = $request->validate([
            'school_name' => 'required|string|max:255',
            'student_card' => 'required|file|mimes:pdf,jpg,png,jpeg|max:5120',
            'diploma_file' => 'required|file|mimes:pdf,jpg,png,jpeg|max:5120',
        ]);

        try {
            return DB::transaction(function () use ($request, $validated, $user) {
                // Save files
                $cardPath = $request->file('student_card')->store('verifications/cards');
                $diplomaPath = $request->file('diploma_file')->store('verifications/diplomas');

                // Update or create StudentVerification
                $verification = StudentVerification::updateOrCreate(
                    ['user_id' => $user->id],
                    [
                        'school_name' => $validated['school_name'],
                        'student_card' => $cardPath,
                        'diploma_file' => $diplomaPath,
                        'verification_status' => 'pending'
                    ]
                );

                // Update User status to pending (needs admin review) and save city
                $user->update([
                    'status' => 'pending',
                    'city' => $request->input('city') ?? $user->city
                ]);

                return response()->json([
                    'message' => 'Verification documents submitted successfully.',
                    'user' => new UserResource($user->load('studentVerification', 'wallet'))
                ]);
            });
        } catch (Exception $e) {
            return response()->json(['message' => 'Verification submission failed: ' . $e->getMessage()], 500);
        }
    }

    /**
     * Serve private verification files securely checking authorizations
     */
    public function getVerificationFile(Request $request, $type, $filename)
    {
        $user = $request->user();

        if (!in_array($type, ['cards', 'diplomas'])) {
            abort(404, 'File type not found');
        }

        $filePath = "verifications/{$type}/{$filename}";

        $verification = StudentVerification::where('student_card', $filePath)
            ->orWhere('diploma_file', $filePath)
            ->first();

        if (!$verification) {
            abort(404, 'Verification document not found');
        }

        if ($user->role !== 'admin' && $user->id !== $verification->user_id) {
            abort(403, 'Unauthorized access to verification files');
        }

        if (!Storage::disk('local')->exists($filePath)) {
            abort(404, 'File does not exist in storage');
        }

        return response()->file(storage_path('app/' . $filePath));
    }

    /**
     * Login User and return API token
     */
    public function login(LoginRequest $request)
    {
        $validated = $request->validated();

        $user = User::where('email', $validated['email'])->first();

        if (!$user || !Hash::check($validated['password'], $user->password)) {
            return response()->json(['message' => 'Invalid login credentials'], 401);
        }

        if ($user->status === 'suspended') {
            return response()->json(['message' => 'Account suspended. Please contact support.'], 403);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Login successful',
            'access_token' => $token,
            'token_type' => 'Bearer',
            'user' => new UserResource($user->load('studentVerification', 'wallet'))
        ]);
    }

    /**
     * Logout user by deleting their access token
     */
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        return response()->json(['message' => 'Successfully logged out']);
    }

    /**
     * Fetch the currently authenticated user profile
     */
    public function me(Request $request)
    {
        $user = $request->user()->load('studentVerification', 'wallet', 'skills', 'portfolios', 'reviewsReceived', 'reviewsReceived.reviewer');
        return response()->json([
            'user' => new UserResource($user)
        ]);
    }

    /**
     * Update current user profile details
     */
    public function updateProfile(Request $request)
    {
        $user = $request->user();

        if ($user->role === 'student' && $user->status !== 'active') {
            return response()->json(['message' => 'Only approved students can build profiles or upload CVs.'], 403);
        }

        $validated = $request->validate([
            'first_name' => 'sometimes|string|max:255',
            'last_name' => 'sometimes|string|max:255',
            'bio' => 'nullable|string',
            'phone' => 'nullable|string|max:20',
            'city' => 'nullable|string|max:255',
            'company_name' => 'nullable|string|max:255',
            'company_website' => 'nullable|string|max:255',
            'avatar' => 'nullable|image|mimes:jpeg,png,jpg|max:2048',
            'cv' => 'nullable|file|mimes:pdf,docx,doc|max:5120',
            'skills' => 'nullable|array',
            'skills.*' => 'string|max:100',
        ]);

        if ($request->hasFile('avatar')) {
            // Delete old avatar if exists
            if ($user->avatar) {
                Storage::disk('public')->delete($user->avatar);
            }
            $validated['avatar'] = $request->file('avatar')->store('avatars', 'public');
        }

        if ($request->hasFile('cv')) {
            // Delete old CV if exists
            if ($user->cv_path) {
                Storage::disk('public')->delete($user->cv_path);
            }
            $validated['cv_path'] = $request->file('cv')->store('cvs', 'public');
        }

        $user->update($validated);

        // Sync skills if provided
        if (isset($validated['skills'])) {
            $skillIds = [];
            foreach ($validated['skills'] as $skillName) {
                $skill = \App\Models\Skill::firstOrCreate(['name' => trim($skillName)]);
                $skillIds[] = $skill->id;
            }
            $user->skills()->sync($skillIds);
        }

        return response()->json([
            'message' => 'Profile updated successfully',
            'user' => new UserResource($user->load('studentVerification', 'wallet', 'skills', 'portfolios'))
        ]);
    }

    /**
     * Update language preference and dark mode settings
     */
    public function updateSettings(Request $request)
    {
        $user = $request->user();

        $validated = $request->validate([
            'language' => 'required|in:en,fr,ar',
            'dark_mode' => 'required|boolean'
        ]);

        $user->update($validated);

        return response()->json([
            'message' => 'Settings updated successfully',
            'user' => new UserResource($user->load('wallet'))
        ]);
    }

    /**
     * Forgot Password simulation
     */
    public function forgotPassword(Request $request)
    {
        $request->validate(['email' => 'required|email']);

        $user = User::where('email', $request->email)->first();

        if (!$user) {
            return response()->json(['message' => 'No user found with that email address.'], 404);
        }

        // Generate a random 6-character code/token
        $token = strtoupper(Str::random(6));

        // Save token to password_resets table
        DB::table('password_reset_tokens')->updateOrInsert(
            ['email' => $user->email],
            [
                'token' => Hash::make($token),
                'created_at' => Carbon::now()
            ]
        );

        // Log token locally (since it is a mock environment/PFE)
        \Illuminate\Support\Facades\Log::info("Password reset code for {$user->email}: {$token}");

        return response()->json([
            'message' => 'Password reset code logged successfully.',
            'reset_code' => $token // Returning the code directly for easy testing in mock/PFE frontend
        ]);
    }

    /**
     * Reset Password using token
     */
    public function resetPassword(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'token' => 'required|string',
            'password' => 'required|string|min:8|confirmed'
        ]);

        $reset = DB::table('password_reset_tokens')->where('email', $request->email)->first();

        if (!$reset || !Hash::check($request->token, $reset->token)) {
            return response()->json(['message' => 'Invalid reset token or email address.'], 422);
        }

        $user = User::where('email', $request->email)->first();
        if ($user) {
            $user->password = Hash::make($request->password);
            $user->save();

            // Clear the token
            DB::table('password_reset_tokens')->where('email', $request->email)->delete();

            return response()->json(['message' => 'Password reset successfully. You can now login.']);
        }

        return response()->json(['message' => 'User not found.'], 404);
    }

    /**
     * List student freelancers (dynamic query)
     */
    public function listFreelancers(Request $request)
    {
        $query = User::where('role', 'student');

        // Optional: Admin can see all, clients and students see only active/approved ones
        if ($request->user() && $request->user()->role === 'admin') {
            // Keep all
        } else {
            $query->where('status', 'active');
        }

        if ($request->has('search') && $request->search !== '') {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('first_name', 'like', '%' . $search . '%')
                  ->orWhere('last_name', 'like', '%' . $search . '%')
                  ->orWhere('bio', 'like', '%' . $search . '%');
            });
        }

        if ($request->has('city') && $request->city !== '' && $request->city !== 'Toutes') {
            $query->where('city', $request->city);
        }

        $freelancers = $query->with(['skills', 'studentVerification', 'portfolios', 'reviewsReceived', 'reviewsReceived.reviewer'])->latest()->get();
        return UserResource::collection($freelancers);
    }

    /**
     * Show a specific freelancer by ID
     */
    public function showFreelancer(Request $request, $id)
    {
        $query = User::where('role', 'student');

        if ($request->user() && $request->user()->role === 'admin') {
            // Admin can see any freelancer regardless of status
        } else {
            $query->where('status', 'active');
        }

        $freelancer = $query->with(['skills', 'studentVerification', 'portfolios', 'reviewsReceived', 'reviewsReceived.reviewer'])
            ->find($id);

        if (!$freelancer) {
            return response()->json(['message' => 'Freelancer not found or not active'], 404);
        }

        return response()->json([
            'user' => new UserResource($freelancer)
        ]);
    }
}

