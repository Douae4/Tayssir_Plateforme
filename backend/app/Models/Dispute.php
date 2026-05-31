<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Dispute extends Model
{
    protected $fillable = ['contract_id', 'opened_by', 'category', 'reason', 'attachments', 'status', 'resolved_by'];

    protected $casts = [
        'attachments' => 'array',
    ];

    public function contract() { return $this->belongsTo(Contract::class); }
    public function opener() { return $this->belongsTo(User::class, 'opened_by'); }
    public function resolver() { return $this->belongsTo(User::class, 'resolved_by'); }
}