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
        Schema::create('propriétés', function (Blueprint $table) {
            $table->id();
            $table->string('titre');
            $table->string('adresse');
            $table->integer('nbr_chambre');
            $table->integer('salles_de_bain');
            $table->integer('surfaces');
            $table->integer('prix');
            $table->enum('categories', ['Maison', 'Appartement', 'Chambre', 'Studio']);
            $table->string('photos');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('propriétés');
    }
};
