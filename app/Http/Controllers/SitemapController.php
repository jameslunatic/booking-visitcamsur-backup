<?php

namespace App\Http\Controllers;

use App\Http\Middleware\SetLocale;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

/**
 * Dynamic sitemap (Phase 4).
 *
 * Built with plain PHP — no external Composer package — so it works on any
 * deployment without an extra `composer install` step. Designed to never
 * return a 500: the cache, the admin-API fetches and the build are all
 * wrapped so that, worst case, a valid sitemap of the static routes is served.
 */
class SitemapController extends Controller
{
    /** Cache key + store. The `file` store avoids any database dependency. */
    private const CACHE_KEY = 'sitemap_xml';
    private const CACHE_STORE = 'file';

    /**
     * Admin API base URL — same source the Vue frontend uses.
     */
    private function apiBase(): string
    {
        return rtrim(env('VITE_EXTERNAL_API_BASE', 'https://admin.visitcamsur.com/api'), '/');
    }

    /**
     * Public origin for every sitemap URL. QA and production each set APP_URL.
     */
    private function siteUrl(): string
    {
        return rtrim((string) config('app.url'), '/');
    }

    /**
     * Serve the sitemap. Cached for 12 hours; degrades gracefully so the
     * route never throws a 500.
     */
    public function index(): Response
    {
        $xml = null;

        // Try the cache first — but never let a cache failure break the route.
        try {
            $xml = Cache::store(self::CACHE_STORE)->remember(
                self::CACHE_KEY,
                now()->addHours(12),
                fn () => $this->buildSitemap()
            );
        } catch (\Throwable $e) {
            Log::warning('Sitemap: cache unavailable, building fresh', ['message' => $e->getMessage()]);
        }

        // No cached value (or cache failed) — build it directly.
        if (empty($xml)) {
            try {
                $xml = $this->buildSitemap();
            } catch (\Throwable $e) {
                Log::error('Sitemap: build failed', ['message' => $e->getMessage()]);
                $xml = $this->renderXml([]); // valid but empty — better than a 500
            }
        }

        return response($xml, 200, [
            'Content-Type' => 'application/xml',
            'X-Robots-Tag' => 'noindex',
        ]);
    }

    /**
     * Build the full sitemap XML by combining static routes, brand pages,
     * and dynamic content fetched from the admin API.
     */
    public function buildSitemap(): string
    {
        // Public pages are served under a locale prefix; list the default-locale URLs.
        $site = $this->siteUrl() . '/' . SetLocale::DEFAULT;
        $urls = [];

        $this->addStaticRoutes($urls, $site);
        $this->addBrandPages($urls, $site);
        $this->addPaginatedItems($urls, $site, $this->apiBase() . '/tour-packages', '/packages/', '0.8', 'daily');
        $this->addPaginatedItems($urls, $site, $this->apiBase() . '/accommodation-packages', '/accommodations/', '0.8', 'daily');
        $this->addPaginatedItems($urls, $site, $this->apiBase() . '/articles', '/articles/', '0.6', 'weekly');
        $this->addPaginatedItems($urls, $site, $this->apiBase() . '/events', '/events/', '0.7', 'weekly');
        $this->addPaginatedItems($urls, $site, $this->apiBase() . '/destinations', '/destinations/', '0.8', 'weekly');
        $this->addExperienceArticles($urls, $site);

        return $this->renderXml($urls);
    }

    /**
     * Static routes that never change — homepage, browse pages,
     * how-to-get-here pages, support pages.
     */
    private function addStaticRoutes(array &$urls, string $site): void
    {
        $now = now()->toAtomString();

        $routes = [
            ['',                                 '1.0', 'daily'],
            ['/tour-package',                    '0.9', 'daily'],
            ['/accommodations',                  '0.9', 'daily'],
            ['/destinations',                    '0.9', 'weekly'],
            ['/experiences',                     '0.9', 'weekly'],
            ['/articles',                        '0.7', 'weekly'],
            ['/reviews',                         '0.6', 'weekly'],
            ['/winter-packages',                 '0.7', 'weekly'],
            ['/upcoming-events-packages',        '0.7', 'weekly'],
            ['/villas',                          '0.8', 'weekly'],
            ['/how-to-get-here/airplane',        '0.7', 'monthly'],
            ['/how-to-get-here/bus',             '0.7', 'monthly'],
            ['/how-to-get-here/private-vehicle', '0.7', 'monthly'],
            ['/help-center',                     '0.5', 'monthly'],
            ['/faqs',                            '0.5', 'monthly'],
            ['/contact-us',                      '0.5', 'monthly'],
            ['/chat-with-us',                    '0.4', 'monthly'],
            ['/privacy-policy',                  '0.3', 'yearly'],
            ['/terms-of-use',                    '0.3', 'yearly'],
        ];

        foreach ($routes as [$path, $priority, $freq]) {
            $urls[] = [
                'loc'        => $site . $path,
                'lastmod'    => $now,
                'changefreq' => $freq,
                'priority'   => $priority,
            ];
        }
    }

    /**
     * Partner brand pages — high priority destinations driving direct searches.
     */
    private function addBrandPages(array &$urls, string $site): void
    {
        $now = now()->toAtomString();

        $brands = [
            '/cwc',
            '/cwc/zeach-bar',
            '/pili-grove',
            '/gota',
            '/villa-del-rey',
        ];

        foreach ($brands as $path) {
            $urls[] = [
                'loc'        => $site . $path,
                'lastmod'    => $now,
                'changefreq' => 'weekly',
                'priority'   => '0.9',
            ];
        }
    }

    /**
     * Walk through a paginated admin API endpoint and collect each item's
     * detail page URL. Handles Laravel-style pagination (`{ data: [...],
     * last_page: N }`) and flat arrays. Any failure is logged and skipped —
     * the sitemap still serves everything gathered so far.
     */
    private function addPaginatedItems(
        array &$urls,
        string $site,
        string $endpoint,
        string $pathPrefix,
        string $priority,
        string $frequency
    ): void {
        try {
            $page = 1;
            $maxPages = 50; // safety limit

            do {
                $client = Http::timeout(15)->acceptJson();

                // Local/staging machines often lack a CA bundle; production keeps verification on.
                if (!app()->environment('production')) {
                    $client = $client->withoutVerifying();
                }

                $response = $client->get($endpoint, ['page' => $page]);

                if (!$response->successful()) {
                    Log::warning("Sitemap: failed to fetch {$endpoint} page {$page}", [
                        'status' => $response->status(),
                    ]);
                    break;
                }

                $payload = $response->json();
                [$items, $lastPage] = $this->pageItems(is_array($payload) ? $payload : []);

                foreach ($items as $item) {
                    if (!is_array($item) || empty($item['id'])) {
                        continue;
                    }

                    $lastmod = null;
                    if (!empty($item['updated_at'])) {
                        try {
                            $lastmod = \Carbon\Carbon::parse($item['updated_at'])->toAtomString();
                        } catch (\Throwable $e) {
                            // Ignore date parse errors — continue without lastmod.
                        }
                    }

                    $urls[] = [
                        'loc'        => $site . $pathPrefix . $item['id'],
                        'lastmod'    => $lastmod,
                        'changefreq' => $frequency,
                        'priority'   => $priority,
                    ];
                }

                $page++;
            } while ($page <= $lastPage && $page <= $maxPages);
        } catch (\Throwable $e) {
            Log::warning("Sitemap: exception while fetching {$endpoint}", [
                'message' => $e->getMessage(),
            ]);
        }
    }

    /**
     * Experience pages live at /experiences/{id}/articles/{articleId}.
     * The list payload is used when it already includes articles; otherwise
     * each experience is fetched once.
     */
    private function addExperienceArticles(array &$urls, string $site): void
    {
        try {
            $page = 1;
            $maxPages = 50;

            do {
                $client = Http::timeout(15)->acceptJson();

                if (!app()->environment('production')) {
                    $client = $client->withoutVerifying();
                }

                $response = $client->get($this->apiBase() . '/experiences', ['page' => $page]);

                if (!$response->successful()) {
                    Log::warning('Sitemap: failed to fetch experiences', [
                        'page' => $page,
                        'status' => $response->status(),
                    ]);
                    break;
                }

                $payload = $response->json();
                [$items, $lastPage] = $this->pageItems(is_array($payload) ? $payload : []);

                foreach ($items as $item) {
                    if (!is_array($item) || empty($item['id'])) {
                        continue;
                    }

                    $articles = $item['articles'] ?? null;
                    if (!is_array($articles) || $articles === []) {
                        $detail = $this->fetchExperience((string) $item['id']);
                        $articles = is_array($detail['articles'] ?? null) ? $detail['articles'] : [];
                    }

                    foreach ($articles as $article) {
                        if (empty($article['id'])) {
                            continue;
                        }

                        $urls[] = [
                            'loc'        => $site . '/experiences/' . $item['id'] . '/articles/' . $article['id'],
                            'lastmod'    => $this->lastModified($article['updated_at'] ?? $item['updated_at'] ?? null),
                            'changefreq' => 'weekly',
                            'priority'   => '0.7',
                        ];
                    }
                }

                $page++;
            } while ($page <= $lastPage && $page <= $maxPages);
        } catch (\Throwable $e) {
            Log::warning('Sitemap: exception while fetching experiences', [
                'message' => $e->getMessage(),
            ]);
        }
    }

    /**
     * Accept either a flat list or a Laravel paginator nested under data.
     *
     * @return array{0: array<int, mixed>, 1: int}
     */
    private function pageItems(array $payload): array
    {
        $items = $payload['data'] ?? (array_is_list($payload) ? $payload : []);
        $lastPage = $payload['last_page'] ?? ($payload['meta']['last_page'] ?? null);

        if (is_array($items) && isset($items['data']) && is_array($items['data'])) {
            $lastPage = $items['last_page'] ?? $lastPage;
            $items = $items['data'];
        }

        if (!is_array($items) || !array_is_list($items)) {
            $items = [];
        }

        return [$items, (int) ($lastPage ?: 1)];
    }

    private function fetchExperience(string $id): array
    {
        try {
            $client = Http::timeout(15)->acceptJson();

            if (!app()->environment('production')) {
                $client = $client->withoutVerifying();
            }

            $response = $client->get($this->apiBase() . '/experiences/' . $id);
            if (!$response->successful()) {
                return [];
            }

            $payload = $response->json();
            $item = $payload['data'] ?? $payload;

            return is_array($item) ? $item : [];
        } catch (\Throwable $e) {
            return [];
        }
    }

    private function lastModified(mixed $value): ?string
    {
        if (empty($value)) {
            return null;
        }

        try {
            return \Carbon\Carbon::parse($value)->toAtomString();
        } catch (\Throwable $e) {
            return null;
        }
    }

    /**
     * Render the collected URLs as a sitemap XML string.
     */
    private function renderXml(array $urls): string
    {
        $xml = '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
        $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";

        foreach ($urls as $url) {
            $xml .= '  <url>' . "\n";
            $xml .= '    <loc>' . htmlspecialchars($url['loc'], ENT_XML1 | ENT_QUOTES) . '</loc>' . "\n";
            if (!empty($url['lastmod'])) {
                $xml .= '    <lastmod>' . $url['lastmod'] . '</lastmod>' . "\n";
            }
            $xml .= '    <changefreq>' . $url['changefreq'] . '</changefreq>' . "\n";
            $xml .= '    <priority>' . $url['priority'] . '</priority>' . "\n";
            $xml .= '  </url>' . "\n";
        }

        $xml .= '</urlset>' . "\n";

        return $xml;
    }
}
