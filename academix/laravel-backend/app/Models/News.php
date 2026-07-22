<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class News extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'summary',
        'content',
        'image_url',
        'author',
        'category', // 'academic', 'sports', 'announcement', 'event'
        'published_at',
    ];

    protected $casts = [
        'published_at' => 'datetime',
    ];
}
