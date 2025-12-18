<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('pengumpulan_tugas', function (Blueprint $table) {
            $table->id();
            
            // Foreign key ke tugas
            $table->foreignId('tugas_id')->constrained('tugas')->onDelete('cascade');
            
            // Foreign key ke user (siswa)
            $table->foreignId('siswa_id')->constrained('users')->onDelete('cascade');
            
            // File jawaban siswa
            $table->string('file_jawaban')->nullable();
            
            // Catatan dari siswa
            $table->text('catatan_siswa')->nullable();
            
            // Waktu pengumpulan
            $table->dateTime('waktu_pengumpulan');
            
            // Penilaian dari guru
            $table->integer('nilai')->nullable();
            $table->text('feedback_guru')->nullable();
            
            // Status: dikumpulkan, dinilai, terlambat
            $table->enum('status', ['dikumpulkan', 'dinilai', 'terlambat'])->default('dikumpulkan');
            
            $table->timestamps();
            
            // Unique constraint: satu siswa hanya bisa submit satu kali per tugas
            $table->unique(['tugas_id', 'siswa_id']);
        });
    }

    public function down()
    {
        Schema::dropIfExists('pengumpulan_tugas');
    }
};
