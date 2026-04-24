<?php

namespace App\Http\Controllers\Entreprise;

use App\Http\Controllers\Controller;
use App\Models\OffreStage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class OffreEntrepriseController extends Controller
{
    public function index(): Response
    {
        $entreprise = request()->user()->entreprise;
        abort_unless($entreprise, 403, 'Profil entreprise introuvable.');

        return Inertia::render('Entreprise/Offres/Index', ['offres' => $entreprise->offresStage()->latest()->get()]);
    }

    public function create(): Response
    {
        return Inertia::render('Entreprise/Offres/Create');
    }

    public function store(Request $request): RedirectResponse
    {
        $entreprise = $request->user()->entreprise;
        abort_unless($entreprise, 403, 'Profil entreprise introuvable.');

        $data = $request->validate([
            'titre' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'competences_requises' => ['nullable', 'array'],
            'competences_requises.*' => ['string', 'max:100'],
            'lieu' => ['required', 'string', 'max:255'],
            'duree_mois' => ['required', 'integer', 'min:1', 'max:12'],
            'date_debut' => ['required', 'date'],
            'date_fin_candidature' => ['required', 'date', 'after:date_debut'],
            'statut' => ['required', 'in:active,fermee,archivee'],
        ]);
        $data['entreprise_id'] = $entreprise->id;
        OffreStage::create($data);

        return redirect()->route('entreprise.offres.index')->with('success', 'Offre creee.');
    }

    public function edit(OffreStage $offre): Response
    {
        $this->authorize('update', $offre);
        return Inertia::render('Entreprise/Offres/Edit', ['offre' => $offre]);
    }

    public function update(Request $request, OffreStage $offre): RedirectResponse
    {
        $this->authorize('update', $offre);
        $data = $request->validate([
            'titre' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'competences_requises' => ['nullable', 'array'],
            'competences_requises.*' => ['string', 'max:100'],
            'lieu' => ['required', 'string', 'max:255'],
            'duree_mois' => ['required', 'integer', 'min:1', 'max:12'],
            'date_debut' => ['required', 'date'],
            'date_fin_candidature' => ['required', 'date', 'after:date_debut'],
            'statut' => ['required', 'in:active,fermee,archivee'],
        ]);
        $offre->update($data);

        return redirect()->route('entreprise.offres.index')->with('success', 'Offre mise a jour.');
    }

    public function destroy(OffreStage $offre): RedirectResponse
    {
        $this->authorize('delete', $offre);
        $offre->delete();

        return redirect()->route('entreprise.offres.index')->with('success', 'Offre supprimee.');
    }
}
