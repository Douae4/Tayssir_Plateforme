<?php

namespace App\Http\Resources;

use App\Support\MediaHelper;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class MissionResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'description' => $this->description,
            'budget' => $this->budget,
            'deadline' => $this->deadline->format('Y-m-d'),
            'status' => $this->status,
            'experience_level' => $this->experience_level,
            'category' => [
                'id' => $this->category->id,
                'name' => $this->category->name,
                'name_fr' => $this->category->name_fr ?? $this->category->name,
                'name_en' => $this->category->name_en ?? $this->category->name,
                'name_ar' => $this->category->name_ar ?? $this->category->name,
            ],
            'client' => [
                'id' => $this->client->id,
                'name' => $this->client->first_name . ' ' . $this->client->last_name,
                'avatar' => MediaHelper::url($this->client->avatar),
            ],
            'image' => MediaHelper::url($this->image),
            'required_skills' => $this->required_skills ?? [],
            'applications_count' => $this->whenCounted('applications'),
            'created_at' => $this->created_at->toIso8601String(),
        ];
    }
}
