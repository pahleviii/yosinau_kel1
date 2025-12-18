<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Leaderboard;

class LeaderboardController extends Controller
{
    // GET all leaderboard
    public function index()
    {
        return response()->json(Leaderboard::all(), 200);
    }

    // GET leaderboard by id
    public function show($id)
    {
        $leaderboard = Leaderboard::find($id);
        if (!$leaderboard) {
            return response()->json(['message' => 'Leaderboard not found'], 404);
        }
        return response()->json($leaderboard, 200);
    }

    // POST create leaderboard
    public function store(Request $request)
    {
        $request->validate([
            'urutan' => 'nullable|integer',
            'poin'   => 'nullable|integer',
        ]);

        $leaderboard = Leaderboard::create($request->all());

        return response()->json($leaderboard, 201);
    }

    // PUT update leaderboard
    public function update(Request $request, $id)
    {
        $leaderboard = Leaderboard::find($id);
        if (!$leaderboard) {
            return response()->json(['message' => 'Leaderboard not found'], 404);
        }

        $leaderboard->update($request->all());

        return response()->json($leaderboard, 200);
    }

    // DELETE leaderboard
    public function destroy($id)
    {
        $leaderboard = Leaderboard::find($id);
        if (!$leaderboard) {
            return response()->json(['message' => 'Leaderboard not found'], 404);
        }

        $leaderboard->delete();

        return response()->json(['message' => 'Leaderboard deleted successfully'], 200);
    }
}
