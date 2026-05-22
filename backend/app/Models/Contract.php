<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Contract extends Model
{
    protected $fillable = [
        'mission_id', 'client_id', 'student_id', 'amount', 'commission', 
        'start_date', 'delivery_date', 'status'
    ];
    
    protected $casts = ['amount' => 'decimal:2', 'commission' => 'decimal:2', 'start_date' => 'date', 'delivery_date' => 'date'];

    public function mission() { return $this->belongsTo(Mission::class); }
    public function client() { return $this->belongsTo(User::class, 'client_id'); }
    public function student() { return $this->belongsTo(User::class, 'student_id'); }
    public function review() { return $this->hasOne(Review::class); }
    public function dispute() { return $this->hasOne(Dispute::class); }
}