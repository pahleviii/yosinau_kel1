<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('pasangan_soal', function (Blueprint $table) {
            $table->id();
            $table->foreignId('soal_kuis_id')->constrained('soal_kuis')->onDelete('cascade');
            $table->text('item_kiri'); // A1, A2, A3...
            $table->text('item_kanan'); // B1, B2, B3...
            $table->integer('urutan')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pasangan_soal');
    }
};
