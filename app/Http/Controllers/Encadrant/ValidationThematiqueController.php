<?php

namespace App\Http\Controllers\Encadrant;

use App\Http\Controllers\Controller;
use App\Models\Convention;
use App\Services\NotificationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ValidationThematiqueController extends Controller
{
    public function __construct(private readonly NotificationService $notifications)
    {
    }

    public function edit(Convention $convention): Response
    {
        $this->authorize('view', $convention);
        return Inertia::render('Encadrant/Conventions/Validate', ['convention' => $convention->load('candidature.etudiant.user', 'candidature.offre.entreprise.user')]);
    }

    public function update(Request $request, Convention $convention): RedirectResponse
    {
        $this->authorize('update', $convention);
        $data = $request->validate([
            'decision' => ['required', 'in:validee_encadrant,en_attente'],
            'sujet' => ['required', 'string', 'max:255'],
        ]);
        $convention->update(['sujet' => $data['sujet'], 'statut' => $data['decision']]);
        $this->notifications->notifyUser($convention->candidature->etudiant->user, 'Le sujet de stage a ete revu par l\'encadrant.', route('etudiant.suivi.index'));

        return redirect()->route('encadrant.dashboard')->with('success', 'Validation thematique enregistree.');
    }
}
