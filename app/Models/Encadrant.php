<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Encadrant extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'departement',
        'specialite',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function conventions(): HasMany
    {
        return $this->hasMany(Convention::class);
    }
}
