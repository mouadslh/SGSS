<?php // /Users/mac/Documents/SGSS/app/Policies/ConventionPolicy.php

namespace App\Policies;

use App\Models\Convention;
use App\Models\User;

class ConventionPolicy
{
    public function view(User $user, Convention $convention): bool
    {
        if ($user->role === 'encadrant') {
            return $user->encadrant?->id === $convention->encadrant_id;
        }

        if ($user->role === 'entreprise') {
            return $user->entreprise?->id === $convention->candidature?->offre?->entreprise_id;
        }

        return $user->etudiant?->id === $convention->candidature?->etudiant_id;
    }

    public function update(User $user, Convention $convention): bool
    {
        return $this->view($user, $convention);
    }
}
