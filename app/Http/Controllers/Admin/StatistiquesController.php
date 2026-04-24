<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Convention;
use App\Models\OffreStage;
use App\Models\Rapport;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class StatistiquesController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Statistiques/Index', [
            'stats' => [
                'nb_students' => User::query()->where('role', 'etudiant')->count(),
                'nb_offres' => OffreStage::count(),
                'nb_conventions_actives' => Convention::query()->whereNotNull('generated_at')->count(),
                'nb_rapports_valides' => Rapport::query()->where('encadrant_status', 'approved')->where('entreprise_status', 'approved')->count(),
            ],
            'charts' => [
                ['label' => 'Etudiants', 'value' => User::query()->where('role', 'etudiant')->count()],
                ['label' => 'Entreprises', 'value' => User::query()->where('role', 'entreprise')->count()],
                ['label' => 'Encadrants', 'value' => User::query()->where('role', 'encadrant')->count()],
                ['label' => 'Admins', 'value' => User::query()->where('role', 'admin')->count()],
            ],
        ]);
    }
}
