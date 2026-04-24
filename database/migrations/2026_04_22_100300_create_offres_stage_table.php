<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('offres_stage', function (Blueprint $table) {
            $table->id();
            $table->foreignId('entreprise_id')->constrained('entreprises')->cascadeOnDelete();
            $table->string('titre');
            $table->text('description');
            $table->json('competences_requises')->nullable();
            $table->string('lieu');
            $table->unsignedInteger('duree_mois');
            $table->date('date_debut');
            $table->date('date_fin_candidature');
            $table->enum('statut', ['active', 'fermee', 'archivee'])->default('active');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('offres_stage');
    }
};
