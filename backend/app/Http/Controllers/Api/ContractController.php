<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Contract;
use App\Models\Dispute;
use App\Http\Resources\ContractResource;
use App\Services\WalletService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Exception;

class ContractController extends Controller
{
    protected $walletService;

    public function __construct(WalletService $walletService)
    {
        $this->walletService = $walletService;
    }

    /**
     * List current contracts for the user (Clients & Students)
     */
    public function index(Request $request)
    {
        $user = $request->user();
        
        if ($user->role === 'client') {
            $contracts = Contract::where('client_id', $user->id)
                ->with(['mission', 'client', 'student'])
                ->latest()
                ->get();
        } else {
            $contracts = Contract::where('student_id', $user->id)
                ->with(['mission', 'client', 'student'])
                ->latest()
                ->get();
        }

        return ContractResource::collection($contracts);
    }

    /**
     * View details of a specific contract
     */
    public function show(Contract $contract)
    {
        $this->authorize('view', $contract);
        return new ContractResource($contract->load(['mission', 'client', 'student']));
    }

    /**
     * Freelancer delivers work for an active contract
     */
    public function deliver(Request $request, Contract $contract)
    {
        $this->authorize('deliver', $contract);

        $contract->update([
            'status' => 'delivered',
            'delivery_date' => now()
        ]);

        return response()->json([
            'message' => 'Work marked as delivered successfully.',
            'contract' => new ContractResource($contract->load(['mission', 'client', 'student']))
        ]);
    }

    /**
     * Client confirms delivery, releasing funds from escrow to student wallet
     */
    public function confirm(Request $request, Contract $contract)
    {
        $this->authorize('confirm', $contract);

        try {
            DB::transaction(function () use ($contract) {
                // Update contract status
                $contract->update(['status' => 'completed']);
                
                // Update mission status
                $contract->mission->update(['status' => 'completed']);

                // Release escrow funds to student wallet (ACID)
                $this->walletService->releaseEscrow($contract);
            });

            return response()->json([
                'message' => 'Delivery confirmed, funds released to the freelancer.',
                'contract' => new ContractResource($contract->load(['mission', 'client', 'student']))
            ]);

        } catch (Exception $e) {
            return response()->json([
                'message' => 'Failed to confirm delivery: ' . $e->getMessage()
            ], 400);
        }
    }

    /**
     * Client or student disputes the contract
     */
    public function dispute(Request $request, Contract $contract)
    {
        $this->authorize('dispute', $contract);

        $validated = $request->validate([
            'category' => 'required|in:non_delivery,poor_quality,no_communication,other',
            'description' => 'required|string|min:10|max:2000',
            'attachments' => 'nullable|array|max:5',
            'attachments.*' => 'file|mimes:pdf,jpg,jpeg,png,doc,docx|max:5120',
        ]);

        try {
            $dispute = DB::transaction(function () use ($contract, $request, $validated) {
                $contract->update(['status' => 'disputed']);

                $attachmentPaths = [];
                if ($request->hasFile('attachments')) {
                    foreach ($request->file('attachments') as $file) {
                        $attachmentPaths[] = $file->store('disputes/attachments', 'public');
                    }
                }

                $categoryLabels = [
                    'non_delivery' => 'Non-livraison',
                    'poor_quality' => 'Mauvaise qualité',
                    'no_communication' => 'Non-communication',
                    'other' => 'Autre',
                ];

                $dispute = Dispute::create([
                    'contract_id' => $contract->id,
                    'opened_by' => $request->user()->id,
                    'category' => $validated['category'],
                    'reason' => ($categoryLabels[$validated['category']] ?? $validated['category']) . ' — ' . $validated['description'],
                    'attachments' => $attachmentPaths,
                    'status' => 'open'
                ]);

                return $dispute;
            });

            $contract->load('mission');
            $opener = $request->user();
            \App\Services\AdminNotificationService::disputeOpened(
                $contract->mission?->title ?? 'Mission',
                trim("{$opener->first_name} {$opener->last_name}"),
                $dispute->id
            );

            return response()->json([
                'message' => 'Dispute opened successfully. An admin will review it shortly.',
                'dispute' => $dispute,
                'contract' => new ContractResource($contract->load(['mission', 'client', 'student']))
            ], 201);

        } catch (Exception $e) {
            return response()->json([
                'message' => 'Failed to open dispute: ' . $e->getMessage()
            ], 400);
        }
    }
}
