<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('surat_types', function (Blueprint $table) {
            $table->id();
            $table->string('code')->unique();          // SKA, CUTI, BEASISWA, dll
            $table->string('name');                    // Nama jenis surat
            $table->json('fields')->nullable();        // Skema field dinamis (json)
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }
    public function down(): void {
        Schema::dropIfExists('surat_types');
    }
};
