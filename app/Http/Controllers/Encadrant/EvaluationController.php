<?php

namespace App\Http\Controllers\Encadrant;

use App\Http\Controllers\Controller;
use App\Models\Convention;
use App\Models\Rapport;
use App\Services\NotificationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class EvaluationController extends Controller
{
    public function __construct(private readonly NotificationService $notifications)
    {
    }

    public function create(Convention $convention): Response
    {
        $this->authorize('view', $convention);
        return Inertia::render('Encadrant/Evaluations/Create', ['convention' => $convention->load('candidature.etudiant.user', 'rapport')]);
    }

    public function store(Request $request, Convention $convention): RedirectResponse
    {
        $this->authorize('update', $convention);
        $data = $request->validate([
            'note' => ['required', 'numeric', 'min:0', 'max:20'],
            'commentaire_encadrant' => ['nullable', 'string'],
        ]);

        Rapport::updateOrCreate(['convention_id' => $convention->id], $data);
        $this->notifications->notifyUser($convention->candidature->etudiant->user, 'Votre rapport final a ete evalue.', route('etudiant.suivi.index'));

        return redirect()->route('encadrant.dashboard')->with('success', 'Evaluation enregistree.');
    }
}
