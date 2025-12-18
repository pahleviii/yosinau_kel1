<?php

namespace App\Http\Controllers;

use App\Helpers\ApiResponse;
use App\Http\Resources\MateriListResource;
use App\Http\Resources\MateriResource;
use App\Models\Materi;
use App\Models\PapanPeringkat;
use App\Models\ProgressMateri;
use App\Models\TransaksiPoin;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class MateriController extends Controller
{
    /**
     * List materi dengan filter role
     */
    public function index(Request $request)
    {
        $user = auth()->user();
        $query = Materi::with('pembuat')->ordered();

        // Siswa hanya bisa lihat materi published
        if ($user->role === 'siswa') {
            $query->published();
        }

        // Filter by published status (untuk guru/admin)
        if ($request->has('is_published') && in_array($user->role, ['guru', 'admin'])) {
            $query->where('is_published', $request->is_published);
        }

        // Pagination
        $perPage = $request->get('per_page', 10);
        $materi = $query->paginate($perPage);

        return ApiResponse::paginated(
            $materi->setCollection(
                $materi->getCollection()->map(fn($item) => new MateriListResource($item))
            ),
            'Materi retrieved successfully'
        );
    }

    /**
     * Detail materi
     */
    public function show($id)
    {
        $user = auth()->user();
        $materi = Materi::with(['pembuat', 'kuis', 'tugas'])->find($id);

        if (!$materi) {
            return ApiResponse::notFound('Materi not found');
        }

        // Siswa hanya bisa lihat materi published
        if ($user->role === 'siswa' && !$materi->is_published) {
            return ApiResponse::forbidden('This materi is not published yet');
        }

        // Track akses untuk siswa
        if ($user->role === 'siswa') {
            $this->trackAccess($user->id, $materi->id);
        }

        return ApiResponse::success(
            new MateriResource($materi),
            'Materi detail retrieved successfully'
        );
    }

    /**
     * Create materi baru (guru/admin only)
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'judul' => 'required|string|max:255',
            'deskripsi' => 'required|string',
            'konten_teks' => 'nullable|string',
            'konten_gambar' => 'nullable|string',
            'konten_audio' => 'nullable|string',
            'konten_video' => 'nullable|string',
            'urutan' => 'nullable|integer|min:1',
            'is_published' => 'boolean',
        ]);

        if ($validator->fails()) {
            return ApiResponse::validationError($validator->errors());
        }

        // Jika urutan tidak diisi, ambil urutan terakhir + 1
        $urutan = $request->urutan ?? (Materi::max('urutan') + 1);

        $materi = Materi::create([
            'judul' => $request->judul,
            'deskripsi' => $request->deskripsi,
            'konten_teks' => $request->konten_teks,
            'konten_gambar' => $request->konten_gambar,
            'konten_audio' => $request->konten_audio,
            'konten_video' => $request->konten_video,
            'urutan' => $urutan,
            'dibuat_oleh' => auth()->id(),
            'is_published' => $request->is_published ?? false,
        ]);

        return ApiResponse::success(
            new MateriResource($materi),
            'Materi created successfully',
            201
        );
    }

    /**
     * Update materi (guru/admin only)
     */
    public function update(Request $request, $id)
    {
        $materi = Materi::find($id);

        if (!$materi) {
            return ApiResponse::notFound('Materi not found');
        }

        // Cek apakah user adalah pembuat materi atau admin
        if ($materi->dibuat_oleh !== auth()->id() && auth()->user()->role !== 'admin') {
            return ApiResponse::forbidden('You can only edit your own materi');
        }

        $validator = Validator::make($request->all(), [
            'judul' => 'string|max:255',
            'deskripsi' => 'string',
            'konten_teks' => 'nullable|string',
            'konten_gambar' => 'nullable|string',
            'konten_audio' => 'nullable|string',
            'konten_video' => 'nullable|string',
            'urutan' => 'integer|min:1',
            'is_published' => 'boolean',
        ]);

        if ($validator->fails()) {
            return ApiResponse::validationError($validator->errors());
        }

        $materi->update($request->only([
            'judul', 'deskripsi', 'konten_teks', 'konten_gambar',
            'konten_audio', 'konten_video', 'urutan', 'is_published'
        ]));

        return ApiResponse::success(
            new MateriResource($materi),
            'Materi updated successfully'
        );
    }

    /**
     * Delete materi (guru/admin only)
     */
    public function destroy($id)
    {
        $materi = Materi::find($id);

        if (!$materi) {
            return ApiResponse::notFound('Materi not found');
        }

        // Cek apakah user adalah pembuat materi atau admin
        if ($materi->dibuat_oleh !== auth()->id() && auth()->user()->role !== 'admin') {
            return ApiResponse::forbidden('You can only delete your own materi');
        }

        $materi->delete();
        return ApiResponse::success(null, 'Materi deleted successfully');
    }

    /**
     * ⭐ UPDATED: Mark materi sebagai selesai
     * ALLOW ADMIN FOR TESTING PURPOSE
     */
    public function complete($id)
    {
        $user = auth()->user();

        // ⭐ BYPASS ROLE CHECK FOR ADMIN (FOR TESTING)
        if ($user->role !== 'siswa' && $user->role !== 'admin') {
            return ApiResponse::forbidden('Only students (or admin for testing) can complete materi');
        }

        $materi = Materi::find($id);
        if (!$materi) {
            return ApiResponse::notFound('Materi not found');
        }

        if (!$materi->is_published) {
            return ApiResponse::forbidden('This materi is not published yet');
        }

        // Cek apakah sudah pernah diselesaikan
        $progress = ProgressMateri::where('siswa_id', $user->id)
            ->where('materi_id', $materi->id)
            ->first();

        if ($progress && $progress->is_selesai) {
            return ApiResponse::error('You have already completed this materi', 400);
        }

        DB::beginTransaction();
        try {
            // Update atau create progress
            if ($progress) {
                $progress->update(['is_selesai' => true]);
            } else {
                $progress = ProgressMateri::create([
                    'siswa_id' => $user->id,
                    'materi_id' => $materi->id,
                    'is_selesai' => true,
                    'durasi_belajar_detik' => 0,
                    'terakhir_diakses' => now(),
                ]);
            }

            // Berikan poin reward (5 poin per materi)
            $poinReward = 5;
            TransaksiPoin::create([
                'siswa_id' => $user->id,
                'tipe' => 'materi',
                'jumlah_poin' => $poinReward,
                'keterangan' => 'Menyelesaikan materi: ' . $materi->judul,
                'referensi_id' => $materi->id,
                'referensi_tipe' => 'materi',
            ]);

            // Update total poin user
            $user->increment('total_poin', $poinReward);

            // Update papan peringkat
            $peringkat = PapanPeringkat::firstOrCreate(['siswa_id' => $user->id]);
            $peringkat->increment('total_poin', $poinReward);
            $peringkat->increment('jumlah_materi_selesai');

            // Update ranking
            $this->updateRanking();

            DB::commit();

            return ApiResponse::success([
                'progress' => [
                    'is_selesai' => true,
                    'materi' => $materi->judul,
                ],
                'reward' => [
                    'poin' => $poinReward,
                    'total_poin' => $user->fresh()->total_poin,
                ],
            ], 'Materi completed successfully! You earned ' . $poinReward . ' points');

        } catch (\Exception $e) {
            DB::rollBack();
            return ApiResponse::error('Failed to complete materi: ' . $e->getMessage(), 500);
        }
    }

    /**
     * ⭐ UPDATED: Get progress materi
     * ALLOW ADMIN FOR TESTING PURPOSE
     */
    public function progress($id)
    {
        $user = auth()->user();

        // ⭐ BYPASS ROLE CHECK FOR ADMIN (FOR TESTING)
        if ($user->role !== 'siswa' && $user->role !== 'admin') {
            return ApiResponse::forbidden('Only students (or admin for testing) can view progress');
        }

        $materi = Materi::find($id);
        if (!$materi) {
            return ApiResponse::notFound('Materi not found');
        }

        $progress = ProgressMateri::where('siswa_id', $user->id)
            ->where('materi_id', $materi->id)
            ->first();

        if (!$progress) {
            return ApiResponse::success([
                'materi_id' => $materi->id,
                'materi_judul' => $materi->judul,
                'is_selesai' => false,
                'durasi_belajar_menit' => 0,
                'terakhir_diakses' => null,
            ], 'No progress yet');
        }

        return ApiResponse::success([
            'materi_id' => $materi->id,
            'materi_judul' => $materi->judul,
            'is_selesai' => $progress->is_selesai,
            'durasi_belajar_menit' => $progress->getDurasiBelajarMenit(),
            'terakhir_diakses' => $progress->terakhir_diakses,
        ], 'Progress retrieved successfully');
    }

    /**
     * Private: Track akses materi
     */
    private function trackAccess($siswaId, $materiId)
    {
        $progress = ProgressMateri::firstOrCreate(
            [
                'siswa_id' => $siswaId,
                'materi_id' => $materiId,
            ],
            [
                'is_selesai' => false,
                'durasi_belajar_detik' => 0,
                'terakhir_diakses' => now(),
            ]
        );

        // Update last access
        $progress->update(['terakhir_diakses' => now()]);
    }

    /**
     * Private: Update ranking semua siswa
     */
    private function updateRanking()
    {
        $ranked = PapanPeringkat::orderBy('total_poin', 'desc')
            ->orderBy('updated_at', 'asc')
            ->get();

        foreach ($ranked as $index => $peringkat) {
            $peringkat->update(['ranking' => $index + 1]);
        }
    }
}
