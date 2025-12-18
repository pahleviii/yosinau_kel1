<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Disable foreign key checks
        DB::statement('SET FOREIGN_KEY_CHECKS=0;');
        
        // Truncate table
        DB::table('users')->truncate();
        
        // Enable foreign key checks
        DB::statement('SET FOREIGN_KEY_CHECKS=1;');

        // Admin
        User::create([
            'name' => 'Admin Yosinau',
            'email' => 'admin@yosinau.com',
            'password' => Hash::make('password123'),
            'role' => 'admin',
            'is_active' => true,
        ]);

        // Guru 1
        User::create([
            'name' => 'Guru Matematika',
            'email' => 'guru.matematika@yosinau.com',
            'password' => Hash::make('password123'),
            'role' => 'guru',
            'is_active' => true,
        ]);

        // Guru 2
        User::create([
            'name' => 'Guru Fisika',
            'email' => 'guru.fisika@yosinau.com',
            'password' => Hash::make('password123'),
            'role' => 'guru',
            'is_active' => true,
        ]);

        // Siswa 1
        User::create([
            'name' => 'Budi Santoso',
            'email' => 'budi.siswa@yosinau.com',
            'password' => Hash::make('password123'),
            'role' => 'siswa',
            'is_active' => true,
        ]);

        // Siswa 2
        User::create([
            'name' => 'Ani Rahmawati',
            'email' => 'ani.siswa@yosinau.com',
            'password' => Hash::make('password123'),
            'role' => 'siswa',
            'is_active' => true,
        ]);

        // Siswa 3
        User::create([
            'name' => 'Chandra Wijaya',
            'email' => 'chandra.siswa@yosinau.com',
            'password' => Hash::make('password123'),
            'role' => 'siswa',
            'is_active' => true,
        ]);

        // Siswa 4
        User::create([
            'name' => 'Dewi Kusuma',
            'email' => 'dewi.siswa@yosinau.com',
            'password' => Hash::make('password123'),
            'role' => 'siswa',
            'is_active' => true,
        ]);

        // Siswa 5
        User::create([
            'name' => 'Eko Prasetyo',
            'email' => 'eko.siswa@yosinau.com',
            'password' => Hash::make('password123'),
            'role' => 'siswa',
            'is_active' => true,
        ]);

        $this->command->info('✅ Users seeded successfully!');
        $this->command->info('📧 Login credentials:');
        $this->command->info('   Admin: admin@yosinau.com / password123');
        $this->command->info('   Guru: guru.matematika@yosinau.com / password123');
        $this->command->info('   Siswa: budi.siswa@yosinau.com / password123');
    }
}
