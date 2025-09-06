<?php

use App\Http\Controllers\TripController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
       return Inertia::render('dashboard');
    })->name('dashboard');

    Route::get('users', [UserController::class, 'index'])->name('users');




    Route::get('trips', [TripController::class, 'index'])->name('trips');
    Route::get('trips/create', [TripController::class, 'create'])->name('trips.create');
    Route::get('trips/store',[TripController::class, 'store'])->name('trips.store');

});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
