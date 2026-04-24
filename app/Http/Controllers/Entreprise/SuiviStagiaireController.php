<?php

namespace App\Http\Controllers\Entreprise;

use App\Http\Controllers\Controller;
use App\Models\Convention;
use Inertia\Inertia;
use Inertia\Response;

class SuiviStagiaireController extends Controller
{
    public function index(): Response
    {
        $entreprise = request()->user()->entreprise;
        abort_unless($entreprise, 403, 'Profil entreprise introuvable.');

        $conventions = Convention::query()
            ->with(['candidature.etudiant.user', 'journauxDeBord'])
            ->whereHas('candidature.offre', fn ($q) => $q->where('entreprise_id', $entreprise->id))
            ->get();

        return Inertia::render('Entreprise/Stagiaires/Index', ['conventions' => $conventions]);
    }
}
