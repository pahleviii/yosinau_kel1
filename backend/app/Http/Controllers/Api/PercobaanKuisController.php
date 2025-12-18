<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Kuis;
use App\Models\PercobaanKuis;
use App\Models\JawabanSiswa;
use App\Models\SoalKuis;
use App\Helpers\ApiResponse;
use App\Http\Resources\PercobaanKuisResource;
use App\Http\Resources\HasilKuisResource;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;

class PercobaanKuisController extends Controller
{
    /**
     * POST /api/kuis/{id}/mulai
     * Mulai percobaan kuis baru
     */
    public function mulai($id)
    {
        $user = auth()->user();
        $kuis = Kuis::with('soal')->find($id);

        if (!$kuis) {
            return ApiResponse::notFound('Kuis not found');
        }

        // Validasi kuis published
        if (!$kuis->is_published) {
            return ApiResponse::forbidden('This kuis is not published yet');
        }

        // Cek apakah ada percobaan yang belum selesai
        $percobaanBelumSelesai = PercobaanKuis::where('siswa_id', $user->id)
            ->where('kuis_id', $id)
            ->where('status', 'berlangsung')
            ->first();

        if ($percobaanBelumSelesai) {
            return ApiResponse::error('You have an ongoing attempt for this kuis', 400);
        }

        // Cek jumlah percobaan
        $jumlahPercobaan = PercobaanKuis::where('siswa_id', $user->id)
            ->where('kuis_id', $id)
            ->count();

        if ($kuis->jumlah_percobaan > 0 && $jumlahPercobaan >= $kuis->jumlah_percobaan) {
            return ApiResponse::forbidden('You have reached the maximum number of attempts');
        }

        // Hitung waktu selesai
        $waktuMulai = now();
        $waktuSelesai = $kuis->durasi ? $waktuMulai->copy()->addMinutes($kuis->durasi) : null;

        // Create percobaan baru
        $percobaan = PercobaanKuis::create([
            'kuis_id' => $kuis->id,
            'siswa_id' => $user->id,
            'waktu_mulai' => $waktuMulai,
            'waktu_selesai' => $waktuSelesai,
            'status' => 'berlangsung',
        ]);

        return ApiResponse::success([
            'percobaan' => new PercobaanKuisResource($percobaan->load('kuis')),
            'soal' => $kuis->soal->map(function ($soal) {
                return [
                    'id' => $soal->id,
                    'pertanyaan' => $soal->pertanyaan,
                    'jenis_soal' => $soal->jenis_soal,
                    'poin' => $soal->poin,
                    // Pilihan untuk multiple choice / true false
                    'pilihan' => $soal->pilihan->map(function ($pilihan) {
                        return [
                            'id' => $pilihan->id,
                            'teks_pilihan' => $pilihan->teks_pilihan,
                        ];
                    }),
                    // Pasangan untuk matching
                    'pasangan' => $soal->pasangan->map(function ($pasangan) {
                        return [
                            'id' => $pasangan->id,
                            'item_kiri' => $pasangan->item_kiri,
                            'item_kanan' => $pasangan->item_kanan,
                        ];
                    }),
                ];
            }),
        ], 'Kuis started successfully', 201);
    }

    /**
     * POST /api/kuis/percobaan/{id}/submit
     * Submit jawaban kuis
     * 🎮 AUTO REWARD: Poin berdasarkan nilai
     */
    public function submit(Request $request, $id)
    {
        $user = auth()->user();
        $percobaan = PercobaanKuis::with('kuis.soal')->find($id);

        if (!$percobaan) {
            return ApiResponse::notFound('Percobaan not found');
        }

        // Validasi ownership
        if ($percobaan->siswa_id !== $user->id) {
            return ApiResponse::forbidden('This attempt does not belong to you');
        }

        // Validasi status
        if ($percobaan->status !== 'berlangsung') {
            return ApiResponse::error('This attempt has already been submitted', 400);
        }

        // Validasi waktu (jika ada durasi)
        if ($percobaan->waktu_selesai && now()->gt($percobaan->waktu_selesai)) {
            // Auto submit dengan jawaban yang ada
            $percobaan->status = 'selesai';
            $percobaan->save();
            return ApiResponse::error('Time is up! Kuis auto-submitted', 400);
        }

        $validator = Validator::make($request->all(), [
            'jawaban' => 'required|array',
            'jawaban.*.soal_id' => 'required|exists:soal_kuis,id',
            'jawaban.*.pilihan_id' => 'nullable|exists:pilihan_jawaban,id',
            'jawaban.*.jawaban_essay' => 'nullable|string',
            'jawaban.*.jawaban_matching' => 'nullable|array',
        ]);

        if ($validator->fails()) {
            return ApiResponse::validationError($validator->errors());
        }

        DB::beginTransaction();
        try {
            $totalPoin = 0;
            $poinMaksimal = 0;

            foreach ($request->jawaban as $jawaban) {
                $soal = SoalKuis::with(['pilihan', 'pasangan'])->find($jawaban['soal_id']);
                
                if (!$soal || $soal->kuis_id !== $percobaan->kuis_id) {
                    continue;
                }

                $poinMaksimal += $soal->poin;
                $isBenar = false;
                $poinDidapat = 0;

                // Auto grading untuk multiple choice & true/false
                if (in_array($soal->jenis_soal, ['multiple_choice', 'true_false'])) {
                    if (isset($jawaban['pilihan_id'])) {
                        $pilihan = $soal->pilihan()->where('id', $jawaban['pilihan_id'])->first();
                        if ($pilihan && $pilihan->is_benar) {
                            $isBenar = true;
                            $poinDidapat = $soal->poin;
                            $totalPoin += $poinDidapat;
                        }
                    }
                }

                // Auto grading untuk matching (simplified)
                if ($soal->jenis_soal === 'matching' && isset($jawaban['jawaban_matching'])) {
                    // Implementasi matching scoring (bisa disesuaikan)
                    $correctCount = 0;
                    $totalPasangan = $soal->pasangan->count();
                    
                    foreach ($jawaban['jawaban_matching'] as $match) {
                        $pasangan = $soal->pasangan()->find($match['pasangan_id']);
                        if ($pasangan && $pasangan->item_kanan === $match['jawaban']) {
                            $correctCount++;
                        }
                    }
                    
                    if ($correctCount === $totalPasangan) {
                        $isBenar = true;
                        $poinDidapat = $soal->poin;
                        $totalPoin += $poinDidapat;
                    } elseif ($correctCount > 0) {
                        $poinDidapat = round(($correctCount / $totalPasangan) * $soal->poin);
                        $totalPoin += $poinDidapat;
                    }
                }

                // Simpan jawaban
                JawabanSiswa::create([
                    'percobaan_id' => $percobaan->id,
                    'soal_id' => $soal->id,
                    'pilihan_id' => $jawaban['pilihan_id'] ?? null,
                    'jawaban_essay' => $jawaban['jawaban_essay'] ?? null,
                    'jawaban_matching' => isset($jawaban['jawaban_matching']) ? json_encode($jawaban['jawaban_matching']) : null,
                    'is_benar' => $isBenar,
                    'poin_didapat' => $poinDidapat,
                ]);
            }

            // Hitung nilai (0-100)
            $nilai = $poinMaksimal > 0 ? round(($totalPoin / $poinMaksimal) * 100, 2) : 0;

            // Update percobaan
            $percobaan->update([
                'status' => 'selesai',
                'nilai' => $nilai,
                'total_benar' => JawabanSiswa::where('percobaan_id', $percobaan->id)->where('is_benar', true)->count(),
            ]);

            // 🎮 REWARD: Kasih poin berdasarkan nilai
            $poinReward = 0;
            if ($nilai >= 90) {
                $poinReward = 30;
            } elseif ($nilai >= 80) {
                $poinReward = 25;
            } elseif ($nilai >= 70) {
                $poinReward = 20;
            } elseif ($nilai >= 60) {
                $poinReward = 15;
            } elseif ($nilai >= 50) {
                $poinReward = 10;
            }

            if ($poinReward > 0) {
                $user->tambahPoin(
                    $poinReward,
                    'kuis_selesai',
                    $percobaan->kuis_id,
                    "Menyelesaikan kuis: {$percobaan->kuis->judul} (Nilai: {$nilai})"
                );
            }

            // 🎮 CHECK LENCANA
            $user->cekLencanaOtomatis();

            DB::commit();

            return ApiResponse::success([
                'percobaan' => new PercobaanKuisResource($percobaan->fresh()->load('kuis')),
                'nilai' => $nilai,
                'total_benar' => $percobaan->total_benar,
                'total_soal' => $percobaan->kuis->soal->count(),
                'poin_earned' => $poinReward,
                'total_poin' => $user->total_poin,
            ], "Kuis submitted successfully! +{$poinReward} poin earned");

        } catch (\Exception $e) {
            DB::rollBack();
            return ApiResponse::error('Failed to submit kuis: ' . $e->getMessage(), 500);
        }
    }

    /**
     * GET /api/kuis/percobaan/{id}/hasil
     * Lihat hasil kuis
     */
    public function hasil($id)
    {
        $user = auth()->user();
        $percobaan = PercobaanKuis::with(['kuis', 'jawaban.soal.pilihan'])->find($id);

        if (!$percobaan) {
            return ApiResponse::notFound('Percobaan not found');
        }

        // Validasi ownership atau guru yang buat kuis
        if ($percobaan->siswa_id !== $user->id && 
            $percobaan->kuis->dibuat_oleh !== $user->id && 
            $user->role !== 'admin') {
            return ApiResponse::forbidden('You do not have permission to view this result');
        }

        // Hanya bisa lihat hasil jika sudah selesai
        if ($percobaan->status !== 'selesai') {
            return ApiResponse::error('This attempt has not been submitted yet', 400);
        }

        return ApiResponse::success(
            new HasilKuisResource($percobaan),
            'Hasil kuis retrieved successfully'
        );
    }
}
