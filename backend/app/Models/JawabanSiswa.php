<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class JawabanSiswa extends Model
{
    protected $table = 'jawaban_siswa';

    protected $fillable = [
        'percobaan_kuis_id',
        'soal_kuis_id',
        'jawaban_pilihan_id',
        'jawaban_teks',
        'jawaban_pasangan',
        'is_benar',
        'poin_diperoleh',
    ];

    protected $casts = [
        'is_benar' => 'boolean',
        'poin_diperoleh' => 'integer',
        'jawaban_pasangan' => 'array',
    ];

    public function percobaan()
    {
        return $this->belongsTo(PercobaanKuis::class, 'percobaan_kuis_id');
    }

    public function soal()
    {
        return $this->belongsTo(SoalKuis::class, 'soal_kuis_id');
    }

    public function pilihanJawaban()
    {
        return $this->belongsTo(PilihanJawaban::class, 'jawaban_pilihan_id');
    }
}
