<?php

namespace App\Http\Controllers\Etudiant;

use App\Http\Controllers\Controller;
use App\Models\OffreStage;
use Inertia\Inertia;
use Inertia\Response;

class SmartMatchingController extends Controller
{
    public function index(): Response
    {
        $competences = collect(request()->user()->etudiant?->competences ?? [])->map(fn ($skill) => mb_strtolower(trim($skill)))->filter();

        $offres = OffreStage::query()->with('entreprise.user')->where('statut', 'active')->get()
            ->map(function (OffreStage $offre) use ($competences) {
                $required = collect($offre->competences_requises ?? [])->map(fn ($skill) => mb_strtolower(trim($skill)))->filter();
                $score = $required->isEmpty() ? 0 : round($required->intersect($competences)->count() / $required->count() * 100, 2);

                return [
                    'id' => $offre->id,
                    'titre' => $offre->titre,
                    'description' => $offre->description,
                    'lieu' => $offre->lieu,
                    'duree_mois' => $offre->duree_mois,
                    'date_debut' => optional($offre->date_debut)->toDateString(),
                    'date_fin_candidature' => optional($offre->date_fin_candidature)->toDateString(),
                    'competences_requises' => $offre->competences_requises,
                    'statut' => $offre->statut,
                    'entreprise' => $offre->entreprise?->raison_sociale,
                    'match_score' => $score,
                ];
            })->sortByDesc('match_score')->values();

        return Inertia::render('Etudiant/Offres/Index', [
            'offres' => $offres,
            'filters' => ['competence' => null],
            'smartMatching' => true,
        ]);
    }
}
