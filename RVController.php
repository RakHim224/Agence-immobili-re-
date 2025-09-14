<?php

namespace App\Http\Controllers;

use App\Http\Requests\RVRequest;
use App\Models\Rv;
use Illuminate\Http\Exceptions\HttpResponseException;
use Illuminate\Http\Request;

class RVController extends Controller
{
    public function rv(Request $req, RVRequest $request)
    {
        $requestValidated = ['message' => $req?->input('message'), ...$request->validated()];

        if (Rv::create($requestValidated)) {
           return  response()->json([
                'success' => true,
                'message' => 'Rendez-vous enregistre avec succes'
            ], 201);
        }
        throw new HttpResponseException(
            response()->json([
                'success' => false,
                'message' => 'Erreurs de creation'
            ], 422)
        );
    }
}
