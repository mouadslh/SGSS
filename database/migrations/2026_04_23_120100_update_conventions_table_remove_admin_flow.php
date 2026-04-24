<?php // /Users/mac/Documents/SGSS/database/migrations/2026_04_23_120100_update_conventions_table_remove_admin_flow.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('conventions', function (Blueprint $table): void {
            if (Schema::hasColumn('conventions', 'signature_admin')) {
                $table->dropColumn('signature_admin');
            }

            if (Schema::hasColumn('conventions', 'admin_approved_at')) {
                $table->dropColumn('admin_approved_at');
            }

            if (Schema::hasColumn('conventions', 'admin_signature')) {
                $table->dropColumn('admin_signature');
            }

            if (!Schema::hasColumn('conventions', 'file_path')) {
                $table->string('file_path')->nullable()->after('signature_entreprise');
            }

            if (!Schema::hasColumn('conventions', 'generated_at')) {
                $table->timestamp('generated_at')->nullable()->after('file_path');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('conventions', function (Blueprint $table): void {
            if (Schema::hasColumn('conventions', 'generated_at')) {
                $table->dropColumn('generated_at');
            }

            if (Schema::hasColumn('conventions', 'file_path')) {
                $table->dropColumn('file_path');
            }

            if (!Schema::hasColumn('conventions', 'signature_admin')) {
                $table->boolean('signature_admin')->default(false)->after('signature_entreprise');
            }
        });
    }
};
