<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Teacher extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'employee_no',
        'designation',
        'qualification',
        'joining_date',
        'specialization',
        'status', // 'active', 'on_leave', 'inactive'
    ];

    protected $casts = [
        'joining_date' => 'date',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function schoolClasses()
    {
        return $this->hasMany(SchoolClass::class, 'teacher_id', 'user_id');
    }

    public function subjects()
    {
        return $this->hasMany(Subject::class, 'teacher_id', 'user_id');
    }
}
