<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Mission extends Model
{
    protected $fillable = [
        'client_id', 'category_id', 'title', 'description', 
        'budget', 'deadline', 'status', 'experience_level', 'required_skills', 'image'
    ];

    protected $casts = [
        'deadline' => 'date',
        'budget' => 'decimal:2',
        'required_skills' => 'array',
    ];

    public function client() { return $this->belongsTo(User::class, 'client_id'); }
    public function category() { return $this->belongsTo(Category::class); }
    public function applications() { return $this->hasMany(MissionApplication::class); }
    public function contract() { return $this->hasOne(Contract::class); }
}