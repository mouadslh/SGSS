<?php

namespace Database\Seeders;

use App\Models\Entreprise;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class EntrepriseSeeder extends Seeder
{
    public function run(): void
    {
        $responsables = [
            'Youssef El Amrani',
            'Salma Bennani',
            'Karim Alaoui',
            'Nadia Tazi',
            'Hicham Idrissi',
        ];
        $entreprises = [
            'Atlas Digital Solutions',
            'Maghreb Data Services',
            'Casatech Innovation',
            'Rabat Cloud Systems',
            'Marrakech Soft Labs',
        ];
        $secteurs = ['EdTech', 'FinTech', 'Sante numerique', 'Industrie', 'Conseil IT'];
        $adresses = [
            'Casablanca, Maroc',
            'Rabat, Maroc',
            'Marrakech, Maroc',
            'Fes, Maroc',
            'Tanger, Maroc',
        ];

        for ($i = 1; $i <= 5; $i++) {
            $user = User::create([
                'name' => $responsables[$i - 1],
                'email' => 'entreprise'.$i.'@sgss.test',
                'password' => Hash::make('password'),
                'role' => 'entreprise',
                'is_active' => true,
            ]);

            Entreprise::create([
                'user_id' => $user->id,
                'raison_sociale' => $entreprises[$i - 1],
                'secteur' => $secteurs[array_rand($secteurs)],
                'adresse' => $adresses[array_rand($adresses)],
                'logo_path' => null,
            ]);
        }
    }
}
