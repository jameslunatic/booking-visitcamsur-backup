# SEO + SSR Setup Guide — QA Server

> All code-side work for Phases 1-6 SEO/GEO is complete on the `jayson/feat-seo-geo` branch. However, **server-side setup** is required on qa.book.visitcamsur.com for SSR (Server-Side Rendering) to work — without it, all JSON-LD structured data, per-page meta tags, and LCP optimizations will not be visible to Google and AI crawlers.

---

## ⚠️ Why this matters

**Without SSR running**, the Rich Results Test shows:

```
No items detected
```

…even though our code has FAQPage, Product, TouristAttraction, LodgingBusiness, Article, Organization, and WebSite schemas embedded in the Vue components. The crawler only sees the empty Vue shell HTML.

**Confirmed during testing (May 26, 2026):**
- PageSpeed Insights Mobile: LCP **15.6s** (target <2.5s)
- Rich Results Test: "No items detected" for `/help-center`
- Google sees the homepage title even when crawling `/help-center`, `/cwc`, etc.

**Once SSR is up**, expected improvements:
- ✅ All JSON-LD schemas detected by Rich Results
- ✅ Per-page unique titles, descriptions, OG tags
- ✅ Mobile LCP improvement: 15.6s → ~3-5s
- ✅ AI crawlers (ChatGPT, Claude, Perplexity) cite specific pages, not just the homepage

---

## 📋 Setup Steps

### 1. Build the SSR bundle

On the qa server, after every deploy:

```bash
cd /var/www/qa.book.visitcamsur.com   # or wherever the app lives
npm ci                                 # if node_modules not yet installed
npm run build                          # builds both client + SSR bundles
```

This generates:
- `public/build/...` — client assets
- `bootstrap/ssr/ssr.js` — SSR bundle
- `bootstrap/ssr/ssr-manifest.json`

### 2. Configure Supervisor

Create `/etc/supervisor/conf.d/inertia-ssr.conf`:

```ini
[program:inertia-ssr]
process_name=%(program_name)s
command=php /var/www/qa.book.visitcamsur.com/artisan inertia:start-ssr
autostart=true
autorestart=true
stopasgroup=true
killasgroup=true
user=www-data
numprocs=1
redirect_stderr=true
stdout_logfile=/var/log/supervisor/inertia-ssr.log
stopwaitsecs=3600
```

Reload and start:

```bash
sudo supervisorctl reread
sudo supervisorctl update
sudo supervisorctl start inertia-ssr
```

Verify it's running:

```bash
sudo supervisorctl status inertia-ssr
# Expected: inertia-ssr  RUNNING  pid 12345, uptime ...

# Test the SSR server is responding on port 13714 (default)
curl http://127.0.0.1:13714/health
```

### 3. Clear app caches after deploy

```bash
php artisan view:clear
php artisan config:clear
php artisan route:clear
php artisan cache:clear
```

### 4. (Optional) Restart Supervisor after every deploy

Add to your deploy script:

```bash
sudo supervisorctl restart inertia-ssr
```

This ensures the SSR server picks up the new `bootstrap/ssr/ssr.js`.

---

## ✅ Verification Checklist

After setup, run these tests:

### Test 1: View source on QA homepage

```bash
curl -s https://qa.book.visitcamsur.com/ | grep -E '(title|json-ld)' | head -20
```

Expected: Should see `<title>VisitCamSur — Home of Survivor...</title>` AND `<script type="application/ld+json">` containing Organization + WebSite schemas.

### Test 2: View source on Help Center

```bash
curl -s https://qa.book.visitcamsur.com/help-center | grep -A 5 'application/ld+json'
```

Expected: Should see `FAQPage` schema with the 8 questions.

### Test 3: Per-page title

```bash
curl -s https://qa.book.visitcamsur.com/cwc | grep -oP '<title>[^<]+</title>'
```

Expected: `<title>CWC – CamSur Watersports Complex...</title>` (NOT the homepage title)

### Test 4: Rich Results Test

Open https://search.google.com/test/rich-results and test:

| URL | Expected schema |
|-----|----------------|
| `/help-center` | FAQPage |
| `/cwc` | TouristAttraction |
| `/villa-del-rey` | LodgingBusiness |
| `/packages/{id}` | Product |
| `/articles/{id}` | Article |
| `/` (homepage) | Organization + WebSite |

---

## 🐛 Troubleshooting

### SSR not starting

```bash
# Check logs
sudo tail -f /var/log/supervisor/inertia-ssr.log

# Common errors:
# - "Cannot find module 'bootstrap/ssr/ssr.js'" → run `npm run build`
# - "ECONNREFUSED" → port 13714 not free, or process didn't start
```

### Pages still show homepage title

1. Confirm SSR is running: `sudo supervisorctl status inertia-ssr`
2. Clear caches: `php artisan view:clear && php artisan config:clear`
3. Check Inertia is using SSR by viewing source — should see `data-page='{"component":"...'`

### Build fails

```bash
# Make sure Node.js 18+ is installed
node --version

# Clean and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 📊 What's already done in the code

All of the following are **already committed** to `jayson/feat-seo-geo`:

### Phase 1: Foundation
- ✅ `public/robots.txt` — sitemap directive + AI crawlers (GPTBot, ChatGPT, Claude, Perplexity, Bing, Google)
- ✅ `public/llms.txt` — GEO standard guide for AI assistants
- ✅ `app/Http/Controllers/SitemapController.php` — dynamic sitemap, plain PHP (no extra Composer deps)
- ✅ `routes/web.php` + `routes/console.php` — sitemap route + scheduler
- ✅ `app/Console/Commands/GenerateSitemapCommand.php` — `php artisan sitemap:generate`
- ✅ `public/favicon.ico` + `apple-touch-icon.png` — VisitCamSur logo (not Laravel default)

### Phase 2: Per-page SEO
- ✅ 15 Vue files with `<Head>` per-page titles, descriptions, OG, Twitter meta
- ✅ JSON-LD structured data: Product, FAQPage, TouristAttraction, LodgingBusiness, Article, Organization, WebSite

### Phase 3: GEO (Generative Engine Optimization)
- ✅ `llms.txt` published at `/llms.txt`
- ✅ Help Center FAQ section with 8 visible Q&A for AI extraction
- ✅ Brand-specific SEO maps (CWC, Pili Grove, Pickleball, Gota, Villa Del Rey)

### Phase 4: Analytics + Search Console
- ✅ Google Analytics 4 hardcoded (G-8QP7EQZG1S) in `app.blade.php`
- ✅ Google Search Console verification file: `public/googledec7c45edeba6d61.html`
- ✅ Env-gated GSC + Bing meta verification fallback

### Phase 5: SSR foundation
- ✅ `resources/js/ssr.ts` with Ziggy fix for SSR
- ✅ Title callback fallback to 'VisitCamSur'
- ✅ Inertia `<Head>` components with `head-key` deduplication
- ⏳ **Needs:** Supervisor setup on the server (this doc)

### Phase 6: Performance optimization (this session)
- ✅ Hero image `loading="eager"` + `fetchpriority="high"`
- ✅ Preconnect to CloudFront CDN + DNS-prefetch
- ✅ Preload hint for LCP hero image (conditional on homepage)
- ✅ Carousel images `loading="lazy"` + `decoding="async"` (Home.vue)
- ✅ Accessibility: aria-labels on icon-only buttons (AppHeader, Home, PackageDetails, AccomodationPackages, AccomodationDetails)
- ⏳ **Still needs:** Image optimization to WebP (server-side / CDN config)
- ⏳ **Still needs:** Long cache-control headers on static assets (Nginx config)

---

## 🌐 Optional Nginx optimizations

```nginx
# Long cache for static assets
location ~* \.(jpg|jpeg|png|gif|webp|svg|ico|css|js|woff2|woff)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
    access_log off;
}

# Gzip / Brotli for HTML, JSON, CSS, JS
gzip on;
gzip_types text/plain text/css application/json application/javascript application/xml+rss text/javascript application/xml image/svg+xml;
gzip_min_length 1000;
```

---

## 📞 Questions

If anything is unclear, please reach out. All changes in `jayson/feat-seo-geo` are additive — they should not break any existing functionality. The accessibility and lazy-loading changes only add HTML attributes; they do not change the design or behavior.
