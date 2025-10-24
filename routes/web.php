<?php

use App\Http\Controllers\UserController;
use App\Http\Controllers\WelcomeController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\StaffController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;


Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

//Authenticated Routes
Route::middleware(['auth', 'verified'])->group(function () {

    Route::get('/dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    
    Route::get('/DonorHome', [UserController::class, 'index'])->name('donor.home');

    Route::get('/StaffHome', [StaffController::class, 'index'])->name('staff.home');
    
    Route::post('/logout', [WelcomeController::class, 'logout'])->name('logout');
     Route::get('/admin', [AdminController::class, 'index'])->name('admin.dashboard');
});

Route::post('/addStaff', [AdminController::class, 'insertStaff']);



Route::post('/register', [WelcomeController::class, 'register']);
Route::post('/login', [WelcomeController::class, 'login']);

require __DIR__ . '/settings.php';
