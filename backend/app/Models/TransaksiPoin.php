<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TransaksiPoin extends Model
{
    protected $table = 'transaksi_poin';

    protected $fillable = [
        'siswa_id',
        'jumlah',
        'tipe', // earned, spent
        'sumber', // materi_selesai, tugas_submit, kuis_selesai, etc
        'referensi_id', // ID dari materi/tugas/kuis
        'keterangan',
    ];

    protected $casts = [
        'jumlah' => 'integer',
    ];

    // Relasi ke siswa
    public function siswa()
    {
        return $this->belongsTo(User::class, 'siswa_id');
    }
}
