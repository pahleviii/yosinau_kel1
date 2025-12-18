<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class KuisListResource extends JsonResource
{
    public function toArray($request)
    {
        return [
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
            ],
            'durasi_menit' => $this->durasi_menit,
            'batas_percobaan' => $this->batas_percobaan,
            'nilai_minimum' => $this->nilai_minimum,
            'tanggal_mulai' => $this->tanggal_mulai?->format('Y-m-d H:i:s'),
            'tanggal_selesai' => $this->tanggal_selesai?->format('Y-m-d H:i:s'),
            'is_published' => $this->is_published,
            'total_soal' => $this->soal()->count(),
            'created_at' => $this->created_at->format('Y-m-d H:i:s'),
        ];
    }
}
