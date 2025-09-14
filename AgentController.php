<?php

namespace App\Http\Controllers;

use App\Http\Requests\AgentRequest;
use App\Http\Requests\LoginRequest;
use App\Models\Agent;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class AgentController extends Controller
{

    public function showAgent(){
        return response()->json([
            'success' => true,
            'agents' => Agent::all()
        ],201);
    }

    public function register(Request $req, AgentRequest $request)
    {
        $user = Agent::create([
            "nom" => $request->validated('nom'),
            "specialisation" => $request->validated('specialisation'),
            "telephone" => $request->validated('telephone'),
            "email" => $request->validated('email'),
            "password" => Hash::make($request->validated('password')),
        ]);
        if ($user) {
            $userag = Agent::where('email', $request->validated('email'))->get()->first();
            $array = [
                'nom' => $userag->nom,
                'email' => $userag->email,
                'telephone' => $userag->telephone,
            ];
            $token = auth('utilisateur')->login($user);
            return response()->json([
                'success' => true,
                'message' => 'Connexion reussie',
                'isAuthenticated' => true,
                'role' => 'agent',
                'token' => $this->respondWithToken($token,$array)
            ]);
        }
        return response()->json([
            'error' => 'erreur lors de l\'inscription.'
        ], 403);
    }
    public function login(LoginRequest $request)
    {
        $validatedData = $request->validated();

        if ($token = Auth::guard('agent')->attempt($validatedData)) {
            $user = Agent::where('email', $request->validated('email'))->get()->first();
            $array = [
                'nom' => $user->nom,
                'email' => $user->email,
                'telephone' => $user->telephone,
                'specialisation' => $user->specialisation,
            ];
            return response()->json([
                'success' => true,
                'message' => 'Connexion reussie',
                'isAuthenticated' => true,
                'role' => 'agent',
                'token' => $this->respondWithToken($token,$array)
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
        auth('agent')->logout();

        return response()->json(['message' => 'Deconnexion reussie']);
    }

    protected function respondWithToken($token,$user)
    {
        return response()->json([
            'access_token' => $token,
            'token_type' => 'bearer',
            'user'=> $user,
            'expires_in' => config('jwt.ttl') * 60
        ]);
    }
    public function me()
    {
        return response()->json([
            'success' => true,
            'user' => auth('agent')->user()
        ], 201);
    }

    public function updateProfil(Request $request)
    {
        $user = Agent::find(auth('agent')->user()->id);

        $validator = Validator::make($request->all(), [
            'nom' => 'required|string|max:255',
            'email' => 'required|email|max:255|unique:agents,email,' . $user->id,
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
