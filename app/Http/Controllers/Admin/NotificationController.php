<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Services\NotificationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class NotificationController extends Controller
{
    public function __construct(private readonly NotificationService $notifications)
    {
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'message' => ['required', 'string', 'max:255'],
            'lien' => ['nullable', 'string', 'max:255'],
        ]);

        $this->notifications->broadcast($data['message'], $data['lien'] ?? null);
        return back()->with('success', 'Notification diffusee a tous les utilisateurs.');
    }
}
