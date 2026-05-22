<?php
namespace App\Policies;

use App\Models\User;
use App\Models\Contract;
use App\Models\Review;
use Illuminate\Auth\Access\HandlesAuthorization;

class ReviewPolicy
{
    use HandlesAuthorization;

    public function create(User $user, Contract $contract): bool
    {
        // Must be participant
        $isParticipant = ($user->id === $contract->client_id || $user->id === $contract->student_id);
        if (!$isParticipant) return false;

        // Must be completed
        if ($contract->status !== 'completed') return false;

        // Must not have reviewed yet
        $alreadyReviewed = Review::where('contract_id', $contract->id)
            ->where('reviewer_id', $user->id)
            ->exists();

        return !$alreadyReviewed;
    }
}
