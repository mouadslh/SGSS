<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('journaux_de_bord', function (Blueprint $table) {
            $table->id();
            $table->foreignId('convention_id')->constrained('conventions')->cascadeOnDelete();
            $table->foreignId('etudiant_id')->constrained('etudiants')->cascadeOnDelete();
            $table->longText('contenu');
            $table->date('date_entree');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('journaux_de_bord');
    }
};
