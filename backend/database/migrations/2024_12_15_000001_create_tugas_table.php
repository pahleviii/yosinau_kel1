<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('tugas', function (Blueprint $table) {
            $table->id();
            $table->string('judul');
            $table->text('deskripsi');
            
            // Foreign key ke materi (optional)
            $table->foreignId('materi_id')->nullable()->constrained('materi')->onDelete('set null');
            
            // Foreign key ke user (pembuat tugas)
            $table->foreignId('dibuat_oleh')->constrained('users')->onDelete('cascade');
            
            // File tugas (instruksi/template dari guru)
            $table->string('file_tugas')->nullable();
            
            // Deadline
            $table->dateTime('deadline')->nullable();
            
            // Poin maksimal
            $table->integer('poin_maksimal')->default(100);
            
            // Status publikasi
            $table->boolean('is_published')->default(false);
            
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down()
    {
        Schema::dropIfExists('tugas');
    }
};
