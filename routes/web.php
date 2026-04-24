<?php // /Users/mac/Documents/SGSS/routes/web.php

use App\Http\Controllers\Admin\CompteController;
use App\Http\Controllers\Admin\NotificationController as AdminNotificationController;
use App\Http\Controllers\Admin\StatistiquesController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\Entreprise\EntrepriseEtudiantController;
use App\Http\Controllers\Entreprise\EntrepriseRapportController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\Entreprise\CandidatureEntrepriseController;
use App\Http\Controllers\Entreprise\ConventionEntrepriseController;
use App\Http\Controllers\Entreprise\OffreEntrepriseController;
use App\Http\Controllers\Entreprise\SuiviStagiaireController;
use App\Http\Controllers\Encadrant\AffectationController;
use App\Http\Controllers\Encadrant\AlerteController;
use App\Http\Controllers\Encadrant\EncadrantRapportController;
use App\Http\Controllers\Encadrant\EvaluationController;
use App\Http\Controllers\Encadrant\JournalController;
use App\Http\Controllers\Encadrant\ValidationThematiqueController;
use App\Http\Controllers\Etudiant\CandidatureController;
use App\Http\Controllers\Etudiant\EtudiantConventionController;
use App\Http\Controllers\Etudiant\EtudiantProfilController;
use App\Http\Controllers\Etudiant\EtudiantRapportController;
use App\Http\Controllers\Etudiant\OffreController;
use App\Http\Controllers\Etudiant\SmartMatchingController;
use App\Http\Controllers\Etudiant\SuiviController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::middleware(['auth'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::get('/notifications', [NotificationController::class, 'index'])->name('notifications.index');
    Route::patch('/notifications/read-all', [NotificationController::class, 'markAllAsRead'])->name('notifications.read-all');
    Route::patch('/notifications/{notification}/read', [NotificationController::class, 'markAsRead'])->name('notifications.read');
});

Route::middleware(['auth', 'role:etudiant'])->prefix('etudiant')->name('etudiant.')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::get('/profil', [EtudiantProfilController::class, 'show'])->name('profil.show');
    Route::put('/profil', [EtudiantProfilController::class, 'update'])->name('profil.update');
    Route::post('/profil/cv', [EtudiantProfilController::class, 'uploadCV'])->name('profil.cv.upload');
    Route::get('/offres', [OffreController::class, 'index'])->name('offres.index');
    Route::get('/offres/matching', [SmartMatchingController::class, 'index'])->name('offres.matching');
    Route::get('/offres/{offre}', [OffreController::class, 'show'])->name('offres.show');
    Route::post('/offres/{offre}/candidatures', [CandidatureController::class, 'store'])->name('candidatures.store');
    Route::get('/candidatures', [CandidatureController::class, 'index'])->name('candidatures.index');
    Route::get('/suivi', [SuiviController::class, 'index'])->name('suivi.index');
    Route::patch('/suivi/conventions/{convention}', [SuiviController::class, 'uploadConvention'])->name('suivi.convention.update');
    Route::post('/suivi/conventions/{convention}/journaux', [SuiviController::class, 'storeJournal'])->name('suivi.journal.store');
    Route::post('/suivi/conventions/{convention}/rapport', [SuiviController::class, 'uploadRapport'])->name('suivi.rapport.store');
    Route::get('/rapport', [EtudiantRapportController::class, 'index'])->name('rapport.index');
    Route::post('/rapport', [EtudiantRapportController::class, 'store'])->name('rapport.store');
    Route::get('/convention/{convention}/download', [EtudiantConventionController::class, 'download'])->name('conventions.download');
});

Route::middleware(['auth', 'role:entreprise'])->prefix('entreprise')->name('entreprise.')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::resource('/offres', OffreEntrepriseController::class)->except(['show']);
    Route::get('/candidatures', [CandidatureEntrepriseController::class, 'index'])->name('candidatures.index');
    Route::patch('/candidatures/{candidature}', [CandidatureEntrepriseController::class, 'update'])->name('candidatures.update');
    Route::get('/conventions/{convention}', [ConventionEntrepriseController::class, 'show'])->name('conventions.show');
    Route::post('/conventions/{convention}/signature', [ConventionEntrepriseController::class, 'sign'])->name('conventions.sign');
    Route::get('/stagiaires', [SuiviStagiaireController::class, 'index'])->name('stagiaires.index');
    Route::get('/etudiants/{etudiant}', [EntrepriseEtudiantController::class, 'show'])->name('etudiants.show');
    Route::get('/etudiants/{etudiant}/cv', [EntrepriseEtudiantController::class, 'downloadCV'])->name('etudiants.cv.download');
    Route::get('/rapports', [EntrepriseRapportController::class, 'index'])->name('rapports.index');
    Route::get('/rapports/{rapport}', [EntrepriseRapportController::class, 'show'])->name('rapports.show');
    Route::get('/rapports/{rapport}/preview', [EntrepriseRapportController::class, 'preview'])->name('rapports.preview');
    Route::get('/rapports/{rapport}/download', [EntrepriseRapportController::class, 'download'])->name('rapports.download');
    Route::patch('/rapports/{rapport}/approve', [EntrepriseRapportController::class, 'approve'])->name('rapports.approve');
    Route::patch('/rapports/{rapport}/reject', [EntrepriseRapportController::class, 'reject'])->name('rapports.reject');
});

Route::middleware(['auth', 'role:encadrant'])->prefix('encadrant')->name('encadrant.')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::get('/stagiaires', [AffectationController::class, 'index'])->name('stagiaires.index');
    Route::get('/alertes', [AlerteController::class, 'index'])->name('alertes.index');
    Route::get('/journaux/{convention}', [JournalController::class, 'show'])->name('journaux.show');
    Route::get('/conventions/{convention}/validate', [ValidationThematiqueController::class, 'edit'])->name('conventions.validate');
    Route::post('/conventions/{convention}/validate', [ValidationThematiqueController::class, 'update'])->name('conventions.update');
    Route::get('/evaluations/{convention}/create', [EvaluationController::class, 'create'])->name('evaluations.create');
    Route::post('/evaluations/{convention}', [EvaluationController::class, 'store'])->name('evaluations.store');
    Route::get('/rapports', [EncadrantRapportController::class, 'index'])->name('rapports.index');
    Route::get('/rapports/{rapport}', [EncadrantRapportController::class, 'show'])->name('rapports.show');
    Route::get('/rapports/{rapport}/preview', [EncadrantRapportController::class, 'preview'])->name('rapports.preview');
    Route::get('/rapports/{rapport}/download', [EncadrantRapportController::class, 'download'])->name('rapports.download');
    Route::patch('/rapports/{rapport}/approve', [EncadrantRapportController::class, 'approve'])->name('rapports.approve');
    Route::patch('/rapports/{rapport}/reject', [EncadrantRapportController::class, 'reject'])->name('rapports.reject');
});

Route::middleware(['auth', 'role:admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::get('/comptes', [CompteController::class, 'index'])->name('comptes.index');
    Route::patch('/comptes/{user}/toggle', [CompteController::class, 'toggle'])->name('comptes.toggle');
    Route::get('/statistiques', [StatistiquesController::class, 'index'])->name('statistiques.index');
    Route::post('/notifications', [AdminNotificationController::class, 'store'])->name('notifications.store');
});

require __DIR__.'/auth.php';
