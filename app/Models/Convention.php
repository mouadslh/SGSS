<?php // /Users/mac/Documents/SGSS/app/Models/Convention.php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Convention extends Model
{
    use HasFactory;

    protected $fillable = [
        'candidature_id',
        'encadrant_id',
        'date_debut',
        'date_fin',
        'sujet',
        'statut',
        'signature_entreprise',
        'file_path',
        'generated_at',
    ];

    protected function casts(): array
    {
        return [
            'date_debut' => 'date',
            'date_fin' => 'date',
            'signature_entreprise' => 'boolean',
            'generated_at' => 'datetime',
        ];
    }

    public function candidature(): BelongsTo
    {
        return $this->belongsTo(Candidature::class);
    }

    public function encadrant(): BelongsTo
    {
        return $this->belongsTo(Encadrant::class);
    }

    public function journauxDeBord(): HasMany
    {
        return $this->hasMany(JournalDeBord::class);
    }

    public function rapport(): HasOne
    {
        return $this->hasOne(Rapport::class);
    }
}
