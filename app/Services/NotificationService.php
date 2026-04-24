<?php // /Users/mac/Documents/SGSS/app/Services/NotificationService.php

namespace App\Services;

use App\Events\CandidatureStatusChanged;
use App\Models\Notification;
use App\Models\User;
use Illuminate\Support\Carbon;

class NotificationService
{
    /**
     * Persist and optionally broadcast a notification to a user.
     *
     * @param  array<string, mixed>  $data
     */
    public function send(User $user, string $type, array $data): Notification
    {
        $notification = Notification::create([
            'user_id' => $user->id,
            'type' => $type,
            'data' => $data,
            'read_at' => null,
        ]);

        if (in_array($type, [
            'candidature_status_changed',
            'rapport_submitted',
            'rapport_approved',
            'rapport_rejected',
            'convention_generated',
        ], true)) {
            event(new CandidatureStatusChanged($user->id, [
                'id' => $notification->id,
                'type' => $notification->type,
                'message' => $data['message'] ?? '',
                'url' => $data['url'] ?? null,
                'created_at' => ($notification->created_at ?? Carbon::now())->toISOString(),
            ]));
        }

        return $notification;
    }

    /**
     * Backward-compatible helper for existing calls.
     */
    public function notifyUser(User $user, string $message, ?string $lien = null): Notification
    {
        return $this->send($user, 'general', [
            'message' => $message,
            'url' => $lien,
        ]);
    }

    /**
     * Notify many users in one pass.
     */
    public function notifyUsers(iterable $users, string $message, ?string $lien = null): void
    {
        foreach ($users as $user) {
            if ($user instanceof User) {
                $this->notifyUser($user, $message, $lien);
            }
        }
    }

    /**
     * Broadcast admin notification to all active users.
     */
    public function broadcast(string $message, ?string $lien = null): void
    {
        $this->notifyUsers(User::query()->where('is_active', true)->get(), $message, $lien);
    }
}
