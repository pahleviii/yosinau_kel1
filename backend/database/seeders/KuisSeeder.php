<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Kuis;
use App\Models\SoalKuis;
use App\Models\PilihanJawaban;
use App\Models\PasanganSoal;

class KuisSeeder extends Seeder
{
    public function run(): void
    {
        // Kuis 1: Pilihan Ganda - Huruf Vokal
        $kuis1 = Kuis::create([
            'judul' => 'Kuis Huruf Vokal',
            'deskripsi' => 'Latihan mengenal huruf vokal A, I, U, E, O',
            'materi_id' => 1,
            'dibuat_oleh' => 2,
            'dapat_diulang' => true,
            'poin_reward' => 10,
            'is_published' => true,
        ]);

        // Soal 1.1
        $soal1_1 = SoalKuis::create([
            'kuis_id' => $kuis1->id,
            'tipe_soal' => 'pilihan_ganda',
            'pertanyaan' => 'Manakah yang termasuk huruf vokal?',
            'urutan' => 1,
            'bobot_nilai' => 1,
        ]);

        PilihanJawaban::create(['soal_kuis_id' => $soal1_1->id, 'teks_pilihan' => 'A', 'is_benar' => true, 'urutan' => 1]);
        PilihanJawaban::create(['soal_kuis_id' => $soal1_1->id, 'teks_pilihan' => 'B', 'is_benar' => false, 'urutan' => 2]);
        PilihanJawaban::create(['soal_kuis_id' => $soal1_1->id, 'teks_pilihan' => 'C', 'is_benar' => false, 'urutan' => 3]);
        PilihanJawaban::create(['soal_kuis_id' => $soal1_1->id, 'teks_pilihan' => 'D', 'is_benar' => false, 'urutan' => 4]);

        // Soal 1.2
        $soal1_2 = SoalKuis::create([
            'kuis_id' => $kuis1->id,
            'tipe_soal' => 'pilihan_ganda',
            'pertanyaan' => 'Berapa jumlah huruf vokal dalam Bahasa Indonesia?',
            'urutan' => 2,
            'bobot_nilai' => 1,
        ]);

        PilihanJawaban::create(['soal_kuis_id' => $soal1_2->id, 'teks_pilihan' => '3', 'is_benar' => false, 'urutan' => 1]);
        PilihanJawaban::create(['soal_kuis_id' => $soal1_2->id, 'teks_pilihan' => '5', 'is_benar' => true, 'urutan' => 2]);
        PilihanJawaban::create(['soal_kuis_id' => $soal1_2->id, 'teks_pilihan' => '7', 'is_benar' => false, 'urutan' => 3]);
        PilihanJawaban::create(['soal_kuis_id' => $soal1_2->id, 'teks_pilihan' => '10', 'is_benar' => false, 'urutan' => 4]);

        // Kuis 2: Menjodohkan - Kata Benda
        $kuis2 = Kuis::create([
            'judul' => 'Kuis Mencocokkan Kata Benda',
            'deskripsi' => 'Cocokkan nama benda dengan gambarnya',
            'materi_id' => 2,
            'dibuat_oleh' => 2,
            'dapat_diulang' => true,
            'poin_reward' => 15,
            'is_published' => true,
        ]);

        // Soal 2.1
        $soal2_1 = SoalKuis::create([
            'kuis_id' => $kuis2->id,
            'tipe_soal' => 'menjodohkan',
            'pertanyaan' => 'Jodohkan nama benda dengan fungsinya!',
            'urutan' => 1,
            'bobot_nilai' => 2,
        ]);

        PasanganSoal::create(['soal_kuis_id' => $soal2_1->id, 'item_kiri' => 'Pensil', 'item_kanan' => 'Untuk menulis', 'urutan' => 1]);
        PasanganSoal::create(['soal_kuis_id' => $soal2_1->id, 'item_kiri' => 'Buku', 'item_kanan' => 'Untuk membaca', 'urutan' => 2]);
        PasanganSoal::create(['soal_kuis_id' => $soal2_1->id, 'item_kiri' => 'Tas', 'item_kanan' => 'Untuk membawa barang', 'urutan' => 3]);
        PasanganSoal::create(['soal_kuis_id' => $soal2_1->id, 'item_kiri' => 'Penghapus', 'item_kanan' => 'Untuk menghapus', 'urutan' => 4]);

        // Kuis 3: Isian Singkat - Membaca Cerita
        $kuis3 = Kuis::create([
            'judul' => 'Kuis Pemahaman Cerita',
            'deskripsi' => 'Jawab pertanyaan tentang cerita Kucing dan Anjing',
            'materi_id' => 3,
            'dibuat_oleh' => 3,
            'dapat_diulang' => true,
            'poin_reward' => 20,
            'is_published' => true,
        ]);

        // Soal 3.1
        SoalKuis::create([
            'kuis_id' => $kuis3->id,
            'tipe_soal' => 'isian_singkat',
            'pertanyaan' => 'Siapa nama kucing dalam cerita?',
            'jawaban_benar' => 'Mimi',
            'urutan' => 1,
            'bobot_nilai' => 1,
        ]);

        // Soal 3.2
        SoalKuis::create([
            'kuis_id' => $kuis3->id,
            'tipe_soal' => 'isian_singkat',
            'pertanyaan' => 'Siapa yang membantu Mimi mencari bola?',
            'jawaban_benar' => 'Budi',
            'urutan' => 2,
            'bobot_nilai' => 1,
        ]);

        // Soal 3.3
        SoalKuis::create([
            'kuis_id' => $kuis3->id,
            'tipe_soal' => 'isian_singkat',
            'pertanyaan' => 'Di mana bola Mimi ditemukan?',
            'jawaban_benar' => 'di bawah meja',
            'urutan' => 3,
            'bobot_nilai' => 1,
        ]);
    }
}
