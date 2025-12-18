<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('jawaban_siswa', function (Blueprint $table) {
            $table->id();
            
            // Foreign key ke percobaan kuis
            $table->foreignId('percobaan_kuis_id')->constrained('percobaan_kuis')->onDelete('cascade');
            
            // Foreign key ke soal kuis
            $table->foreignId('soal_kuis_id')->constrained('soal_kuis')->onDelete('cascade');
            
            // Jawaban siswa (berbagai tipe)
            $table->foreignId('jawaban_pilihan_id')->nullable()->constrained('pilihan_jawaban')->onDelete('set null');
            $table->text('jawaban_teks')->nullable(); // Untuk essay
            $table->json('jawaban_pasangan')->nullable(); // Untuk menjodohkan
            
            // Grading
            $table->boolean('is_benar')->nullable();
            $table->integer('poin_diperoleh')->default(0);
            
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('jawaban_siswa');
    }
};
