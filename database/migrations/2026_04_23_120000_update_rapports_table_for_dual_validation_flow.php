<?php // /Users/mac/Documents/SGSS/database/migrations/2026_04_23_120000_update_rapports_table_for_dual_validation_flow.php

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
        if (Schema::hasColumn('rapports', 'fichier_path') && !Schema::hasColumn('rapports', 'file_path')) {
            Schema::table('rapports', function (Blueprint $table): void {
                $table->renameColumn('fichier_path', 'file_path');
            });
        }

        if (!Schema::hasColumn('rapports', 'etudiant_id')) {
            Schema::table('rapports', function (Blueprint $table): void {
                $table->foreignId('etudiant_id')->nullable()->after('id')->constrained('users')->cascadeOnDelete();
            });
        }

        if (!Schema::hasColumn('rapports', 'file_path')) {
            Schema::table('rapports', function (Blueprint $table): void {
                $table->string('file_path')->nullable()->after('convention_id');
            });
        }

        if (!Schema::hasColumn('rapports', 'submitted_at')) {
            Schema::table('rapports', function (Blueprint $table): void {
                $table->timestamp('submitted_at')->nullable()->after('file_path');
            });
        }

        if (!Schema::hasColumn('rapports', 'encadrant_status')) {
            Schema::table('rapports', function (Blueprint $table): void {
                $table->enum('encadrant_status', ['pending', 'approved', 'rejected'])->default('pending')->after('submitted_at');
            });
        }

        if (!Schema::hasColumn('rapports', 'entreprise_status')) {
            Schema::table('rapports', function (Blueprint $table): void {
                $table->enum('entreprise_status', ['pending', 'approved', 'rejected'])->default('pending')->after('encadrant_status');
            });
        }

        if (!Schema::hasColumn('rapports', 'encadrant_comment')) {
            Schema::table('rapports', function (Blueprint $table): void {
                $table->text('encadrant_comment')->nullable()->after('entreprise_status');
            });
        }

        if (!Schema::hasColumn('rapports', 'entreprise_comment')) {
            Schema::table('rapports', function (Blueprint $table): void {
                $table->text('entreprise_comment')->nullable()->after('encadrant_comment');
            });
        }

        if (!Schema::hasColumn('rapports', 'encadrant_approved_at')) {
            Schema::table('rapports', function (Blueprint $table): void {
                $table->timestamp('encadrant_approved_at')->nullable()->after('entreprise_comment');
            });
        }

        if (!Schema::hasColumn('rapports', 'entreprise_approved_at')) {
            Schema::table('rapports', function (Blueprint $table): void {
                $table->timestamp('entreprise_approved_at')->nullable()->after('encadrant_approved_at');
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('rapports', function (Blueprint $table): void {
            if (Schema::hasColumn('rapports', 'entreprise_approved_at')) {
                $table->dropColumn('entreprise_approved_at');
            }

            if (Schema::hasColumn('rapports', 'encadrant_approved_at')) {
                $table->dropColumn('encadrant_approved_at');
            }

            if (Schema::hasColumn('rapports', 'entreprise_comment')) {
                $table->dropColumn('entreprise_comment');
            }

            if (Schema::hasColumn('rapports', 'encadrant_comment')) {
                $table->dropColumn('encadrant_comment');
            }

            if (Schema::hasColumn('rapports', 'entreprise_status')) {
                $table->dropColumn('entreprise_status');
            }

            if (Schema::hasColumn('rapports', 'encadrant_status')) {
                $table->dropColumn('encadrant_status');
            }

            if (Schema::hasColumn('rapports', 'submitted_at')) {
                $table->dropColumn('submitted_at');
            }

            if (Schema::hasColumn('rapports', 'file_path')) {
                $table->dropColumn('file_path');
            }

            if (Schema::hasColumn('rapports', 'etudiant_id')) {
                $table->dropConstrainedForeignId('etudiant_id');
            }

            if (!Schema::hasColumn('rapports', 'fichier_path')) {
                $table->string('fichier_path')->nullable()->after('convention_id');
            }
        });
    }
};
