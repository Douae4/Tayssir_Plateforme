<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'first_name', 'last_name', 'email', 'password', 'phone', 
        'avatar', 'role', 'language', 'dark_mode', 'bio', 'status'
    ];

    protected $hidden = ['password', 'remember_token'];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
        'dark_mode' => 'boolean'
    ];

    public function studentVerification() { return $this->hasOne(StudentVerification::class); }
    public function skills() { return $this->belongsToMany(Skill::class, 'user_skills'); }
    public function portfolios() { return $this->hasMany(Portfolio::class); }
    public function wallet() { return $this->hasOne(Wallet::class); }
    public function missions() { return $this->hasMany(Mission::class, 'client_id'); }
    public function contractsAsClient() { return $this->hasMany(Contract::class, 'client_id'); }
    public function contractsAsStudent() { return $this->hasMany(Contract::class, 'student_id'); }
}