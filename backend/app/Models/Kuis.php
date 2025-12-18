<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Kuis extends Model
{
    use SoftDeletes;

    protected $table = 'kuis';

    protected $fillable = [
        'judul',
        'deskripsi',
        'materi_id',
        'dibuat_oleh',
        'durasi_menit',
        'batas_percobaan',
        'nilai_minimum',
        'tanggal_mulai',
        'tanggal_selesai',
        'is_published',
    ];

    protected $casts = [
        'is_published' => 'boolean',
        'durasi_menit' => 'integer',
        'batas_percobaan' => 'integer',
        'nilai_minimum' => 'integer',
        'tanggal_mulai' => 'datetime',
        'tanggal_selesai' => 'datetime',
    ];

    // Relasi ke Materi
    public function materi()
    {
        return $this->belongsTo(Materi::class, 'materi_id');
    }

    // Relasi ke User (pembuat)
    public function pembuat()
    {
        return $this->belongsTo(User::class, 'dibuat_oleh');
    }

    // Relasi ke Soal Kuis
    public function soal()
    {
        return $this->hasMany(SoalKuis::class, 'kuis_id');
    }

    // Relasi ke Percobaan Kuis
    public function percobaan()
    {
        return $this->hasMany(PercobaanKuis::class, 'kuis_id');
    }

    // Scope: Published only
    public function scopePublished($query)
    {
        return $query->where('is_published', true);
    }

    // Scope: Active (dalam periode waktu)
    public function scopeActive($query)
    {
        return $query->where('tanggal_mulai', '<=', now())
                    ->where('tanggal_selesai', '>=', now());
    }
}
