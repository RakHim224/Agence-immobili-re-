<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Propriété extends Model
{
    protected $fillable = [
        'titre',
        'adresse',
        'nbr_chambre',
        'salles_de_bain',
        'surfaces',
        'prix',
        'categories',
        'photos',
    ];
}
