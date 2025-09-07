<?php

namespace Database\Seeders;

use App\Models\SuratType;
use Illuminate\Database\Seeder;

class SuratTypeSeeder extends Seeder
{
    public function run(): void
    {
        // fields: skema input dinamis (label, name, type, required)
        $types = [
            [
                'code' => 'SKA',
                'name' => 'Surat Keterangan Aktif',
                'fields' => [
                    ['name'=>'nim','label'=>'NIM','type'=>'text','required'=>true],
                    ['name'=>'prodi','label'=>'Program Studi','type'=>'text','required'=>true],
                    ['name'=>'keperluan','label'=>'Keperluan','type'=>'textarea','required'=>true],
                ],
            ],
            [
                'code' => 'CUTI',
                'name' => 'Surat Cuti Kuliah',
                'fields' => [
                    ['name'=>'nim','label'=>'NIM','type'=>'text','required'=>true],
                    ['name'=>'semester','label'=>'Semester','type'=>'text','required'=>true],
                    ['name'=>'alasan','label'=>'Alasan','type'=>'textarea','required'=>true],
                ],
            ],
        ];

        foreach ($types as $t) {
            SuratType::updateOrCreate(['code'=>$t['code']], $t);
        }
    }
}
