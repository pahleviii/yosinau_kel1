<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Tugas extends Model
{
    use SoftDeletes;

    protected $table = 'tugas';

    protected $fillable = [
        'judul',
        'deskripsi',
        'materi_id',
        'dibuat_oleh',
        'file_tugas',
        'deadline',
        'poin_maksimal',
        'is_published',
    ];

    protected $casts = [
        'is_published' => 'boolean',
        'deadline' => 'datetime',
        'poin_maksimal' => 'integer',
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

    // Relasi ke Pengumpulan Tugas
    public function pengumpulan()
    {
        return $this->hasMany(PengumpulanTugas::class, 'tugas_id');
    }

    // Scope: Published only
    public function scopePublished($query)
    {
        return $query->where('is_published', true);
    }

    // Scope: Belum deadline
    public function scopeActive($query)
    {
        return $query->where('deadline', '>=', now());
    }

    // Check if deadline passed
    public function isOverdue()
    {
        return $this->deadline && now()->gt($this->deadline);
    }
}
