<?php
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class RegisterRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8',
            'role' => 'required|in:student,client',
            'phone' => 'nullable|string|max:20',
            'date_of_birth' => 'required_if:role,student|date|nullable',
            'company_name' => 'nullable|string|max:255',
            'company_website' => 'nullable|string|max:255',
            'city' => 'nullable|string|max:255',
            
            // Student specific files (can be submitted in step 2)
            'school_name' => 'nullable|string|max:255',
            'diploma_file' => 'nullable|file|mimes:pdf,jpg,png,jpeg|max:5120',
            'student_card' => 'nullable|file|mimes:pdf,jpg,png,jpeg|max:5120',
        ];
    }
}
