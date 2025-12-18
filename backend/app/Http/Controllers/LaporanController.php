<?php

namespace App\Http\Controllers;

use App\Models\Laporan;
use Illuminate\Http\Request;

class LaporanController extends Controller
{
    // Get all Laporan
    public function index()
    {
        $laporan = Laporan::all();
        return response()->json($laporan);
    }

    // Get a specific Laporan by ID
    public function show($id)
    {
        $laporan = Laporan::find($id);

        if (!$laporan) {
            return response()->json(['message' => 'Laporan not found'], 404);
        }

        return response()->json($laporan);
    }

    // Create a new Laporan
    public function store(Request $request)
    {
        $request->validate([
            'user_id' => 'required|exists:users,id', // Ensure the user exists
            'judul' => 'required|string|max:255',
            'konten' => 'required|string',
            'tanggal' => 'required|date',
        ]);

        $laporan = Laporan::create([
            'user_id' => $request->user_id,
            'judul' => $request->judul,
            'konten' => $request->konten,
            'tanggal' => $request->tanggal,
        ]);

        return response()->json($laporan, 201);
    }

    // Update an existing Laporan
    public function update(Request $request, $id)
    {
        $laporan = Laporan::find($id);

        if (!$laporan) {
            return response()->json(['message' => 'Laporan not found'], 404);
        }

        $laporan->update([
            'user_id' => $request->user_id ?? $laporan->user_id,
            'judul' => $request->judul ?? $laporan->judul,
            'konten' => $request->konten ?? $laporan->konten,
            'tanggal' => $request->tanggal ?? $laporan->tanggal,
        ]);

        return response()->json($laporan);
    }

    // Delete a Laporan
    public function destroy($id)
    {
        $laporan = Laporan::find($id);

        if (!$laporan) {
            return response()->json(['message' => 'Laporan not found'], 404);
        }

        $laporan->delete();

        return response()->json(['message' => 'Laporan deleted successfully']);
    }
}
