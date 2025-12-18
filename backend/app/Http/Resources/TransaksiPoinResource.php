<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class TransaksiPoinResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'jumlah' => $this->jumlah,
            'tipe' => $this->tipe,
            'sumber' => $this->sumber,
            'keterangan' => $this->keterangan,
            'created_at' => $this->created_at->format('Y-m-d H:i:s'),
        ];
    }
}
