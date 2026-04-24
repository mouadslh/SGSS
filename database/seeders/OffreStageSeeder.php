<?php

namespace Database\Seeders;

use App\Models\Entreprise;
use App\Models\OffreStage;
use Illuminate\Database\Seeder;

class OffreStageSeeder extends Seeder
{
    public function run(): void
    {
        $faker = fake('fr_FR');
        $titles = ['Stage Developpeur Full Stack', 'Stage Analyste Data', 'Stage DevOps Junior', 'Stage UX/UI', 'Stage Developpeur Mobile'];
        $skills = ['Laravel', 'React', 'MySQL', 'Docker', 'Git', 'Tailwind', 'API', 'Python', 'Node.js'];
        $entreprises = Entreprise::all();

        for ($i = 0; $i < 10; $i++) {
            shuffle($skills);
            OffreStage::create([
                'entreprise_id' => $entreprises->random()->id,
                'titre' => $titles[array_rand($titles)],
                'description' => $faker->paragraph(4),
                'competences_requises' => array_slice($skills, 0, rand(3, 5)),
                'lieu' => $faker->city(),
                'duree_mois' => rand(2, 6),
                'date_debut' => now()->addDays(rand(5, 30))->toDateString(),
                'date_fin_candidature' => now()->addDays(rand(3, 20))->toDateString(),
                'statut' => 'active',
            ]);
        }
    }
}
