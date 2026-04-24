<?php // /Users/mac/Documents/SGSS/app/Http/Requests/SubmitRapportRequest.php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class SubmitRapportRequest extends FormRequest
{
    /**
     * Determine whether the user can submit a report.
     */
    public function authorize(): bool
    {
        return $this->user()?->role === 'etudiant';
    }

    /**
     * Validation rules.
     *
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'file' => ['required', 'file', 'mimes:pdf', 'max:10240'],
        ];
    }
}
