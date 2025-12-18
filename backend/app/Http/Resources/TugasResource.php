<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class TugasResource extends JsonResource
{
    public function toArray($request)
    {
        $data = [
            'id' => $this->id,
            'judul' => $this->judul,
            'deskripsi' => $this->deskripsi,
            'materi' => [
                'id' => $this->materi->id ?? null,
                'judul' => $this->materi->judul ?? null,
            ],
            'pembuat' => [
                'id' => $this->pembuat->id ?? null,
                'name' => $this->pembuat->name ?? null,
                'email' => $this->pembuat->email ?? null,
            ],
            'file_tugas' => $this->file_tugas,
            'deadline' => $this->deadline?->format('Y-m-d H:i:s'),
            'poin_maksimal' => $this->poin_maksimal,
            'is_published' => $this->is_published,
            'is_overdue' => $this->isOverdue(),
            'created_at' => $this->created_at->format('Y-m-d H:i:s'),
            'updated_at' => $this->updated_at->format('Y-m-d H:i:s'),
        ];

        // Untuk siswa, tambahkan status pengumpulan mereka
        if (auth()->user()->role === 'siswa') {
            $pengumpulan = $this->pengumpulan()->where('siswa_id', auth()->id())->first();
            $data['status_pengumpulan'] = $pengumpulan ? [
                'id' => $pengumpulan->id,
                'status' => $pengumpulan->status,
                'waktu_pengumpulan' => $pengumpulan->waktu_pengumpulan->format('Y-m-d H:i:s'),
                'nilai' => $pengumpulan->nilai,
                'feedback_guru' => $pengumpulan->feedback_guru,
            ] : null;
        }

        return $data;
    }
}
