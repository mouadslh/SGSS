<?php

use App\Http\Controllers\Encadrant\AffectationController;
use App\Http\Controllers\Encadrant\EncadrantRapportController;
use Illuminate\Support\Facades\Route;

Route::middleware(['web', 'auth', 'role:encadrant'])->prefix('encadrant')->name('api.encadrant.')->group(function (): void {
    Route::get('/stagiaires', [AffectationController::class, 'apiIndex'])->name('stagiaires.index');
    Route::get('/rapports/{rapport}', [EncadrantRapportController::class, 'apiShow'])->name('rapports.show');
});
