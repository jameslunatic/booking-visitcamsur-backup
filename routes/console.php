<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

// Phase 4 — Automated sitemap regeneration
// Refreshes the cached sitemap once a day at 2 AM Asia/Manila so that
// newly published packages, accommodations, and articles get discovered
// by Google within hours.
Schedule::command('sitemap:generate')
    ->dailyAt('02:00')
    ->timezone('Asia/Manila')
    ->onOneServer()
    ->withoutOverlapping()
    ->runInBackground();
