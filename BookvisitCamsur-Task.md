# Book Visit CamSur — finished tasks

Written 6 November 2026 for the booking site at `booking-visit-camsur`. The longer SEO audit lives in `SEO_REVIEW.md`. This note records the work that is finished in the codebase.

Checked locally at `http://127.0.0.1:8000` with Vite on port 5173. `https://qabook.visitcamsur.com` did not resolve from this machine, so the live QA site still needs a deploy before these FAQ changes appear there.

## 1. SEO and structured data

Finished 27 October 2026. Details and the page-by-page table are in `SEO_REVIEW.md`.

- Public pages share one `SeoHead`. A visit replaces the previous title, description, canonical, Open Graph, Twitter tags, and page JSON-LD. The Blade layout keeps one Inertia-managed title, hreflang, robots, verification, and one sitewide Organization. Pages do not print a second top-level Organization.
- Titles use `{name} | VisitCamSur`, about 60 characters. The homepage title stays `VisitCamSur | Book CamSur Tours, Hotels & Packages`. Canonical and `og:url` come from the absolute Ziggy route for the active locale.
- JSON-LD is omitted when a required name, price, image, or rating is missing. Listings emit `ItemList` only when the loaded list has items. FAQ answers on Home and FAQS stay in the document with `v-show`.
- With the SSR bundle running, the first HTML includes the page head. Package 35, article 235, experience 1 / article 214, and destination 5 were checked. Experience and destination details have a server fallback. The destinations list reads `VITE_EXTERNAL_API_BASE/destinations`.
- Reviews, Zeach Bar, Zeach Bar detail, and Chat with Us have a WebPage. Zeach Bar item 1 renders as a MenuItem when a price exists.
- The sitemap is built from `APP_URL` and includes FAQs, events, destinations, and experience articles. Booking, cart, account, auth, and `/home_test` send `noindex, nofollow` and do not get Product or WebPage schema.
- Article and destination cards no longer put fallback data in the query string.

## 2. FAQ page

Finished 6 November 2026 on `resources/js/pages/FAQS.vue`.

### Language

Topic titles, questions, and the answers that open on click follow the active language: English, Deutsch, Français, 日本語, 한국어, and 中文. The five FAQ boxes on the home page use the same copy.

| Piece | Where |
| --- | --- |
| English source | `resources/js/data/faqs.json` |
| Translations | `resources/js/data/faq-i18n/{de,fr,ja,ko,zh}.json` |
| Lookup | `topicsForLocale()` and `homeFaqsForLocale()` in `resources/js/data/faqs.ts` |
| FAQ page | `pageTopics` in `FAQS.vue`, driven by the current locale |
| Home boxes | `homeFaqs` in `Home.vue` |

Package labels on the stay answers (loading, price on request, winter package, Gota rates, flexible stay, duration, guest count) use the `faqs.*` strings in `resources/js/locales/{en,de,fr,ja,ko,zh}.json`.

Place and brand names stay untranslated so they can stay highlighted: Camarines Sur, CWC, Naga City, Caramoan, Siruma, Villa Del Rey, Pili Grove, CamSur, and the other names in `faqHighlights`. API package titles and prices stay as published.

Example, the first planning question in Korean:

- Question: Camarines Sur를 방문하기 가장 좋은 달은 언제인가요?
- Opened answer: 3월부터 5월이 대체로 가장 건조하고, Caramoan Islands와 Siruma의 바다가 잔잔한 시기입니다…

The same three planning items (best months, Pili from Naga City, what to bring) are translated in every locale file, including the paragraphs shown after the row is opened.

### Dropdown

Each question row is one button, including the circular arrow. Clicking it opens that answer and turns the arrow up. Clicking again closes it. Answers use `v-show`, so the text stays in the page for the FAQPage JSON-LD.

### Header logo

`logo_white.png` is a white mark. On the pale FAQ background it looked like a blank white image. `AppHeader.vue` keeps a solid header on the FAQ page and uses `logo_blue.png`, so the mark stays visible.

## What was checked

| Check | Result |
| --- | --- |
| `/de/faqs` | Topic chips, questions, and opened answers in German. Title `CamSur-FAQ \| VisitCamSur`. |
| `/ja/faqs` | Planning question and its opened answer in Japanese. Logo `src` is `/images/logo_blue.png`. |
| Language menu, 日本語 → Français | Topic titles, questions, and the already-open answer switched to French. |
| `/ko/faqs` after a full reload | All 18 questions and their answers in Korean, including the three planning items. |
| Chevron | `rotate: 180deg` while a row is expanded. Answer text color is dark (`rgb(10, 10, 10)`). |

A tab that was still on `public/build/assets` kept the English FAQ body after the menu had already changed language. A full reload picks up the current page.

## Still outside this codebase

1. Deploy this branch before `qabook.visitcamsur.com` and `book.visitcamsur.com` show the translated FAQ body, the solid FAQ header, or the latest SEO head.
2. QA and production each need `php artisan inertia:start-ssr` under Supervisor, restarted after every deploy. `APP_URL` on each server must be that server’s public origin. See the closing section of `SEO_REVIEW.md`.
3. Google Rich Results Test and the Schema.org Validator still need a public URL.
