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
        'avatar', 'cv_path', 'role', 'language', 'dark_mode', 'bio', 'status',
        'date_of_birth', 'company_name', 'company_website', 'city',
        'linkedin_url', 'github_url', 'portfolio_url',
        'gitlab_url', 'behance_url', 'dribbble_url',
        'education', 'experiences', 'languages', 'certifications',
    ];

    protected $hidden = ['password', 'remember_token'];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
        'dark_mode' => 'boolean',
        'education' => 'array',
        'experiences' => 'array',
        'languages' => 'array',
        'certifications' => 'array',
    ];

    public function studentVerification() { return $this->hasOne(StudentVerification::class); }
    public function skills() { return $this->belongsToMany(Skill::class, 'user_skills'); }
    public function portfolios() { return $this->hasMany(Portfolio::class); }
    public function wallet() { return $this->hasOne(Wallet::class); }
    public function missions() { return $this->hasMany(Mission::class, 'client_id'); }
    public function contractsAsClient() { return $this->hasMany(Contract::class, 'client_id'); }
    public function contractsAsStudent() { return $this->hasMany(Contract::class, 'student_id'); }
    public function withdrawalRequests() { return $this->hasMany(WithdrawalRequest::class); }
    public function reviewsReceived() { return $this->hasMany(Review::class, 'reviewed_user_id'); }
}