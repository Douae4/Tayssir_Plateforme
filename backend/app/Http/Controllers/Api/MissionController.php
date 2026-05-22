<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Mission;
use App\Models\MissionApplication;
use App\Models\Contract;
use App\Http\Requests\MissionRequest;
use App\Http\Requests\ApplicationRequest;
use App\Http\Resources\MissionResource;
use App\Http\Resources\ContractResource;
use App\Services\WalletService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Exception;

class MissionController extends Controller
{
    protected $walletService;

    public function __construct(WalletService $walletService)
    {
        $this->walletService = $walletService;
    }

    /**
     * Browse, search and filter missions
     */
    public function index(Request $request)
    {
        $query = Mission::with(['client', 'category'])->withCount('applications');

        // Apply filters
        if ($request->has('client_id')) {
            $query->where('client_id', $request->client_id);
        }

        if ($request->has('category_id')) {
            $query->where('category_id', $request->category_id);
        }

        if ($request->has('status')) {
            $query->where('status', $request->status);
        } elseif (!$request->has('client_id')) {
            $query->where('status', 'open'); // default is open
        }

        if ($request->has('experience_level')) {
            $query->where('experience_level', $request->experience_level);
        }

        if ($request->has('budget_min')) {
            $query->where('budget', '>=', $request->budget_min);
        }

        if ($request->has('budget_max')) {
            $query->where('budget', '<=', $request->budget_max);
        }

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('title', 'like', '%' . $search . '%')
                  ->orWhere('description', 'like', '%' . $search . '%');
            });
        }

        // Filter by skills if necessary (skills are linked to users, but we can do string match in descriptions or match freelancer skills if desired)

        $missions = $query->latest()->paginate(15);
        return MissionResource::collection($missions);
    }

    /**
     * Create a new freelance mission (Clients only)
     */
    public function store(MissionRequest $request)
    {
        // Enforced by role:client middleware, double check
        if ($request->user()->role !== 'client') {
            return response()->json(['message' => 'Only clients can post missions.'], 403);
        }

        $validated = $request->validated();
        $mission = $request->user()->missions()->create($validated);

        return new MissionResource($mission->load(['client', 'category']));
    }

    /**
     * View details of a specific mission
     */
    public function show(Mission $mission)
    {
        return new MissionResource($mission->load(['client', 'category'])->loadCount('applications'));
    }

    /**
     * Update a mission details (Client/Owner only)
     */
    public function update(MissionRequest $request, Mission $mission)
    {
        $this->authorize('update', $mission);

        if ($mission->status !== 'open') {
            return response()->json(['message' => 'Only open missions can be updated.'], 400);
        }

        $validated = $request->validated();
        $mission->update($validated);

        return new MissionResource($mission->load(['client', 'category']));
    }

    /**
     * Delete a mission (Client/Owner only)
     */
    public function destroy(Request $request, Mission $mission)
    {
        $this->authorize('delete', $mission);

        if ($mission->status !== 'open') {
            return response()->json(['message' => 'Missions with active contracts or bids cannot be deleted.'], 400);
        }

        $mission->delete();

        return response()->json(['message' => 'Mission deleted successfully']);
    }

    /**
     * Apply to a mission (Student freelancer only)
     */
    public function apply(ApplicationRequest $request, Mission $mission)
    {
        $this->authorize('apply', $mission);

        if ($mission->status !== 'open') {
            return response()->json(['message' => 'This mission is no longer accepting applications.'], 400);
        }

        // Check if student is active/verified
        if ($request->user()->status !== 'active') {
            return response()->json(['message' => 'Your student profile must be verified by an admin before applying.'], 403);
        }

        // Check if already applied
        $existing = MissionApplication::where('mission_id', $mission->id)
            ->where('student_id', $request->user()->id)
            ->first();

        if ($existing) {
            return response()->json(['message' => 'You have already applied to this mission.'], 400);
        }

        $validated = $request->validated();

        $application = $mission->applications()->create([
            'student_id' => $request->user()->id,
            'proposal' => $validated['proposal'],
            'proposed_price' => $validated['proposed_price'],
            'status' => 'pending'
        ]);

        return response()->json([
            'message' => 'Application submitted successfully',
            'application' => $application
        ], 201);
    }

    /**
     * List all applications for a specific mission (Client/Owner only)
     */
    public function getApplications(Request $request, Mission $mission)
    {
        if ($request->user()->id !== $mission->client_id) {
            return response()->json(['message' => 'Unauthorized.'], 403);
        }

        $applications = $mission->applications()->with('student.skills')->latest()->get();

        return response()->json([
            'applications' => $applications
        ]);
    }

    /**
     * Accept a student's proposal (Client/Owner only)
     * Triggers wallet escrow and creates active contract automatically.
     */
    public function acceptApplication(Request $request, MissionApplication $application)
    {
        $mission = $application->mission;

        // Ensure owner
        if ($request->user()->id !== $mission->client_id) {
            return response()->json(['message' => 'Unauthorized.'], 403);
        }

        if ($mission->status !== 'open') {
            return response()->json(['message' => 'This mission is no longer open for hiring.'], 400);
        }

        if ($application->status !== 'pending') {
            return response()->json(['message' => 'This application is no longer pending.'], 400);
        }

        try {
            $contract = DB::transaction(function () use ($application, $mission) {
                // Initialize Contract details
                $contract = Contract::create([
                    'mission_id' => $mission->id,
                    'client_id' => $mission->client_id,
                    'student_id' => $application->student_id,
                    'amount' => $application->proposed_price,
                    'start_date' => now(),
                    'status' => 'active'
                ]);

                // Fund wallet escrow (ACID Transaction)
                $this->walletService->holdInEscrow($contract);

                // Update application statuses
                $application->update(['status' => 'accepted']);
                $mission->applications()->where('id', '!=', $application->id)->update(['status' => 'rejected']);

                // Update mission status
                $mission->update(['status' => 'in_progress']);

                return $contract;
            });

            return response()->json([
                'message' => 'Application accepted, contract created, and funds held in escrow.',
                'contract' => new ContractResource($contract->load(['mission', 'client', 'student']))
            ], 200);

        } catch (Exception $e) {
            return response()->json([
                'message' => 'Hiring failed: ' . $e->getMessage()
            ], 400);
        }
    }

    /**
     * Reject a student's proposal (Client/Owner only)
     */
    public function rejectApplication(Request $request, MissionApplication $application)
    {
        $mission = $application->mission;

        if ($request->user()->id !== $mission->client_id) {
            return response()->json(['message' => 'Unauthorized.'], 403);
        }

        if ($application->status !== 'pending') {
            return response()->json(['message' => 'This application has already been processed.'], 400);
        }

        $application->update(['status' => 'rejected']);

        return response()->json(['message' => 'Application rejected successfully.']);
    }
}
