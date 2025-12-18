<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('papan_peringkat', function (Blueprint $table) {
            $table->id();
            $table->foreignId('siswa_id')->constrained('users')->onDelete('cascade');
            $table->integer('total_poin')->default(0);
            $table->integer('jumlah_kuis_selesai')->default(0);
            $table->integer('jumlah_tugas_selesai')->default(0);
            $table->integer('jumlah_materi_selesai')->default(0);
            $table->integer('ranking')->nullable();
            $table->timestamps();
            
            $table->unique('siswa_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('papan_peringkat');
    }
};
