<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('progress_materi', function (Blueprint $table) {
            $table->id();
            $table->foreignId('siswa_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('materi_id')->constrained('materi')->onDelete('cascade');
            $table->boolean('is_selesai')->default(false);
            $table->integer('durasi_belajar_detik')->default(0); // tracking waktu
            $table->timestamp('terakhir_diakses')->nullable();
            $table->timestamps();
            
            $table->unique(['siswa_id', 'materi_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('progress_materi');
    }
};
