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
        return $this->fetchUrl($this->apiBase() . "/{$resource}/{$id}", "detail_{$resource}_{$id}");
    }

    /**
     * Cached JSON fetch. Null results are not cached, so a later request can retry.
     */
    private function fetchUrl(string $url, string $key): ?array
    {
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

            $response = $client->get($url);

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
            Log::warning('DetailPage: failed to fetch URL', [
                'url' => $url,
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

    public function experience(string $id, string $articleID): Response
    {
        return Inertia::render('ExperienceDetails', [
            'id' => $id,
            'articleID' => $articleID,
            'fallback' => $this->fetchItem('experiences', $id),
        ]);
    }

    public function destination(string $id): Response
    {
        // The page still requests www.visitcamsur.com, which currently returns
        // the marketing site HTML. The admin API is the source that returns the record.
        return Inertia::render('DestinationDetails', [
            'id' => $id,
            'fallback' => $this->fetchItem('destinations', $id),
        ]);
    }
}
