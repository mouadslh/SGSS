<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Etudiant extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'cin',
        'filiere',
        'niveau',
        'phone',
        'address',
        'linkedin_url',
        'institution_name',
        'degree',
        'field_of_study',
        'graduation_year',
        'competences',
        'skills',
        'experiences',
        'cv_path',
        'cv_uploaded_at',
        'photo_path',
    ];

    protected function casts(): array
    {
        return [
            'competences' => 'array',
            'skills' => 'array',
            'experiences' => 'array',
            'cv_uploaded_at' => 'datetime',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function candidatures(): HasMany
    {
        return $this->hasMany(Candidature::class);
    }

    public function journauxDeBord(): HasMany
    {
        return $this->hasMany(JournalDeBord::class);
    }
}
