<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            AdminSeeder::class,
            EncadrantSeeder::class,
            EntrepriseSeeder::class,
            EtudiantSeeder::class,
            OffreStageSeeder::class,
            CandidatureSeeder::class,
            ConventionSeeder::class,
        ]);
    }
}
