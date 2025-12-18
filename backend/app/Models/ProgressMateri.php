<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProgressMateri extends Model
{
    protected $table = 'progress_materi';

    protected $fillable = [
        'siswa_id',
        'materi_id',
        'is_selesai',
        'durasi_belajar', // dalam menit
        'terakhir_dibuka',
    ];

    protected $casts = [
        'is_selesai' => 'boolean',
        'durasi_belajar' => 'integer',
        'terakhir_dibuka' => 'datetime',
    ];

    // Relasi ke siswa
    public function siswa()
    {
        return $this->belongsTo(User::class, 'siswa_id');
    }

    // Relasi ke materi
    public function materi()
    {
        return $this->belongsTo(Materi::class, 'materi_id');
    }
}
