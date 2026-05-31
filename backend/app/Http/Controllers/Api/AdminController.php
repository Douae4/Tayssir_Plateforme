<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\StudentVerification;
use App\Models\Dispute;
use App\Models\Report;
use App\Models\AdminLog;
use App\Models\Contract;
use App\Models\Mission;
use App\Services\WalletService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Exception;

class AdminController extends Controller
{
    protected $walletService;

    public function __construct(WalletService $walletService)
    {
        $this->walletService = $walletService;
    }

    /**
     * Get platform statistics for the Admin Dashboard
     */
    public function dashboardStats(Request $request)
    {
        // Platform KPIs
        $totalUsers = User::count();
        $totalStudents = User::where('role', 'student')->count();
        $totalClients = User::where('role', 'client')->count();
        
        $activeMissions = Mission::where('status', 'in_progress')->count();
        $openMissions = Mission::where('status', 'open')->count();
        
        $totalEscrowHeld = Contract::where('status', 'active')
            ->orWhere('status', 'delivered')
            ->sum('amount');
            
        $totalRevenue = Contract::where('status', 'completed')->sum('amount');
        
        $pendingVerifications = StudentVerification::where('verification_status', 'pending')->count();
        $activeDisputes = Dispute::where('status', 'open')->count();

        return response()->json([
            'stats' => [
                'users' => [
                    'total' => $totalUsers,
                    'students' => $totalStudents,
                    'clients' => $totalClients
                ],
                'missions' => [
                    'active' => $activeMissions,
                    'open' => $openMissions
                ],
                'escrow' => [
                    'held' => (float)$totalEscrowHeld,
                    'released' => (float)$totalRevenue
                ],
                'pending_verifications' => $pendingVerifications,
                'active_disputes' => $activeDisputes
            ]
        ]);
    }

    /**
     * List all platform users
     */
     public function listUsers(Request $request)
     {
         $users = User::with('studentVerification')->latest()->get();
         return response()->json(['users' => $users]);
     }

    /**
     * List all student verification requests
     */
    public function listVerifications(Request $request)
    {
        $verifications = StudentVerification::with('user')->latest()->get();
        return response()->json(['verifications' => $verifications]);
    }

    /**
     * Approve or reject a student's verification request
     */
    public function verifyStudent(Request $request, StudentVerification $verification)
    {
        $validated = $request->validate([
            'status' => 'required|in:approved,rejected',
        ]);

        try {
            DB::transaction(function () use ($verification, $validated, $request) {
                $status = $validated['status'];
                $verification->update([
                    'verification_status' => $status,
                    'reviewed_by' => $request->user()->id,
                    'reviewed_at' => now(),
                ]);

                // Update the student user status accordingly
                $user = $verification->user;
                $user->status = ($status === 'approved') ? 'active' : 'rejected';
                $user->save();

                // Create app notification for student
                \App\Models\Notification::create([
                    'user_id' => $user->id,
                    'type' => 'verification',
                    'icon' => $status === 'approved' ? '🎓' : '❌',
                    'text' => $status === 'approved' 
                        ? 'Félicitations ! Votre compte étudiant a été approuvé par l\'administrateur. Vous êtes maintenant visible dans la liste des freelances et pouvez postuler aux projets.' 
                        : 'Désolé, votre demande de vérification étudiant a été rejetée. Veuillez soumettre à nouveau des documents valides.',
                    'read' => false
                ]);

                // Log the action
                AdminLog::create([
                    'admin_id' => $request->user()->id,
                    'action' => "student_verification_{$status}",
                    'target' => "User ID #{$user->id} ({$user->first_name} {$user->last_name})"
                ]);
            });

            return response()->json([
                'message' => "Student verification has been successfully " . $validated['status'] . ".",
                'verification' => $verification->load('user')
            ]);

        } catch (Exception $e) {
            return response()->json(['message' => 'Verification processing failed: ' . $e->getMessage()], 400);
        }
    }

    /**
     * Approve student verification
     */
    public function approveVerification(Request $request, StudentVerification $verification)
    {
        try {
            DB::transaction(function () use ($verification, $request) {
                $verification->update([
                    'verification_status' => 'approved',
                    'reviewed_by' => $request->user()->id,
                    'reviewed_at' => now(),
                ]);

                // Update the student user status accordingly
                $user = $verification->user;
                $user->status = 'active';
                $user->save();

                // Create app notification
                \App\Models\Notification::create([
                    'user_id' => $user->id,
                    'type' => 'verification',
                    'icon' => '🎓',
                    'text' => 'Félicitations ! Votre compte étudiant a été approuvé par l\'administrateur. Vous êtes maintenant visible dans la liste des freelances et pouvez postuler aux projets.',
                    'read' => false
                ]);

                // Log the action
                AdminLog::create([
                    'admin_id' => $request->user()->id,
                    'action' => 'student_verification_approved',
                    'target' => "User ID #{$user->id} ({$user->first_name} {$user->last_name})"
                ]);
            });

            return response()->json([
                'message' => 'Student verification has been successfully approved.',
                'verification' => $verification->load('user')
            ]);
        } catch (Exception $e) {
            return response()->json(['message' => 'Verification approval failed: ' . $e->getMessage()], 400);
        }
    }

    /**
     * Reject student verification
     */
    public function rejectVerification(Request $request, StudentVerification $verification)
    {
        try {
            DB::transaction(function () use ($verification, $request) {
                $verification->update([
                    'verification_status' => 'rejected',
                    'reviewed_by' => $request->user()->id,
                    'reviewed_at' => now(),
                ]);

                // Update the student user status accordingly
                $user = $verification->user;
                $user->status = 'rejected';
                $user->save();

                // Create app notification
                \App\Models\Notification::create([
                    'user_id' => $user->id,
                    'type' => 'verification',
                    'icon' => '❌',
                    'text' => 'Désolé, votre demande de vérification étudiant a été rejetée. Veuillez soumettre à nouveau des documents valides.',
                    'read' => false
                ]);

                // Log the action
                AdminLog::create([
                    'admin_id' => $request->user()->id,
                    'action' => 'student_verification_rejected',
                    'target' => "User ID #{$user->id} ({$user->first_name} {$user->last_name})"
                ]);
            });

            return response()->json([
                'message' => 'Student verification has been successfully rejected.',
                'verification' => $verification->load('user')
            ]);
        } catch (Exception $e) {
            return response()->json(['message' => 'Verification rejection failed: ' . $e->getMessage()], 400);
        }
    }

    /**
     * Suspend a user account
     */
    public function suspendUser(Request $request, User $user)
    {
        if ($user->role === 'admin') {
            return response()->json(['message' => 'Admin accounts cannot be suspended.'], 400);
        }

        $user->update(['status' => 'suspended']);

        // Log the action
        AdminLog::create([
            'admin_id' => $request->user()->id,
            'action' => 'user_suspend',
            'target' => "User ID #{$user->id} ({$user->first_name} {$user->last_name})"
        ]);

        return response()->json(['message' => 'User account suspended successfully.']);
    }

    /**
     * Activate/Unsuspend a user account
     */
    public function unsuspendUser(Request $request, User $user)
    {
        $status = ($user->role === 'student') ? 'pending' : 'active';
        
        // If student verification was already approved, make active directly
        if ($user->role === 'student' && $user->studentVerification && $user->studentVerification->verification_status === 'approved') {
            $status = 'active';
        }

        $user->update(['status' => $status]);

        // Log the action
        AdminLog::create([
            'admin_id' => $request->user()->id,
            'action' => 'user_unsuspend',
            'target' => "User ID #{$user->id} ({$user->first_name} {$user->last_name})"
        ]);

        return response()->json(['message' => 'User account activated/unsuspended successfully.']);
    }

    /**
     * List all disputes opened by users
     */
    public function listDisputes(Request $request)
    {
        $disputes = Dispute::with(['contract.client', 'contract.student', 'contract.mission'])->latest()->get();
        return response()->json(['disputes' => $disputes]);
    }

    /**
     * Resolve a contract dispute by releasing funds or refunding
     */
    public function resolveDispute(Request $request, Dispute $dispute)
    {
        $validated = $request->validate([
            'action' => 'required|in:release_to_student,refund_to_client',
        ]);

        $contract = $dispute->contract;

        if ($contract->status !== 'disputed') {
            return response()->json(['message' => 'Only disputed contracts can be resolved.'], 400);
        }

        if ($dispute->status === 'resolved') {
            return response()->json(['message' => 'This dispute has already been resolved.'], 400);
        }

        try {
            DB::transaction(function () use ($dispute, $contract, $validated, $request) {
                $action = $validated['action'];

                if ($action === 'release_to_student') {
                    // Release funds to student wallet
                    $this->walletService->releaseEscrow($contract);
                    $contract->update(['status' => 'completed']);
                    $contract->mission->update(['status' => 'completed']);
                } else {
                    // Refund client wallet
                    $this->walletService->refundEscrow($contract);
                    $contract->update(['status' => 'cancelled']);
                    $contract->mission->update(['status' => 'cancelled']);
                }

                // Resolve dispute
                $dispute->update([
                    'status' => 'resolved',
                    'resolved_by' => $request->user()->id,
                ]);

                // Log the action
                AdminLog::create([
                    'admin_id' => $request->user()->id,
                    'action' => "dispute_resolve_{$action}",
                    'target' => "Dispute ID #{$dispute->id} (Contract #{$contract->id})"
                ]);
            });

            return response()->json([
                'message' => 'Dispute resolved successfully.',
                'dispute' => $dispute->load('contract')
            ]);

        } catch (Exception $e) {
            return response()->json(['message' => 'Failed to resolve dispute: ' . $e->getMessage()], 400);
        }
    }

    /**
     * Submit a report against another user (Accessible by clients and students)
     */
    public function reportUser(Request $request)
    {
        $validated = $request->validate([
            'reported_user_id' => 'required|exists:users,id',
            'reason' => 'required|string|min:10|max:1000',
        ]);

        $report = Report::create([
            'reporter_id' => $request->user()->id,
            'reported_user_id' => $validated['reported_user_id'],
            'reason' => $validated['reason'],
        ]);

        $reporter = $request->user();
        $reported = User::find($validated['reported_user_id']);
        \App\Services\AdminNotificationService::reportSubmitted(
            trim("{$reporter->first_name} {$reporter->last_name}"),
            $reported ? trim("{$reported->first_name} {$reported->last_name}") : 'Utilisateur #' . $validated['reported_user_id'],
            $validated['reason']
        );

        return response()->json([
            'message' => 'Report submitted successfully. Admins will investigate.',
            'report' => $report
        ], 201);
    }

    /**
     * List all reports submitted by users
     */
    public function listReports(Request $request)
    {
        $reports = Report::with(['reporter', 'reportedUser'])->latest()->get();
        return response()->json(['reports' => $reports]);
    }

    /**
     * View admin activity logs
     */
    public function listLogs(Request $request)
    {
        $logs = AdminLog::with('admin')->latest()->get();
        return response()->json(['logs' => $logs]);
    }

    /**
     * Get platform revenue stats and withdrawal requests
     */
    public function revenueStats(Request $request)
    {
        $totalRevenue = (float) \App\Models\Contract::where('status', 'completed')->sum('commission');
        $pendingEscrow = (float) \App\Models\Contract::whereIn('status', ['active', 'delivered', 'disputed'])->sum('amount');
        
        $withdrawalRequests = \App\Models\WithdrawalRequest::with('user')->latest()->get();

        return response()->json([
            'total_revenue' => $totalRevenue,
            'pending_escrow' => $pendingEscrow,
            'withdrawal_requests' => $withdrawalRequests
        ]);
    }

    /**
     * Approve student withdrawal request
     */
    public function approveWithdrawal(Request $request, \App\Models\WithdrawalRequest $withdrawal)
    {
        if ($withdrawal->status !== 'pending') {
            return response()->json(['message' => 'Cette demande de retrait a déjà été traitée.'], 400);
        }

        try {
            DB::transaction(function () use ($withdrawal, $request) {
                $withdrawal->update(['status' => 'approved']);

                // Log the action
                AdminLog::create([
                    'admin_id' => $request->user()->id,
                    'action' => 'withdrawal_approve',
                    'target' => "Withdrawal Request ID #{$withdrawal->id} for User #{$withdrawal->user_id}"
                ]);
            });

            return response()->json([
                'message' => 'Demande de retrait approuvée avec succès.',
                'withdrawal' => $withdrawal->load('user')
            ]);
        } catch (Exception $e) {
            return response()->json(['message' => 'Échec de l\'approbation: ' . $e->getMessage()], 400);
        }
    }

    /**
     * Reject student withdrawal request
     */
    public function rejectWithdrawal(Request $request, \App\Models\WithdrawalRequest $withdrawal)
    {
        if ($withdrawal->status !== 'pending') {
            return response()->json(['message' => 'Cette demande de retrait a déjà été traitée.'], 400);
        }

        try {
            DB::transaction(function () use ($withdrawal, $request) {
                $withdrawal->update(['status' => 'rejected']);

                // Refund the amount back to student wallet
                $student = $withdrawal->user;
                $wallet = $student->wallet()->firstOrCreate(['user_id' => $student->id], ['balance' => 0]);
                $wallet->balance += $withdrawal->amount;
                $wallet->save();

                // Record transaction history
                $wallet->transactions()->create([
                    'type' => 'deposit',
                    'amount' => $withdrawal->amount,
                    'description' => "Remboursement suite au rejet de la demande de retrait ID #" . $withdrawal->id,
                ]);

                // Log the action
                AdminLog::create([
                    'admin_id' => $request->user()->id,
                    'action' => 'withdrawal_reject',
                    'target' => "Withdrawal Request ID #{$withdrawal->id} for User #{$withdrawal->user_id}"
                ]);
            });

            return response()->json([
                'message' => 'Demande de retrait rejetée avec succès.',
                'withdrawal' => $withdrawal->load('user')
            ]);
        } catch (Exception $e) {
            return response()->json(['message' => 'Échec du rejet: ' . $e->getMessage()], 400);
        }
    }

    /**
     * Get chat messages between client and student for dispute review
     */
    public function getDisputeMessages(Request $request, Dispute $dispute)
    {
        $contract = $dispute->contract;
        if (!$contract) {
            return response()->json(['messages' => []]);
        }

        // Find conversation containing both client and student
        $conversation = \App\Models\Conversation::whereHas('users', function ($q) use ($contract) {
            $q->where('user_id', $contract->client_id);
        })->whereHas('users', function ($q) use ($contract) {
            $q->where('user_id', $contract->student_id);
        })->first();

        if (!$conversation) {
            return response()->json(['messages' => []]);
        }

        $messages = \App\Models\Message::where('conversation_id', $conversation->id)
            ->with('sender')
            ->oldest()
            ->get();

        return response()->json([
            'messages' => $messages
        ]);
    }
}
