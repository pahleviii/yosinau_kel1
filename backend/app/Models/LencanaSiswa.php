<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class LencanaSiswa extends Model
{
    protected $table = 'lencana_siswa';

    protected $fillable = [
        'siswa_id',
        'lencana_id',
    ];

    // Relasi ke siswa
    public function siswa()
    {
        return $this->belongsTo(User::class, 'siswa_id');
    }

    // Relasi ke lencana
    public function lencana()
    {
        return $this->belongsTo(Lencana::class, 'lencana_id');
    }
}
