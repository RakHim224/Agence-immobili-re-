<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Acheteur extends Model
{
    protected $fillable = [
        'nom',
        'email',
        'telephone',
        'password',
        'propriété_id',
    ];
}
