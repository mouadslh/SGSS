<?php

namespace Database\Seeders;

use App\Models\Candidature;
use App\Models\Convention;
use App\Models\Encadrant;
use App\Models\JournalDeBord;
use App\Models\Rapport;
use Illuminate\Database\Seeder;

class ConventionSeeder extends Seeder
{
    public function run(): void
    {
        $faker = fake('fr_FR');
        $statuses = ['en_attente', 'validee_encadrant', 'validee_admin', 'signee'];
        $accepted = Candidature::query()->where('statut', 'acceptee')->take(5)->get();
        $encadrants = Encadrant::all();

        foreach ($accepted as $index => $candidature) {
            $status = $statuses[$index % count($statuses)];
            $convention = Convention::create([
                'candidature_id' => $candidature->id,
                'encadrant_id' => $encadrants->random()->id,
                'date_debut' => now()->addDays(7 + $index),
                'date_fin' => now()->addMonths(3)->addDays($index),
                'sujet' => 'Projet de '.$faker->words(3, true),
                'statut' => $status,
                'signature_entreprise' => in_array($status, ['validee_admin', 'signee'], true),
                'signature_admin' => in_array($status, ['validee_admin', 'signee'], true),
            ]);

            JournalDeBord::create([
                'convention_id' => $convention->id,
                'etudiant_id' => $candidature->etudiant_id,
                'contenu' => $faker->paragraph(3),
                'date_entree' => now()->subDays(rand(1, 10))->toDateString(),
            ]);

            Rapport::create([
                'convention_id' => $convention->id,
                'fichier_path' => 'rapports/exemple-'.$convention->id.'.pdf',
                'note' => in_array($status, ['validee_admin', 'signee'], true) ? rand(12, 18) : null,
                'commentaire_encadrant' => in_array($status, ['validee_admin', 'signee'], true) ? $faker->sentence() : null,
            ]);
        }
    }
}
