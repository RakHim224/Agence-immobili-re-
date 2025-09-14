<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Reservation extends Model
{
    protected $fillable = [
        'date',
        'heure',
        'utilisateur_id',
        'propriété_id',
    ];
    public function utlisateur(){
        return $this->belongsTo(Utilisateur::class);
    }
}
