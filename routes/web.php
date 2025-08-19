<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Home');
})->name('home');

Route::get('dashboard', action: function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::get('/booking/{id}', function () {
    return inertia('BookingPage'); // or return view('booking-page');
});



Route::get('/packages/{id}', function ($id) {
    $fallback = request()->input('fallback');
    return Inertia::render('PackageDetails', ['id' => $id, 'fallback' => $fallback]);
})->name('packages.show');

Route::get('/packages/{id}/book', function ($id) {
    $fallback = request()->input('fallback');
    return Inertia::render('BookingPage', ['id' => $id, 'fallback' => $fallback]);
})->name('packages.book');

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';

Route::get('/privacy-policy', function () {
    return Inertia::render('PrivacyPolicy');
})->name('privacy');

Route::get('/terms-of-use', function () {
    return Inertia::render('TermsOfUse');
})->name('terms');

Route::get('/help-center', function () {
    return Inertia::render('HelpCenter');
})->name('help');

Route::get('/contact-us', function () {
    return Inertia::render('ContactUs');
})->name('contact');

Route::get('/chat-with-us', function () {
    return Inertia::render('ChatWithUs');
})->name('chat');

Route::get('/setting', function () {
    return Inertia::render('Setting');
})->name('setting');
