<?php

namespace App\Http\Controllers\Etudiant;

use App\Http\Controllers\Controller;
use App\Models\Etudiant;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProfilController extends Controller
{
    public function edit(): Response
    {
        $etudiant = $this->resolveEtudiant(request());
        $this->authorize('view', $etudiant);

        return Inertia::render('Etudiant/Profil/Edit', [
            'profil' => $etudiant,
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $etudiant = $this->resolveEtudiant($request);
        $this->authorize('update', $etudiant);

        $data = $request->validate([
            'cin' => ['required', 'string', 'max:30'],
            'filiere' => ['required', 'string', 'max:255'],
            'niveau' => ['required', 'string', 'max:255'],
            'competences' => ['nullable', 'array'],
            'competences.*' => ['string', 'max:100'],
            'cv' => ['nullable', 'file', 'mimes:pdf,doc,docx'],
            'photo' => ['nullable', 'image', 'max:2048'],
        ]);

        if ($request->hasFile('cv')) {
            $data['cv_path'] = $request->file('cv')->store('cvs', 'public');
        }

        if ($request->hasFile('photo')) {
            $data['photo_path'] = $request->file('photo')->store('photos', 'public');
        }

        unset($data['cv'], $data['photo']);
        $etudiant->update($data);

        return back()->with('success', 'Profil mis a jour avec succes.');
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
