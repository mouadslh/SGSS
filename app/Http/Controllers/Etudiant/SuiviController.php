<?php

namespace App\Http\Controllers\Etudiant;

use App\Http\Controllers\Controller;
use App\Models\Convention;
use App\Models\Etudiant;
use App\Models\Rapport;
use App\Services\NotificationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SuiviController extends Controller
{
    public function __construct(private readonly NotificationService $notifications)
    {
    }

    public function index(): Response
    {
        $etudiant = $this->resolveEtudiant(request());
        $convention = Convention::query()->with(['encadrant.user', 'candidature.offre.entreprise.user', 'journauxDeBord', 'rapport'])->whereHas('candidature', fn ($q) => $q->where('etudiant_id', $etudiant->id))->latest()->first();

        return Inertia::render('Etudiant/Suivi/Index', [
            'convention' => $convention,
            'journaux' => $convention?->journauxDeBord ?? [],
            'rapport' => $convention?->rapport,
        ]);
    }

    public function uploadConvention(Request $request, Convention $convention): RedirectResponse
    {
        $this->authorize('view', $convention);
        $data = $request->validate([
            'sujet' => ['required', 'string', 'max:255'],
            'date_debut' => ['required', 'date'],
            'date_fin' => ['required', 'date', 'after:date_debut'],
        ]);
        $convention->update($data);

        if ($convention->encadrant?->user) {
            $this->notifications->notifyUser($convention->encadrant->user, 'Une convention attend la validation thematique.', route('encadrant.conventions.validate', $convention));
        }

        return back()->with('success', 'Convention mise a jour.');
    }

    public function storeJournal(Request $request, Convention $convention): RedirectResponse
    {
        $this->authorize('view', $convention);
        $etudiant = $this->resolveEtudiant($request);

        $data = $request->validate([
            'contenu' => ['required', 'string', 'min:10'],
            'date_entree' => ['required', 'date'],
        ]);
        $convention->journauxDeBord()->create([
            'etudiant_id' => $etudiant->id,
            'contenu' => $data['contenu'],
            'date_entree' => $data['date_entree'],
        ]);

        if ($convention->encadrant?->user) {
            $this->notifications->notifyUser($convention->encadrant->user, 'Nouvelle entree de journal deposee.', route('encadrant.journaux.show', $convention));
        }

        return back()->with('success', 'Journal ajoute.');
    }

    public function uploadRapport(Request $request, Convention $convention): RedirectResponse
    {
        $this->authorize('view', $convention);
        $request->validate(['rapport' => ['required', 'file', 'mimes:pdf,doc,docx']]);
        $path = $request->file('rapport')->store('rapports', 'public');

        Rapport::updateOrCreate(
            ['convention_id' => $convention->id],
            [
                'etudiant_id' => $request->user()->id,
                'file_path' => $path,
                'submitted_at' => now(),
                'encadrant_status' => 'pending',
                'entreprise_status' => 'pending',
                'encadrant_comment' => null,
                'entreprise_comment' => null,
                'encadrant_approved_at' => null,
                'entreprise_approved_at' => null,
            ]
        );

        if ($convention->encadrant?->user) {
            $this->notifications->notifyUser($convention->encadrant->user, 'Le rapport final est disponible pour evaluation.', route('encadrant.rapports.index'));
        }

        return back()->with('success', 'Rapport depose avec succes.');
    }

    private function resolveEtudiant(Request $request): Etudiant
    {
        $user = $request->user();

        return $user->etudiant ?? Etudiant::create([
            'user_id' => $user->id,
            'cin' => sprintf('ETU%06d', $user->id),
            'filiere' => 'A definir',
            'niveau' => 'A definir',
            'competences' => [],
        ]);
    }
}
