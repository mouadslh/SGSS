<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Encadrant;
use App\Models\Entreprise;
use App\Models\Etudiant;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class RegisteredUserController extends Controller
{
    /**
     * Display the registration view.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Register');
    }

    /**
     * Handle an incoming registration request.
     *
     * @throws ValidationException
     */
    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|lowercase|email|max:255|unique:'.User::class,
            'role' => 'required|in:etudiant,entreprise,encadrant',
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'role' => $request->role,
            'is_active' => true,
            'email_verified_at' => now(),
            'password' => Hash::make($request->password),
        ]);

        match ($user->role) {
            'etudiant' => Etudiant::create([
                'user_id' => $user->id,
                'cin' => sprintf('ETU%06d', $user->id),
                'filiere' => 'A definir',
                'niveau' => 'A definir',
                'competences' => [],
            ]),
            'entreprise' => Entreprise::create([
                'user_id' => $user->id,
                'raison_sociale' => 'Entreprise '.$user->name,
                'secteur' => 'Informatique',
                'adresse' => 'Casablanca, Maroc',
                'logo_path' => null,
            ]),
            'encadrant' => Encadrant::create([
                'user_id' => $user->id,
                'departement' => 'Departement Informatique',
                'specialite' => 'Genie logiciel',
            ]),
        };

        event(new Registered($user));

        Auth::login($user);

        return redirect(route('dashboard', absolute: false));
    }
}
