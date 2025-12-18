<?php

namespace App\Http\Controllers;

use App\Models\Kuis;
use Illuminate\Http\Request;

class KuisController extends Controller
{
    // Get all Kuis
    public function index()
    {
        $kuis = Kuis::all();
        return response()->json($kuis);
    }

    // Get a specific Kuis by ID
    public function show($id)
    {
        $kuis = Kuis::find($id);

        if (!$kuis) {
            return response()->json(['message' => 'Kuis not found'], 404);
        }

        return response()->json($kuis);
    }

    // Create a new Kuis
    public function store(Request $request)
    {
        $request->validate([
            'judul' => 'required|string|max:255',
            'soal' => 'required|string',
            'waktu' => 'required|integer|min:1',  // Waktu must be an integer greater than 0
        ]);

        $kuis = Kuis::create([
            'judul' => $request->judul,
            'soal' => $request->soal,
            'waktu' => $request->waktu,
        ]);

        return response()->json($kuis, 201);
    }

    // Update an existing Kuis
    public function update(Request $request, $id)
    {
        $kuis = Kuis::find($id);

        if (!$kuis) {
            return response()->json(['message' => 'Kuis not found'], 404);
        }

        $kuis->update([
            'judul' => $request->judul ?? $kuis->judul,
            'soal' => $request->soal ?? $kuis->soal,
            'waktu' => $request->waktu ?? $kuis->waktu,
        ]);

        return response()->json($kuis);
    }

    // Delete a Kuis
    public function destroy($id)
    {
        $kuis = Kuis::find($id);

        if (!$kuis) {
            return response()->json(['message' => 'Kuis not found'], 404);
        }

        $kuis->delete();

        return response()->json(['message' => 'Kuis deleted successfully']);
    }
}
