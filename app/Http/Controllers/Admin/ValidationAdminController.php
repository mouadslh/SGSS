<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Convention;
use App\Services\NotificationService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ValidationAdminController extends Controller
{
    public function __construct(private readonly NotificationService $notifications)
    {
    }

    public function index(): Response
    {
        return Inertia::render('Admin/Conventions/Index', ['conventions' => Convention::with('candidature.etudiant.user', 'candidature.offre.entreprise.user', 'encadrant.user')->latest()->get()]);
    }

    public function approve(Convention $convention): RedirectResponse
    {
        $convention->update([
            'signature_admin' => true,
            'statut' => $convention->signature_entreprise ? 'signee' : 'validee_admin',
        ]);

        $this->notifications->notifyUser($convention->candidature->etudiant->user, 'La convention a ete validee par l\'administration.', route('etudiant.suivi.index'));
        return back()->with('success', 'Convention validee par l\'administration.');
    }
}
