<?php // /Users/mac/Documents/SGSS/app/Http/Controllers/Etudiant/EtudiantRapportController.php

namespace App\Http\Controllers\Etudiant;

use App\Http\Controllers\Controller;
use App\Http\Requests\SubmitRapportRequest;
use App\Models\Convention;
use App\Models\Rapport;
use App\Services\NotificationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class EtudiantRapportController extends Controller
{
    public function __construct(
        private readonly NotificationService $notifications
    )
    {
    }

    /**
     * Show report workflow page for student.
     */
    public function index(Request $request): Response
    {
        $user = $request->user();
        $convention = Convention::query()
            ->with('candidature.offre.entreprise.user', 'encadrant.user', 'rapport')
            ->whereHas('candidature.etudiant', fn ($query) => $query->where('user_id', $user->id))
            ->latest('id')
            ->first();

        $rapport = $convention?->rapport;

        return Inertia::render('Etudiant/Rapport', [
            'convention' => $convention,
            'rapport' => $rapport,
        ]);
    }

    /**
     * Upload or re-submit final report.
     */
    public function store(SubmitRapportRequest $request): RedirectResponse
    {
        $user = $request->user();

        $convention = Convention::query()
            ->whereHas('candidature.etudiant', fn ($query) => $query->where('user_id', $user->id))
            ->latest('id')
            ->first();

        abort_if(!$convention, 404, 'Convention introuvable.');

        $directory = "rapports/{$user->id}";
        $path = "{$directory}/rapport_final.pdf";

        Storage::disk('public')->putFileAs($directory, $request->file('file'), 'rapport_final.pdf');

        $rapport = Rapport::updateOrCreate(
            ['convention_id' => $convention->id],
            [
                'etudiant_id' => $user->id,
                'file_path' => $path,
                'submitted_at' => now(),
                'encadrant_status' => 'pending',
                'entreprise_status' => 'pending',
                'encadrant_comment' => null,
                'entreprise_comment' => null,
                'encadrant_approved_at' => null,
                'entreprise_approved_at' => null,
            ]
        );

        $studentName = $user->name;
        if ($convention->encadrant?->user) {
            $this->notifications->send($convention->encadrant->user, 'rapport_submitted', [
                'message' => "Nouveau rapport soumis par {$studentName}.",
                'url' => route('encadrant.rapports.show', $rapport),
            ]);
        }

        return back()->with('success', 'Rapport final soumis avec succes.');
    }
}
