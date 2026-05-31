<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class MissionApplication extends Model
{
    protected $fillable = ['mission_id', 'student_id', 'proposal', 'proposed_price', 'estimated_days', 'status'];
    protected $casts = ['proposed_price' => 'decimal:2'];

    public function mission() { return $this->belongsTo(Mission::class); }
    public function student() { return $this->belongsTo(User::class, 'student_id'); }
}