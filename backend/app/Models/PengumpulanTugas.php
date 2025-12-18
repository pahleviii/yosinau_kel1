<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PengumpulanTugas extends Model
{
    protected $table = 'pengumpulan_tugas';

    protected $fillable = [
        'tugas_id',
        'siswa_id',
        'file_jawaban',
        'catatan_siswa',
        'waktu_pengumpulan',
        'nilai',
        'feedback_guru',
        'status',
    ];

    protected $casts = [
        'waktu_pengumpulan' => 'datetime',
        'nilai' => 'integer',
    ];

    // Relasi ke Tugas
    public function tugas()
    {
        return $this->belongsTo(Tugas::class, 'tugas_id');
    }

    // Relasi ke User (siswa)
    public function siswa()
    {
        return $this->belongsTo(User::class, 'siswa_id');
    }

    // Check if late submission
    public function isLate()
    {
        return $this->tugas->deadline && $this->waktu_pengumpulan->gt($this->tugas->deadline);
    }
}
