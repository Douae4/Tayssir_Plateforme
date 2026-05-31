<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Review extends Model
{
    protected $fillable = [
        'contract_id', 'reviewer_id', 'reviewed_user_id', 'rating', 'comment',
        'quality_rating', 'deadline_rating', 'communication_rating', 'professionalism_rating',
    ];

    public function contract() { return $this->belongsTo(Contract::class); }
    public function reviewer() { return $this->belongsTo(User::class, 'reviewer_id'); }
    public function reviewedUser() { return $this->belongsTo(User::class, 'reviewed_user_id'); }
}