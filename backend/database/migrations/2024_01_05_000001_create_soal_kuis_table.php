<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('soal_kuis', function (Blueprint $table) {
            $table->id();
            $table->foreignId('kuis_id')->constrained('kuis')->onDelete('cascade');
            $table->text('pertanyaan');
            $table->enum('tipe_soal', ['pilihan_ganda', 'essay', 'benar_salah', 'menjodohkan']);
            $table->integer('poin')->default(10);
            $table->integer('urutan')->default(1);
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('soal_kuis');
    }
};
