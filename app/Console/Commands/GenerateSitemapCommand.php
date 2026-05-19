<?php

namespace App\Console\Commands;

use App\Http\Controllers\SitemapController;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Cache;

class GenerateSitemapCommand extends Command
{
    /**
     * Console signature.
     */
    protected $signature = 'sitemap:generate
                            {--no-cache : Skip caching the generated XML}
                            {--write : Also write the sitemap to public/sitemap-cached.xml}';

    /**
     * Console description.
     */
    protected $description = 'Generate the dynamic sitemap from admin API and static routes';

    /**
     * Execute the console command.
     */
    public function handle(SitemapController $controller): int
    {
        $this->info('Generating sitemap...');
        $start = microtime(true);

        Cache::forget('sitemap_xml');

        $sitemap = $controller->buildSitemap();
        $xml = $sitemap->render();

        if (!$this->option('no-cache')) {
            Cache::put('sitemap_xml', $xml, now()->addHours(12));
            $this->info('Cached for 12 hours.');
        }

        if ($this->option('write')) {
            $path = public_path('sitemap-cached.xml');
            file_put_contents($path, $xml);
            $this->info("Wrote sitemap to: {$path}");
        }

        $elapsed = round(microtime(true) - $start, 2);
        $urlCount = substr_count($xml, '<url>');

        $this->info("Done. {$urlCount} URLs in {$elapsed}s.");

        return self::SUCCESS;
    }
}
