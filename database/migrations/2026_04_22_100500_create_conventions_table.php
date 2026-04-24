<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('conventions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('candidature_id')->unique()->constrained('candidatures')->cascadeOnDelete();
            $table->foreignId('encadrant_id')->nullable()->constrained('encadrants')->nullOnDelete();
            $table->date('date_debut');
            $table->date('date_fin');
            $table->string('sujet');
            $table->enum('statut', ['en_attente', 'validee_encadrant', 'validee_admin', 'signee'])->default('en_attente');
            $table->boolean('signature_entreprise')->default(false);
            $table->boolean('signature_admin')->default(false);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('conventions');
    }
};
