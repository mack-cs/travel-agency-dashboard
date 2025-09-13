<?php
namespace Routes;
use App\Models\Trip;
use Illuminate\Support\Facades\Broadcast;
use Illuminate\Support\Facades\Log;

// Broadcast::channel('trip.{tripId}', function ($user, $tripId){
//     $trip = Trip::find($tripId);
//     $test =  $trip && $trip->user_id === $user->id;
//     Log::info('User in Chanel ->', ['user' => $test]);
//     return $trip && $trip->user_id === $user->id;
// });

Broadcast::channel('App.Models.Trip.{tripId}', function ($user, $tripId){
    $trip = Trip::find($tripId);
    $test =  $trip && $trip->user_id === $user->id;
    Log::info('User in Chanel ->', ['user' => $test]);
    return $trip && $trip->user_id === $user->id;
});
