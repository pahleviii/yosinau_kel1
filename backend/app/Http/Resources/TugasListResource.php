<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class TugasListResource extends JsonResource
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
            'deadline' => $this->deadline?->format('Y-m-d H:i:s'),
            'poin_maksimal' => $this->poin_maksimal,
            'is_published' => $this->is_published,
            'is_overdue' => $this->isOverdue(),
            'total_pengumpulan' => $this->pengumpulan()->count(),
            'created_at' => $this->created_at->format('Y-m-d H:i:s'),
        ];
    }
}
