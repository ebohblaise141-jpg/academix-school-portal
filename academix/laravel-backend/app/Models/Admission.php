<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Admission extends Model
{
    use HasFactory;

    protected $fillable = [
        'application_no',
        'student_first_name',
        'student_last_name',
        'dob',
        'gender',
        'class_applied',
        'parent_name',
        'parent_email',
        'parent_phone',
        'address',
        'passport_photo',
        'birth_certificate',
        'previous_report_card',
        'status', // 'pending', 'reviewing', 'approved', 'rejected'
        'admin_remarks',
    ];

    protected $casts = [
        'dob' => 'date',
    ];
}
