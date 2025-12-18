<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PercobaanKuis extends Model
{
    protected $table = 'percobaan_kuis';

    protected $fillable = [
        'kuis_id',
        'siswa_id',
        'waktu_mulai',
        'waktu_selesai',
        'nilai',
        'status',
    ];

    protected $casts = [
        'nilai' => 'integer',
        'waktu_mulai' => 'datetime',
        'waktu_selesai' => 'datetime',
    ];

    // Relasi ke Kuis
    public function kuis()
    {
        return $this->belongsTo(Kuis::class, 'kuis_id');
    }

    // Relasi ke User (siswa)
    public function siswa()
    {
        return $this->belongsTo(User::class, 'siswa_id');
    }

    // Relasi ke Jawaban Siswa
    public function jawabanSiswa()
    {
        return $this->hasMany(JawabanSiswa::class, 'percobaan_kuis_id');
    }
}
