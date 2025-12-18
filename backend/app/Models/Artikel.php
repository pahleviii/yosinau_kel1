<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Artikel extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'artikel';

    protected $fillable = [
        'judul',
        'ringkasan',
        'isi',
        'gambar_sampul',
        'dibuat_oleh',
        'is_published',
        'jumlah_view',
    ];

    protected $casts = [
        'is_published' => 'boolean',
        'jumlah_view' => 'integer',
    ];

    // Relasi
    public function pembuat()
    {
        return $this->belongsTo(User::class, 'dibuat_oleh');
    }

    // Scope
    public function scopePublished($query)
    {
        return $query->where('is_published', true);
    }

    public function scopePopuler($query, $limit = 10)
    {
        return $query->orderBy('jumlah_view', 'desc')->limit($limit);
    }

    // Method
    public function tambahView()
    {
        $this->increment('jumlah_view');
    }
}
