<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Lencana;
use Illuminate\Support\Facades\DB;

class LencanaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Disable foreign key checks
        DB::statement('SET FOREIGN_KEY_CHECKS=0;');
        
        // Truncate table
        DB::table('lencana')->truncate();
        
        // Enable foreign key checks
        DB::statement('SET FOREIGN_KEY_CHECKS=1;');

        $lencana = [
            // ========== LENCANA MATERI ==========
            [
                'nama' => 'Pembelajar Pemula',
                'deskripsi' => 'Menyelesaikan 5 materi pertama',
                'icon' => '📚',
                'syarat_type' => 'materi_selesai',
                'syarat_jumlah' => 5,
                'poin_reward' => 50,
                'is_active' => true,
            ],
            [
                'nama' => 'Pembelajar Aktif',
                'deskripsi' => 'Menyelesaikan 10 materi',
                'icon' => '📖',
                'syarat_type' => 'materi_selesai',
                'syarat_jumlah' => 10,
                'poin_reward' => 100,
                'is_active' => true,
            ],
            [
                'nama' => 'Master Pembelajar',
                'deskripsi' => 'Menyelesaikan 25 materi',
                'icon' => '🎓',
                'syarat_type' => 'materi_selesai',
                'syarat_jumlah' => 25,
                'poin_reward' => 250,
                'is_active' => true,
            ],
            [
                'nama' => 'Guru Sejati',
                'deskripsi' => 'Menyelesaikan 50 materi',
                'icon' => '👨‍🎓',
                'syarat_type' => 'materi_selesai',
                'syarat_jumlah' => 50,
                'poin_reward' => 500,
                'is_active' => true,
            ],

            // ========== LENCANA TUGAS ==========
            [
                'nama' => 'Siswa Rajin',
                'deskripsi' => 'Mengumpulkan 5 tugas',
                'icon' => '📝',
                'syarat_type' => 'tugas_submit',
                'syarat_jumlah' => 5,
                'poin_reward' => 50,
                'is_active' => true,
            ],
            [
                'nama' => 'Siswa Disiplin',
                'deskripsi' => 'Mengumpulkan 10 tugas tepat waktu',
                'icon' => '⏰',
                'syarat_type' => 'tugas_submit',
                'syarat_jumlah' => 10,
                'poin_reward' => 100,
                'is_active' => true,
            ],
            [
                'nama' => 'Pekerja Keras',
                'deskripsi' => 'Mengumpulkan 25 tugas',
                'icon' => '💪',
                'syarat_type' => 'tugas_submit',
                'syarat_jumlah' => 25,
                'poin_reward' => 250,
                'is_active' => true,
            ],
            [
                'nama' => 'Dedikasi Tinggi',
                'deskripsi' => 'Mengumpulkan 50 tugas',
                'icon' => '🏆',
                'syarat_type' => 'tugas_submit',
                'syarat_jumlah' => 50,
                'poin_reward' => 500,
                'is_active' => true,
            ],

            // ========== LENCANA KUIS ==========
            [
                'nama' => 'Penguji Pemula',
                'deskripsi' => 'Menyelesaikan 5 kuis',
                'icon' => '✏️',
                'syarat_type' => 'kuis_selesai',
                'syarat_jumlah' => 5,
                'poin_reward' => 50,
                'is_active' => true,
            ],
            [
                'nama' => 'Master Kuis',
                'deskripsi' => 'Menyelesaikan 10 kuis',
                'icon' => '🎯',
                'syarat_type' => 'kuis_selesai',
                'syarat_jumlah' => 10,
                'poin_reward' => 100,
                'is_active' => true,
            ],
            [
                'nama' => 'Juara Kuis',
                'deskripsi' => 'Menyelesaikan 25 kuis',
                'icon' => '🥇',
                'syarat_type' => 'kuis_selesai',
                'syarat_jumlah' => 25,
                'poin_reward' => 250,
                'is_active' => true,
            ],
            [
                'nama' => 'Legenda Kuis',
                'deskripsi' => 'Menyelesaikan 50 kuis',
                'icon' => '👑',
                'syarat_type' => 'kuis_selesai',
                'syarat_jumlah' => 50,
                'poin_reward' => 500,
                'is_active' => true,
            ],

            // ========== LENCANA TOTAL POIN ==========
            [
                'nama' => 'Pengumpul Poin',
                'deskripsi' => 'Mengumpulkan 100 poin',
                'icon' => '💎',
                'syarat_type' => 'total_poin',
                'syarat_jumlah' => 100,
                'poin_reward' => 20,
                'is_active' => true,
            ],
            [
                'nama' => 'Pemburu Poin',
                'deskripsi' => 'Mengumpulkan 500 poin',
                'icon' => '💰',
                'syarat_type' => 'total_poin',
                'syarat_jumlah' => 500,
                'poin_reward' => 50,
                'is_active' => true,
            ],
            [
                'nama' => 'Raja Poin',
                'deskripsi' => 'Mengumpulkan 1000 poin',
                'icon' => '🤴',
                'syarat_type' => 'total_poin',
                'syarat_jumlah' => 1000,
                'poin_reward' => 100,
                'is_active' => true,
            ],
            [
                'nama' => 'Kaisar Poin',
                'deskripsi' => 'Mengumpulkan 2000 poin',
                'icon' => '⚜️',
                'syarat_type' => 'total_poin',
                'syarat_jumlah' => 2000,
                'poin_reward' => 200,
                'is_active' => true,
            ],
            [
                'nama' => 'Dewa Poin',
                'deskripsi' => 'Mengumpulkan 5000 poin',
                'icon' => '🌟',
                'syarat_type' => 'total_poin',
                'syarat_jumlah' => 5000,
                'poin_reward' => 500,
                'is_active' => true,
            ],
        ];

        foreach ($lencana as $item) {
            Lencana::create($item);
        }

        $this->command->info('✅ Lencana seeded successfully!');
    }
}
