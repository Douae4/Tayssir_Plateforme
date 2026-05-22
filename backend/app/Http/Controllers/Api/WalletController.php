<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\WalletTransactionResource;
use App\Services\WalletService;
use Illuminate\Http\Request;
use Exception;

class WalletController extends Controller
{
    protected $walletService;

    public function __construct(WalletService $walletService)
    {
        $this->walletService = $walletService;
    }

    /**
     * Get wallet balance and transaction history
     */
    public function index(Request $request)
    {
        $wallet = $request->user()->wallet()->firstOrCreate(['user_id' => $request->user()->id], ['balance' => 0.00]);
        $transactions = $wallet->transactions()->latest()->get();

        return response()->json([
            'balance' => (float)$wallet->balance,
            'transactions' => WalletTransactionResource::collection($transactions)
        ]);
    }

    /**
     * Simulate depositing money into client's wallet
     */
    public function deposit(Request $request)
    {
        $validated = $request->validate([
            'amount' => 'required|numeric|min:10|max:5000',
        ]);

        try {
            $wallet = $this->walletService->deposit(
                $request->user(),
                $validated['amount'],
                'Simulated Card Deposit'
            );

            return response()->json([
                'message' => 'Simulated deposit successful.',
                'balance' => (float)$wallet->balance
            ]);

        } catch (Exception $e) {
            return response()->json([
                'message' => 'Deposit failed: ' . $e->getMessage()
            ], 400);
        }
    }

    /**
     * Request withdrawal for students
     */
    public function requestWithdrawal(Request $request)
    {
        $user = $request->user();
        if ($user->role !== 'student') {
            return response()->json(['message' => 'Seuls les étudiants peuvent effectuer des demandes de retrait.'], 403);
        }

        $wallet = $user->wallet()->firstOrCreate(['user_id' => $user->id], ['balance' => 0.00]);

        $validated = $request->validate([
            'amount' => 'required|numeric|min:10|max:' . $wallet->balance,
            'bank_details' => 'required|string|max:500',
        ], [
            'amount.max' => 'Solde insuffisant pour ce montant.'
        ]);

        try {
            \Illuminate\Support\Facades\DB::transaction(function () use ($user, $wallet, $validated) {
                // Deduct from wallet balance
                $wallet->balance -= $validated['amount'];
                $wallet->save();

                // Create transaction history
                $wallet->transactions()->create([
                    'type' => 'withdrawal',
                    'amount' => $validated['amount'],
                    'description' => "Demande de retrait bancaire (En attente de validation) - RIB: " . $validated['bank_details'],
                ]);

                // Create withdrawal request
                \App\Models\WithdrawalRequest::create([
                    'user_id' => $user->id,
                    'amount' => $validated['amount'],
                    'status' => 'pending',
                    'bank_details' => $validated['bank_details'],
                ]);
            });

            return response()->json([
                'message' => 'Demande de retrait soumise avec succès.',
                'balance' => (float)$wallet->balance
            ]);
        } catch (Exception $e) {
            return response()->json(['message' => 'La demande a échoué: ' . $e->getMessage()], 400);
        }
    }
}
