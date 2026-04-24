<?php

namespace App\Policies;

use App\Models\OffreStage;
use App\Models\User;

class OffreStagePolicy
{
    public function view(User $user, OffreStage $offre): bool
    {
        if ($user->role === 'admin') {
            return true;
        }

        if ($user->role === 'entreprise') {
            return $user->entreprise?->id === $offre->entreprise_id;
        }

        return true;
    }

    public function update(User $user, OffreStage $offre): bool
    {
        return $user->role === 'admin' || $user->entreprise?->id === $offre->entreprise_id;
    }

    public function delete(User $user, OffreStage $offre): bool
    {
        return $this->update($user, $offre);
    }
}
