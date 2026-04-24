<?php

namespace App\Http\Controllers\Etudiant;

use App\Http\Controllers\Controller;
use App\Http\Requests\UpdateProfilRequest;
use App\Http\Requests\UploadCVRequest;
use App\Models\Etudiant;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class EtudiantProfilController extends Controller
{
    /**
     * Display editable student profile page.
     */
    public function show(Request $request): Response
    {
        $etudiant = $this->resolveEtudiant($request);
        $user = $request->user();
        [$firstName, $lastName] = $this->splitName((string) $user->name);

        return Inertia::render('Etudiant/Profil', [
            'profil' => [
                'id' => $etudiant->id,
                'first_name' => $firstName,
                'last_name' => $lastName,
                'email' => $user->email,
                'phone' => $etudiant->phone,
                'address' => $etudiant->address,
                'linkedin_url' => $etudiant->linkedin_url,
                'institution_name' => $etudiant->institution_name,
                'degree' => $etudiant->degree,
                'field_of_study' => $etudiant->field_of_study,
                'graduation_year' => $etudiant->graduation_year,
                'skills' => $etudiant->skills ?? [],
                'experiences' => $etudiant->experiences ?? [],
                'cv_uploaded_at' => $etudiant->cv_uploaded_at?->toISOString(),
                'has_cv' => !empty($etudiant->cv_path),
            ],
        ]);
    }

    /**
     * Update student profile fields.
     */
    public function update(UpdateProfilRequest $request): RedirectResponse
    {
        $etudiant = $this->resolveEtudiant($request);
        $data = $request->validated();

        if (isset($data['skills'])) {
            $data['skills'] = array_values(array_filter($data['skills'], fn ($skill) => is_string($skill) && trim($skill) !== ''));
        }

        if (isset($data['experiences'])) {
            $data['experiences'] = array_values($data['experiences']);
        }

        $etudiant->update($data);

        return back()->with('success', 'Profil mis a jour avec succes.');
    }

    /**
     * Upload or replace student CV.
     */
    public function uploadCV(UploadCVRequest $request): RedirectResponse
    {
        $etudiant = $this->resolveEtudiant($request);
        $path = "cvs/{$request->user()->id}/cv.pdf";

        Storage::disk('public')->putFileAs(
            "cvs/{$request->user()->id}",
            $request->file('cv'),
            'cv.pdf'
        );

        $etudiant->update([
            'cv_path' => $path,
            'cv_uploaded_at' => now(),
        ]);

        return back()->with('success', 'CV televerse avec succes.');
    }

    /**
     * Resolve or create student profile row.
     */
    private function resolveEtudiant(Request $request): Etudiant
    {
        $user = $request->user();

        return $user->etudiant ?? Etudiant::create([
            'user_id' => $user->id,
            'cin' => sprintf('ETU%06d', $user->id),
            'filiere' => 'A definir',
            'niveau' => 'A definir',
            'competences' => [],
            'skills' => [],
            'experiences' => [],
        ]);
    }

    /**
     * Split full name into first and last names.
     *
     * @return array<int, string>
     */
    private function splitName(string $fullName): array
    {
        $parts = preg_split('/\s+/', trim($fullName)) ?: [];

        if ($parts === []) {
            return ['', ''];
        }

        $first = array_shift($parts) ?? '';
        $last = implode(' ', $parts);

        return [$first, $last];
    }
}
