<?php

namespace App\Http\Controllers\Encadrant;

use App\Http\Controllers\Controller;
use App\Models\Convention;
use Illuminate\Http\JsonResponse;
use Inertia\Inertia;
use Inertia\Response;

class AffectationController extends Controller
{
    private function buildConventionsPayload(int $encadrantId)
    {
        return Convention::query()
            ->with(['candidature.etudiant.user', 'journauxDeBord'])
            ->where('encadrant_id', $encadrantId)
            ->get()
            ->map(function (Convention $convention) {
                $lastEntry = $convention->journauxDeBord->sortByDesc('date_entree')->first();
                $studentName = $convention->candidature?->etudiant?->user?->name;

                return [
                    'id' => $convention->id,
                    'etudiant' => $studentName,
                    'sujet' => $convention->sujet,
                    'statut' => $convention->statut,
                    'retard' => !$lastEntry || $lastEntry->date_entree->lt(now()->subDays(7)),
                    'dernier_journal' => $lastEntry?->date_entree?->toDateString(),
                ];
            })
            ->values();
    }

    public function index(): Response
    {
        $encadrant = request()->user()->encadrant;
        abort_unless($encadrant, 403, 'Profil encadrant introuvable.');

        $conventions = $this->buildConventionsPayload($encadrant->id);

        return Inertia::render('Encadrant/Stagiaires/Index', ['conventions' => $conventions]);
    }

    public function apiIndex(): JsonResponse
    {
        $encadrant = request()->user()->encadrant;
        abort_unless($encadrant, 403, 'Profil encadrant introuvable.');

        return response()->json([
            'data' => $this->buildConventionsPayload($encadrant->id),
        ]);
    }
}
