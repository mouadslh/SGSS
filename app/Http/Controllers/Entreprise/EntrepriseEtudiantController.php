<?php

namespace App\Http\Controllers\Entreprise;

use App\Http\Controllers\Controller;
use App\Models\Candidature;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class EntrepriseEtudiantController extends Controller
{
    /**
     * Display read-only student profile for company.
     */
    public function show(Request $request, User $etudiant): Response
    {
        abort_unless($etudiant->role === 'etudiant', 404);

        $etudiant->load('etudiant');
        $profil = $etudiant->etudiant;

        $candidature = null;
        $candidatureId = $request->integer('candidature');

        if ($candidatureId) {
            $candidatureModel = Candidature::query()
                ->with('offre')
                ->find($candidatureId);

            if (
                $candidatureModel &&
                $candidatureModel->etudiant_id === $profil?->id &&
                $candidatureModel->offre?->entreprise_id === $request->user()?->entreprise?->id
            ) {
                $candidature = [
                    'id' => $candidatureModel->id,
                    'statut' => $candidatureModel->statut,
                ];
            }
        }

        return Inertia::render('Entreprise/EtudiantProfil', [
            'etudiant' => [
                'id' => $etudiant->id,
                'name' => $etudiant->name,
                'email' => $etudiant->email,
                'phone' => $profil?->phone,
                'address' => $profil?->address,
                'linkedin_url' => $profil?->linkedin_url,
                'institution_name' => $profil?->institution_name,
                'degree' => $profil?->degree,
                'field_of_study' => $profil?->field_of_study,
                'graduation_year' => $profil?->graduation_year,
                'skills' => $profil?->skills ?? [],
                'experiences' => $profil?->experiences ?? [],
                'has_cv' => !empty($profil?->cv_path),
                'cv_uploaded_at' => $profil?->cv_uploaded_at?->toISOString(),
            ],
            'candidature' => $candidature,
        ]);
    }

    /**
     * Download student CV through secure backend endpoint.
     */
    public function downloadCV(User $etudiant): StreamedResponse
    {
        abort_unless($etudiant->role === 'etudiant', 404);

        $profil = $etudiant->etudiant;
        abort_if(!$profil?->cv_path || !Storage::disk('public')->exists($profil->cv_path), 404);

        $safeName = preg_replace('/[^A-Za-z0-9_\-]/', '_', $etudiant->name) ?: "etudiant_{$etudiant->id}";

        return Storage::disk('public')->download($profil->cv_path, "CV_{$safeName}.pdf");
    }
}
