<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class LencanaResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'nama' => $this->nama,
            'deskripsi' => $this->deskripsi,
            'icon' => $this->icon,
            'syarat_type' => $this->syarat_type,
            'syarat_jumlah' => $this->syarat_jumlah,
            'poin_reward' => $this->poin_reward,
            'is_active' => $this->is_active,
            'created_at' => $this->created_at->format('Y-m-d H:i:s'),
        ];
    }
}
