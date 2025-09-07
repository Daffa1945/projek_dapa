<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SuratType extends Model
{
    protected $fillable = ['code','name','fields','is_active'];
    protected $casts = [
        'fields' => 'array',
        'is_active' => 'boolean',
    ];

    public function requests() {
        return $this->hasMany(SuratRequest::class);
    }
}
