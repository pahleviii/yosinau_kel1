<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Kuis;
use App\Models\SoalKuis;
use App\Models\PilihanJawaban;
use App\Models\PasanganSoal;
use App\Helpers\ApiResponse;
use App\Http\Resources\KuisListResource;
use App\Http\Resources\KuisResource;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;

class KuisController extends Controller
{
    /**
     * GET /api/kuis
     * List semua kuis
     */
    public function index(Request $request)
    {
        $user = auth()->user();
        $query = Kuis::with(['pembuat', 'materi']);

        // Siswa hanya bisa lihat kuis published & active
        if ($user->role === 'siswa') {
            $query->published()->active();
        }

        // Filter by materi_id
        if ($request->has('materi_id')) {
            $query->where('materi_id', $request->materi_id);
        }

        // Filter by published (untuk guru/admin)
        if ($request->has('is_published') && in_array($user->role, ['guru', 'admin'])) {
            $query->where('is_published', $request->is_published);
        }

        $perPage = $request->get('per_page', 10);
        $kuis = $query->paginate($perPage);

        return ApiResponse::paginated(
            $kuis->setCollection(
                $kuis->getCollection()->map(fn($item) => new KuisListResource($item))
            ),
            'Kuis retrieved successfully'
        );
    }

    /**
     * GET /api/kuis/{id}
     * Detail kuis dengan soal
     */
    public function show($id)
    {
        $user = auth()->user();
        $kuis = Kuis::with(['pembuat', 'materi', 'soal.pilihanJawaban', 'soal.pasanganSoal'])->find($id);

        if (!$kuis) {
            return ApiResponse::notFound('Kuis not found');
        }

        // Siswa hanya bisa lihat kuis published
        if ($user->role === 'siswa' && !$kuis->is_published) {
            return ApiResponse::forbidden('This quiz is not published yet');
        }

        return ApiResponse::success(
            new KuisResource($kuis),
            'Kuis detail retrieved successfully'
        );
    }

    /**
     * POST /api/kuis
     * Create kuis baru dengan soal (guru/admin only)
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'judul' => 'required|string|max:255',
            'deskripsi' => 'nullable|string',
            'materi_id' => 'nullable|exists:materi,id',
            'durasi_menit' => 'nullable|integer|min:1',
            'batas_percobaan' => 'nullable|integer|min:1',
            'nilai_minimum' => 'nullable|integer|min:0|max:100',
            'tanggal_mulai' => 'nullable|date',
            'tanggal_selesai' => 'nullable|date|after:tanggal_mulai',
            'is_published' => 'boolean',
            'soal' => 'required|array|min:1',
            'soal.*.pertanyaan' => 'required|string',
            'soal.*.tipe_soal' => 'required|in:pilihan_ganda,essay,benar_salah,menjodohkan',
            'soal.*.poin' => 'required|integer|min:1',
            'soal.*.urutan' => 'nullable|integer',
            'soal.*.pilihan_jawaban' => 'required_if:soal.*.tipe_soal,pilihan_ganda,benar_salah|array',
            'soal.*.pilihan_jawaban.*.teks_pilihan' => 'required|string',
            'soal.*.pilihan_jawaban.*.is_benar' => 'required|boolean',
            'soal.*.pasangan_soal' => 'required_if:soal.*.tipe_soal,menjodohkan|array',
            'soal.*.pasangan_soal.*.pertanyaan' => 'required|string',
            'soal.*.pasangan_soal.*.jawaban' => 'required|string',
        ]);

        if ($validator->fails()) {
            return ApiResponse::validationError($validator->errors());
        }

        DB::beginTransaction();
        try {
            // Create kuis
            $kuis = Kuis::create([
                'judul' => $request->judul,
                'deskripsi' => $request->deskripsi,
                'materi_id' => $request->materi_id,
                'dibuat_oleh' => auth()->id(),
                'durasi_menit' => $request->durasi_menit,
                'batas_percobaan' => $request->batas_percobaan ?? 3,
                'nilai_minimum' => $request->nilai_minimum ?? 70,
                'tanggal_mulai' => $request->tanggal_mulai ?? now(),
                'tanggal_selesai' => $request->tanggal_selesai,
                'is_published' => $request->is_published ?? false,
            ]);

            // Create soal
            foreach ($request->soal as $index => $soalData) {
                $soal = SoalKuis::create([
                    'kuis_id' => $kuis->id,
                    'pertanyaan' => $soalData['pertanyaan'],
                    'tipe_soal' => $soalData['tipe_soal'],
                    'poin' => $soalData['poin'],
                    'urutan' => $soalData['urutan'] ?? ($index + 1),
                ]);

                // Create pilihan jawaban (untuk pilihan_ganda & benar_salah)
                if (in_array($soalData['tipe_soal'], ['pilihan_ganda', 'benar_salah'])) {
                    foreach ($soalData['pilihan_jawaban'] as $pilihanData) {
                        PilihanJawaban::create([
                            'soal_kuis_id' => $soal->id,
                            'teks_pilihan' => $pilihanData['teks_pilihan'],
                            'is_benar' => $pilihanData['is_benar'],
                        ]);
                    }
                }

                // Create pasangan soal (untuk menjodohkan)
                if ($soalData['tipe_soal'] === 'menjodohkan') {
                    foreach ($soalData['pasangan_soal'] as $pasanganIndex => $pasanganData) {
                        PasanganSoal::create([
                            'soal_kuis_id' => $soal->id,
                            'pertanyaan' => $pasanganData['pertanyaan'],
                            'jawaban' => $pasanganData['jawaban'],
                            'urutan' => $pasanganIndex + 1,
                        ]);
                    }
                }
            }

            DB::commit();

            return ApiResponse::success(
                new KuisResource($kuis->load(['pembuat', 'materi', 'soal.pilihanJawaban', 'soal.pasanganSoal'])),
                'Kuis created successfully',
                201
            );
        } catch (\Exception $e) {
            DB::rollback();
            return ApiResponse::error('Failed to create kuis: ' . $e->getMessage(), 500);
        }
    }

    /**
     * PUT /api/kuis/{id}
     * Update kuis (guru/admin only)
     */
    public function update(Request $request, $id)
    {
        $kuis = Kuis::find($id);

        if (!$kuis) {
            return ApiResponse::notFound('Kuis not found');
        }

        // Cek permission
        if ($kuis->dibuat_oleh !== auth()->id() && auth()->user()->role !== 'admin') {
            return ApiResponse::forbidden('You can only edit your own kuis');
        }

        $validator = Validator::make($request->all(), [
            'judul' => 'string|max:255',
            'deskripsi' => 'nullable|string',
            'materi_id' => 'nullable|exists:materi,id',
            'durasi_menit' => 'integer|min:1',
            'batas_percobaan' => 'integer|min:1',
            'nilai_minimum' => 'integer|min:0|max:100',
            'tanggal_mulai' => 'date',
            'tanggal_selesai' => 'date|after:tanggal_mulai',
            'is_published' => 'boolean',
        ]);

        if ($validator->fails()) {
            return ApiResponse::validationError($validator->errors());
        }

        $kuis->update($request->only([
            'judul', 'deskripsi', 'materi_id', 'durasi_menit',
            'batas_percobaan', 'nilai_minimum', 'tanggal_mulai',
            'tanggal_selesai', 'is_published'
        ]));

        return ApiResponse::success(
            new KuisResource($kuis->load(['pembuat', 'materi'])),
            'Kuis updated successfully'
        );
    }

    /**
     * DELETE /api/kuis/{id}
     * Delete kuis (guru/admin only)
     */
    public function destroy($id)
    {
        $kuis = Kuis::find($id);

        if (!$kuis) {
            return ApiResponse::notFound('Kuis not found');
        }

        // Cek permission
        if ($kuis->dibuat_oleh !== auth()->id() && auth()->user()->role !== 'admin') {
            return ApiResponse::forbidden('You can only delete your own kuis');
        }

        $kuis->delete();

        return ApiResponse::success(null, 'Kuis deleted successfully');
    }

    /**
     * POST /api/kuis/{id}/soal
     * Add soal to existing kuis (guru/admin only)
     */
    public function addSoal(Request $request, $id)
    {
        $kuis = Kuis::find($id);

        if (!$kuis) {
            return ApiResponse::notFound('Kuis not found');
        }

        // Cek permission
        if ($kuis->dibuat_oleh !== auth()->id() && auth()->user()->role !== 'admin') {
            return ApiResponse::forbidden('You can only edit your own kuis');
        }

        $validator = Validator::make($request->all(), [
            'pertanyaan' => 'required|string',
            'tipe_soal' => 'required|in:pilihan_ganda,essay,benar_salah,menjodohkan',
            'poin' => 'required|integer|min:1',
            'urutan' => 'nullable|integer',
            'pilihan_jawaban' => 'required_if:tipe_soal,pilihan_ganda,benar_salah|array',
            'pilihan_jawaban.*.teks_pilihan' => 'required|string',
            'pilihan_jawaban.*.is_benar' => 'required|boolean',
            'pasangan_soal' => 'required_if:tipe_soal,menjodohkan|array',
            'pasangan_soal.*.pertanyaan' => 'required|string',
            'pasangan_soal.*.jawaban' => 'required|string',
        ]);

        if ($validator->fails()) {
            return ApiResponse::validationError($validator->errors());
        }

        DB::beginTransaction();
        try {
            $urutan = $request->urutan ?? ($kuis->soal()->max('urutan') + 1);

            $soal = SoalKuis::create([
                'kuis_id' => $kuis->id,
                'pertanyaan' => $request->pertanyaan,
                'tipe_soal' => $request->tipe_soal,
                'poin' => $request->poin,
                'urutan' => $urutan,
            ]);

            // Create pilihan jawaban
            if (in_array($request->tipe_soal, ['pilihan_ganda', 'benar_salah'])) {
                foreach ($request->pilihan_jawaban as $pilihanData) {
                    PilihanJawaban::create([
                        'soal_kuis_id' => $soal->id,
                        'teks_pilihan' => $pilihanData['teks_pilihan'],
                        'is_benar' => $pilihanData['is_benar'],
                    ]);
                }
            }

            // Create pasangan soal
            if ($request->tipe_soal === 'menjodohkan') {
                foreach ($request->pasangan_soal as $index => $pasanganData) {
                    PasanganSoal::create([
                        'soal_kuis_id' => $soal->id,
                        'pertanyaan' => $pasanganData['pertanyaan'],
                        'jawaban' => $pasanganData['jawaban'],
                        'urutan' => $index + 1,
                    ]);
                }
            }

            DB::commit();

            return ApiResponse::success(
                $soal->load(['pilihanJawaban', 'pasanganSoal']),
                'Soal added successfully',
                201
            );
        } catch (\Exception $e) {
            DB::rollback();
            return ApiResponse::error('Failed to add soal: ' . $e->getMessage(), 500);
        }
    }

    /**
     * DELETE /api/kuis/{kuisId}/soal/{soalId}
     * Delete soal from kuis (guru/admin only)
     */
    public function deleteSoal($kuisId, $soalId)
    {
        $kuis = Kuis::find($kuisId);

        if (!$kuis) {
            return ApiResponse::notFound('Kuis not found');
        }

        // Cek permission
        if ($kuis->dibuat_oleh !== auth()->id() && auth()->user()->role !== 'admin') {
            return ApiResponse::forbidden('You can only edit your own kuis');
        }

        $soal = SoalKuis::where('id', $soalId)->where('kuis_id', $kuisId)->first();

        if (!$soal) {
            return ApiResponse::notFound('Soal not found');
        }

        $soal->delete();

        return ApiResponse::success(null, 'Soal deleted successfully');
    }
}
