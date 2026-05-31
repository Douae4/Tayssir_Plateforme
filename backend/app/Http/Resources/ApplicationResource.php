<?php

namespace App\Http\Resources;

use App\Support\MediaHelper;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ApplicationResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $student = $this->whenLoaded('student');

        return [
            'id' => $this->id,
            'status' => $this->status,
            'proposal' => $this->proposal,
            'proposed_price' => (float) $this->proposed_price,
            'estimated_days' => $this->estimated_days,
            'created_at' => $this->created_at?->toIso8601String(),
            'student' => $student ? [
                'id' => $student->id,
                'first_name' => $student->first_name,
                'last_name' => $student->last_name,
                'avatar' => MediaHelper::url($student->avatar),
                'city' => $student->city,
                'bio' => $student->bio,
                'linkedin_url' => $student->linkedin_url,
                'github_url' => $student->github_url,
                'school_name' => $student->studentVerification?->school_name,
                'skills' => $student->relationLoaded('skills')
                    ? $student->skills->pluck('name')
                    : [],
            ] : null,
        ];
    }
}
