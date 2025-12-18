<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Tugas;
use Carbon\Carbon;

class TugasSeeder extends Seeder
{
    public function run(): void
    {
        Tugas::create([
            'judul' => 'Menulis Cerita Pendek',
            'deskripsi' => 'Buatlah sebuah cerita pendek tentang kegiatan di sekolah. Cerita minimal 5 kalimat. Gunakan huruf kapital dan tanda baca yang benar!',
            'materi_id' => 3,
            'dibuat_oleh' => 2,
            'deadline' => Carbon::now()->addDays(7),
            'poin_reward' => 25,
            'is_published' => true,
        ]);

        Tugas::create([
            'judul' => 'Membuat Pantun',
            'deskripsi' => 'Buatlah 3 pantun dengan tema bebas. Perhatikan sajak a-b-a-b dan jumlah suku kata setiap baris!',
            'materi_id' => null,
            'dibuat_oleh' => 3,
            'deadline' => Carbon::now()->addDays(5),
            'poin_reward' => 30,
            'is_published' => true,
        ]);
    }
}
