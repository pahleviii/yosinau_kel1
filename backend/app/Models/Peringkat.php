<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Peringkat extends Model
{
    use HasFactory;

    // Specify the table name (optional if it follows the default plural naming convention)
    protected $table = 'peringkat';

    // Specify the primary key (optional if it's 'id')
    protected $primaryKey = 'peringkatID';

    // Define the columns that are mass assignable
    protected $fillable = [
        'user_id',
        'nilai',
        'peringkat',
    ];

    // Optionally disable timestamps if you don't want to use created_at and updated_at
    public $timestamps = true;

    // Define the relationship to the User model
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
