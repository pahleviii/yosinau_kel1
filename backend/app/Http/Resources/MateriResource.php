<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class MateriResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'judul' => $this->judul,
            'deskripsi' => $this->deskripsi,
            'konten_teks' => $this->konten_teks,
            'konten_gambar' => $this->konten_gambar,
            'konten_audio' => $this->konten_audio,
            'konten_video' => $this->konten_video,
            'urutan' => $this->urutan,
            'is_published' => $this->is_published,
            'pembuat' => [
                'id' => $this->pembuat->id ?? null,
                'name' => $this->pembuat->name ?? null,
                'email' => $this->pembuat->email ?? null,
            ],
            'kuis' => $this->whenLoaded('kuis', function () {
                return $this->kuis->map(function ($kuis) {
                    return [
                        'id' => $kuis->id,
                        'judul' => $kuis->judul,
                    ];
                });
            }),
            'tugas' => $this->whenLoaded('tugas', function () {
                return $this->tugas->map(function ($tugas) {
                    return [
                        'id' => $tugas->id,
                        'judul' => $tugas->judul,
                    ];
                });
            }),
            'created_at' => $this->created_at->format('Y-m-d H:i:s'),
            'updated_at' => $this->updated_at->format('Y-m-d H:i:s'),
        ];
    }
}
