<?php

namespace App\Events;

use App\Http\Resources\TripResource;
use App\Http\Resources\V1\TripApiResource;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PresenceChannel;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;
use App\Models\Trip;

class TripUpdated implements ShouldBroadcast
{
    use  SerializesModels;

    /**
     * Create a new event instance.
     */
    public function __construct(public Trip $trip)
    {
        //
    }

    /**
     * Get the channels the event should broadcast on.
     *
     * @return array<int, \Illuminate\Broadcasting\Channel>
     */
    public function broadcastOn(): array
    {
        return [
            new PrivateChannel("trip.".$this->trip->id),
        ];
    }

    public function broadcastAs()
    {
        return 'TripUpdated'; // 👈 important
    }

    // public function broadcastWith(){
    //     // return new TripResource($this->trip)->toArray(request());
    //     return ['trip' => (new TripResource($this->trip))->toArray(request())];
    // }
    /**
 * Get the data to broadcast.
 *
 * @return array<string, mixed>
 */
// public function broadcastWith(): array
// {
//     return ['trip' => "new TripApiResource($this->trip)"];
// }
}
