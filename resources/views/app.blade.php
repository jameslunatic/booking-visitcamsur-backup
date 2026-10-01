<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" @class(['dark' => ($appearance ?? 'system') == 'dark'])>

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    {{-- Default SEO meta — fallback so every page has a title/description even
         when SSR is not running. When the Inertia SSR server is up, each page's
         <Head> adds its own page-specific tags via @inertiaHead (rendered later
         in <head>, so the per-page <title> wins). --}}
    <title>VisitCamSur — Home of Survivor, Home of Adventure | Camarines Sur Tour Packages, Hotels & Experiences</title>
    <meta name="description" content="Plan your Camarines Sur adventure with VisitCamSur. Book tour packages, accommodations, and experiences across CWC, Pili Grove, CamSur Pickleball, Villa Del Rey, and Gota Village Resort.">
    <meta name="author" content="VisitCamSur">
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">

    {{-- Open Graph / Twitter defaults (per-page <Head> overrides these when SSR is on) --}}
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="VisitCamSur">
    @php
        $ogLocales = ['en' => 'en_PH', 'ko' => 'ko_KR', 'ja' => 'ja_JP', 'zh' => 'zh_CN', 'de' => 'de_DE', 'fr' => 'fr_FR'];
        $currentLocale = app()->getLocale();
        // Path without the /{locale} prefix, used to build the alternate-language URLs.
        $segments = request()->segments();
        $isLocalized = in_array($segments[0] ?? null, array_keys($ogLocales), true);
        $unprefixedPath = implode('/', $isLocalized ? array_slice($segments, 1) : $segments);
    @endphp
    <meta property="og:locale" content="{{ $ogLocales[$currentLocale] ?? 'en_PH' }}">
    @foreach ($ogLocales as $code => $og)
        @if ($code !== $currentLocale)
    <meta property="og:locale:alternate" content="{{ $og }}">
        @endif
    @endforeach
    @if ($isLocalized)
        @foreach (array_keys($ogLocales) as $code)
    <link rel="alternate" hreflang="{{ $code }}" href="{{ url($code . ($unprefixedPath !== '' ? '/' . $unprefixedPath : '')) }}">
        @endforeach
    <link rel="alternate" hreflang="x-default" href="{{ url('en' . ($unprefixedPath !== '' ? '/' . $unprefixedPath : '')) }}">
    @endif
    <meta property="og:title" content="VisitCamSur — Home of Survivor, Home of Adventure">
    <meta property="og:description" content="The official tourism and booking platform for Camarines Sur. Tour packages, accommodations, and adventures across CWC, Pili Grove, Pickleball, Villa Del Rey, and Gota.">
    <meta property="og:image" content="{{ asset('images/logo_blue.png') }}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="VisitCamSur — Home of Survivor, Home of Adventure">
    <meta name="twitter:description" content="Book tour packages, accommodations, and experiences across Camarines Sur.">
    <meta name="twitter:image" content="{{ asset('images/logo_blue.png') }}">

    {{-- Theme color for mobile browsers --}}
    <meta name="theme-color" content="#65cec8">

    {{-- Google Search Console verification (set GOOGLE_SITE_VERIFICATION in .env after generating the code in Search Console) --}}
    @if(env('GOOGLE_SITE_VERIFICATION'))
        <meta name="google-site-verification" content="{{ env('GOOGLE_SITE_VERIFICATION') }}">
    @endif

    {{-- Bing Webmaster Tools verification (optional — set BING_SITE_VERIFICATION in .env) --}}
    @if(env('BING_SITE_VERIFICATION'))
        <meta name="msvalidate.01" content="{{ env('BING_SITE_VERIFICATION') }}">
    @endif

    {{-- Favicon — VisitCamSur logo. Cache-buster (?v=2) forces browsers and
         Google to refetch and replace the stale Laravel default. --}}
    <link rel="icon" href="{{ asset('favicon.ico') }}?v=2" sizes="any">
    <link rel="icon" type="image/png" href="{{ asset('images/logo_blue.png') }}?v=2">
    <link rel="apple-touch-icon" href="{{ asset('apple-touch-icon.png') }}?v=2">

    {{-- Inline script to detect system dark mode preference and apply it immediately --}}
    <script>
        (function() {
            const appearance = '{{ $appearance ?? 'system' }}';

            if (appearance === 'system') {
                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

                if (prefersDark) {
                    document.documentElement.classList.add('dark');
                }
            }
        })();
    </script>

    {{-- Inline style to set the HTML background color based on our theme in app.css --}}
    <style>
        html {
            background-color: transparent;
        }

        html.dark {
            background-color: transparent;
        }
    </style>

    <link rel="preconnect" href="https://fonts.bunny.net">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap"
        rel="stylesheet">

    {{-- CDN preconnect — saves DNS + TLS handshake for image-heavy pages.
         All package/accommodation/hero images come from this CloudFront origin. --}}
    <link rel="preconnect" href="https://d39671ltvq7nin.cloudfront.net" crossorigin>
    <link rel="dns-prefetch" href="https://d39671ltvq7nin.cloudfront.net">

    {{-- Preload LCP hero image — only on homepage. Cuts LCP by skipping the
         JS-parse wait before the browser discovers the image src. --}}
    @if(($page['component'] ?? '') === 'Home')
        <link rel="preload"
              as="image"
              href="https://d39671ltvq7nin.cloudfront.net/front_page/Copy%20of%20DJI_20250401081612_0341_D.jpg"
              fetchpriority="high">
    @endif

    {{-- Organization-level structured data (sitewide, applies to every page) --}}
    {{-- @@context and @@type escape Blade's directive parser so they render as literal @context and @type --}}
    <script type="application/ld+json">
    {
        "@@context": "https://schema.org",
        "@@type": "Organization",
        "name": "VisitCamSur",
        "alternateName": "Visit Camarines Sur",
        "url": "{{ url('/') }}",
        "logo": "{{ asset('images/logo_blue.png') }}",
        "description": "Official tourism and booking platform for Camarines Sur, Philippines — Home of Survivor, Home of Adventure.",
        "address": {
            "@@type": "PostalAddress",
            "addressRegion": "Camarines Sur",
            "addressCountry": "PH"
        },
        "sameAs": [
            "https://www.facebook.com/VisitCamsur/",
            "https://www.instagram.com/visitcamsur/",
            "https://www.youtube.com/@VisitCamSurPH",
            "https://www.tiktok.com/@visitcamsurph"
        ]
    }
    </script>

    {{-- Google Analytics 4 (GA4) — measurement ID hardcoded so tracking runs on the
         QA deployment without depending on a server .env value (env() returns null
         in Blade once `php artisan config:cache` is run). For production, swap
         G-8QP7EQZG1S for the production GA4 property ID. --}}
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-8QP7EQZG1S"></script>
    <script>
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-8QP7EQZG1S', {
            anonymize_ip: true,
            send_page_view: true
        });
    </script>

    @routes
    <script>window.Ziggy = Ziggy;</script>
    @vite(['resources/js/app.ts', "resources/js/pages/{$page['component']}.vue"])
    @inertiaHead
</head>

<body class="font-sans antialiased">
    <div class="global-bg" aria-hidden="true"></div>
    @inertia
</body>

</html>
