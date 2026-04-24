<?php

namespace App\Http\Controllers\Entreprise;

use App\Http\Controllers\Controller;
use App\Models\Candidature;
use App\Models\Convention;
use App\Models\Encadrant;
use App\Services\NotificationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CandidatureEntrepriseController extends Controller
{
    /**
     * Inject dependencies.
     */
    public function __construct(private readonly NotificationService $notifications)
    {
    }

    /**
     * Display company candidatures list.
     */
    public function index(): Response
    {
        $entreprise = request()->user()->entreprise;
        abort_unless($entreprise, 403, 'Profil entreprise introuvable.');

        $entrepriseId = $entreprise->id;
        $candidatures = Candidature::query()->with(['etudiant.user', 'offre'])->whereHas('offre', fn ($q) => $q->where('entreprise_id', $entrepriseId))->latest()->get();

        return Inertia::render('Entreprise/Candidatures/Index', [
            'candidatures' => $candidatures,
            'encadrants' => Encadrant::query()
                ->whereHas('user')
                ->with('user')
                ->get(),
        ]);
    }

    /**
     * Update candidature status from company side.
     */
    public function update(Request $request, Candidature $candidature): RedirectResponse
    {
        $entreprise = $request->user()->entreprise;
        abort_unless($entreprise, 403, 'Profil entreprise introuvable.');
        abort_unless($entreprise->id === $candidature->offre->entreprise_id, 403);

        $data = $request->validate([
            'statut' => ['required', 'in:acceptee,refusee'],
            'encadrant_id' => ['nullable', 'required_if:statut,acceptee', 'exists:encadrants,id'],
        ]);
        $candidature->update(['statut' => $data['statut']]);

        if ($data['statut'] === 'acceptee') {
            Convention::firstOrCreate(
                ['candidature_id' => $candidature->id],
                [
                    'encadrant_id' => $data['encadrant_id'],
                    'date_debut' => now()->addWeek(),
                    'date_fin' => now()->addMonths(3),
                    'sujet' => 'Sujet a definir',
                    'statut' => 'en_attente',
                    'signature_entreprise' => false,
                ],
            );
        }

        $message = $data['statut'] === 'acceptee' ? 'Votre candidature a ete acceptee.' : 'Votre candidature a ete refusee.';
        $this->notifications->send($candidature->etudiant->user, 'candidature_status_changed', [
            'message' => $message,
            'url' => route('etudiant.candidatures.index'),
        ]);

        return back()->with('success', 'Statut de candidature mis a jour.');
    }
}
