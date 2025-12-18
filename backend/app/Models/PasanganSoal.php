<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PasanganSoal extends Model
{
    protected $table = 'pasangan_soal';

    protected $fillable = [
        'soal_kuis_id',
        'pertanyaan',
        'jawaban',
        'urutan',
    ];

    protected $casts = [
        'urutan' => 'integer',
    ];

    public function soal()
    {
        return $this->belongsTo(SoalKuis::class, 'soal_kuis_id');
    }
}
