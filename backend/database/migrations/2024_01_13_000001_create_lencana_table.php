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
        Schema::create('lencana', function (Blueprint $table) {
            $table->id();
            $table->string('nama');
            $table->text('deskripsi');
            $table->string('icon')->nullable();
            
            // Syarat untuk mendapatkan lencana
            $table->string('syarat_type'); // materi_selesai, tugas_submit, kuis_selesai, total_poin
            $table->integer('syarat_jumlah'); // minimal berapa kali/poin
            
            // Reward
            $table->integer('poin_reward')->default(0);
            
            // Status
            $table->boolean('is_active')->default(true);
            
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('lencana');
    }
};
