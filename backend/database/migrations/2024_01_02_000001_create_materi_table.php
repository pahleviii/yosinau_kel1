<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('materi', function (Blueprint $table) {
            $table->id();
            $table->string('judul');
            $table->text('deskripsi');
            $table->longText('konten_teks')->nullable();
            $table->string('konten_gambar')->nullable();
            $table->string('konten_audio')->nullable();
            $table->string('konten_video')->nullable();
            $table->integer('urutan')->default(1);
            $table->foreignId('dibuat_oleh')->constrained('users')->onDelete('cascade');
            $table->boolean('is_published')->default(false);
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down()
    {
        Schema::dropIfExists('materi');
    }
};
