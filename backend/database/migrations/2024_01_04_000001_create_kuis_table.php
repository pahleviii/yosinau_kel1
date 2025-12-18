<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('kuis', function (Blueprint $table) {
            $table->id();
            $table->string('judul');
            $table->text('deskripsi')->nullable();
            $table->foreignId('materi_id')->nullable()->constrained('materi')->onDelete('set null');
            $table->foreignId('dibuat_oleh')->constrained('users')->onDelete('cascade');
            $table->integer('durasi_menit')->nullable();
            $table->integer('batas_percobaan')->default(3);
            $table->integer('nilai_minimum')->default(70);
            $table->dateTime('tanggal_mulai')->nullable();
            $table->dateTime('tanggal_selesai')->nullable();
            $table->boolean('is_published')->default(false);
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down()
    {
        Schema::dropIfExists('kuis');
    }
};
