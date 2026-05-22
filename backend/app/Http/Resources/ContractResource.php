<?php
namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ContractResource extends JsonResource
{
    public function toArray(Request $request): array
    {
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
                'avatar' => $this->client->avatar ? asset('storage/' . $this->client->avatar) : null,
            ] : null,
            'student' => $this->relationLoaded('student') ? [
                'id' => $this->student->id,
                'name' => $this->student->first_name . ' ' . $this->student->last_name,
                'avatar' => $this->student->avatar ? asset('storage/' . $this->student->avatar) : null,
            ] : null,
            'created_at' => $this->created_at->toIso8601String(),
        ];
    }
}
