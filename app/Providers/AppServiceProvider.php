<?php

namespace App\Providers;

use App\Models\Convention;
use App\Models\Etudiant;
use App\Models\OffreStage;
use App\Models\Rapport;
use App\Policies\ConventionPolicy;
use App\Policies\EtudiantPolicy;
use App\Policies\OffreStagePolicy;
use App\Policies\RapportPolicy;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        Vite::prefetch(concurrency: 3);

        Gate::policy(Etudiant::class, EtudiantPolicy::class);
        Gate::policy(OffreStage::class, OffreStagePolicy::class);
        Gate::policy(Convention::class, ConventionPolicy::class);
        Gate::policy(Rapport::class, RapportPolicy::class);
    }
}
