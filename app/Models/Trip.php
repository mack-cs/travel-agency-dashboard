<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Trip extends Model
{
    protected $fillable = ['trip_detail','image_urls','payment_link','user_id'];

    public function user():BelongsTo {
        return $this->belongsTo(User::class);
    }

    protected $casts = [
        'trip_detail' => 'array',
        'image_urls' => 'array'
    ];
}
