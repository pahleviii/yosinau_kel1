<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\PercobaanKuis;
use App\Models\JawabanSiswa;
use App\Models\ProgressMateri;
use App\Models\TransaksiPoin;
use App\Models\PapanPeringkat;
use App\Models\LencanaSiswa;
use App\Models\User;
use Carbon\Carbon;

class ProgressSeeder extends Seeder
{
    public function run(): void
    {
        $siswaIds = User::where('role', 'siswa')->pluck('id');

        // Progress Materi untuk beberapa siswa
        foreach ($siswaIds->take(5) as $siswaId) {
            // Siswa menyelesaikan materi 1
            ProgressMateri::create([
                'siswa_id' => $siswaId,
                'materi_id' => 1,
                'is_selesai' => true,
                'durasi_belajar_detik' => rand(300, 1800),
                'terakhir_diakses' => Carbon::now()->subDays(rand(1, 7)),
            ]);

            // Transaksi poin untuk menyelesaikan materi
            TransaksiPoin::create([
                'siswa_id' => $siswaId,
                'tipe' => 'materi',
                'jumlah_poin' => 5,
                'keterangan' => 'Menyelesaikan materi: Mengenal Huruf Vokal',
                'referensi_id' => 1,
                'referensi_tipe' => 'materi',
            ]);
        }

        // Percobaan Kuis untuk siswa pertama
        $siswa1 = $siswaIds->first();
        
        // Percobaan Kuis 1
        $percobaan1 = PercobaanKuis::create([
            'kuis_id' => 1,
            'siswa_id' => $siswa1,
            'status' => 'selesai',
            'skor' => 100,
            'jumlah_benar' => 2,
            'jumlah_salah' => 0,
            'waktu_mulai' => Carbon::now()->subHours(2),
            'waktu_selesai' => Carbon::now()->subHours(2)->addMinutes(5),
            'percobaan_ke' => 1,
        ]);

        // Transaksi poin dari kuis
        TransaksiPoin::create([
            'siswa_id' => $siswa1,
            'tipe' => 'kuis',
            'jumlah_poin' => 10,
            'keterangan' => 'Menyelesaikan kuis: Kuis Huruf Vokal',
            'referensi_id' => 1,
            'referensi_tipe' => 'kuis',
        ]);

        // Update total poin siswa
        User::find($siswa1)->update([
            'total_poin' => 15 // 5 dari materi + 10 dari kuis
        ]);

        // Papan Peringkat untuk semua siswa
        foreach ($siswaIds as $siswaId) {
            $user = User::find($siswaId);
            PapanPeringkat::create([
                'siswa_id' => $siswaId,
                'total_poin' => $user->total_poin,
                'jumlah_kuis_selesai' => $siswaId == $siswa1 ? 1 : 0,
                'jumlah_tugas_selesai' => 0,
                'jumlah_materi_selesai' => in_array($siswaId, $siswaIds->take(5)->toArray()) ? 1 : 0,
            ]);
        }

        // Update ranking
        $ranked = PapanPeringkat::orderBy('total_poin', 'desc')->get();
        foreach ($ranked as $index => $peringkat) {
            $peringkat->update(['ranking' => $index + 1]);
        }

        // Berikan badge untuk siswa berprestasi
        if ($siswa1) {
            LencanaSiswa::create([
                'siswa_id' => $siswa1,
                'lencana_id' => 1, // Badge Siswa Rajin
                'diperoleh_pada' => Carbon::now(),
            ]);
        }
    }
}
