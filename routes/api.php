<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ShuttleController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::get('/shuttle-routes', [ShuttleController::class, 'getRoutes'])->name('shuttle.routes');
Route::get('/shuttle-schedules', [ShuttleController::class, 'getSchedules'])->name('shuttle.schedules');

