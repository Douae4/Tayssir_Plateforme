<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Portfolio;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PortfolioController extends Controller
{
    /**
     * Add a new project to the student's portfolio.
     */
    public function store(Request $request)
    {
        $user = $request->user();

        // Only verified/pending/rejected students can add portfolios (allow all registered students)
        if ($user->role === 'student' && !in_array($user->status, ['active', 'pending', 'rejected'])) {
            return response()->json(['message' => 'Only registered student accounts can add portfolio items.'], 403);
        }

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'project_url' => 'nullable|url',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:5120' // 5MB max
        ]);

        $imagePath = null;
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('portfolios', 'public');
        }

        $portfolio = Portfolio::create([
            'user_id' => $user->id,
            'title' => $validated['title'],
            'description' => $validated['description'] ?? null,
            'project_url' => $validated['project_url'] ?? null,
            'image' => $imagePath
        ]);

        return response()->json([
            'message' => 'Portfolio item added successfully',
            'portfolio' => [
                'id' => $portfolio->id,
                'title' => $portfolio->title,
                'description' => $portfolio->description,
                'image' => $portfolio->image ? asset('storage/' . $portfolio->image) : null,
                'project_url' => $portfolio->project_url
            ]
        ], 210); // 210 status for created resource
    }

    /**
     * Delete a project from the student's portfolio.
     */
    public function destroy(Request $request, Portfolio $portfolio)
    {
        // Check ownership
        if ($portfolio->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized.'], 403);
        }

        // Delete associated image file
        if ($portfolio->image) {
            Storage::disk('public')->delete($portfolio->image);
        }

        $portfolio->delete();

        return response()->json(['message' => 'Portfolio item deleted successfully']);
    }
}
