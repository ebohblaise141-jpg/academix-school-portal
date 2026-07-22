<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Result extends Model
{
    use HasFactory;

    protected $fillable = [
        'student_id',
        'subject_id',
        'exam_type', // 'mid_term', 'final', 'test', 'assignment'
        'marks_obtained',
        'max_marks',
        'grade',
        'remarks',
        'semester',
        'academic_year',
        'date',
    ];

    protected $casts = [
        'date' => 'date',
        'marks_obtained' => 'float',
        'max_marks' => 'float',
    ];

    public function student()
    {
        return $this->belongsTo(Student::class);
    }

    public function subject()
    {
        return $this->belongsTo(Subject::class);
    }
}
