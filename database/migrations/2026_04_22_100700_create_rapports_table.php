<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('rapports', function (Blueprint $table) {
            $table->id();
            $table->foreignId('convention_id')->unique()->constrained('conventions')->cascadeOnDelete();
            $table->string('fichier_path')->nullable();
            $table->decimal('note', 4, 2)->nullable();
            $table->text('commentaire_encadrant')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('rapports');
    }
};
