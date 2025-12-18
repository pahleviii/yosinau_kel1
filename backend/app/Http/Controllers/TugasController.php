<?php

namespace App\Http\Controllers;

use App\Models\Tugas;
use Illuminate\Http\Request;

class TugasController extends Controller
{
    // Get all Tugas
    public function index()
    {
        $tugas = Tugas::all();
        return response()->json($tugas);
    }

    // Get a specific Tugas by ID
    public function show($id)
    {
        $tugas = Tugas::find($id);

        if (!$tugas) {
            return response()->json(['message' => 'Tugas not found'], 404);
        }

        return response()->json($tugas);
    }

    // Create a new Tugas
    public function store(Request $request)
    {
        $request->validate([
            'deskripsi' => 'required|string',
            'deadline' => 'required|date',
            'status' => 'required|string',
        ]);

        $tugas = Tugas::create([
            'deskripsi' => $request->deskripsi,
            'deadline' => $request->deadline,
            'status' => $request->status,
        ]);

        return response()->json($tugas, 201);
    }

    // Update an existing Tugas
    public function update(Request $request, $id)
    {
        $tugas = Tugas::find($id);

        if (!$tugas) {
            return response()->json(['message' => 'Tugas not found'], 404);
        }

        $tugas->update([
            'deskripsi' => $request->deskripsi ?? $tugas->deskripsi,
            'deadline' => $request->deadline ?? $tugas->deadline,
            'status' => $request->status ?? $tugas->status,
        ]);

        return response()->json($tugas);
    }

    // Delete a Tugas
    public function destroy($id)
    {
        $tugas = Tugas::find($id);

        if (!$tugas) {
            return response()->json(['message' => 'Tugas not found'], 404);
        }

        $tugas->delete();

        return response()->json(['message' => 'Tugas deleted successfully']);
    }
}

