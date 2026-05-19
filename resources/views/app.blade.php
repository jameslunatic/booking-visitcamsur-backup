<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" @class(['dark' => ($appearance ?? 'system') == 'dark'])>

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    {{-- Global meta only. Per-page <Head> (Phase 2/3 SEO) is the single source for
         title, description, keywords, canonical, Open Graph and Twitter tags —
         keeping them here too would produce duplicate tags in the SSR output. --}}
    <meta name="author" content="VisitCamSur">
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">

    {{-- Open Graph values that never vary per page --}}
    <meta property="og:site_name" content="VisitCamSur">
    <meta property="og:locale" content="en_PH">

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

    <link rel="icon" type="image/png" href="{{ asset('images/logo_blue.png') }}">
    <link rel="apple-touch-icon" href="{{ asset('apple-touch-icon.png') }}">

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
        "sameAs": []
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
    @vite(['resources/js/app.ts', "resources/js/pages/{$page['component']}.vue"])
    @inertiaHead
</head>

<body class="font-sans antialiased">
    <div class="global-bg" aria-hidden="true"></div>
    @inertia
</body>

</html>
