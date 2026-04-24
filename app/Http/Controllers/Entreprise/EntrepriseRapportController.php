<?php // /Users/mac/Documents/SGSS/app/Http/Controllers/Entreprise/EntrepriseRapportController.php

namespace App\Http\Controllers\Entreprise;

use App\Http\Controllers\Controller;
use App\Models\Rapport;
use App\Services\ConventionGeneratorService;
use App\Services\NotificationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class EntrepriseRapportController extends Controller
{
    public function __construct(
        private readonly NotificationService $notifications,
        private readonly ConventionGeneratorService $conventionGenerator
    ) {
    }

    /**
     * List reports linked to this entreprise.
     */
    public function index(Request $request): Response
    {
        $entreprise = $request->user()->entreprise;
        abort_unless($entreprise, 403);

        $rapports = Rapport::query()
            ->with('etudiant.etudiant', 'convention.candidature.offre')
            ->whereHas('convention.candidature.offre', fn ($q) => $q->where('entreprise_id', $entreprise->id))
            ->latest()
            ->get();

        return Inertia::render('Entreprise/Rapports/Index', [
            'rapports' => $rapports,
        ]);
    }

    /**
     * Show report details.
     */
    public function show(Request $request, Rapport $rapport): Response
    {
        $this->authorize('viewEntreprise', $rapport);
        $rapport->load('etudiant.etudiant', 'convention.candidature.etudiant.user.etudiant', 'convention.candidature.offre.entreprise', 'convention.encadrant.user');

        return Inertia::render('Entreprise/RapportDetail', [
            'rapport' => $rapport,
        ]);
    }

    /**
     * Preview report PDF in browser.
     */
    public function preview(Request $request, Rapport $rapport)
    {
        $this->authorize('viewEntreprise', $rapport);
        abort_if(!$rapport->file_path || !Storage::disk('public')->exists($rapport->file_path), 404);

        return response(Storage::disk('public')->get($rapport->file_path), 200, [
            'Content-Type' => 'application/pdf',
            'Content-Disposition' => 'inline; filename="rapport_final.pdf"',
        ]);
    }

    /**
     * Download report PDF.
     */
    public function download(Request $request, Rapport $rapport): StreamedResponse
    {
        $this->authorize('viewEntreprise', $rapport);
        abort_if(!$rapport->file_path || !Storage::disk('public')->exists($rapport->file_path), 404);

        return Storage::disk('public')->download($rapport->file_path, 'Rapport_Final.pdf');
    }

    /**
     * Approve report from entreprise side.
     */
    public function approve(Request $request, Rapport $rapport): RedirectResponse
    {
        $this->authorize('viewEntreprise', $rapport);

        if ($rapport->entreprise_status === 'approved') {
            return back()->with('success', 'Rapport deja approuve.');
        }

        $rapport->update([
            'entreprise_status' => 'approved',
            'entreprise_approved_at' => now(),
            'entreprise_comment' => null,
        ]);

        $studentName = (string) $rapport->etudiant?->name;
        $encadrantUser = $rapport->convention?->encadrant?->user;

        if ($encadrantUser) {
            $this->notifications->send($encadrantUser, 'rapport_approved', [
                'message' => "L'entreprise a approuve le rapport de {$studentName}.",
                'url' => route('encadrant.rapports.show', $rapport),
            ]);
        }

        if ($rapport->etudiant) {
            $this->notifications->send($rapport->etudiant, 'rapport_approved', [
                'message' => "Votre rapport a ete approuve par l'entreprise.",
                'url' => route('etudiant.rapport.index'),
            ]);
        }

        $rapport = $rapport->fresh(['convention']);
        if ($rapport->is_fully_approved && !$rapport->convention?->file_path) {
            $this->conventionGenerator->generate($rapport);
        }

        return back()->with('success', 'Rapport approuve.');
    }

    /**
     * Reject report from entreprise side.
     */
    public function reject(Request $request, Rapport $rapport): RedirectResponse
    {
        $this->authorize('viewEntreprise', $rapport);

        $data = $request->validate([
            'comment' => ['required', 'string', 'max:2000'],
        ]);

        $rapport->update([
            'entreprise_status' => 'rejected',
            'entreprise_comment' => $data['comment'],
            'entreprise_approved_at' => null,
        ]);

        if ($rapport->etudiant) {
            $this->notifications->send($rapport->etudiant, 'rapport_rejected', [
                'message' => "Votre rapport a ete rejete par l'entreprise : {$data['comment']}",
                'url' => route('etudiant.rapport.index'),
            ]);
        }

        return back()->with('success', 'Rapport rejete.');
    }
}
