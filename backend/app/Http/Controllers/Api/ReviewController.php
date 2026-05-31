<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Contract;
use App\Models\Review;
use App\Http\Requests\ReviewRequest;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    /**
     * Submit a rating and comment after contract completion
     */
    public function store(ReviewRequest $request, Contract $contract)
    {
        $this->authorize('create', [$contract]);

        $validated = $request->validated();
        $currentUser = $request->user();

        // Determine who is being reviewed
        $reviewedUserId = ($currentUser->id === $contract->client_id) 
            ? $contract->student_id 
            : $contract->client_id;

        $review = Review::create([
            'contract_id' => $contract->id,
            'reviewer_id' => $currentUser->id,
            'reviewed_user_id' => $reviewedUserId,
            'rating' => $validated['rating'],
            'quality_rating' => $validated['quality_rating'],
            'deadline_rating' => $validated['deadline_rating'],
            'communication_rating' => $validated['communication_rating'],
            'professionalism_rating' => $validated['professionalism_rating'],
            'comment' => $validated['comment'] ?? null,
        ]);

        return response()->json([
            'message' => 'Review submitted successfully.',
            'review' => $review
        ], 201);
    }
}
