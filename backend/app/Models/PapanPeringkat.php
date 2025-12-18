<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PapanPeringkat extends Model
{
    use HasFactory;

    protected $table = 'papan_peringkat';

    protected $fillable = [
        'siswa_id',
        'total_poin',
        'jumlah_kuis_selesai',
        'jumlah_tugas_selesai',
        'jumlah_materi_selesai',
        'ranking',
    ];

    protected $casts = [
        'total_poin' => 'integer',
        'jumlah_kuis_selesai' => 'integer',
        'jumlah_tugas_selesai' => 'integer',
        'jumlah_materi_selesai' => 'integer',
        'ranking' => 'integer',
    ];

    // Relasi
    public function siswa()
    {
        return $this->belongsTo(User::class, 'siswa_id');
    }

    // Scope
    public function scopeTopRanking($query, $limit = 10)
    {
        return $query->orderBy('ranking', 'asc')->limit($limit);
    }
}
