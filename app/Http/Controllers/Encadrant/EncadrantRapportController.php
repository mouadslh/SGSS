<?php // /Users/mac/Documents/SGSS/app/Http/Controllers/Encadrant/EncadrantRapportController.php

namespace App\Http\Controllers\Encadrant;

use App\Http\Controllers\Controller;
use App\Models\Rapport;
use App\Services\ConventionGeneratorService;
use App\Services\NotificationService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class EncadrantRapportController extends Controller
{
    private function toRapportApiPayload(Rapport $rapport): array
    {
        $studentUser = $rapport->etudiant ?: $rapport->convention?->candidature?->etudiant?->user;
        $studentProfile = $studentUser?->etudiant;

        return [
            'id' => $rapport->id,
            'file_path' => $rapport->file_path,
            'encadrant_status' => $rapport->encadrant_status,
            'entreprise_status' => $rapport->entreprise_status,
            'encadrant_comment' => $rapport->encadrant_comment,
            'entreprise_comment' => $rapport->entreprise_comment,
            'submitted_at' => $rapport->submitted_at,
            'etudiant' => [
                'name' => $studentUser?->name,
                'email' => $studentUser?->email,
                'phone' => $studentProfile?->phone,
                'formation' => $studentProfile?->field_of_study,
            ],
        ];
    }

    public function __construct(
        private readonly NotificationService $notifications,
        private readonly ConventionGeneratorService $conventionGenerator
    ) {
    }

    /**
     * List reports assigned to current encadrant.
     */
    public function index(Request $request): Response
    {
        $encadrant = $request->user()->encadrant;
        abort_unless($encadrant, 403);

        $rapports = Rapport::query()
            ->with('etudiant', 'convention.candidature.offre.entreprise.user')
            ->whereHas('convention', fn ($q) => $q->where('encadrant_id', $encadrant->id))
            ->latest()
            ->get();

        return Inertia::render('Encadrant/Rapports/Index', [
            'rapports' => $rapports,
        ]);
    }

    /**
     * Show detailed report view with student context.
     */
    public function show(Request $request, Rapport $rapport): Response
    {
        $this->authorize('viewEncadrant', $rapport);

        $rapport->load('etudiant.etudiant', 'convention.candidature.etudiant.user.etudiant', 'convention.candidature.offre.entreprise.user');

        return Inertia::render('Encadrant/RapportDetail', [
            'rapport' => $rapport,
        ]);
    }

    public function apiShow(Request $request, Rapport $rapport): JsonResponse
    {
        $this->authorize('viewEncadrant', $rapport);

        $rapport->load('etudiant.etudiant', 'convention.candidature.etudiant.user.etudiant', 'convention.candidature.offre');

        return response()->json([
            'data' => $this->toRapportApiPayload($rapport),
        ]);
    }

    /**
     * Inline preview of report PDF.
     */
    public function preview(Request $request, Rapport $rapport)
    {
        $this->authorize('viewEncadrant', $rapport);
        abort_if(!$rapport->file_path || !Storage::disk('public')->exists($rapport->file_path), 404);

        return response(Storage::disk('public')->get($rapport->file_path), 200, [
            'Content-Type' => 'application/pdf',
            'Content-Disposition' => 'inline; filename="rapport_final.pdf"',
        ]);
    }

    /**
     * Force-download report PDF.
     */
    public function download(Request $request, Rapport $rapport): StreamedResponse
    {
        $this->authorize('viewEncadrant', $rapport);
        abort_if(!$rapport->file_path || !Storage::disk('public')->exists($rapport->file_path), 404);

        return Storage::disk('public')->download($rapport->file_path, 'Rapport_Final.pdf');
    }

    /**
     * Approve internship from encadrant side.
     */
    public function approve(Request $request, Rapport $rapport): RedirectResponse
    {
        $this->authorize('viewEncadrant', $rapport);

        $rapport->update([
            'encadrant_status' => 'approved',
            'encadrant_approved_at' => now(),
            'encadrant_comment' => null,
        ]);

        $studentName = (string) $rapport->etudiant?->name;
        $entrepriseUser = $rapport->convention?->candidature?->offre?->entreprise?->user;

        if ($entrepriseUser) {
            $this->notifications->send($entrepriseUser, 'rapport_approved', [
                'message' => "L'encadrant a approuve le rapport de {$studentName}, votre validation est requise.",
                'url' => route('entreprise.rapports.show', $rapport),
            ]);
        }

        if ($rapport->fresh()->is_fully_approved) {
            $this->conventionGenerator->generate($rapport->fresh());
        }

        return back()->with('success', 'Rapport approuve.');
    }

    /**
     * Reject internship from encadrant side.
     */
    public function reject(Request $request, Rapport $rapport): RedirectResponse
    {
        $this->authorize('viewEncadrant', $rapport);

        $data = $request->validate([
            'comment' => ['required', 'string', 'max:2000'],
        ]);

        $rapport->update([
            'encadrant_status' => 'rejected',
            'encadrant_comment' => $data['comment'],
            'encadrant_approved_at' => null,
        ]);

        if ($rapport->etudiant) {
            $this->notifications->send($rapport->etudiant, 'rapport_rejected', [
                'message' => "Votre rapport a ete rejete par l'encadrant : {$data['comment']}",
                'url' => route('etudiant.rapport.index'),
            ]);
        }

        return back()->with('success', 'Rapport rejete.');
    }
}
