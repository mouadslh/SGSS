<?php // /Users/mac/Documents/SGSS/app/Policies/RapportPolicy.php

namespace App\Policies;

use App\Models\Rapport;
use App\Models\User;

class RapportPolicy
{
    /**
     * Generic view permission.
     */
    public function view(User $user, Rapport $rapport): bool
    {
        return $this->viewEncadrant($user, $rapport)
            || $this->viewEntreprise($user, $rapport)
            || $rapport->etudiant_id === $user->id;
    }

    /**
     * Encadrant can access report if assigned on convention.
     */
    public function viewEncadrant(User $user, Rapport $rapport): bool
    {
        return $user->role === 'encadrant'
            && $rapport->convention?->encadrant?->user_id === $user->id;
    }

    /**
     * Entreprise can access report if linked via candidature->offre.
     */
    public function viewEntreprise(User $user, Rapport $rapport): bool
    {
        return $user->role === 'entreprise'
            && $rapport->convention?->candidature?->offre?->entreprise?->user_id === $user->id;
    }

    /**
     * Update rights are reserved for encadrant assigned to the convention.
     */
    public function update(User $user, Rapport $rapport): bool
    {
        return $this->viewEncadrant($user, $rapport);
    }
}
