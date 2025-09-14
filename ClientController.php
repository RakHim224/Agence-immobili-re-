<?php

namespace App\Http\Controllers;
// header('Content-Type:application/json');

use App\Http\Requests\LoginRequest;
use App\Http\Requests\UtilisateurRequest;
use App\Models\Reservation;
use App\Models\Utilisateur;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class ClientController extends Controller
{


    public function register(UtilisateurRequest $request)
    {
        $checkMail = Utilisateur::where('email', $request->validated('email'))->first();
        if ($checkMail) {
            return response()->json([
                'error' => false,
                'message' => 'ce email existe deja!'
            ], 503);
        }
        $user = Utilisateur::create([
            "nom" => $request->validated('nom'),
            "telephone" => $request->validated('telephone'),
            "email" => $request->validated('email'),
            "password" => Hash::make($request->validated('password')),
        ]);
        if ($user) {
            $userad = Utilisateur::where('email', $request->validated('email'))->get()->first();

            $array = [
                'nom' => $userad->nom,
                'email' => $userad->email,
                'telephone' => $userad->telephone,
            ];
            $token = auth('utilisateur')->login($user);
            return response()->json([
                'success' => true,
                'message' => 'Connexion reussie',
                'isAuthenticated' => true,
                'role' => 'utilisateur',
                'token' => $this->respondWithToken($token, $array)
            ]);
        }
        return response()->json([
            'error' => 'erreur lors de l\'inscription '
        ], 403);
    }
    public function login(LoginRequest $request)
    {
        $validatedData = $request->validated();

        if ($token = Auth::guard('utilisateur')->attempt($validatedData)) {
            $user = Utilisateur::where('email', $request->validated('email'))->get()->first();
            $array = [
                'nom' => $user->nom,
                'email' => $user->email,
                'telephone' => $user->telephone,
            ];
            return response()->json([
                'success' => true,
                'message' => 'Connexion reussie',
                'isAuthenticated' => true,
                'role' => 'utilisateur',
                'token' => $this->respondWithToken($token, $array)
            ]);
        }

        return response()->json([
            'success' => false,
            'message' => 'Email ou mot de passe incorrect',
            401
        ]);
    }
       public function showUsers(){
        return response()->json([
            'success' => true,
            'users' => Utilisateur::all()
        ],201);
    }

    public function logout()
    {
        auth('utilisateur')->logout();

        return response()->json(['message' => 'Déconnexion réussie']);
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
            'user' => auth('utilisateur')->user()
        ], 201);
    }
    public function updateProfil(Request $request)
    {
        $user = Utilisateur::find(auth('utilisateur')->user()->id);

        $validator = Validator::make($request->all(), [
            'nom' => 'required|string|max:255',
            'email' => 'required|email|max:255|unique:utilisateurs,email,' . $user->id,
            'telephone' => 'required|string|max:20',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $user->update($request->only(['nom', 'email', 'telephone', 'password']));

        return response()->json([
            'user' => $user,
            'message' => 'Profil mis à jour avec succès'
        ]);
    }

    public function mesVisites()
    {
        $utilisateur = auth('utilisateur')->user();
        $reservations = $utilisateur->reservations;

        if ($reservations) {
            return response()->json([
                'success' => true,
                'reservations' => $utilisateur
            ], 201);
        }
        return response()->json([
            'success' => false,
            'message' => 'Aucune enregistre sous votre session.'
        ], 301);
    }
}
