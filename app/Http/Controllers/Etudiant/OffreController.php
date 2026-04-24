<?php

namespace App\Http\Controllers\Etudiant;

use App\Http\Controllers\Controller;
use App\Models\OffreStage;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class OffreController extends Controller
{
    public function index(Request $request): Response
    {
        $competence = $request->string('competence')->toString();

        $offres = OffreStage::query()
            ->with('entreprise.user')
            ->where('statut', 'active')
            ->whereDate('date_fin_candidature', '>=', now()->toDateString())
            ->when($competence, fn ($query) => $query->whereJsonContains('competences_requises', $competence))
            ->latest()
            ->get();

        return Inertia::render('Etudiant/Offres/Index', [
            'offres' => $offres,
            'filters' => ['competence' => $competence],
        ]);
    }

    public function show(OffreStage $offre): Response
    {
        abort_if($offre->statut !== 'active' || $offre->date_fin_candidature?->lt(now()->startOfDay()), 404);

        return Inertia::render('Etudiant/Offres/Show', [
            'offre' => $offre->load('entreprise.user'),
        ]);
    }
}
