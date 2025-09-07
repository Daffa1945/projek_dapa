<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('surat_requests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('surat_type_id')->constrained('surat_types')->cascadeOnDelete();

            $table->json('data')->nullable();     // jawaban form dinamis
            $table->enum('status', [
                'diajukan',          // dibuat mahasiswa
                'ditolak_admin',
                'disetujui_admin',
                'ditolak_kasubag',
                'disetujui_kasubag',
                'ditolak_kaprodi',
                'disetujui_kaprodi', // akhir: siap cetak
            ])->default('diajukan');

            $table->string('no_surat')->nullable();
            $table->text('catatan')->nullable();

            // jejak (opsional sederhana)
            $table->timestamp('verified_by_admin_at')->nullable();
            $table->timestamp('approved_by_kasubag_at')->nullable();
            $table->timestamp('approved_by_kaprodi_at')->nullable();

            $table->timestamps();
        });
    }
    public function down(): void {
        Schema::dropIfExists('surat_requests');
    }
};
