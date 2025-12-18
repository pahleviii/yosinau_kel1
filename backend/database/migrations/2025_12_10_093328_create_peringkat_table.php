<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreatePeringkatTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('peringkat', function (Blueprint $table) {
            $table->id('peringkatID');
            $table->unsignedBigInteger('user_id'); // Assuming a relation to users (e.g., the user being ranked)
            $table->integer('nilai'); // Score or rank value
            $table->integer('peringkat'); // Rank (position)
            $table->timestamps();

            // Add foreign key constraint if user_id refers to users table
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
        Schema::dropIfExists('peringkat');
    }
}
