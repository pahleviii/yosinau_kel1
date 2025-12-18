<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Materi extends Model
{
    use SoftDeletes;

    protected $table = 'materi';

    protected $fillable = [
        'judul',
        'deskripsi',
        'konten_teks',
        'konten_gambar',
        'konten_audio',
        'konten_video',
        'urutan',
        'dibuat_oleh',
        'is_published',
    ];

    protected $casts = [
        'is_published' => 'boolean',
        'urutan' => 'integer',
    ];

    // Relasi: Materi dibuat oleh user (guru)
    public function pembuat()
    {
        return $this->belongsTo(User::class, 'dibuat_oleh');
    }

    // Relasi: Materi punya banyak kuis
    public function kuis()
    {
        return $this->hasMany(Kuis::class, 'materi_id');
    }

    // Relasi: Materi punya banyak tugas
    public function tugas()
    {
        return $this->hasMany(Tugas::class, 'materi_id');
    }

    // Relasi: Progress siswa
    public function progress()
    {
        return $this->hasMany(ProgressMateri::class, 'materi_id');
    }

    // Scope: Hanya materi published
    public function scopePublished($query)
    {
        return $query->where('is_published', true);
    }

    // Scope: Urutkan berdasarkan urutan
    public function scopeOrdered($query)
    {
        return $query->orderBy('urutan', 'asc');
    }
}
