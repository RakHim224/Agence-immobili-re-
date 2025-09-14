<?php

namespace App\Http\Controllers;

use App\Http\Requests\ReservationRequest;
use App\Models\Reservation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ReservationController extends Controller
{
    public function reservation($propriété_id,ReservationRequest $request){
        $reservationValidated = [...$request->validated(),'utilisateur_id'=> auth('utilisateur')->user()->id,'propriété_id' => $propriété_id];
        if(Reservation::create($reservationValidated)){
            return response()->json([
                'success'   => true,
                'message'   => 'reservation enregistree avec succes.'
            ],201);
        }

        return response()->json([
                'success'   => false,
                'message'   => 'echec de votre reservation.'
            ],301);
    } 
}
