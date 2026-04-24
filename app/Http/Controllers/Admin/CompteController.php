<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class CompteController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Comptes/Index', ['users' => User::query()->latest()->get()]);
    }

    public function toggle(User $user): RedirectResponse
    {
        $user->update(['is_active' => !$user->is_active]);
        return back()->with('success', 'Etat du compte mis a jour.');
    }
}
