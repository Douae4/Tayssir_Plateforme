<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\RegisterRequest;
use App\Http\Requests\LoginRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use App\Models\Contract;
use App\Models\Review;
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
                    'user' => new UserResource($user->load('studentVerification', 'wallet', 'skills', 'portfolios', 'reviewsReceived', 'reviewsReceived.reviewer'))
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

                \App\Services\AdminNotificationService::verificationSubmitted(
                    trim("{$user->first_name} {$user->last_name}"),
                    $user->email,
                    $verification->id
                );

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
            'user' => new UserResource($user->load('studentVerification', 'wallet', 'skills', 'portfolios', 'reviewsReceived', 'reviewsReceived.reviewer'))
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

        if ($user->role === 'student' && !in_array($user->status, ['active', 'pending', 'rejected'])) {
            return response()->json(['message' => 'Only registered student accounts can build profiles.'], 403);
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
            'linkedin_url' => 'nullable|url|max:255',
            'github_url' => 'nullable|url|max:255',
            'portfolio_url' => 'nullable|url|max:255',
            'gitlab_url' => 'nullable|url|max:255',
            'behance_url' => 'nullable|url|max:255',
            'dribbble_url' => 'nullable|url|max:255',
            'education' => 'nullable',
            'experiences' => 'nullable',
            'languages' => 'nullable',
            'certifications' => 'nullable',
            'skills' => 'nullable|array',
            'skills.*' => 'string|max:100',
        ]);

        foreach (['education', 'experiences', 'languages', 'certifications'] as $jsonField) {
            if (isset($validated[$jsonField]) && is_string($validated[$jsonField])) {
                $decoded = json_decode($validated[$jsonField], true);
                $validated[$jsonField] = is_array($decoded) ? $decoded : [];
            }
        }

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

        $skillsToSync = $validated['skills'] ?? null;
        unset($validated['skills'], $validated['cv']);

        $user->update($validated);

        // Sync skills if provided
        if ($skillsToSync !== null) {
            $skillIds = [];
            foreach ($skillsToSync as $skillName) {
                $skill = \App\Models\Skill::firstOrCreate(['name' => trim($skillName)]);
                $skillIds[] = $skill->id;
            }
            $user->skills()->sync($skillIds);
        }

        return response()->json([
            'message' => 'Profile updated successfully',
            'user' => new UserResource($user->load('studentVerification', 'wallet', 'skills', 'portfolios', 'reviewsReceived', 'reviewsReceived.reviewer'))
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

        // Generate a random cryptographically secure 6-digit code
        $code = (string)random_int(100000, 999999);

        // Save token to password_reset_tokens table
        DB::table('password_reset_tokens')->updateOrInsert(
            ['email' => $user->email],
            [
                'token' => Hash::make($code),
                'created_at' => Carbon::now()
            ]
        );

        // Highly professional HTML email log for debugging/PFE demo
        $emailHtml = "\n" . str_repeat('=', 80) . "\n" .
            "📧 EMAIL SENT TO: {$user->email}\n" .
            "📝 SUBJECT: Tayssir - Réinitialisation de votre mot de passe\n" .
            str_repeat('-', 80) . "\n" .
            "<!DOCTYPE html>\n" .
            "<html>\n" .
            "<head>\n" .
            "    <meta charset='utf-8'>\n" .
            "    <style>\n" .
            "        .email-body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f3f4f6; padding: 40px 10px; margin: 0; }\n" .
            "        .email-card { max-width: 580px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06); border: 1px solid #e5e7eb; overflow: hidden; }\n" .
            "        .email-header { background: linear-gradient(135deg, #1e3a8a, #2563eb); padding: 30px; text-align: center; color: #ffffff; }\n" .
            "        .email-logo { font-size: 28px; font-weight: 800; letter-spacing: 1px; color: #ffffff; text-decoration: none; text-shadow: 0 2px 4px rgba(0,0,0,0.1); }\n" .
            "        .email-logo span { color: #38bdf8; }\n" .
            "        .email-content { padding: 40px 30px; color: #1f2937; line-height: 1.7; }\n" .
            "        .greeting { font-size: 18px; font-weight: 700; color: #111827; margin-bottom: 16px; }\n" .
            "        .instructions { font-size: 15px; color: #4b5563; margin-bottom: 24px; }\n" .
            "        .code-container { text-align: center; margin: 35px 0; }\n" .
            "        .code-box { font-size: 36px; font-weight: 800; letter-spacing: 8px; color: #1e3a8a; background-color: #eff6ff; padding: 18px 40px; border-radius: 10px; border: 2px dashed #3b82f6; display: inline-block; box-shadow: inset 0 2px 4px rgba(0,0,0,0.02); font-family: monospace; }\n" .
            "        .warning-text { font-size: 13px; color: #ef4444; background-color: #fef2f2; border-left: 4px solid #ef4444; padding: 12px 16px; border-radius: 6px; margin-bottom: 24px; }\n" .
            "        .footer { text-align: center; font-size: 12px; color: #9ca3af; background-color: #f9fafb; padding: 25px 20px; border-top: 1px solid #e5e7eb; }\n" .
            "    </style>\n" .
            "</head>\n" .
            "<body>\n" .
            "    <div class='email-body'>\n" .
            "        <div class='email-card'>\n" .
            "            <div class='email-header'>\n" .
            "                <div class='email-logo'>TAYSSIR<span>.</span></div>\n" .
            "            </div>\n" .
            "            <div class='email-content'>\n" .
            "                <div class='greeting'>Bonjour {$user->first_name} {$user->last_name},</div>\n" .
            "                <div class='instructions'>Nous avons reçu une demande de réinitialisation de mot de passe pour votre compte sur <strong>Tayssir</strong>. Veuillez saisir le code de validation sécurisé ci-dessous sur l'interface de l'application pour définir votre nouveau mot de passe.</div>\n" .
            "                <div class='code-container'>\n" .
            "                    <div class='code-box'>{$code}</div>\n" .
            "                </div>\n" .
            "                <div class='warning-text'><strong>Attention :</strong> Ce code de réinitialisation est strictement confidentiel et expirera automatiquement dans <strong>15 minutes</strong>. Si vous n'avez pas initié cette action, vous pouvez ignorer cet e-mail en toute sécurité.</div>\n" .
            "                <div>L'équipe de support Tayssir</div>\n" .
            "            </div>\n" .
            "            <div class='footer'>\n" .
            "                <p>&copy; " . date('Y') . " Tayssir Freelance. Tous droits réservés.</p>\n" .
            "            </div>\n" .
            "        </div>\n" .
            "    </div>\n" .
            "</body>\n" .
            "</html>\n" .
            str_repeat('=', 80) . "\n";

        \Illuminate\Support\Facades\Log::info($emailHtml);

        return response()->json([
            'message' => 'Password reset code logged successfully.',
            'reset_code' => $code // Returning the code directly for easy testing in mock/PFE frontend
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

        // Enforce strict 15-minute expiration
        if (Carbon::parse($reset->created_at)->addMinutes(15)->isPast()) {
            return response()->json(['message' => 'The reset code has expired.'], 422);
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

        $query->with(['skills', 'studentVerification', 'portfolios', 'reviewsReceived', 'reviewsReceived.reviewer'])
            ->withCount(['reviewsReceived', 'contractsAsStudent as completed_projects_count' => function ($q) {
                $q->where('status', 'completed');
            }]);

        if ($request->boolean('top')) {
            $freelancers = $query->get()->sortByDesc(function ($user) {
                return $user->reviewsReceived->avg('rating') ?? 0;
            })->take(12)->values();
        } else {
            $freelancers = $query->latest()->get();
        }

        return UserResource::collection($freelancers);
    }

    /**
     * Public platform statistics for landing page
     */
    public function platformStats()
    {
        $totalStudents = User::where('role', 'student')->where('status', 'active')->count();
        $totalClients = User::where('role', 'client')->count();
        $totalProjects = Contract::where('status', 'completed')->count();
        $avgRating = Review::avg('rating');
        $satisfactionRate = $avgRating ? round($avgRating, 1) : 0;

        $topFreelancers = User::where('role', 'student')
            ->where('status', 'active')
            ->with(['skills', 'reviewsReceived'])
            ->withCount(['reviewsReceived', 'contractsAsStudent as completed_projects_count' => function ($q) {
                $q->where('status', 'completed');
            }])
            ->get()
            ->sortByDesc(fn ($u) => $u->reviewsReceived->avg('rating') ?? 0)
            ->take(6)
            ->values();

        $topRated = User::where('role', 'student')
            ->where('status', 'active')
            ->with(['skills', 'reviewsReceived'])
            ->withCount('reviewsReceived')
            ->get()
            ->filter(fn ($u) => $u->reviews_count > 0)
            ->sortByDesc(fn ($u) => $u->reviewsReceived->avg('rating') ?? 0)
            ->take(6)
            ->values();

        $recentProjects = Contract::where('status', 'completed')
            ->with(['mission:id,title,category_id', 'mission.category:id,name', 'student:id,first_name,last_name,avatar'])
            ->latest()
            ->take(6)
            ->get()
            ->map(function ($contract) {
                return [
                    'id' => $contract->id,
                    'title' => $contract->mission?->title,
                    'category' => $contract->mission?->category?->name,
                    'student_name' => $contract->student
                        ? $contract->student->first_name . ' ' . $contract->student->last_name
                        : null,
                    'student_avatar' => \App\Support\MediaHelper::url($contract->student?->avatar),
                    'amount' => (float) $contract->amount,
                    'completed_at' => $contract->updated_at?->diffForHumans(),
                ];
            });

        return response()->json([
            'total_students' => $totalStudents,
            'total_clients' => $totalClients,
            'total_projects' => $totalProjects,
            'satisfaction_rate' => $satisfactionRate,
            'top_freelancers' => UserResource::collection($topFreelancers),
            'top_rated' => UserResource::collection($topRated),
            'recent_projects' => $recentProjects,
        ]);
    }

    /**
     * Show a specific freelancer by ID
     */
    public function showFreelancer(Request $request, $id)
    {
        $query = User::where('role', 'student');

        if ($request->user() && ($request->user()->role === 'admin' || $request->user()->role === 'client' || $request->user()->id == $id)) {
            // Admin, clients, and the student themselves can see pending/active profiles
            $query->whereIn('status', ['active', 'pending']);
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

