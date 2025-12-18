<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('transaksi_poin', function (Blueprint $table) {
            $table->id();
            $table->foreignId('siswa_id')->constrained('users')->onDelete('cascade');
            $table->integer('jumlah'); // Bisa positif (earned) atau negatif (spent)
            $table->enum('tipe', ['earned', 'spent'])->default('earned');
            $table->string('sumber'); // materi_selesai, tugas_submit, kuis_selesai, lencana, etc
            $table->unsignedBigInteger('referensi_id')->nullable(); // ID dari materi/tugas/kuis
            $table->text('keterangan')->nullable();
            $table->timestamps();

            // Index
            $table->index('siswa_id');
            $table->index('tipe');
            $table->index('sumber');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('transaksi_poin');
    }
};
