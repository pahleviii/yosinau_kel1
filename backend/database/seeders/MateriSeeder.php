<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Materi;

class MateriSeeder extends Seeder
{
    public function run(): void
    {
        $materiData = [
            [
                'judul' => 'Mengenal Huruf Vokal',
                'deskripsi' => 'Belajar mengenal huruf vokal A, I, U, E, O dengan cara yang menyenangkan',
                'konten_teks' => '<h2>Huruf Vokal</h2><p>Huruf vokal adalah huruf yang bunyinya tidak terhalang oleh lidah, gigi, atau bibir. Ada 5 huruf vokal dalam Bahasa Indonesia: <strong>A, I, U, E, O</strong>.</p><p>Mari kita pelajari satu per satu!</p>',
                'konten_gambar' => 'materi/huruf-vokal.png',
                'urutan' => 1,
                'is_published' => true,
            ],
            [
                'judul' => 'Kata Benda di Sekitar Kita',
                'deskripsi' => 'Mengenal berbagai kata benda yang ada di sekitar kita sehari-hari',
                'konten_teks' => '<h2>Kata Benda</h2><p>Kata benda adalah kata yang menyatakan nama orang, hewan, tempat, atau benda.</p><p><strong>Contoh:</strong></p><ul><li>Meja</li><li>Kursi</li><li>Buku</li><li>Pensil</li></ul>',
                'konten_gambar' => 'materi/kata-benda.png',
                'konten_video' => 'https://youtube.com/watch?v=example',
                'urutan' => 2,
                'is_published' => true,
            ],
            [
                'judul' => 'Membaca Cerita Pendek',
                'deskripsi' => 'Belajar membaca dan memahami cerita pendek sederhana',
                'konten_teks' => '<h2>Kucing dan Anjing</h2><p>Di sebuah rumah, tinggal seekor kucing bernama Mimi dan seekor anjing bernama Budi. Mereka adalah sahabat baik.</p><p>Suatu hari, Mimi kehilangan bola kesayangannya. Budi membantu mencari bola Mimi. Akhirnya mereka menemukan bola di bawah meja.</p><p>Mimi sangat senang dan berterima kasih kepada Budi.</p>',
                'konten_audio' => 'materi/cerita-kucing-anjing.mp3',
                'urutan' => 3,
                'is_published' => true,
            ],
            [
                'judul' => 'Menulis Kalimat Sederhana',
                'deskripsi' => 'Belajar menyusun kalimat sederhana yang benar',
                'konten_teks' => '<h2>Kalimat Sederhana</h2><p>Kalimat yang baik terdiri dari Subjek dan Predikat.</p><p><strong>Contoh:</strong></p><ul><li>Ani (subjek) membaca (predikat) buku.</li><li>Ayah (subjek) pergi (predikat) ke kantor.</li></ul>',
                'urutan' => 4,
                'is_published' => true,
            ],
            [
                'judul' => 'Tanda Baca',
                'deskripsi' => 'Mengenal berbagai tanda baca dan cara penggunaannya',
                'konten_teks' => '<h2>Tanda Baca Penting</h2><p>1. <strong>Titik (.)</strong> - digunakan di akhir kalimat</p><p>2. <strong>Koma (,)</strong> - untuk jeda dalam kalimat</p><p>3. <strong>Tanda tanya (?)</strong> - untuk kalimat tanya</p><p>4. <strong>Tanda seru (!)</strong> - untuk kalimat perintah atau seruan</p>',
                'konten_gambar' => 'materi/tanda-baca.png',
                'urutan' => 5,
                'is_published' => true,
            ],
        ];

        foreach ($materiData as $data) {
            Materi::create(array_merge($data, [
                'dibuat_oleh' => 2, // Guru Siti
            ]));
        }
    }
}
