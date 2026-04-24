<?php // /Users/mac/Documents/SGSS/app/Http/Controllers/Etudiant/EtudiantConventionController.php

namespace App\Http\Controllers\Etudiant;

use App\Http\Controllers\Controller;
use App\Models\Convention;
use App\Services\ConventionGeneratorService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Throwable;
use Symfony\Component\HttpFoundation\StreamedResponse;

class EtudiantConventionController extends Controller
{
    public function __construct(private readonly ConventionGeneratorService $conventionGenerator)
    {
    }

    /**
     * Download generated convention document.
     */
    public function download(Request $request, Convention $convention): StreamedResponse
    {
        abort_unless($convention->candidature?->etudiant?->user_id === $request->user()->id, 403);
        $rapport = $convention->rapport;
        abort_if(!$rapport, 404, 'Rapport introuvable.');

        if (!$rapport->is_fully_approved) {
            abort(403, 'La convention n est pas encore disponible.');
        }

        if (!$convention->file_path || !Storage::disk('public')->exists($convention->file_path)) {
            // Self-heal: regenerate convention if approvals are complete but file is missing.
            try {
                $this->conventionGenerator->generate($rapport->fresh());
            } catch (Throwable $exception) {
                report($exception);
            }
            $convention->refresh();
        }

        abort_if(!$convention->file_path || !Storage::disk('public')->exists($convention->file_path), 404, 'Fichier convention introuvable.');

        return Storage::disk('public')->download($convention->file_path, 'Convention_Stage.docx');
    }
}
