<?php

namespace Database\Seeders;

use App\Models\Etudiant;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class EtudiantSeeder extends Seeder
{
    public function run(): void
    {
        $skills = ['Laravel', 'React', 'MySQL', 'Docker', 'Git', 'PHP', 'JavaScript', 'Tailwind', 'Python', 'UI/UX'];
        $niveaux = ['Licence 3', 'Master 1', 'Master 2'];
        $filieres = ['Genie logiciel', 'Systemes embarques', 'Data & IA', 'Reseaux et cloud'];
        $prenoms = ['Yassine', 'Imane', 'Mehdi', 'Sara', 'Zakaria', 'Hajar', 'Omar', 'Khadija', 'Amine', 'Aya'];
        $noms = ['El Fassi', 'Bennani', 'Alaoui', 'Tazi', 'Idrissi', 'Amrani', 'Chraibi', 'Skalli', 'Ouazzani', 'Lamrani'];

        for ($i = 1; $i <= 20; $i++) {
            $prenom = $prenoms[array_rand($prenoms)];
            $nom = $noms[array_rand($noms)];

            $user = User::create([
                'name' => $prenom.' '.$nom,
                'email' => 'etudiant'.$i.'@sgss.test',
                'password' => Hash::make('password'),
                'role' => 'etudiant',
                'is_active' => true,
            ]);

            shuffle($skills);

            Etudiant::create([
                'user_id' => $user->id,
                'cin' => sprintf('ETU%06d', $user->id),
                'filiere' => $filieres[array_rand($filieres)],
                'niveau' => $niveaux[array_rand($niveaux)],
                'competences' => array_slice($skills, 0, rand(3, 6)),
                'cv_path' => null,
                'photo_path' => null,
            ]);
        }
    }
}
