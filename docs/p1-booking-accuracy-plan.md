# P1 booking accuracy and trust: plan (2026-11-16)

Scope: P1 items 1-7 from the review. P2 and P3 come later. Nothing here is published until the owner signs off the blocked items.

## Decisions already made

- P1 ships first, as its own change.
- No approved brand source exists yet ("Brand Brain" not found in the repo). Prices, contact details, golf wording, and transfer facts are not guessed.
- No policy pages exist. No draft policy text is written. Dead `#` links are removed until the owner supplies real text.
- Checklist first: the owner signs off the blocked items below before they are built.

## Owner sign-off checklist

Only the owner can answer these. Each one blocks the items listed.

- [ ] **Approved price source and PHP rates** for accommodation and tours, with occupancy and duration basis (blocks #3)
- [ ] **Airport:** confirm Naga Airport (WNP) at about 12 minutes to the Capitol Complex. Supply verified Daraga transfer details. Confirm the no-transfer promise covers the on-complex stay only (blocks #4)
- [ ] **Golf:** confirm the 9-hole Pili Grove allocation per booking, operating hours, and the wording "18 holes (two rounds of the 9-hole Pili Grove course)" (blocks #6)
- [ ] **One contact** for phone, email, and social, for the main header, footer, and booking contact page (blocks #7)
- [ ] **Policy text:** Terms and Conditions, plus cancellation and refund rules, written by the owner (blocks the real link in #2)
- [ ] **Events:** confirmed upcoming events, or an approved "no events" state (blocks #11 content)
- [ ] **Testimonials:** dated and sourced, or removed (blocks #12 testimonial item)
- [ ] **Package names and collections** for "The Ultimate Three-Day Escape" and "WAKECATION GETAWAY" (blocks #9)
- [ ] **Brand Brain:** where it lives and who approves facts

## Engineering work that can start now

| # | Work | Pass check |
|---|------|-----------|
| 1 | Remove sample lead guest, email, phone, and the September 2025 date from the booking summary. Show empty-state prompts. Derive each summary field from the form. | Untouched form shows no sample personal data or date. Edited values match the summary. |
| 2 | Remove the `#` links from Terms and Reservation Policy. Show neutral text until the owner supplies policy pages. Check whether existing click handlers open real content first. | No `#` links remain. Nothing points to an unwritten policy. |
| 5 | Hide `0.0 (0)` and `0 Booked` on tour cards. | No zero social proof renders. |
| 8 | Rename navigation: "Experiences" to "Stay & Packages", tours to "Tours & Activities", editorial to "Discover CamSur". Fix the `/61` breadcrumb to match the accommodation booked. | Labels match the page each link opens. |
| 11 | Remove the "JUNE — 2023" events section. Show an honest empty state until confirmed events exist. | No 2023 content on the homepage. |
| 12 | Fix "1 Days, 1 Nights", "8:AM", missing punctuation on `/61`, the stale 2025 footer, and the Instagram label/link mismatch (@cwcwakepark vs @visitcamsur). | Each string checked on the rendered page. |

## Blocked until sign-off

- #3 price basis: waits for the approved source and rates.
- #4 airport hierarchy: waits for verified transfer facts.
- #6 golf wording: waits for operations confirmation.
- #7 contact: waits for the owner's approved contact.
- #2 real policy links: waits for policy text.
- #9 package names: waits for the owner's decision.
- #11 event content and #12 testimonials: wait for the owner's content.

## Other open items found in the markdown files (not P1)

Booking repo (`SEO_REVIEW.md`, "Still outside this codebase"):
- QA and production each need an Inertia SSR process (`php artisan inertia:start-ssr`) under Supervisor, restarted after each deploy.
- Rich Results Test and Schema.org Validator need a public URL.
- `/home_test` SSR stops because the template calls `route()` before Ziggy is available on the server.
- `pages/Reviews.vue` has no `SeoHead` and calls the admin API directly.
- Pickleball is not in the sitemap.

Admin repo (`CLAUDE.md`, known gaps):
- Review QR work is uncommitted (see the earlier review).
- `reviews.reviewable_*` columns are candidates for a drop migration.
- `AccommodationPackage` rating stats are not maintained.
- USD prices exist only for accommodation and shuttle.
- Comment spam thresholds are hard-coded.
- Guest profile photo at booking is optional and not built.

Unchecked lists, not verified as done:
- `docs/api/banner-quick-reference.md` test list (admin).
- `docs/api/cwc-cart.md` mobile-app checklist.

## Verification (before anything is called done)

- Mobile widths: navigation, carousels, card readability, date picker, sticky CTA.
- Totals across dates, room variants, occupancy, and child and senior rules, in a safe test environment only.
- Analytics events never include guest personal data.
- No commit or push unless the owner asks.
