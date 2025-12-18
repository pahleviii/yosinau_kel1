<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Tugas;
use App\Models\PengumpulanTugas;
use App\Helpers\ApiResponse;
use App\Http\Resources\TugasListResource;
use App\Http\Resources\TugasResource;
use App\Http\Resources\PengumpulanTugasResource;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Storage;

class TugasController extends Controller
{
    /**
     * GET /api/tugas
     * List semua tugas
     */
    public function index(Request $request)
    {
        $user = auth()->user();
        $query = Tugas::with(['pembuat', 'materi']);

        // Siswa hanya bisa lihat tugas published
        if ($user->role === 'siswa') {
            $query->published();
        }

        // Filter by materi_id
        if ($request->has('materi_id')) {
            $query->where('materi_id', $request->materi_id);
        }

        // Filter by published (untuk guru/admin)
        if ($request->has('is_published') && in_array($user->role, ['guru', 'admin'])) {
            $query->where('is_published', $request->is_published);
        }

        // Filter active (belum deadline)
        if ($request->has('active') && $request->active) {
            $query->active();
        }

        $query->orderBy('deadline', 'asc');
        $perPage = $request->get('per_page', 10);
        $tugas = $query->paginate($perPage);

        return ApiResponse::paginated(
            $tugas->setCollection(
                $tugas->getCollection()->map(fn($item) => new TugasListResource($item))
            ),
            'Tugas retrieved successfully'
        );
    }

    /**
     * GET /api/tugas/{id}
     * Detail tugas
     */
    public function show($id)
    {
        $user = auth()->user();
        $tugas = Tugas::with(['pembuat', 'materi', 'pengumpulan'])->find($id);

        if (!$tugas) {
            return ApiResponse::notFound('Tugas not found');
        }

        // Siswa hanya bisa lihat tugas published
        if ($user->role === 'siswa' && !$tugas->is_published) {
            return ApiResponse::forbidden('This tugas is not published yet');
        }

        return ApiResponse::success(
            new TugasResource($tugas),
            'Tugas detail retrieved successfully'
        );
    }

    /**
     * POST /api/tugas
     * Create tugas baru (guru/admin only)
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'judul' => 'required|string|max:255',
            'deskripsi' => 'required|string',
            'materi_id' => 'nullable|exists:materi,id',
            'file_tugas' => 'nullable|file|mimes:pdf,doc,docx,ppt,pptx,zip|max:10240', // Max 10MB
            'deadline' => 'nullable|date|after:now',
            'poin_maksimal' => 'nullable|integer|min:1|max:1000',
            'is_published' => 'boolean',
        ]);

        if ($validator->fails()) {
            return ApiResponse::validationError($validator->errors());
        }

        // Handle file upload
        $filePath = null;
        if ($request->hasFile('file_tugas')) {
            $filePath = $request->file('file_tugas')->store('tugas/instruksi', 'public');
        }

        $tugas = Tugas::create([
            'judul' => $request->judul,
            'deskripsi' => $request->deskripsi,
            'materi_id' => $request->materi_id,
            'dibuat_oleh' => auth()->id(),
            'file_tugas' => $filePath,
            'deadline' => $request->deadline,
            'poin_maksimal' => $request->poin_maksimal ?? 100,
            'is_published' => $request->is_published ?? false,
        ]);

        return ApiResponse::success(
            new TugasResource($tugas->load(['pembuat', 'materi'])),
            'Tugas created successfully',
            201
        );
    }

    /**
     * PUT /api/tugas/{id}
     * Update tugas (guru/admin only)
     */
    public function update(Request $request, $id)
    {
        $tugas = Tugas::find($id);

        if (!$tugas) {
            return ApiResponse::notFound('Tugas not found');
        }

        // Cek permission
        if ($tugas->dibuat_oleh !== auth()->id() && auth()->user()->role !== 'admin') {
            return ApiResponse::forbidden('You can only edit your own tugas');
        }

        $validator = Validator::make($request->all(), [
            'judul' => 'string|max:255',
            'deskripsi' => 'string',
            'materi_id' => 'nullable|exists:materi,id',
            'file_tugas' => 'nullable|file|mimes:pdf,doc,docx,ppt,pptx,zip|max:10240',
            'deadline' => 'date',
            'poin_maksimal' => 'integer|min:1|max:1000',
            'is_published' => 'boolean',
        ]);

        if ($validator->fails()) {
            return ApiResponse::validationError($validator->errors());
        }

        // Handle file upload
        if ($request->hasFile('file_tugas')) {
            // Delete old file
            if ($tugas->file_tugas) {
                Storage::disk('public')->delete($tugas->file_tugas);
            }
            $tugas->file_tugas = $request->file('file_tugas')->store('tugas/instruksi', 'public');
        }

        $tugas->update($request->only([
            'judul', 'deskripsi', 'materi_id', 'deadline',
            'poin_maksimal', 'is_published'
        ]));

        return ApiResponse::success(
            new TugasResource($tugas->load(['pembuat', 'materi'])),
            'Tugas updated successfully'
        );
    }

    /**
     * DELETE /api/tugas/{id}
     * Delete tugas (guru/admin only)
     */
    public function destroy($id)
    {
        $tugas = Tugas::find($id);

        if (!$tugas) {
            return ApiResponse::notFound('Tugas not found');
        }

        // Cek permission
        if ($tugas->dibuat_oleh !== auth()->id() && auth()->user()->role !== 'admin') {
            return ApiResponse::forbidden('You can only delete your own tugas');
        }

        // Delete file
        if ($tugas->file_tugas) {
            Storage::disk('public')->delete($tugas->file_tugas);
        }

        $tugas->delete();

        return ApiResponse::success(null, 'Tugas deleted successfully');
    }

    /**
     * POST /api/tugas/{id}/submit
     * Submit tugas (siswa only)
     * 🎮 AUTO REWARD: +20 poin
     */
    public function submit(Request $request, $id)
    {
        $user = auth()->user();
        $tugas = Tugas::find($id);

        if (!$tugas) {
            return ApiResponse::notFound('Tugas not found');
        }

        // Validasi tugas published
        if (!$tugas->is_published) {
            return ApiResponse::forbidden('This tugas is not published yet');
        }

        // Cek apakah sudah pernah submit
        $existing = PengumpulanTugas::where('tugas_id', $id)
            ->where('siswa_id', $user->id)
            ->first();

        if ($existing) {
            return ApiResponse::forbidden('You have already submitted this tugas');
        }

        $validator = Validator::make($request->all(), [
            'file_jawaban' => 'required|file|mimes:pdf,doc,docx,ppt,pptx,zip,jpg,jpeg,png|max:10240',
            'catatan_siswa' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return ApiResponse::validationError($validator->errors());
        }

        // Handle file upload
        $filePath = $request->file('file_jawaban')->store('tugas/pengumpulan', 'public');

        // Cek apakah terlambat
        $isLate = $tugas->deadline && now()->gt($tugas->deadline);

        $pengumpulan = PengumpulanTugas::create([
            'tugas_id' => $tugas->id,
            'siswa_id' => $user->id,
            'file_jawaban' => $filePath,
            'catatan_siswa' => $request->catatan_siswa,
            'waktu_pengumpulan' => now(),
            'status' => $isLate ? 'terlambat' : 'dikumpulkan',
        ]);

        // 🎮 REWARD: Kasih poin +20 (jika tidak terlambat, kasih +25)
        $poinReward = $isLate ? 15 : 20;
        $user->tambahPoin(
            $poinReward,
            'tugas_submit',
            $tugas->id,
            "Mengumpulkan tugas: {$tugas->judul}" . ($isLate ? ' (terlambat)' : '')
        );

        // 🎮 CHECK LENCANA: Cek apakah dapat lencana baru
        $user->cekLencanaOtomatis();

        $message = $isLate 
            ? "Tugas submitted successfully (late). +{$poinReward} poin earned" 
            : "Tugas submitted successfully! +{$poinReward} poin earned";

        return ApiResponse::success([
            'pengumpulan' => new PengumpulanTugasResource($pengumpulan->load(['tugas', 'siswa'])),
            'poin_earned' => $poinReward,
            'total_poin' => $user->total_poin,
        ], $message, 201);
    }

    /**
     * GET /api/tugas/{id}/pengumpulan
     * List pengumpulan tugas (guru only)
     */
    public function pengumpulan($id)
    {
        $tugas = Tugas::find($id);

        if (!$tugas) {
            return ApiResponse::notFound('Tugas not found');
        }

        // Cek permission (hanya pembuat atau admin)
        if ($tugas->dibuat_oleh !== auth()->id() && auth()->user()->role !== 'admin') {
            return ApiResponse::forbidden('You can only view submissions for your own tugas');
        }

        $pengumpulan = PengumpulanTugas::with(['siswa'])
            ->where('tugas_id', $id)
            ->orderBy('waktu_pengumpulan', 'desc')
            ->get();

        return ApiResponse::success(
            PengumpulanTugasResource::collection($pengumpulan),
            'Pengumpulan retrieved successfully'
        );
    }

    /**
     * POST /api/tugas/pengumpulan/{id}/nilai
     * Beri nilai & feedback (guru only)
     * 🎮 AUTO REWARD: Bonus poin jika nilai > 80
     */
    public function nilai(Request $request, $id)
    {
        $pengumpulan = PengumpulanTugas::with('tugas')->find($id);

        if (!$pengumpulan) {
            return ApiResponse::notFound('Pengumpulan not found');
        }

        // Cek permission (hanya pembuat tugas atau admin)
        if ($pengumpulan->tugas->dibuat_oleh !== auth()->id() && auth()->user()->role !== 'admin') {
            return ApiResponse::forbidden('You can only grade submissions for your own tugas');
        }

        $validator = Validator::make($request->all(), [
            'nilai' => 'required|integer|min:0|max:' . $pengumpulan->tugas->poin_maksimal,
            'feedback_guru' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return ApiResponse::validationError($validator->errors());
        }

        // Jika sudah dinilai sebelumnya, hapus bonus poin lama
        if ($pengumpulan->status === 'dinilai' && $pengumpulan->nilai !== null) {
            // (Optional) Implementasi rollback poin bonus jika re-grade
        }

        $pengumpulan->update([
            'nilai' => $request->nilai,
            'feedback_guru' => $request->feedback_guru,
            'status' => 'dinilai',
        ]);

        // 🎮 REWARD: Bonus poin jika nilai bagus
        $siswa = $pengumpulan->siswa;
        $persentase = ($request->nilai / $pengumpulan->tugas->poin_maksimal) * 100;
        
        $bonusPoin = 0;
        if ($persentase >= 90) {
            $bonusPoin = 10;
            $siswa->tambahPoin(
                $bonusPoin,
                'tugas_nilai_bagus',
                $pengumpulan->tugas->id,
                "Bonus nilai sempurna tugas: {$pengumpulan->tugas->judul}"
            );
        } elseif ($persentase >= 80) {
            $bonusPoin = 5;
            $siswa->tambahPoin(
                $bonusPoin,
                'tugas_nilai_bagus',
                $pengumpulan->tugas->id,
                "Bonus nilai bagus tugas: {$pengumpulan->tugas->judul}"
            );
        }

        // 🎮 CHECK LENCANA
        $siswa->cekLencanaOtomatis();

        return ApiResponse::success([
            'pengumpulan' => new PengumpulanTugasResource($pengumpulan->load(['tugas', 'siswa'])),
            'bonus_poin' => $bonusPoin,
        ], 'Tugas graded successfully' . ($bonusPoin > 0 ? " (+{$bonusPoin} bonus poin for student)" : ''));
    }

    /**
     * GET /api/tugas/my-submissions
     * List pengumpulan tugas milik siswa yang login
     */
    public function mySubmissions()
    {
        $pengumpulan = PengumpulanTugas::with(['tugas', 'tugas.materi'])
            ->where('siswa_id', auth()->id())
            ->orderBy('waktu_pengumpulan', 'desc')
            ->get();

        return ApiResponse::success(
            PengumpulanTugasResource::collection($pengumpulan),
            'My submissions retrieved successfully'
        );
    }
}
