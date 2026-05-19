<?php

namespace App\Http\Controllers;

use Illuminate\Http\Response;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Spatie\Sitemap\Sitemap;
use Spatie\Sitemap\Tags\Url;

class SitemapController extends Controller
{
    /**
     * Admin API base URL. Pulled from the VITE_EXTERNAL_API_BASE env var
     * (same source the Vue frontend uses) with a sensible fallback.
     */
    private function apiBase(): string
    {
        return rtrim(env('VITE_EXTERNAL_API_BASE', 'https://admin.visitcamsur.com/api'), '/');
    }

    /**
     * Site URL used as the base for all URLs in the sitemap.
     * QA testing — hardcoded to the QA domain.
     * For production, switch this to config('app.url') or https://www.visitcamsur.com.
     */
    private function siteUrl(): string
    {
        return 'https://qa.book.visitcamsur.com';
    }

    /**
     * Show the sitemap. Cached for 12 hours to avoid hammering the admin API.
     */
    public function index(): Response
    {
        $xml = Cache::remember('sitemap_xml', now()->addHours(12), function () {
            return $this->buildSitemap()->render();
        });

        return response($xml, 200, [
            'Content-Type' => 'application/xml',
            'X-Robots-Tag' => 'noindex',
        ]);
    }

    /**
     * Build the full sitemap by combining static routes, brand pages,
     * and dynamic content fetched from the admin API.
     */
    public function buildSitemap(): Sitemap
    {
        $sitemap = Sitemap::create();
        $site = $this->siteUrl();

        $this->addStaticRoutes($sitemap, $site);
        $this->addBrandPages($sitemap, $site);
        $this->addTourPackages($sitemap, $site);
        $this->addAccommodations($sitemap, $site);
        $this->addArticles($sitemap, $site);

        return $sitemap;
    }

    /**
     * Static routes that never change — homepage, main browse pages,
     * how-to-get-here pages, support pages.
     */
    private function addStaticRoutes(Sitemap $sitemap, string $site): void
    {
        $now = now();

        $routes = [
            ['/',                              1.0, Url::CHANGE_FREQUENCY_DAILY],
            ['/tour-package',                  0.9, Url::CHANGE_FREQUENCY_DAILY],
            ['/accommodations',                0.9, Url::CHANGE_FREQUENCY_DAILY],
            ['/destinations',                  0.9, Url::CHANGE_FREQUENCY_WEEKLY],
            ['/experiences',                   0.9, Url::CHANGE_FREQUENCY_WEEKLY],
            ['/articles',                      0.7, Url::CHANGE_FREQUENCY_WEEKLY],
            ['/reviews',                       0.6, Url::CHANGE_FREQUENCY_WEEKLY],
            ['/winter-packages',               0.7, Url::CHANGE_FREQUENCY_WEEKLY],
            ['/upcoming-events-packages',      0.7, Url::CHANGE_FREQUENCY_WEEKLY],
            ['/villas',                        0.8, Url::CHANGE_FREQUENCY_WEEKLY],
            ['/how-to-get-here/airplane',      0.7, Url::CHANGE_FREQUENCY_MONTHLY],
            ['/how-to-get-here/bus',           0.7, Url::CHANGE_FREQUENCY_MONTHLY],
            ['/how-to-get-here/private-vehicle', 0.7, Url::CHANGE_FREQUENCY_MONTHLY],
            ['/help-center',                   0.5, Url::CHANGE_FREQUENCY_MONTHLY],
            ['/contact-us',                    0.5, Url::CHANGE_FREQUENCY_MONTHLY],
            ['/chat-with-us',                  0.4, Url::CHANGE_FREQUENCY_MONTHLY],
            ['/privacy-policy',                0.3, Url::CHANGE_FREQUENCY_YEARLY],
            ['/terms-of-use',                  0.3, Url::CHANGE_FREQUENCY_YEARLY],
        ];

        foreach ($routes as [$path, $priority, $freq]) {
            $sitemap->add(
                Url::create($site . $path)
                    ->setLastModificationDate($now)
                    ->setChangeFrequency($freq)
                    ->setPriority($priority)
            );
        }
    }

    /**
     * Partner brand pages — high priority destinations driving direct searches.
     */
    private function addBrandPages(Sitemap $sitemap, string $site): void
    {
        $now = now();

        $brands = [
            '/cwc',
            '/cwc/zeach-bar',
            '/pili-grove',
            '/camsur-pickleball',
            '/gota',
            '/villa-del-rey',
        ];

        foreach ($brands as $path) {
            $sitemap->add(
                Url::create($site . $path)
                    ->setLastModificationDate($now)
                    ->setChangeFrequency(Url::CHANGE_FREQUENCY_WEEKLY)
                    ->setPriority(0.9)
            );
        }
    }

    /**
     * Tour packages — paginated endpoint, iterate through all pages.
     */
    private function addTourPackages(Sitemap $sitemap, string $site): void
    {
        $this->addPaginatedItems(
            $sitemap,
            $site,
            $this->apiBase() . '/tour-packages',
            '/packages/',
            0.8,
            Url::CHANGE_FREQUENCY_DAILY
        );
    }

    /**
     * Accommodation packages — paginated endpoint.
     */
    private function addAccommodations(Sitemap $sitemap, string $site): void
    {
        $this->addPaginatedItems(
            $sitemap,
            $site,
            $this->apiBase() . '/accommodation-packages',
            '/accommodations/',
            0.8,
            Url::CHANGE_FREQUENCY_DAILY
        );
    }

    /**
     * Articles — may be returned as a non-paginated list or paginated.
     * We try paginated first, fall back to flat list.
     */
    private function addArticles(Sitemap $sitemap, string $site): void
    {
        $this->addPaginatedItems(
            $sitemap,
            $site,
            $this->apiBase() . '/articles',
            '/articles/',
            0.6,
            Url::CHANGE_FREQUENCY_WEEKLY
        );
    }

    /**
     * Walk through a paginated admin API endpoint and add each item's
     * detail page URL to the sitemap. Handles Laravel-style pagination
     * (`{ data: [...], last_page: N }`) and flat arrays as fallbacks.
     */
    private function addPaginatedItems(
        Sitemap $sitemap,
        string $site,
        string $endpoint,
        string $pathPrefix,
        float $priority,
        string $frequency
    ): void {
        try {
            $page = 1;
            $maxPages = 50; // safety limit — should never legitimately exceed this

            do {
                $client = Http::timeout(15)->acceptJson();

                // Local dev machines (especially Windows) often have no CA bundle.
                // In production the system certs are used and verification stays on.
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

                // Determine item collection — supports `data` key (paginated)
                // or root array (non-paginated).
                $items = $payload['data'] ?? (is_array($payload) ? $payload : []);

                foreach ($items as $item) {
                    if (empty($item['id'])) {
                        continue;
                    }

                    $url = Url::create($site . $pathPrefix . $item['id'])
                        ->setChangeFrequency($frequency)
                        ->setPriority($priority);

                    if (!empty($item['updated_at'])) {
                        try {
                            $url->setLastModificationDate(
                                \Carbon\Carbon::parse($item['updated_at'])
                            );
                        } catch (\Throwable $e) {
                            // Ignore date parse errors — continue without lastmod.
                        }
                    }

                    $sitemap->add($url);
                }

                // Stop if API does not paginate or we have reached the last page.
                $lastPage = $payload['last_page'] ?? $payload['meta']['last_page'] ?? 1;
                $page++;
            } while ($page <= $lastPage && $page <= $maxPages);
        } catch (\Throwable $e) {
            Log::warning("Sitemap: exception while fetching {$endpoint}", [
                'message' => $e->getMessage(),
            ]);
        }
    }
}
