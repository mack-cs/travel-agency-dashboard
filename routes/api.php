<?php

use App\Http\Controllers\TripController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

use function Pest\Laravel\json;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');
Route::get('/', function(){
    return response()->json(['message'=>'MCS Api - Travel Agency']);
});
Route::get('/create-trip',[TripController::class, 'store'])->name('api.create-trip');
