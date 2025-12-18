<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('percobaan_kuis', function (Blueprint $table) {
            $table->id();
            
            // Foreign key ke kuis
            $table->foreignId('kuis_id')->constrained('kuis')->onDelete('cascade');
            
            // Foreign key ke user (siswa)
            $table->foreignId('siswa_id')->constrained('users')->onDelete('cascade');
            
            // Waktu pengerjaan
            $table->dateTime('waktu_mulai');
            $table->dateTime('waktu_selesai')->nullable();
            
            // Nilai (0-100)
            $table->integer('nilai')->nullable();
            
            // Status: sedang_dikerjakan, selesai
            $table->enum('status', ['sedang_dikerjakan', 'selesai'])->default('sedang_dikerjakan');
            
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('percobaan_kuis');
    }
};
