<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Models\SuratType;
use App\Models\SuratRequest;

// info user (sudah punya)
Route::get('/me', fn() => auth()->user())->middleware('auth:sanctum');

// ----- PUBLIC (untuk form) -----
Route::get('/surat-types', function () {
    return SuratType::where('is_active', true)->orderBy('name')->get();
});

// ----- MAHASISWA -----
Route::middleware(['auth:sanctum','role:mahasiswa'])->group(function () {
    Route::get('/m/surat', function (Request $r) {
        return SuratRequest::with('type')
            ->where('user_id', $r->user()->id)
            ->latest()->get();
    });

    Route::post('/m/surat', function (Request $r) {
        $r->validate([
            'surat_type_id' => ['required','exists:surat_types,id'],
            'data' => ['array'],
        ]);
        $req = SuratRequest::create([
            'user_id' => $r->user()->id,
            'surat_type_id' => $r->surat_type_id,
            'data' => $r->input('data', []),
            'status' => 'diajukan',
        ]);
        return $req->load('type');
    });
});

// ----- ADMIN -----
Route::middleware(['auth:sanctum','role:admin'])->group(function () {
    Route::get('/a/surat', function () {
        return SuratRequest::with(['type','user'])->latest()->paginate(20);
    });

    Route::patch('/a/surat/{id}', function (Request $r, $id) {
        $r->validate([
            'status' => ['required','in:ditolak_admin,disetujui_admin,ditolak_kasubag,disetujui_kasubag,ditolak_kaprodi,disetujui_kaprodi'],
            'catatan' => ['nullable','string'],
            'no_surat' => ['nullable','string'],
        ]);
        $req = SuratRequest::findOrFail($id);
        $req->status = $r->status;
        $req->catatan = $r->catatan;
        if ($r->status === 'disetujui_admin') $req->verified_by_admin_at = now();
        if ($r->status === 'disetujui_kasubag') $req->approved_by_kasubag_at = now();
        if ($r->status === 'disetujui_kaprodi') $req->approved_by_kaprodi_at = now();
        if ($r->no_surat) $req->no_surat = $r->no_surat;
        $req->save();

        return $req->load(['type','user']);
    });
});
