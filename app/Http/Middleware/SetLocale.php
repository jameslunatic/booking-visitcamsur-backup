<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\URL;
use Symfony\Component\HttpFoundation\Response;

/**
 * Reads the {locale} route prefix, makes it the app locale, and sets it as the
 * default URL parameter so route('name') (server side and Ziggy on the client)
 * keeps the visitor on the same language without passing it explicitly.
 */
class SetLocale
{
    public const SUPPORTED = ['en', 'ko', 'ja', 'zh', 'de', 'fr'];

    public const DEFAULT = 'en';

    public const COOKIE = 'visitcamsur_locale';

    public function handle(Request $request, Closure $next): Response
    {
        $route = $request->route();
        $locale = $route?->parameter('locale');

        if (! in_array($locale, self::SUPPORTED, true)) {
            $locale = self::preferred($request);
        }

        App::setLocale($locale);
        URL::defaults(['locale' => $locale]);

        // Controllers and route closures keep their original signatures
        // (e.g. function ($id)), so drop the prefix parameter before dispatch.
        $route?->forgetParameter('locale');

        return $next($request);
    }

    /**
     * Locale for un-prefixed requests: the visitor's saved choice (mirrored from
     * localStorage into a cookie by the frontend), otherwise English. The
     * browser's Accept-Language header is deliberately never consulted.
     */
    public static function preferred(Request $request): string
    {
        $saved = $request->cookie(self::COOKIE);

        return in_array($saved, self::SUPPORTED, true) ? $saved : self::DEFAULT;
    }
}
