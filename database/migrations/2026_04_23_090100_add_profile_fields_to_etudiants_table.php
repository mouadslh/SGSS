<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('etudiants', function (Blueprint $table): void {
            $table->string('phone')->nullable()->after('niveau');
            $table->string('address')->nullable()->after('phone');
            $table->string('linkedin_url')->nullable()->after('address');
            $table->string('institution_name')->nullable()->after('linkedin_url');
            $table->string('degree')->nullable()->after('institution_name');
            $table->string('field_of_study')->nullable()->after('degree');
            $table->unsignedSmallInteger('graduation_year')->nullable()->after('field_of_study');
            $table->json('skills')->nullable()->after('graduation_year');
            $table->json('experiences')->nullable()->after('skills');
            $table->timestamp('cv_uploaded_at')->nullable()->after('cv_path');
        });
    }

    public function down(): void
    {
        Schema::table('etudiants', function (Blueprint $table): void {
            $table->dropColumn([
                'phone',
                'address',
                'linkedin_url',
                'institution_name',
                'degree',
                'field_of_study',
                'graduation_year',
                'skills',
                'experiences',
                'cv_uploaded_at',
            ]);
        });
    }
};
