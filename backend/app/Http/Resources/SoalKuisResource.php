<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class SoalKuisResource extends JsonResource
{
    public function toArray($request)
    {
        $data = [
            'id' => $this->id,
            'pertanyaan' => $this->pertanyaan,
            'tipe_soal' => $this->tipe_soal,
            'poin' => $this->poin,
            'urutan' => $this->urutan,
        ];

        // Tambahkan pilihan jawaban untuk multiple choice
        if ($this->tipe_soal === 'pilihan_ganda') {
            $data['pilihan_jawaban'] = $this->pilihanJawaban->map(function ($pilihan) {
                return [
                    'id' => $pilihan->id,
                    'teks_pilihan' => $pilihan->teks_pilihan,
                    // Sembunyikan is_benar untuk siswa, tampilkan untuk guru
                    'is_benar' => auth()->user()->role === 'guru' || auth()->user()->role === 'admin' 
                        ? $pilihan->is_benar 
                        : null,
                ];
            });
        }

        // Tambahkan pasangan untuk matching
        if ($this->tipe_soal === 'menjodohkan') {
            $data['pasangan_soal'] = $this->pasanganSoal->map(function ($pasangan) {
                return [
                    'id' => $pasangan->id,
                    'pertanyaan' => $pasangan->pertanyaan,
                    'jawaban' => $pasangan->jawaban,
                    'urutan' => $pasangan->urutan,
                ];
            });
        }

        return $data;
    }
}
