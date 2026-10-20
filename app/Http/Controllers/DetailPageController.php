<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Inertia\Response;

class DetailPageController extends Controller
{
    /**
     * Admin API base URL — same source the Vue frontend uses.
     */
    private function apiBase(): string
    {
        return rtrim(env('VITE_EXTERNAL_API_BASE', 'https://admin.visitcamsur.com/api'), '/');
    }

    /**
     * Fetch a single item from the admin API so its title, description and
     * structured data can be server-rendered (SSR) into the initial HTML.
     *
     * Cached for 10 minutes. Returns null on any failure — the page then
     * falls back to its existing client-side fetch, so nothing breaks.
     */
    private function fetchItem(string $resource, string $id): ?array
    {
        $key = "detail_{$resource}_{$id}";
        $cached = Cache::get($key);
        if ($cached !== null) {
            return $cached;
        }

        try {
            $client = Http::timeout(8)->acceptJson();

            // Local/staging machines often lack a CA bundle; production keeps verification on.
            if (!app()->environment('production')) {
                $client = $client->withoutVerifying();
            }

            $response = $client->get($this->apiBase() . "/{$resource}/{$id}");

            if (!$response->successful()) {
                return null;
            }

            $payload = $response->json();
            $item = $payload['data'] ?? $payload;

            if (!is_array($item)) {
                return null;
            }

            Cache::put($key, $item, now()->addMinutes(10));

            return $item;
        } catch (\Throwable $e) {
            Log::warning("DetailPage: failed to fetch {$resource}/{$id}", [
                'message' => $e->getMessage(),
            ]);

            return null;
        }
    }

    public function package(string $id): Response
    {
        return Inertia::render('PackageDetails', [
            'id' => $id,
            'fallback' => $this->fetchItem('tour-packages', $id),
        ]);
    }

    public function accommodation(string $id): Response
    {
        return Inertia::render('AccomodationDetails', [
            'id' => $id,
            'fallback' => $this->fetchItem('accommodation-packages', $id),
        ]);
    }

    public function event(string $id): Response
    {
        return Inertia::render('EventDetails', [
            'id' => $id,
            'fallback' => $this->fetchItem('events', $id),
        ]);
    }

    public function article(string $id): Response
    {
        return Inertia::render('ArticleDetails', [
            'id' => $id,
            'fallback' => $this->fetchItem('articles', $id),
        ]);
    }
}
