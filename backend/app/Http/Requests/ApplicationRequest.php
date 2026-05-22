<?php
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ApplicationRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'proposal' => 'required|string|min:10',
            'proposed_price' => 'required|numeric|min:10'
        ];
    }
}
