<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Mission;
use App\Models\MissionApplication;
use App\Http\Resources\MissionResource;
use Illuminate\Http\Request;

class MissionController extends Controller
{
    public function index(Request $request)
    {
        $query = Mission::with(['client', 'category'])->withCount('applications');

        if ($request->has('category_id')) {
            $query->where('category_id', $request->category_id);
        }

        if ($request->has('status')) {
            $query->where('status', $request->status);
        } else {
            $query->where('status', 'open');
        }

        if ($request->has('budget_min')) {
            $query->where('budget', '>=', $request->budget_min);
        }

        if ($request->has('budget_max')) {
            $query->where('budget', '<=', $request->budget_max);
        }

        if ($request->has('search')) {
            $query->where('title', 'like', '%' . $request->search . '%');
        }

        $missions = $query->latest()->paginate(15);
        return MissionResource::collection($missions);
    }

    public function store(Request $request)
    {
        // Only clients can post missions. This is protected by middleware in routes, 
        // but we double check or just assign client_id.
        $validated = $request->validate([
            'category_id' => 'required|exists:categories,id',
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'budget' => 'required|numeric|min:10',
            'deadline' => 'required|date|after:today',
            'experience_level' => 'required|in:beginner,intermediate,expert'
        ]);

        $mission = $request->user()->missions()->create($validated);

        return new MissionResource($mission->load(['client', 'category']));
    }

    public function show(Mission $mission)
    {
        return new MissionResource($mission->load(['client', 'category'])->loadCount('applications'));
    }

    public function apply(Request $request, Mission $mission)
    {
        if ($mission->status !== 'open') {
            return response()->json(['message' => 'This mission is no longer accepting applications'], 400);
        }

        $validated = $request->validate([
            'proposal' => 'required|string',
            'proposed_price' => 'required|numeric|min:10'
        ]);

        // Check if already applied
        $existing = MissionApplication::where('mission_id', $mission->id)
                        ->where('student_id', $request->user()->id)
                        ->first();
                        
        if ($existing) {
            return response()->json(['message' => 'You have already applied to this mission'], 400);
        }

        $application = $mission->applications()->create([
            'student_id' => $request->user()->id,
            'proposal' => $validated['proposal'],
            'proposed_price' => $validated['proposed_price'],
            'status' => 'pending'
        ]);

        return response()->json(['message' => 'Application submitted successfully', 'application' => $application], 201);
    }
}
