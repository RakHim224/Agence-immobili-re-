<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Favori extends Model
{
    protected $fillable = [
        'fav',
        'utilisateur_id',
        'propriété_id'
    ];
}
