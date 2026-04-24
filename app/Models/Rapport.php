<?php // /Users/mac/Documents/SGSS/app/Models/Rapport.php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Casts\Attribute;

class Rapport extends Model
{
    use HasFactory;

    protected $fillable = [
        'etudiant_id',
        'convention_id',
        'file_path',
        'submitted_at',
        'encadrant_status',
        'entreprise_status',
        'encadrant_comment',
        'entreprise_comment',
        'encadrant_approved_at',
        'entreprise_approved_at',
    ];

    protected function casts(): array
    {
        return [
            'submitted_at' => 'datetime',
            'encadrant_approved_at' => 'datetime',
            'entreprise_approved_at' => 'datetime',
        ];
    }

    public function convention(): BelongsTo
    {
        return $this->belongsTo(Convention::class);
    }

    public function etudiant(): BelongsTo
    {
        return $this->belongsTo(User::class, 'etudiant_id');
    }

    /**
     * Determine whether both validators approved this report.
     */
    protected function isFullyApproved(): Attribute
    {
        return Attribute::make(
            get: fn (): bool => $this->encadrant_status === 'approved' && $this->entreprise_status === 'approved',
        );
    }
}
