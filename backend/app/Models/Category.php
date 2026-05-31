<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Category extends Model
{
    protected $fillable = ['name', 'name_fr', 'name_en', 'name_ar', 'icon'];
    public function missions() { return $this->hasMany(Mission::class); }
}