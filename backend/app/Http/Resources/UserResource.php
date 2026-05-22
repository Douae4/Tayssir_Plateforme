<?php
namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'first_name' => $this->first_name,
            'last_name' => $this->last_name,
            'full_name' => $this->first_name . ' ' . $this->last_name,
            'email' => $this->email,
            'phone' => $this->phone,
            'avatar' => $this->avatar ? asset('storage/' . $this->avatar) : null,
            'role' => $this->role,
            'language' => $this->language,
            'dark_mode' => (bool)$this->dark_mode,
            'bio' => $this->bio,
            'status' => $this->status,
            'date_of_birth' => $this->date_of_birth,
            'company_name' => $this->company_name,
            'company_website' => $this->company_website,
            'city' => $this->city,
            'cv_path' => $this->cv_path,
            'cv_url' => $this->cv_path ? asset('storage/' . $this->cv_path) : null,
            'skills' => $this->relationLoaded('skills') ? $this->skills->pluck('name') : [],
            'rating' => $this->relationLoaded('reviewsReceived') ? round($this->reviewsReceived->avg('rating') ?? 0, 1) : 0,
            'reviews_count' => $this->relationLoaded('reviewsReceived') ? $this->reviewsReceived->count() : 0,
            'reviews' => $this->relationLoaded('reviewsReceived') ? $this->reviewsReceived->map(function ($r) {
                return [
                    'id' => $r->id,
                    'rating' => $r->rating,
                    'comment' => $r->comment,
                    'reviewer_name' => $r->reviewer ? ($r->reviewer->first_name . ' ' . $r->reviewer->last_name) : 'Client',
                    'reviewer_company' => $r->reviewer ? $r->reviewer->company_name : null,
                    'created_at' => $r->created_at ? $r->created_at->diffForHumans() : '',
                ];
            }) : [],
            'student_verification' => $this->when($this->role === 'student' && $this->relationLoaded('studentVerification'), function () {
                if (!$this->studentVerification) return null;
                return [
                    'school_name' => $this->studentVerification->school_name,
                    'verification_status' => $this->studentVerification->verification_status,
                    'diploma_file' => $this->studentVerification->diploma_file ? url('/api/verifications/file/diplomas/' . basename($this->studentVerification->diploma_file)) : null,
                    'student_card' => $this->studentVerification->student_card ? url('/api/verifications/file/cards/' . basename($this->studentVerification->student_card)) : null,
                ];
            }),
            'wallet' => $this->when($this->relationLoaded('wallet'), function () {
                return $this->wallet ? [
                    'balance' => (float)$this->wallet->balance,
                ] : null;
            }),
            'portfolios' => $this->when($this->relationLoaded('portfolios'), function () {
                return $this->portfolios->map(function ($p) {
                    return [
                        'id' => $p->id,
                        'title' => $p->title,
                        'description' => $p->description,
                        'image' => $p->image ? asset('storage/' . $p->image) : null,
                        'project_url' => $p->project_url,
                    ];
                });
            }),
            'created_at' => $this->created_at->toIso8601String(),
        ];
    }
}
