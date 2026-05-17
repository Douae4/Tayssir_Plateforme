<?php
$dir = __DIR__ . '/app/Models/';

$models = [
    'User.php' => <<<'PHP'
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
PHP,

    'StudentVerification.php' => <<<'PHP'
<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class StudentVerification extends Model
{
    protected $fillable = [
        'user_id', 'school_name', 'diploma_file', 'student_card', 
        'verification_status', 'reviewed_by', 'reviewed_at'
    ];

    protected $casts = ['reviewed_at' => 'datetime'];

    public function user() { return $this->belongsTo(User::class); }
    public function reviewer() { return $this->belongsTo(User::class, 'reviewed_by'); }
}
PHP,

    'Skill.php' => <<<'PHP'
<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Skill extends Model
{
    protected $fillable = ['name'];
    public function users() { return $this->belongsToMany(User::class, 'user_skills'); }
}
PHP,

    'Portfolio.php' => <<<'PHP'
<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Portfolio extends Model
{
    protected $fillable = ['user_id', 'title', 'description', 'image', 'project_url'];
    public function user() { return $this->belongsTo(User::class); }
}
PHP,

    'Category.php' => <<<'PHP'
<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Category extends Model
{
    protected $fillable = ['name', 'icon'];
    public function missions() { return $this->hasMany(Mission::class); }
}
PHP,

    'Mission.php' => <<<'PHP'
<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Mission extends Model
{
    protected $fillable = [
        'client_id', 'category_id', 'title', 'description', 
        'budget', 'deadline', 'status', 'experience_level'
    ];

    protected $casts = ['deadline' => 'date', 'budget' => 'decimal:2'];

    public function client() { return $this->belongsTo(User::class, 'client_id'); }
    public function category() { return $this->belongsTo(Category::class); }
    public function applications() { return $this->hasMany(MissionApplication::class); }
    public function contract() { return $this->hasOne(Contract::class); }
}
PHP,

    'MissionApplication.php' => <<<'PHP'
<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class MissionApplication extends Model
{
    protected $fillable = ['mission_id', 'student_id', 'proposal', 'proposed_price', 'status'];
    protected $casts = ['proposed_price' => 'decimal:2'];

    public function mission() { return $this->belongsTo(Mission::class); }
    public function student() { return $this->belongsTo(User::class, 'student_id'); }
}
PHP,

    'Contract.php' => <<<'PHP'
<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Contract extends Model
{
    protected $fillable = [
        'mission_id', 'client_id', 'student_id', 'amount', 
        'start_date', 'delivery_date', 'status'
    ];
    
    protected $casts = ['amount' => 'decimal:2', 'start_date' => 'date', 'delivery_date' => 'date'];

    public function mission() { return $this->belongsTo(Mission::class); }
    public function client() { return $this->belongsTo(User::class, 'client_id'); }
    public function student() { return $this->belongsTo(User::class, 'student_id'); }
    public function review() { return $this->hasOne(Review::class); }
    public function dispute() { return $this->hasOne(Dispute::class); }
}
PHP,

    'Wallet.php' => <<<'PHP'
<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Wallet extends Model
{
    protected $fillable = ['user_id', 'balance'];
    protected $casts = ['balance' => 'decimal:2'];

    public function user() { return $this->belongsTo(User::class); }
    public function transactions() { return $this->hasMany(WalletTransaction::class); }
}
PHP,

    'WalletTransaction.php' => <<<'PHP'
<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class WalletTransaction extends Model
{
    protected $fillable = ['wallet_id', 'type', 'amount', 'description'];
    protected $casts = ['amount' => 'decimal:2'];

    public function wallet() { return $this->belongsTo(Wallet::class); }
}
PHP,

    'Review.php' => <<<'PHP'
<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Review extends Model
{
    protected $fillable = ['contract_id', 'reviewer_id', 'reviewed_user_id', 'rating', 'comment'];

    public function contract() { return $this->belongsTo(Contract::class); }
    public function reviewer() { return $this->belongsTo(User::class, 'reviewer_id'); }
    public function reviewedUser() { return $this->belongsTo(User::class, 'reviewed_user_id'); }
}
PHP,

    'Conversation.php' => <<<'PHP'
<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Conversation extends Model
{
    public function users() { return $this->belongsToMany(User::class, 'conversation_users'); }
    public function messages() { return $this->hasMany(Message::class); }
}
PHP,

    'Message.php' => <<<'PHP'
<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Message extends Model
{
    protected $fillable = ['conversation_id', 'sender_id', 'message', 'attachment', 'seen_at'];
    protected $casts = ['seen_at' => 'datetime'];

    public function conversation() { return $this->belongsTo(Conversation::class); }
    public function sender() { return $this->belongsTo(User::class, 'sender_id'); }
}
PHP,

    'Dispute.php' => <<<'PHP'
<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Dispute extends Model
{
    protected $fillable = ['contract_id', 'opened_by', 'reason', 'status', 'resolved_by'];

    public function contract() { return $this->belongsTo(Contract::class); }
    public function opener() { return $this->belongsTo(User::class, 'opened_by'); }
    public function resolver() { return $this->belongsTo(User::class, 'resolved_by'); }
}
PHP,

    'Report.php' => <<<'PHP'
<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Report extends Model
{
    protected $fillable = ['reporter_id', 'reported_user_id', 'reason'];

    public function reporter() { return $this->belongsTo(User::class, 'reporter_id'); }
    public function reportedUser() { return $this->belongsTo(User::class, 'reported_user_id'); }
}
PHP,

    'AdminLog.php' => <<<'PHP'
<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class AdminLog extends Model
{
    protected $fillable = ['admin_id', 'action', 'target'];
    public function admin() { return $this->belongsTo(User::class, 'admin_id'); }
}
PHP
];

foreach ($models as $filename => $content) {
    file_put_contents($dir . $filename, $content);
    echo "Updated: $filename\n";
}
echo "Model setup complete.\n";
