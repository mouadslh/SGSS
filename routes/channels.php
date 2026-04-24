<?php

use Illuminate\Support\Facades\Broadcast;

Broadcast::routes(['middleware' => ['auth']]);

Broadcast::channel('App.User.{userId}', function ($user, int $userId): bool {
    return $user->id === $userId;
});
