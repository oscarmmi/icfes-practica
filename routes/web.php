<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\PracticeController;
use Illuminate\Support\Facades\Route;

Route::get('/', [PracticeController::class, 'index'])->name('home');
Route::get('/practica/{area}', [PracticeController::class, 'show']);

Route::middleware('guest')->group(function (): void {
    Route::inertia('/login', 'Auth', ['mode' => 'login'])->name('login');
    Route::inertia('/register', 'Auth', ['mode' => 'register'])->name('register');
    Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:10,1,login');
    Route::post('/register', [AuthController::class, 'register'])->middleware('throttle:5,1,register');
});

Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth')->name('logout');
