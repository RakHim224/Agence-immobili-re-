<?php

namespace App\Http\Controllers;

use App\Http\Requests\PropertyRequest;
use App\Models\Propriété;
use Illuminate\Http\Request;

class PropertyController extends Controller
{
    public function show()
    {
        return response()->json([
            'proprietes' => Propriété::all(),
            'nombres'   => count(Propriété::all())
        ], 201);
    }

    public function create(PropertyRequest $request)
    {
        if (Propriété::create($request->validated())) {
            return response()->json([
                'success'    => true,
                'message'   => 'enregistre avec suces',
                'id'        => Propriété::all()->last()
            ], 201);
        }
        return response()->json([
            'erreur'    => true,
            'message'   => 'impossible d\'enregistre une annonce.'
        ], 303);
    }

    public function edit($id)
    {
        $propriete = Propriété::findOrFail($id);

        if ($propriete) {
            return response()->json([
                'success'    => true,
                'propriete' => $propriete,
                'id'         => $id
            ], 201);
        }
        return response()->json([
            'success'    => false,
            'message' => 'utilsateur non trouver!',
        ], 303);
    }

    public function update($id, PropertyRequest $request)
    {
        $propriete = Propriété::findOrFail($id);

        $updated = $propriete->update($request->validated());

        if ($updated) {
            return response()->json([
                'success'    => true,
                'message' => 'mise a jour avec succes!',
            ], 201);
        }
        return response()->json([
            'success'    => false,
            'message' => 'erreur lors de la mise a jour.',
        ], 301);
    }

    public function delete($id)
    {

        $user = auth('admin')->user() ?? auth('agent')->user();
        if (!$user) {
            return response()->json(['message' => 'Unauthorized'], 401);
        }
        $propriete = Propriété::findOrFail($id);
        if (!$user) {
            return response()->json([
                'success'    => false,
                'message' => 'Acces non autorise!',
            ], 303);
        }
        if ($propriete->delete()) {
            return response()->json([
                'success'    => true,
                'message' => 'utilisateur supprime avec succes!',
            ], 201);
        }
        return response()->json([
            'success'    => false,
            'message' => 'utilsateur non trouver !',
        ], 303);
    }

    public function details($id)
    {
        $propriete = Propriété::findOrFail($id);
        if ($propriete) {
            return response()->json([
                'success'    => true,
                'propriété' => $propriete,
            ], 201);
        }
        return response()->json([
            'success'    => false,
            'message' => 'utilsateur non trouver !',
        ], 303);
    }
}
