<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateLaporanTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('laporan', function (Blueprint $table) {
            $table->id('laporanID'); // Unique ID for laporan
            $table->unsignedBigInteger('user_id'); // Assuming a relationship to users (e.g., the user who created the report)
            $table->string('judul'); // Title of the report
            $table->text('konten'); // Content of the report
            $table->date('tanggal'); // Date of the report
            $table->timestamps();

            // Adding a foreign key constraint if there's a `users` table
            $table->foreign('user_id')->references('id')->on('users')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('laporan');
    }
}
