<?php

namespace App\Models;

use App\Enums\TripProgress;
use Illuminate\Database\Eloquent\BroadcastsEvents;
use function Laravel\Prompts\progress;


use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Trip extends Model
{
    use BroadcastsEvents;
    protected $fillable = ['trip_detail','image_urls','payment_link','user_id','progress','active', 'featured'];

    public function user():BelongsTo {
        return $this->belongsTo(User::class);
    }

    protected $casts = [
        'trip_detail' => 'array',
        'image_urls' => 'array',
        'progress' => TripProgress::class
    ];

    public function broadcastOn($event):array
    {
        return [$this];
    }
}
