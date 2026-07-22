<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Payment extends Model
{
    use HasFactory;

    protected $fillable = [
        'student_id',
        'amount',
        'fee_type', // 'tuition', 'exam', 'library', 'transport', 'other'
        'status', // 'paid', 'pending', 'failed'
        'payment_method', // 'stripe', 'paystack', 'flutterwave', 'cash'
        'transaction_id',
        'invoice_no',
        'due_date',
        'paid_at',
    ];

    protected $casts = [
        'due_date' => 'date',
        'paid_at' => 'datetime',
        'amount' => 'float',
    ];

    public function student()
    {
        return $this->belongsTo(Student::class);
    }
}
