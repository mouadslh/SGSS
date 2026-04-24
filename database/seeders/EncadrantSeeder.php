<?php

namespace Database\Seeders;

use App\Models\Encadrant;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class EncadrantSeeder extends Seeder
{
    public function run(): void
    {
        $specialites = ['Genie logiciel', 'Data science', 'Reseaux', 'Cybersecurite'];
        $encadrants = [
            'Pr. Abdelilah El Mansouri',
            'Pr. Samira Benjelloun',
            'Pr. Rachid El Kettani',
        ];
        $departements = [
            'Departement Informatique',
            'Departement IA et Data',
            'Departement Reseaux',
        ];

        for ($i = 1; $i <= 3; $i++) {
            $user = User::create([
                'name' => $encadrants[$i - 1],
                'email' => 'encadrant'.$i.'@sgss.test',
                'password' => Hash::make('password'),
                'role' => 'encadrant',
                'is_active' => true,
            ]);

            Encadrant::create([
                'user_id' => $user->id,
                'departement' => $departements[$i - 1],
                'specialite' => $specialites[array_rand($specialites)],
            ]);
        }
    }
}
