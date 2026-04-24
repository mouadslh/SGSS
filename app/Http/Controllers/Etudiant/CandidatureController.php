<?php

namespace App\Http\Controllers\Etudiant;

use App\Http\Controllers\Controller;
use App\Models\Candidature;
use App\Models\Etudiant;
use App\Models\OffreStage;
use App\Services\NotificationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CandidatureController extends Controller
{
    public function __construct(private readonly NotificationService $notifications)
    {
    }

    public function index(): Response
    {
        $etudiant = $this->resolveEtudiant(request());

        $candidatures = $etudiant
            ->candidatures()
            ->with('offre.entreprise.user', 'convention')
            ->latest()
            ->get();

        return Inertia::render('Etudiant/Candidatures/Index', [
            'candidatures' => $candidatures,
        ]);
    }

    public function store(Request $request, OffreStage $offre): RedirectResponse
    {
        $isExpired = $offre->date_fin_candidature?->lt(now()->startOfDay());

        if ($offre->statut !== 'active' || $isExpired) {
            return back()->with('error', 'Cette offre n\'accepte plus de candidatures.');
        }

        $request->validate([
            'lettre_motivation' => ['required', 'string', 'min:20'],
        ]);

        $etudiant = $this->resolveEtudiant($request);

        $candidature = Candidature::firstOrCreate(
            ['etudiant_id' => $etudiant->id, 'offre_id' => $offre->id],
            ['lettre_motivation' => $request->input('lettre_motivation'), 'statut' => 'en_attente'],
        );

        if (!$candidature->wasRecentlyCreated) {
            return redirect()->route('etudiant.candidatures.index')->with('error', 'Vous avez deja postule a cette offre.');
        }

        $this->notifications->notifyUser(
            $offre->entreprise->user,
            'Nouvelle candidature recue pour l\'offre '.$offre->titre,
            route('entreprise.candidatures.index')
        );

        return redirect()->route('etudiant.candidatures.index')->with('success', 'Votre candidature a ete envoyee.');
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
