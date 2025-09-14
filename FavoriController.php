<?php

namespace App\Http\Controllers;

use App\Http\Requests\FavoriRequest;
use App\Models\Favori;
use Illuminate\Http\Request;

class FavoriController extends Controller
{
    public function favoris($id, FavoriRequest $request)
    {
        $favValidated = $request->validated();
        $favori = new Favori();
        if ($favori->updateOrCreate(['utilisateur_id' => auth('utilisateur')->user()->id,'propriété_id' => $id, ...$favValidated])) {
            return response()->json([
                'success' => true,
                'message' => 'success'
            ], 201);
        }
        return response()->json([
            'success' => false,
        ], 201);
    }
    public function rmFavori($id)
    {
        $favori = Favori::where('propriété_id',$id)->first();
        if ($favori->delete()) {
            return response()->json([
                'success' => true,
                'message' => 'favori supprime'
            ], 201);
        }
        return response()->json([
            'success' => false,
        ], 201);
    }
    public function mesFavori()
    {
        $utilisateur = auth('utilisateur')->user();
        $favoris = $utilisateur->favoris;
        if ($favoris) {
            return response()->json([
                'success' => true,
                'message' => 'favori supprime',
                'utilisateur' => $utilisateur
            ], 201);
        }
        return response()->json([
            'success' => false,
        ], 201);
    }

    
}
