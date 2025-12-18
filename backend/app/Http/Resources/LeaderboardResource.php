<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class LeaderboardResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            'rank' => $this->rank ?? null,
            'siswa' => [
                'id' => $this->id,
                'name' => $this->name,
                'email' => $this->email,
            ],
            'total_poin' => $this->total_poin ?? 0,
            'jumlah_lencana' => $this->lencana->count(),
            'materi_selesai' => $this->progressMateri()->where('is_selesai', true)->count(),
            'tugas_dikumpulkan' => $this->pengumpulanTugas()->count(),
        ];
    }
}
