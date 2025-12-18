<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Lencana extends Model
{
    protected $table = 'lencana';

    protected $fillable = [
        'nama',
        'deskripsi',
        'icon',
        'syarat_type', // materi_selesai, kuis_selesai, tugas_submit, etc
        'syarat_jumlah', // minimal berapa kali
        'poin_reward',
        'is_active',
    ];

    protected $casts = [
        'syarat_jumlah' => 'integer',
        'poin_reward' => 'integer',
        'is_active' => 'boolean',
    ];

    // Relasi ke siswa yang dapat lencana ini
    public function siswa()
    {
        return $this->belongsToMany(User::class, 'lencana_siswa', 'lencana_id', 'siswa_id')
            ->withTimestamps();
    }
}
