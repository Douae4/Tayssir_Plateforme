<?php
namespace App\Services;

use App\Models\User;
use App\Models\Contract;
use App\Models\Wallet;
use App\Models\WalletTransaction;
use Illuminate\Support\Facades\DB;
use Exception;

class WalletService
{
    /**
     * Deposit funds into a user's wallet
     */
    public function deposit(User $user, float $amount, string $description = 'Simulated Deposit'): Wallet
    {
        if ($amount <= 0) {
            throw new Exception('Deposit amount must be greater than zero.');
        }

        return DB::transaction(function () use ($user, $amount, $description) {
            $wallet = $user->wallet()->firstOrCreate(['user_id' => $user->id], ['balance' => 0]);
            
            $wallet->balance += $amount;
            $wallet->save();

            $wallet->transactions()->create([
                'type' => 'deposit',
                'amount' => $amount,
                'description' => $description,
            ]);

            return $wallet;
        });
    }

    /**
     * Lock client's funds in escrow when a contract is created/active
     */
    public function holdInEscrow(Contract $contract): void
    {
        DB::transaction(function () use ($contract) {
            $client = $contract->client;
            $wallet = $client->wallet()->firstOrCreate(['user_id' => $client->id], ['balance' => 0]);

            if ($wallet->balance < $contract->amount) {
                throw new Exception('Insufficient wallet balance to fund this contract.');
            }

            // Deduct from client's balance
            $wallet->balance -= $contract->amount;
            $wallet->save();

            // Record escrow hold transaction
            $wallet->transactions()->create([
                'type' => 'escrow_hold',
                'amount' => $contract->amount,
                'description' => "Escrow hold for Contract #" . $contract->id . " - " . $contract->mission->title,
            ]);
        });
    }

    /**
     * Release held escrow funds to the student upon successful completion
     */
    public function releaseEscrow(Contract $contract): void
    {
        DB::transaction(function () use ($contract) {
            $student = $contract->student;
            $wallet = $student->wallet()->firstOrCreate(['user_id' => $student->id], ['balance' => 0]);

            // Deduct platform commission (e.g. 10%)
            $commission = $contract->amount * 0.10;
            $netAmount = $contract->amount - $commission;

            // Save commission to contract
            $contract->update(['commission' => $commission]);

            // Release net funds to student wallet
            $wallet->balance += $netAmount;
            $wallet->save();

            // Record escrow release transaction
            $wallet->transactions()->create([
                'type' => 'escrow_release',
                'amount' => $netAmount,
                'description' => "Escrow release for Contract #" . $contract->id . " - " . $contract->mission->title . " (Platform Commission 10%: " . $commission . " MAD, Paid: " . $netAmount . " MAD)",
            ]);
        });
    }

    /**
     * Refund escrow funds back to the client in case of cancelled or resolved-in-favor disputes
     */
    public function refundEscrow(Contract $contract): void
    {
        DB::transaction(function () use ($contract) {
            $client = $contract->client;
            $wallet = $client->wallet()->firstOrCreate(['user_id' => $client->id], ['balance' => 0]);

            // Refund to client wallet
            $wallet->balance += $contract->amount;
            $wallet->save();

            // Record refund transaction
            $wallet->transactions()->create([
                'type' => 'refund',
                'amount' => $contract->amount,
                'description' => "Escrow refund for Contract #" . $contract->id . " - " . $contract->mission->title,
            ]);
        });
    }
}
