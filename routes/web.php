<?php

use App\Http\Controllers\Auth\Login;
use App\Http\Controllers\Auth\Register;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;



Route::get('/', function () {
    return Inertia::render('Home');
})->name('home');

Route::middleware(['guest'])->group(function () {
    Route::get('/login', function () {
        return Inertia::render('Auth/Login', [
            'canResetPassword' => Route::has('password.request'),
        ]);
    })->name('login');

    Route::get('/register', function () {
        return Inertia::render('Auth/Register', [
            'canResetPassword' => Route::has('password.request'),
        ]);
    })->name('register');

    Route::post('/login', [Login::class, 'login'])->name('login.submit');
    Route::post('/register', [Register::class, 'register'])->name('register.submit');
});

Route::post('/logout', function () {
    request()->session()->invalidate();
    request()->session()->regenerateToken();
    return redirect()->route('home');
})->middleware('auth')->name('logout');
