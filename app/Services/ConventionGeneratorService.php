<?php // /Users/mac/Documents/SGSS/app/Services/ConventionGeneratorService.php

namespace App\Services;

use App\Models\Rapport;
use Illuminate\Support\Facades\Storage;
use PhpOffice\PhpWord\IOFactory;
use PhpOffice\PhpWord\PhpWord;
use PhpOffice\PhpWord\TemplateProcessor;

class ConventionGeneratorService
{
    public function __construct(private readonly NotificationService $notifications)
    {
    }

    /**
     * Generate convention docx from template and return storage path.
     */
    public function generate(Rapport $rapport): string
    {
        $rapport->loadMissing('etudiant', 'convention.candidature.offre.entreprise.user', 'convention.encadrant.user');

        $templatePath = storage_path('app/templates/convention_template.docx');
        $etudiantUser = $rapport->etudiant;
        $nameParts = preg_split('/\s+/', trim((string) $etudiantUser?->name)) ?: [];
        $etudiantPrenom = $nameParts[0] ?? '';
        $etudiantNom = trim(implode(' ', array_slice($nameParts, 1)));

        $encadrantName = trim((string) $rapport->convention?->encadrant?->user?->name);
        $encadrantParts = preg_split('/\s+/', $encadrantName) ?: [];

        $outputRelativePath = "conventions/{$rapport->etudiant_id}/convention_finale.docx";
        $tempPath = storage_path('app/tmp_convention_'.uniqid().'.docx');

        if (file_exists($templatePath)) {
            $processor = new TemplateProcessor($templatePath);
            $processor->setValue('etudiant_nom', $etudiantNom);
            $processor->setValue('etudiant_prenom', $etudiantPrenom);
            $processor->setValue('etudiant_email', (string) $etudiantUser?->email);
            $processor->setValue('entreprise_nom', (string) $rapport->convention?->candidature?->offre?->entreprise?->raison_sociale);
            $processor->setValue('entreprise_adresse', (string) $rapport->convention?->candidature?->offre?->entreprise?->adresse);
            $processor->setValue('encadrant_nom', trim(implode(' ', array_slice($encadrantParts, 1))));
            $processor->setValue('encadrant_prenom', $encadrantParts[0] ?? '');
            $processor->setValue('offre_titre', (string) $rapport->convention?->candidature?->offre?->titre);
            $processor->setValue('stage_date_debut', optional($rapport->convention?->date_debut)?->format('d/m/Y') ?? '');
            $processor->setValue('stage_date_fin', optional($rapport->convention?->date_fin)?->format('d/m/Y') ?? '');
            $processor->setValue('date_generation', now()->format('d/m/Y'));
            $processor->saveAs($tempPath);
        } else {
            // Fallback if template file is missing in storage.
            $phpWord = new PhpWord();
            $section = $phpWord->addSection();
            $section->addText('Convention de Stage', ['bold' => true, 'size' => 16]);
            $section->addTextBreak(1);
            $section->addText('Etudiant : '.trim("{$etudiantPrenom} {$etudiantNom}"));
            $section->addText('Email : '.(string) $etudiantUser?->email);
            $section->addText('Entreprise : '.(string) $rapport->convention?->candidature?->offre?->entreprise?->raison_sociale);
            $section->addText('Encadrant : '.$encadrantName);
            $section->addText('Sujet : '.(string) $rapport->convention?->sujet);
            $section->addText('Date debut : '.(optional($rapport->convention?->date_debut)?->format('d/m/Y') ?? ''));
            $section->addText('Date fin : '.(optional($rapport->convention?->date_fin)?->format('d/m/Y') ?? ''));
            $section->addText('Date generation : '.now()->format('d/m/Y'));
            $writer = IOFactory::createWriter($phpWord, 'Word2007');
            $writer->save($tempPath);
        }

        Storage::disk('public')->put($outputRelativePath, file_get_contents($tempPath));
        @unlink($tempPath);

        $rapport->convention?->update([
            'file_path' => $outputRelativePath,
            'generated_at' => now(),
        ]);

        if ($etudiantUser) {
            $this->notifications->send($etudiantUser, 'convention_generated', [
                'message' => 'Votre convention de stage est prete, vous pouvez la telecharger.',
                'url' => route('etudiant.conventions.download', $rapport->convention),
            ]);
        }

        return $outputRelativePath;
    }
}
