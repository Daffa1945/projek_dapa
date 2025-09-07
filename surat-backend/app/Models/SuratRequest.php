<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SuratRequest extends Model
{
    protected $fillable = [
        'user_id','surat_type_id','data','status','no_surat','catatan',
        'verified_by_admin_at','approved_by_kasubag_at','approved_by_kaprodi_at'
    ];
    protected $casts = [
        'data' => 'array',
        'verified_by_admin_at' => 'datetime',
        'approved_by_kasubag_at' => 'datetime',
        'approved_by_kaprodi_at' => 'datetime',
    ];

    public function type() {
        return $this->belongsTo(SuratType::class,'surat_type_id');
    }
    public function user() {
        return $this->belongsTo(User::class);
    }
}
