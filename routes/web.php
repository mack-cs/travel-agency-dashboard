<?php

use App\Models\User;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\TripController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Hash;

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
    Route::get('trips/{trip}', [TripController::class, 'show'])->name('trips.show');

});

// Route::get('/setup', function(){
//     $credentials = [
//         'email' => 'support@dash.com',
//         'password' => 'admin56432'
//     ];

//     if(!Auth::attempt($credentials)) {
//         $user = new User();
//         $user->name = 'Admin';
//         $user->email = $credentials['email'];
//         $user->password = Hash::make($credentials['password']);
//         $user->save();

//         if(Auth::attempt($credentials)){
//             $user =Auth::user();
//             $adminToken = $user->createToken('admin-token', ['create','update','delete']);
//             $updateToken = $user->createToken('update-token', ['create','update']);
//             $basicToken = $user->createToken('basic-token');

//             return [
//                 'admin' => $adminToken->plainTextToken,
//                 'update' => $updateToken->plainTextToken,
//                 'basic' => $basicToken->plainTextToken,
//             ];
//         }
//     }
// });

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
