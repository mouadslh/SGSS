<?php

namespace App\Http\Controllers;

use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Foundation\Validation\ValidatesRequests;

abstract class Controller
{
    use AuthorizesRequests, ValidatesRequests;

    protected function redirectToDashboardByRole(string $role)
    {
        return match ($role) {
            'etudiant' => redirect()->route('etudiant.candidatures.index'),
            'entreprise' => redirect()->route('entreprise.offres.index'),
            'encadrant' => redirect()->route('encadrant.stagiaires.index'),
            'admin' => redirect()->route('admin.dashboard'),
            default => redirect()->route('dashboard'),
        };
    }
}
