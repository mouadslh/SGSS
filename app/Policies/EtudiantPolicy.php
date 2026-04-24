<?php

namespace App\Policies;

use App\Models\Etudiant;
use App\Models\User;

class EtudiantPolicy
{
    public function view(User $user, Etudiant $etudiant): bool
    {
        return $user->role === 'admin' || $etudiant->user_id === $user->id;
    }

    public function update(User $user, Etudiant $etudiant): bool
    {
        return $this->view($user, $etudiant);
    }
}
