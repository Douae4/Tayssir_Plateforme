<?php
namespace App\Http\Resources;

use App\Models\Review;
use App\Support\MediaHelper;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ContractResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $user = $request->user();
        $hasReviewed = $user
            ? Review::where('contract_id', $this->id)->where('reviewer_id', $user->id)->exists()
            : false;
        $canReview = $user
            && in_array($user->id, [$this->client_id, $this->student_id], true)
            && $this->status === 'completed'
            && !$hasReviewed;

        return [
            'id' => $this->id,
            'amount' => (float)$this->amount,
            'start_date' => $this->start_date ? $this->start_date->format('Y-m-d') : null,
            'delivery_date' => $this->delivery_date ? $this->delivery_date->format('Y-m-d') : null,
            'status' => $this->status,
            'mission' => $this->relationLoaded('mission') ? [
                'id' => $this->mission->id,
                'title' => $this->mission->title,
                'description' => $this->mission->description,
            ] : null,
            'client' => $this->relationLoaded('client') ? [
                'id' => $this->client->id,
                'name' => $this->client->first_name . ' ' . $this->client->last_name,
                'avatar' => MediaHelper::url($this->client->avatar),
            ] : null,
            'student' => $this->relationLoaded('student') ? [
                'id' => $this->student->id,
                'name' => $this->student->first_name . ' ' . $this->student->last_name,
                'avatar' => MediaHelper::url($this->student->avatar),
            ] : null,
            'created_at' => $this->created_at->toIso8601String(),
            'can_review' => $canReview,
            'has_reviewed' => $hasReviewed,
        ];
    }
}
