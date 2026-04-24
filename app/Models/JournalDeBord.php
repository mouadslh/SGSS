<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class JournalDeBord extends Model
{
    use HasFactory;

    protected $table = 'journaux_de_bord';

    protected $fillable = [
        'convention_id',
        'etudiant_id',
        'contenu',
        'date_entree',
    ];

    protected function casts(): array
    {
        return [
            'date_entree' => 'date',
        ];
    }

    public function convention(): BelongsTo
    {
        return $this->belongsTo(Convention::class);
    }

    public function etudiant(): BelongsTo
    {
        return $this->belongsTo(Etudiant::class);
    }
}
