<?php

namespace Database\Seeders;

use App\Models\Candidature;
use App\Models\Etudiant;
use App\Models\OffreStage;
use Illuminate\Database\Seeder;

class CandidatureSeeder extends Seeder
{
    public function run(): void
    {
        $faker = fake('fr_FR');
        $statuses = ['en_attente', 'acceptee', 'refusee'];
        $pairs = [];

        while (count($pairs) < 15) {
            $etudiant = Etudiant::query()->inRandomOrder()->first();
            $offre = OffreStage::query()->inRandomOrder()->first();
            $key = $etudiant->id.'-'.$offre->id;

            if (isset($pairs[$key])) {
                continue;
            }

            $pairs[$key] = true;

            Candidature::create([
                'etudiant_id' => $etudiant->id,
                'offre_id' => $offre->id,
                'lettre_motivation' => $faker->paragraph(3),
                'statut' => $statuses[array_rand($statuses)],
            ]);
        }
    }
}
