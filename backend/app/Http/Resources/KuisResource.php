<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class KuisResource extends JsonResource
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
                'email' => $this->pembuat->email ?? null,
            ],
            'durasi_menit' => $this->durasi_menit,
            'batas_percobaan' => $this->batas_percobaan,
            'nilai_minimum' => $this->nilai_minimum,
            'tanggal_mulai' => $this->tanggal_mulai?->format('Y-m-d H:i:s'),
            'tanggal_selesai' => $this->tanggal_selesai?->format('Y-m-d H:i:s'),
            'is_published' => $this->is_published,
            'soal' => $this->whenLoaded('soal', function () {
                return SoalKuisResource::collection($this->soal);
            }),
            'created_at' => $this->created_at->format('Y-m-d H:i:s'),
            'updated_at' => $this->updated_at->format('Y-m-d H:i:s'),
        ];
    }
}
