<?php // /Users/mac/Documents/SGSS/app/Http/Controllers/Entreprise/ConventionEntrepriseController.php

namespace App\Http\Controllers\Entreprise;

use App\Http\Controllers\Controller;
use App\Models\Convention;
use App\Services\NotificationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ConventionEntrepriseController extends Controller
{
    public function __construct(private readonly NotificationService $notifications)
    {
    }

    public function show(Convention $convention): Response
    {
        $this->authorize('view', $convention);
        return Inertia::render('Entreprise/Conventions/Show', ['convention' => $convention->load('candidature.etudiant.user', 'candidature.offre.entreprise.user', 'encadrant.user')]);
    }

    public function sign(Request $request, Convention $convention): RedirectResponse
    {
        $this->authorize('update', $convention);
        $request->validate(['signature_entreprise' => ['accepted']]);
        $convention->update(['signature_entreprise' => true]);

        if ($convention->signature_entreprise) {
            $convention->update(['statut' => 'signee']);
        }

        if ($convention->candidature?->etudiant?->user) {
            $this->notifications->notifyUser($convention->candidature->etudiant->user, 'La convention a ete signee par l\'entreprise.', route('etudiant.suivi.index'));
        }

        return back()->with('success', 'Signature entreprise enregistree.');
    }
}
