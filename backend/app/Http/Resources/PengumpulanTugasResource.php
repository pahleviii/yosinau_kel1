<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class PengumpulanTugasResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'tugas' => [
                'id' => $this->tugas->id,
                'judul' => $this->tugas->judul,
            ],
            'siswa' => [
                'id' => $this->siswa->id,
                'name' => $this->siswa->name,
                'email' => $this->siswa->email,
            ],
            'file_jawaban' => $this->file_jawaban,
            'catatan_siswa' => $this->catatan_siswa,
            'waktu_pengumpulan' => $this->waktu_pengumpulan->format('Y-m-d H:i:s'),
            'is_late' => $this->isLate(),
            'nilai' => $this->nilai,
            'feedback_guru' => $this->feedback_guru,
            'status' => $this->status,
            'created_at' => $this->created_at->format('Y-m-d H:i:s'),
        ];
    }
}
