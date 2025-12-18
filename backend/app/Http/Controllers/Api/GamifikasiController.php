<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Lencana;
use App\Models\TransaksiPoin;
use App\Models\User;
use App\Http\Resources\LencanaResource;
use App\Http\Resources\LeaderboardResource;
use App\Http\Resources\TransaksiPoinResource;
use App\Helpers\ApiResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class GamifikasiController extends Controller
{
    // ========================================
    // LENCANA ENDPOINTS
    // ========================================

    /**
     * GET /api/gamifikasi/lencana
     * List semua lencana
     */
    public function lencana(Request $request)
    {
        $query = Lencana::query();

        // Filter by is_active
        if ($request->has('is_active')) {
            $query->where('is_active', $request->is_active);
        } else {
            // Default: hanya lencana aktif
            $query->where('is_active', true);
        }

        // Filter by syarat_type
        if ($request->has('syarat_type')) {
            $query->where('syarat_type', $request->syarat_type);
        }

        $lencana = $query->orderBy('syarat_jumlah', 'asc')->get();

        // Tambahkan info apakah user sudah punya lencana ini
        if (auth()->user()->role === 'siswa') {
            // FIX: Gunakan query langsung untuk avoid eager loading issue
            $userLencanaIds = DB::table('lencana_siswa')
                ->where('siswa_id', auth()->id())
                ->pluck('lencana_id')
                ->toArray();

            $lencana = $lencana->map(function ($item) use ($userLencanaIds) {
                $item->is_owned = in_array($item->id, $userLencanaIds);
                return $item;
            });
        }

        return ApiResponse::success(
            LencanaResource::collection($lencana),
            'Lencana retrieved successfully'
        );
    }

    /**
     * GET /api/gamifikasi/lencana/my
     * List lencana yang dimiliki siswa
     */
    public function myLencana()
    {
        $user = auth()->user();

        if ($user->role !== 'siswa') {
            return ApiResponse::forbidden('Only siswa can access this endpoint');
        }

        // FIX: Query langsung dengan join
        $lencana = Lencana::query()
            ->join('lencana_siswa', 'lencana.id', '=', 'lencana_siswa.lencana_id')
            ->where('lencana_siswa.siswa_id', $user->id)
            ->orderBy('lencana_siswa.created_at', 'desc')
            ->select('lencana.*', 'lencana_siswa.created_at as diperoleh_at')
            ->get();

        return ApiResponse::success(
            LencanaResource::collection($lencana),
            'My lencana retrieved successfully'
        );
    }

    /**
     * POST /api/gamifikasi/check-lencana
     * Manual trigger check lencana otomatis
     */
    public function checkLencana()
    {
        $user = auth()->user();

        if ($user->role !== 'siswa') {
            return ApiResponse::forbidden('Only siswa can access this endpoint');
        }

        // Check & berikan lencana otomatis
        $user->cekLencanaOtomatis();

        // Get updated lencana count
        $totalLencana = DB::table('lencana_siswa')
            ->where('siswa_id', $user->id)
            ->count();

        // Get lencana list
        $lencana = Lencana::query()
            ->join('lencana_siswa', 'lencana.id', '=', 'lencana_siswa.lencana_id')
            ->where('lencana_siswa.siswa_id', $user->id)
            ->orderBy('lencana_siswa.created_at', 'desc')
            ->select('lencana.*', 'lencana_siswa.created_at as diperoleh_at')
            ->get();

        return ApiResponse::success([
            'total_lencana' => $totalLencana,
            'lencana' => LencanaResource::collection($lencana),
        ], 'Lencana checked successfully');
    }

    /**
     * POST /api/gamifikasi/lencana
     * Create lencana baru (admin only)
     */
    public function createLencana(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'nama' => 'required|string|max:255',
            'deskripsi' => 'required|string',
            'icon' => 'nullable|string',
            'syarat_type' => 'required|in:materi_selesai,tugas_submit,kuis_selesai,total_poin',
            'syarat_jumlah' => 'required|integer|min:1',
            'poin_reward' => 'required|integer|min:0',
            'is_active' => 'boolean',
        ]);

        if ($validator->fails()) {
            return ApiResponse::validationError($validator->errors());
        }

        $lencana = Lencana::create($request->all());

        return ApiResponse::success(
            new LencanaResource($lencana),
            'Lencana created successfully',
            201
        );
    }

    /**
     * PUT /api/gamifikasi/lencana/{id}
     * Update lencana (admin only)
     */
    public function updateLencana(Request $request, $id)
    {
        $lencana = Lencana::find($id);

        if (!$lencana) {
            return ApiResponse::notFound('Lencana not found');
        }

        $validator = Validator::make($request->all(), [
            'nama' => 'string|max:255',
            'deskripsi' => 'string',
            'icon' => 'nullable|string',
            'syarat_type' => 'in:materi_selesai,tugas_submit,kuis_selesai,total_poin',
            'syarat_jumlah' => 'integer|min:1',
            'poin_reward' => 'integer|min:0',
            'is_active' => 'boolean',
        ]);

        if ($validator->fails()) {
            return ApiResponse::validationError($validator->errors());
        }

        $lencana->update($request->all());

        return ApiResponse::success(
            new LencanaResource($lencana),
            'Lencana updated successfully'
        );
    }

    /**
     * DELETE /api/gamifikasi/lencana/{id}
     * Delete lencana (admin only)
     */
    public function deleteLencana($id)
    {
        $lencana = Lencana::find($id);

        if (!$lencana) {
            return ApiResponse::notFound('Lencana not found');
        }

        // Detach dari semua siswa
        DB::table('lencana_siswa')
            ->where('lencana_id', $id)
            ->delete();

        $lencana->delete();

        return ApiResponse::success(null, 'Lencana deleted successfully');
    }

    // ========================================
    // POIN ENDPOINTS
    // ========================================

    /**
     * GET /api/gamifikasi/poin/history
     * History transaksi poin siswa
     */
    public function poinHistory(Request $request)
    {
        $user = auth()->user();

        if ($user->role !== 'siswa') {
            return ApiResponse::forbidden('Only siswa can access this endpoint');
        }

        $query = TransaksiPoin::where('siswa_id', $user->id);

        // Filter by tipe
        if ($request->has('tipe')) {
            $query->where('tipe', $request->tipe);
        }

        // Filter by sumber
        if ($request->has('sumber')) {
            $query->where('sumber', $request->sumber);
        }

        $transaksi = $query->orderBy('created_at', 'desc')->paginate(20);

        return ApiResponse::paginated(
            $transaksi->setCollection(
                $transaksi->getCollection()->map(fn($item) => new TransaksiPoinResource($item))
            ),
            'History poin retrieved successfully'
        );
    }

    /**
     * POST /api/gamifikasi/poin/redeem
     * Redeem/spend poin (contoh: untuk fitur reward store)
     */
    public function redeemPoin(Request $request)
    {
        $user = auth()->user();

        if ($user->role !== 'siswa') {
            return ApiResponse::forbidden('Only siswa can access this endpoint');
        }

        $validator = Validator::make($request->all(), [
            'jumlah' => 'required|integer|min:1',
            'keterangan' => 'required|string',
        ]);

        if ($validator->fails()) {
            return ApiResponse::validationError($validator->errors());
        }

        // Check saldo
        if ($user->total_poin < $request->jumlah) {
            return ApiResponse::error('Insufficient poin balance', 400);
        }

        // Kurangi poin
        $transaksi = $user->kurangiPoin(
            $request->jumlah,
            'redeem',
            null,
            $request->keterangan
        );

        return ApiResponse::success(
            new TransaksiPoinResource($transaksi),
            'Poin redeemed successfully'
        );
    }

    /**
     * POST /api/gamifikasi/poin/give
     * Manual give poin ke siswa (admin only)
     */
    public function givePoin(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'siswa_id' => 'required|exists:users,id',
            'jumlah' => 'required|integer|min:1',
            'keterangan' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return ApiResponse::validationError($validator->errors());
        }

        $siswa = User::find($request->siswa_id);

        if ($siswa->role !== 'siswa') {
            return ApiResponse::error('Target must be a siswa', 400);
        }

        $transaksi = $siswa->tambahPoin(
            $request->jumlah,
            'manual_admin',
            null,
            $request->keterangan ?? 'Manual dari admin'
        );

        return ApiResponse::success(
            new TransaksiPoinResource($transaksi),
            'Poin given successfully',
            201
        );
    }

    // ========================================
    // LEADERBOARD
    // ========================================

    /**
     * GET /api/gamifikasi/leaderboard
     * Leaderboard ranking siswa by poin
     */
    public function leaderboard(Request $request)
    {
        $limit = $request->get('limit', 10);

        $siswa = User::leaderboard()
            ->limit($limit)
            ->get();

        // Add rank & lencana count
        $siswa = $siswa->map(function ($item, $index) {
            $item->rank = $index + 1;
            
            // Get lencana count
            $item->lencana_count = DB::table('lencana_siswa')
                ->where('siswa_id', $item->id)
                ->count();
            
            return $item;
        });

        return ApiResponse::success(
            LeaderboardResource::collection($siswa),
            'Leaderboard retrieved successfully'
        );
    }

    /**
     * GET /api/gamifikasi/leaderboard/my-rank
     * Get ranking siswa yang login
     */
    public function myRank()
    {
        $user = auth()->user();

        if ($user->role !== 'siswa') {
            return ApiResponse::forbidden('Only siswa can access this endpoint');
        }

        // Get all siswa ordered by poin
        $allSiswa = User::leaderboard()->get();
        $allSiswaIds = $allSiswa->pluck('id')->toArray();

        // Find user position
        $rank = array_search($user->id, $allSiswaIds);
        
        if ($rank === false) {
            $rank = count($allSiswaIds);
        } else {
            $rank = $rank + 1;
        }

        // Get user above & below
        $above = null;
        $below = null;

        if ($rank > 1 && isset($allSiswa[$rank - 2])) {
            $aboveUser = $allSiswa[$rank - 2];
            $above = [
                'id' => $aboveUser->id,
                'name' => $aboveUser->name,
                'total_poin' => $aboveUser->total_poin ?? 0,
            ];
        }

        if ($rank < count($allSiswaIds) && isset($allSiswa[$rank])) {
            $belowUser = $allSiswa[$rank];
            $below = [
                'id' => $belowUser->id,
                'name' => $belowUser->name,
                'total_poin' => $belowUser->total_poin ?? 0,
            ];
        }

        return ApiResponse::success([
            'rank' => $rank,
            'total_siswa' => count($allSiswaIds),
            'my_poin' => $user->total_poin,
            'siswa_above' => $above,
            'siswa_below' => $below,
        ], 'My rank retrieved successfully');
    }

    // ========================================
    // DASHBOARD GAMIFIKASI
    // ========================================

    /**
     * GET /api/gamifikasi/dashboard
     * Dashboard gamifikasi siswa
     */
    public function dashboard()
    {
        $user = auth()->user();

        if ($user->role !== 'siswa') {
            return ApiResponse::forbidden('Only siswa can access this endpoint');
        }

        // Get rank
        $allSiswa = User::leaderboard()->pluck('id')->toArray();
        $rank = array_search($user->id, $allSiswa);
        $rank = ($rank === false) ? count($allSiswa) : $rank + 1;

        // Recent transactions
        $recentTransaksi = TransaksiPoin::where('siswa_id', $user->id)
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get();

        // Recent lencana
        $recentLencana = Lencana::query()
            ->join('lencana_siswa', 'lencana.id', '=', 'lencana_siswa.lencana_id')
            ->where('lencana_siswa.siswa_id', $user->id)
            ->orderBy('lencana_siswa.created_at', 'desc')
            ->select('lencana.*', 'lencana_siswa.created_at as diperoleh_at')
            ->limit(3)
            ->get();

        // Next lencana (yang belum didapat)
        $userLencanaIds = DB::table('lencana_siswa')
            ->where('siswa_id', $user->id)
            ->pluck('lencana_id')
            ->toArray();

        $nextLencana = Lencana::where('is_active', true)
            ->whereNotIn('id', $userLencanaIds)
            ->orderBy('syarat_jumlah', 'asc')
            ->first();

        return ApiResponse::success([
            'total_poin' => $user->total_poin,
            'rank' => $rank,
            'total_siswa' => count($allSiswa),
            'jumlah_lencana' => $user->jumlah_lencana,
            'materi_selesai' => $user->materi_selesai,
            'tugas_dikumpulkan' => $user->tugas_dikumpulkan,
            'rata_rata_nilai_kuis' => $user->rata_rata_nilai_kuis,
            'rata_rata_nilai_tugas' => $user->rata_rata_nilai_tugas,
            'recent_transaksi' => TransaksiPoinResource::collection($recentTransaksi),
            'recent_lencana' => LencanaResource::collection($recentLencana),
            'next_lencana' => $nextLencana ? new LencanaResource($nextLencana) : null,
        ], 'Dashboard retrieved successfully');
    }
}
