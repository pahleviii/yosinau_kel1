<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Artikel;

class ArtikelSeeder extends Seeder
{
    public function run(): void
    {
        $artikelData = [
            [
                'judul' => 'Tips Belajar Bahasa Indonesia yang Menyenangkan',
                'ringkasan' => 'Cara asyik belajar Bahasa Indonesia untuk anak SD',
                'isi' => '<p>Halo teman-teman! Belajar Bahasa Indonesia itu mudah dan menyenangkan lho. Yuk ikuti tips berikut:</p><h3>1. Membaca Buku Cerita</h3><p>Bacalah buku cerita yang kamu suka setiap hari. Buku cerita membantu kita mengenal kata-kata baru.</p><h3>2. Bermain Tebak Kata</h3><p>Main tebak kata bersama teman atau keluarga. Ini cara yang seru untuk belajar!</p><h3>3. Menonton Film Kartun</h3><p>Tonton film kartun Bahasa Indonesia. Kamu bisa belajar sambil bersenang-senang!</p>',
                'gambar_sampul' => 'artikel/tips-belajar.jpg',
                'is_published' => true,
                'jumlah_view' => 45,
            ],
            [
                'judul' => 'Manfaat Membaca Buku Sejak Dini',
                'ringkasan' => 'Mengapa membaca itu penting untuk anak-anak?',
                'isi' => '<p>Membaca buku sejak kecil memiliki banyak manfaat untuk kita:</p><ul><li><strong>Menambah kosakata</strong> - Kita bisa tahu banyak kata baru</li><li><strong>Melatih imajinasi</strong> - Kita bisa membayangkan cerita dalam buku</li><li><strong>Meningkatkan konsentrasi</strong> - Kita belajar fokus saat membaca</li><li><strong>Menambah pengetahuan</strong> - Kita tahu banyak hal dari buku</li></ul><p>Jadi, ayo rajin membaca ya!</p>',
                'gambar_sampul' => 'artikel/manfaat-membaca.jpg',
                'is_published' => true,
                'jumlah_view' => 67,
            ],
            [
                'judul' => 'Mengenal Pantun dan Cara Membuatnya',
                'ringkasan' => 'Belajar membuat pantun sederhana yang lucu',
                'isi' => '<p>Pantun adalah puisi lama yang terdiri dari 4 baris. Baris 1 dan 2 adalah sampiran, baris 3 dan 4 adalah isi.</p><h3>Contoh Pantun:</h3><p><em>Pergi ke pasar membeli duku<br>Jangan lupa beli mangga<br>Mari belajar jangan jemu<br>Supaya jadi anak cerdas</em></p><h3>Ciri-ciri Pantun:</h3><ul><li>Terdiri dari 4 baris</li><li>Setiap baris 8-12 suku kata</li><li>Bersajak a-b-a-b</li><li>Baris 1-2 sampiran, baris 3-4 isi</li></ul>',
                'gambar_sampul' => 'artikel/pantun.jpg',
                'is_published' => true,
                'jumlah_view' => 32,
            ],
        ];

        foreach ($artikelData as $data) {
            Artikel::create(array_merge($data, [
                'dibuat_oleh' => 2, // Guru Siti
            ]));
        }
    }
}
