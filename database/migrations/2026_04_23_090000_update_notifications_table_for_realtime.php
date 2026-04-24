<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('notifications', function (Blueprint $table): void {
            $table->string('type')->default('general')->after('user_id');
            $table->json('data')->nullable()->after('type');
            $table->timestamp('read_at')->nullable()->after('data');
        });

        DB::table('notifications')->orderBy('id')->chunkById(100, function ($notifications): void {
            foreach ($notifications as $notification) {
                DB::table('notifications')
                    ->where('id', $notification->id)
                    ->update([
                        'data' => json_encode([
                            'message' => $notification->message,
                            'url' => $notification->lien,
                        ]),
                        'read_at' => $notification->lu ? now() : null,
                    ]);
            }
        });

        Schema::table('notifications', function (Blueprint $table): void {
            $table->dropColumn(['message', 'lu', 'lien']);
        });
    }

    public function down(): void
    {
        Schema::table('notifications', function (Blueprint $table): void {
            $table->text('message')->nullable()->after('user_id');
            $table->boolean('lu')->default(false)->after('message');
            $table->string('lien')->nullable()->after('lu');
        });

        DB::table('notifications')->orderBy('id')->chunkById(100, function ($notifications): void {
            foreach ($notifications as $notification) {
                $data = json_decode((string) $notification->data, true);

                DB::table('notifications')
                    ->where('id', $notification->id)
                    ->update([
                        'message' => $data['message'] ?? '',
                        'lien' => $data['url'] ?? null,
                        'lu' => $notification->read_at !== null,
                    ]);
            }
        });

        Schema::table('notifications', function (Blueprint $table): void {
            $table->dropColumn(['type', 'data', 'read_at']);
        });
    }
};
