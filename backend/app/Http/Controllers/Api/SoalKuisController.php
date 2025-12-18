<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SoalKuis;
use App\Models\PilihanJawaban;
use App\Models\PasanganSoal;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class SoalKuisController extends Controller
{
    /**
     * GET /api/kuis/{kuis_id}/soal
     * Menampilkan semua soal dalam kuis
     */
    public function index($kuis_id)
    {
        $soal = SoalKuis::where('kuis_id', $kuis_id)
            ->with(['pilihanJawaban', 'pasanganSoal'])
            ->orderBy('urutan')
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Daftar soal berhasil diambil',
            'data' => $soal
        ], 200);
    }

    /**
     * POST /api/kuis/{kuis_id}/soal
     * Menambahkan soal baru ke kuis
     */
    public function store(Request $request, $kuis_id)
    {
        $validator = Validator::make($request->all(), [
            'tipe_soal' => 'required|in:pilihan_ganda,isian_singkat,menjodohkan',
            'pertanyaan' => 'required|string',
            'gambar_soal' => 'nullable|url',
            'jawaban_benar' => 'required_if:tipe_soal,isian_singkat|nullable|string',
            'bobot_nilai' => 'integer|min:1',
            'pilihan_jawaban' => 'required_if:tipe_soal,pilihan_ganda|array',
            'pilihan_jawaban.*.teks_pilihan' => 'required_with:pilihan_jawaban|string',
            'pilihan_jawaban.*.is_benar' => 'required_with:pilihan_jawaban|boolean',
            'pasangan_soal' => 'required_if:tipe_soal,menjodohkan|array',
            'pasangan_soal.*.teks_kiri' => 'required_with:pasangan_soal|string',
            'pasangan_soal.*.teks_kanan' => 'required_with:pasangan_soal|string',
            'pasangan_soal.*.pasangan_benar' => 'required_with:pasangan_soal|integer',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validasi gagal',
                'errors' => $validator->errors()
            ], 422);
        }

        DB::beginTransaction();
        try {
            // Hitung urutan soal berikutnya
            $urutan = SoalKuis::where('kuis_id', $kuis_id)->max('urutan') + 1;

            // Buat soal
            $soal = SoalKuis::create([
                'kuis_id' => $kuis_id,
                'tipe_soal' => $request->tipe_soal,
                'pertanyaan' => $request->pertanyaan,
                'gambar_soal' => $request->gambar_soal,
                'jawaban_benar' => $request->jawaban_benar,
                'urutan' => $urutan,
                'bobot_nilai' => $request->bobot_nilai ?? 1,
            ]);

            // Jika pilihan ganda, simpan pilihan jawaban
            if ($request->tipe_soal === 'pilihan_ganda' && $request->has('pilihan_jawaban')) {
                foreach ($request->pilihan_jawaban as $pilihan) {
                    PilihanJawaban::create([
                        'soal_kuis_id' => $soal->id,
                        'teks_pilihan' => $pilihan['teks_pilihan'],
                        'is_benar' => $pilihan['is_benar'],
                    ]);
                }
            }

            // Jika menjodohkan, simpan pasangan soal
            if ($request->tipe_soal === 'menjodohkan' && $request->has('pasangan_soal')) {
                foreach ($request->pasangan_soal as $pasangan) {
                    PasanganSoal::create([
                        'soal_kuis_id' => $soal->id,
                        'teks_kiri' => $pasangan['teks_kiri'],
                        'teks_kanan' => $pasangan['teks_kanan'],
                        'pasangan_benar' => $pasangan['pasangan_benar'],
                    ]);
                }
            }

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Soal berhasil ditambahkan',
                'data' => $soal->load(['pilihanJawaban', 'pasanganSoal'])
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Gagal menambahkan soal: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * PUT /api/soal/{id}
     * Update soal
     */
    public function update(Request $request, $id)
    {
        $soal = SoalKuis::find($id);

        if (!$soal) {
            return response()->json([
                'success' => false,
                'message' => 'Soal tidak ditemukan'
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'pertanyaan' => 'string',
            'gambar_soal' => 'nullable|url',
            'jawaban_benar' => 'nullable|string',
            'bobot_nilai' => 'integer|min:1',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validasi gagal',
                'errors' => $validator->errors()
            ], 422);
        }

        $soal->update($request->only([
            'pertanyaan', 'gambar_soal', 'jawaban_benar', 'bobot_nilai'
        ]));

        return response()->json([
            'success' => true,
            'message' => 'Soal berhasil diupdate',
            'data' => $soal
        ], 200);
    }

    /**
     * DELETE /api/soal/{id}
     * Hapus soal
     */
    public function destroy($id)
    {
        $soal = SoalKuis::find($id);

        if (!$soal) {
            return response()->json([
                'success' => false,
                'message' => 'Soal tidak ditemukan'
            ], 404);
        }

        $soal->delete();

        return response()->json([
            'success' => true,
            'message' => 'Soal berhasil dihapus'
        ], 200);
    }
}
