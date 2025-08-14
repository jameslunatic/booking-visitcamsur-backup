<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Home');
})->name('home');

Route::get('dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::get('/packages/{id}', function ($id) {
    $fallback = request()->input('fallback');
    return Inertia::render('PackageDetails', ['id' => $id, 'fallback' => $fallback]);
})->name('packages.show');

Route::get('/packages/{id}/book', function ($id) {
    $fallback = request()->input('fallback');
    return Inertia::render('BookingPage', ['id' => $id, 'fallback' => $fallback]);
})->name('packages.book');

Route::get('/destinations', function () {
    return Inertia::render('Destinations');
})->name('destinations');

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';


