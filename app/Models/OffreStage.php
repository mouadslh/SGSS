<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class OffreStage extends Model
{
    use HasFactory;

    protected $table = 'offres_stage';

    protected $fillable = [
        'entreprise_id',
        'titre',
        'description',
        'competences_requises',
        'lieu',
        'duree_mois',
        'date_debut',
        'date_fin_candidature',
        'statut',
    ];

    protected function casts(): array
    {
        return [
            'competences_requises' => 'array',
            'date_debut' => 'date',
            'date_fin_candidature' => 'date',
        ];
    }

    public function entreprise(): BelongsTo
    {
        return $this->belongsTo(Entreprise::class);
    }

    public function candidatures(): HasMany
    {
        return $this->hasMany(Candidature::class, 'offre_id');
    }
}
