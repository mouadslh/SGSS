<?php

namespace App\Http\Controllers\Encadrant;

use App\Http\Controllers\Controller;
use App\Models\Convention;
use Inertia\Inertia;
use Inertia\Response;

class AlerteController extends Controller
{
    public function index(): Response
    {
        $encadrant = request()->user()->encadrant;
        abort_unless($encadrant, 403, 'Profil encadrant introuvable.');

        $alertes = Convention::query()->with('candidature.etudiant.user', 'journauxDeBord')->where('encadrant_id', $encadrant->id)->get()->filter(function (Convention $convention) {
            $lastEntry = $convention->journauxDeBord->sortByDesc('date_entree')->first();
            return !$lastEntry || $lastEntry->date_entree->lt(now()->subDays(7));
        })->values();

        return Inertia::render('Encadrant/Stagiaires/Index', ['conventions' => $alertes, 'alertesOnly' => true]);
    }
}
