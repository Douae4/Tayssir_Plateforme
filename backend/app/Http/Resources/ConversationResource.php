<?php
namespace App\Http\Resources;

use App\Support\MediaHelper;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ConversationResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $currentUser = $request->user();
        $otherUser = $this->users->first(function ($user) use ($currentUser) {
            return $user->id !== $currentUser->id;
        });

        return [
            'id' => $this->id,
            'other_user' => $otherUser ? [
                'id' => $otherUser->id,
                'name' => $otherUser->first_name . ' ' . $otherUser->last_name,
                'avatar' => MediaHelper::url($otherUser->avatar),
                'role' => $otherUser->role,
            ] : null,
            'latest_message' => $this->messages->first() ? [
                'id' => $this->messages->first()->id,
                'message' => $this->messages->first()->message,
                'sender_id' => $this->messages->first()->sender_id,
                'created_at' => $this->messages->first()->created_at->toIso8601String(),
            ] : null,
            'created_at' => $this->created_at->toIso8601String(),
        ];
    }
}
