<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'role', // admin, guru, siswa
        'phone',
        'avatar',
        'bio',
        'is_active',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var array<int, string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
        'is_active' => 'boolean',
    ];

    /**
     * Boot method
     */
    protected static function boot()
    {
        parent::boot();

        // Auto set role default ke siswa jika tidak diisi
        static::creating(function ($user) {
            if (empty($user->role)) {
                $user->role = 'siswa';
            }
        });
    }

    // ========================================
    // RELASI - GAMIFIKASI
    // ========================================

    /**
     * Relasi ke transaksi poin
     */
    public function transaksiPoin()
    {
        return $this->hasMany(TransaksiPoin::class, 'siswa_id');
    }

    /**
     * Relasi ke lencana yang didapat siswa
     */
    public function lencana()
    {
        return $this->belongsToMany(Lencana::class, 'lencana_siswa', 'siswa_id', 'lencana_id')
            ->withTimestamps();
    }

    /**
     * Relasi ke progress materi
     */
    public function progressMateri()
    {
        return $this->hasMany(ProgressMateri::class, 'siswa_id');
    }

    // ========================================
    // RELASI - MATERI
    // ========================================

    /**
     * Relasi ke materi yang dibuat (untuk guru)
     */
    public function materiDibuat()
    {
        return $this->hasMany(Materi::class, 'dibuat_oleh');
    }

    // ========================================
    // RELASI - ARTIKEL
    // ========================================

    /**
     * Relasi ke artikel yang dibuat (untuk guru/admin)
     */
    public function artikelDibuat()
    {
        return $this->hasMany(Artikel::class, 'penulis_id');
    }

    // ========================================
    // RELASI - KUIS
    // ========================================

    /**
     * Relasi ke kuis yang dibuat (untuk guru)
     */
    public function kuisDibuat()
    {
        return $this->hasMany(Kuis::class, 'dibuat_oleh');
    }

    /**
     * Relasi ke percobaan kuis siswa
     */
    public function percobaanKuis()
    {
        return $this->hasMany(PercobaanKuis::class, 'siswa_id');
    }

    // ========================================
    // RELASI - TUGAS
    // ========================================

    /**
     * Relasi ke tugas yang dibuat (untuk guru)
     */
    public function tugasDibuat()
    {
        return $this->hasMany(Tugas::class, 'dibuat_oleh');
    }

    /**
     * Relasi ke pengumpulan tugas siswa
     */
    public function pengumpulanTugas()
    {
        return $this->hasMany(PengumpulanTugas::class, 'siswa_id');
    }

    // ========================================
    // ACCESSOR & MUTATOR
    // ========================================

    /**
     * Get total poin siswa
     */
    public function getTotalPoinAttribute()
    {
        return $this->transaksiPoin()->sum('jumlah');
    }

    /**
     * Get jumlah lencana yang dimiliki
     */
    public function getJumlahLencanaAttribute()
    {
        return $this->lencana()->count();
    }

    /**
     * Get jumlah materi yang sudah selesai
     */
    public function getMateriSelesaiAttribute()
    {
        return $this->progressMateri()->where('is_selesai', true)->count();
    }

    /**
     * Get jumlah tugas yang dikumpulkan
     */
    public function getTugasDikumpulkanAttribute()
    {
        return $this->pengumpulanTugas()->count();
    }

    /**
     * Get rata-rata nilai kuis
     */
    public function getRataRataNilaiKuisAttribute()
    {
        $percobaan = $this->percobaanKuis()
            ->where('status', 'selesai')
            ->whereNotNull('nilai')
            ->get();

        if ($percobaan->isEmpty()) {
            return 0;
        }

        return round($percobaan->avg('nilai'), 2);
    }

    /**
     * Get rata-rata nilai tugas
     */
    public function getRataRataNilaiTugasAttribute()
    {
        $pengumpulan = $this->pengumpulanTugas()
            ->where('status', 'dinilai')
            ->whereNotNull('nilai')
            ->get();

        if ($pengumpulan->isEmpty()) {
            return 0;
        }

        return round($pengumpulan->avg('nilai'), 2);
    }

    // ========================================
    // HELPER METHODS - GAMIFIKASI
    // ========================================

    /**
     * Tambah poin ke siswa
     * 
     * @param int $jumlah
     * @param string $sumber (materi_selesai, tugas_submit, kuis_selesai, etc)
     * @param int|null $referensiId (ID dari materi/tugas/kuis)
     * @param string|null $keterangan
     * @return TransaksiPoin
     */
    public function tambahPoin($jumlah, $sumber, $referensiId = null, $keterangan = null)
    {
        return $this->transaksiPoin()->create([
            'jumlah' => $jumlah,
            'tipe' => 'earned',
            'sumber' => $sumber,
            'referensi_id' => $referensiId,
            'keterangan' => $keterangan,
        ]);
    }

    /**
     * Kurangi poin siswa
     * 
     * @param int $jumlah
     * @param string $sumber
     * @param string|null $keterangan
     * @return TransaksiPoin|null
     */
    public function kurangiPoin($jumlah, $sumber, $keterangan = null)
    {
        // Pastikan poin tidak minus
        if ($this->total_poin < $jumlah) {
            return null;
        }

        return $this->transaksiPoin()->create([
            'jumlah' => -$jumlah,
            'tipe' => 'spent',
            'sumber' => $sumber,
            'keterangan' => $keterangan,
        ]);
    }

    /**
     * Berikan lencana ke siswa
     * 
     * @param int $lencanaId
     * @return bool
     */
    public function berikLencana($lencanaId)
    {
        // Cek apakah sudah punya lencana ini
        if ($this->lencana()->where('lencana_id', $lencanaId)->exists()) {
            return false;
        }

        // Attach lencana
        $this->lencana()->attach($lencanaId);

        // Berikan poin reward dari lencana
        $lencana = Lencana::find($lencanaId);
        if ($lencana && $lencana->poin_reward > 0) {
            $this->tambahPoin(
                $lencana->poin_reward,
                'lencana',
                $lencanaId,
                "Mendapat lencana: {$lencana->nama}"
            );
        }

        return true;
    }

    /**
     * Cek apakah punya lencana tertentu
     * 
     * @param int $lencanaId
     * @return bool
     */
    public function punyaLencana($lencanaId)
    {
        return $this->lencana()->where('lencana_id', $lencanaId)->exists();
    }

    /**
     * Cek & berikan lencana otomatis berdasarkan aktivitas
     */
    public function cekLencanaOtomatis()
    {
        $lencanaList = Lencana::where('is_active', true)->get();

        foreach ($lencanaList as $lencana) {
            // Skip jika sudah punya
            if ($this->punyaLencana($lencana->id)) {
                continue;
            }

            $qualified = false;

            switch ($lencana->syarat_type) {
                case 'materi_selesai':
                    $count = $this->progressMateri()->where('is_selesai', true)->count();
                    $qualified = $count >= $lencana->syarat_jumlah;
                    break;

                case 'tugas_submit':
                    $count = $this->pengumpulanTugas()->count();
                    $qualified = $count >= $lencana->syarat_jumlah;
                    break;

                case 'kuis_selesai':
                    $count = $this->percobaanKuis()->where('status', 'selesai')->count();
                    $qualified = $count >= $lencana->syarat_jumlah;
                    break;

                case 'total_poin':
                    $qualified = $this->total_poin >= $lencana->syarat_jumlah;
                    break;
            }

            if ($qualified) {
                $this->berikLencana($lencana->id);
            }
        }
    }

    // ========================================
    // SCOPES
    // ========================================

    /**
     * Scope siswa only
     */
    public function scopeSiswa($query)
    {
        return $query->where('role', 'siswa');
    }

    /**
     * Scope guru only
     */
    public function scopeGuru($query)
    {
        return $query->where('role', 'guru');
    }

    /**
     * Scope admin only
     */
    public function scopeAdmin($query)
    {
        return $query->where('role', 'admin');
    }

    /**
     * Scope active users
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    /**
     * Scope leaderboard (ordered by total poin)
     */
 public function scopeLeaderboard($query)
{
    return $query->siswa()
        ->active()
        ->select([
            'users.id',
            'users.name',
            'users.email',
            'users.created_at',
            \DB::raw('COALESCE(SUM(transaksi_poin.jumlah), 0) as total_poin'),
            \DB::raw('(SELECT COUNT(*) FROM lencana_siswa WHERE lencana_siswa.siswa_id = users.id) as lencana_count')
        ])
        ->leftJoin('transaksi_poin', 'users.id', '=', 'transaksi_poin.siswa_id')
        ->groupBy('users.id', 'users.name', 'users.email', 'users.created_at')
        ->orderByDesc('total_poin');
}
}
