<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SoalKuis extends Model
{
    protected $table = 'soal_kuis';

    protected $fillable = [
        'kuis_id',
        'pertanyaan',
        'tipe_soal',
        'poin',
        'urutan',
    ];

    protected $casts = [
        'poin' => 'integer',
        'urutan' => 'integer',
    ];

    // Relasi ke Kuis
    public function kuis()
    {
        return $this->belongsTo(Kuis::class, 'kuis_id');
    }

    // Relasi ke Pilihan Jawaban (untuk multiple choice)
    public function pilihanJawaban()
    {
        return $this->hasMany(PilihanJawaban::class, 'soal_kuis_id');
    }

    // Relasi ke Pasangan Soal (untuk matching)
    public function pasanganSoal()
    {
        return $this->hasMany(PasanganSoal::class, 'soal_kuis_id');
    }

    // Relasi ke Jawaban Siswa
    public function jawabanSiswa()
    {
        return $this->hasMany(JawabanSiswa::class, 'soal_kuis_id');
    }
}
