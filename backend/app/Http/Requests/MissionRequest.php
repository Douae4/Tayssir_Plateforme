<?php
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class MissionRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'category_id' => 'required|exists:categories,id',
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'budget' => 'required|numeric|min:10',
            'deadline' => 'required|date|after_or_equal:today',
            'experience_level' => 'required|in:beginner,intermediate,expert',
            'required_skills' => 'nullable',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:5120'
        ];
    }
}
