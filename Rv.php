<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Rv extends Model
{
    protected $fillable = [
        'prenom',
        'nom',
        'email',
        'telephone',
        'date',
        'heure',
        'service',
        'message',
    ];
}
