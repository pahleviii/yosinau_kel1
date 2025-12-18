<?php

namespace App\Http\Controllers;

use App\Models\Peringkat;
use Illuminate\Http\Request;

class PeringkatController extends Controller
{
    // Get all Peringkat
    public function index()
    {
        $peringkat = Peringkat::all();
        return response()->json($peringkat);
    }

    // Get a specific Peringkat by ID
    public function show($id)
    {
        $peringkat = Peringkat::find($id);

        if (!$peringkat) {
            return response()->json(['message' => 'Peringkat not found'], 404);
        }

        return response()->json($peringkat);
    }

    // Create a new Peringkat
    public function store(Request $request)
    {
        $request->validate([
            'user_id' => 'required|exists:users,id', // Ensure the user exists
            'nilai' => 'required|integer',
            'peringkat' => 'required|integer',
        ]);

        $peringkat = Peringkat::create([
            'user_id' => $request->user_id,
            'nilai' => $request->nilai,
            'peringkat' => $request->peringkat,
        ]);

        return response()->json($peringkat, 201);
    }

    // Update an existing Peringkat
    public function update(Request $request, $id)
    {
        $peringkat = Peringkat::find($id);

        if (!$peringkat) {
            return response()->json(['message' => 'Peringkat not found'], 404);
        }

        $peringkat->update([
            'user_id' => $request->user_id ?? $peringkat->user_id,
            'nilai' => $request->nilai ?? $peringkat->nilai,
            'peringkat' => $request->peringkat ?? $peringkat->peringkat,
        ]);

        return response()->json($peringkat);
    }

    // Delete a Peringkat
    public function destroy($id)
    {
        $peringkat = Peringkat::find($id);

        if (!$peringkat) {
            return response()->json(['message' => 'Peringkat not found'], 404);
        }

        $peringkat->delete();

        return response()->json(['message' => 'Peringkat deleted successfully']);
    }
}
