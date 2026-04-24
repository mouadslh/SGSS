<?php

namespace App\Http\Controllers\Encadrant;

use App\Http\Controllers\Controller;
use App\Models\Convention;
use Inertia\Inertia;
use Inertia\Response;

class JournalController extends Controller
{
    public function show(Convention $convention): Response
    {
        $this->authorize('view', $convention);
        return Inertia::render('Encadrant/Journaux/Show', ['convention' => $convention->load('candidature.etudiant.user', 'journauxDeBord')]);
    }
}
