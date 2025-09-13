<?php

use App\Http\Controllers\Api\V1\TripApiController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

use function Pest\Laravel\json;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');
Route::get('/', function(){
    return response()->json(['message'=>'MCS Api - Travel Agency']);
});

// apV1
Route::group(['prefix' => 'v1','namespace' => 'App\Http\Controllers\Api\V1', 'middleware' => 'auth:sanctum'], function(){
    Route::apiResource('trips',TripApiController::class);

});
