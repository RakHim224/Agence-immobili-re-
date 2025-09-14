<?php

namespace App\Http\Controllers;

use App\Http\Requests\AdminRequest;
use App\Http\Requests\LoginRequest;
use App\Models\Admin;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class AdminController extends Controller
{
    public function register(AdminRequest $request)
    {
        $user = Admin::create($request->validated());
        if ($user) {
            $useru = Admin::where('email', $request->validated('email'))->get()->first();
            $array = [
                'nom' => $useru->nom,
                'email' => $useru->email,
                'telephone' => $useru->telephone,
            ];
            $token = auth('utilisateur')->login($user);
            return response()->json([
                'success' => true,
                'message' => 'Connexion reussie',
                'isAuthenticated' => true,
                'role' => 'admin',
                'token' => $this->respondWithToken($token, $array)
            ]);
        }
        return response()->json([
            'error' => 'erreur lors de l\'inscription.'
        ], 403);
    }
    public function login(LoginRequest $request)
    {
        $validatedData = $request->validated();

        if ($token = Auth::guard('admin')->attempt($validatedData)) {
            $user = Admin::where('email', $request->validated('email'))->get()->first();
            $array = [
                'nom' => $user->nom,
                'email' => $user->email,
                'telephone' => $user->telephone,
            ];
            return response()->json([
                'success' => true,
                'message' => 'Connexion reussie',
                'isAuthenticated' => true,
                'role' => 'admin',
                'token' => $this->respondWithToken($token, $array)
            ]);
        }

        return response()->json([
            'success' => false,
            'message' => 'Email ou mot de passe incorrect',
            401
        ]);
    }

    public function logout()
    {
        auth('admin')->logout();

        return response()->json(['message' => 'Deconnexion reussie']);
    }

    protected function respondWithToken($token, $user)
    {
        return response()->json([
            'access_token' => $token,
            'token_type' => 'bearer',
            'user'  => $user,
            'expires_in' => config('jwt.ttl') * 60
        ]);
    }
    public function me()
    {
        return response()->json([
            'success' => true,
            'user' => auth('admin')->user()
        ], 201);
    }

    public function updateProfil(Request $request)
    {
        $user = Admin::find(auth('admin')->user()->id);

        $validator = Validator::make($request->all(), [
            'nom' => 'required|string|max:255',
            'email' => 'required|email|max:255|unique:admins,email,' . $user->id,
            'telephone' => 'required|string|max:20',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $user->update($request->only(['nom', 'email', 'telephone']));

        return response()->json([
            'user' => $user,
            'message' => 'Profil mis à jour avec succès'
        ]);
    }
}
