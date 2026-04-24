<?php

namespace App\Http\Controllers;

use App\Models\Candidature;
use App\Models\Convention;
use App\Models\OffreStage;
use App\Models\Rapport;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $user = request()->user();
        $stats = [];

        if ($user->role === 'etudiant') {
            $stats = [
                'candidatures' => $user->etudiant?->candidatures()->count() ?? 0,
                'conventions' => Convention::query()->whereHas('candidature', fn ($q) => $q->where('etudiant_id', $user->etudiant?->id))->count(),
                'journaux' => $user->etudiant?->journauxDeBord()->count() ?? 0,
            ];
        }

        if ($user->role === 'entreprise') {
            $stats = [
                'offres' => $user->entreprise?->offresStage()->count() ?? 0,
                'candidatures' => Candidature::query()->whereHas('offre', fn ($q) => $q->where('entreprise_id', $user->entreprise?->id))->count(),
                'conventions' => Convention::query()->whereHas('candidature.offre', fn ($q) => $q->where('entreprise_id', $user->entreprise?->id))->count(),
            ];
        }

        if ($user->role === 'encadrant') {
            $stats = [
                'affectations' => $user->encadrant?->conventions()->count() ?? 0,
                'rapports' => Rapport::query()->whereHas('convention', fn ($q) => $q->where('encadrant_id', $user->encadrant?->id))->count(),
                'alertes' => Convention::query()->where('encadrant_id', $user->encadrant?->id)->whereDoesntHave('journauxDeBord', fn ($q) => $q->where('date_entree', '>=', now()->subDays(7)))->count(),
            ];
        }

        if ($user->role === 'admin') {
            $stats = [
                'etudiants' => User::query()->where('role', 'etudiant')->count(),
                'offres' => OffreStage::count(),
                'conventions' => Convention::query()->whereNotNull('generated_at')->count(),
                'rapports' => Rapport::query()->where('encadrant_status', 'approved')->where('entreprise_status', 'approved')->count(),
            ];
        }

        return Inertia::render('Dashboard', [
            'role' => $user->role,
            'stats' => $stats,
        ]);
    }
}
