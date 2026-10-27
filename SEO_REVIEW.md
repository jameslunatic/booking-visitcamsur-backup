# SEO review

Reviewed locally on 20 October 2026 against `http://127.0.0.1:8000`, with Vite on port 5173 and the admin API at `https://qa.admin.visitcamsur.com/api`. Inertia SSR is commented out in `config/inertia.php`, so the first HTML response is the Blade shell plus the Inertia page payload. `SeoHead` writes the title, description, canonical, Open Graph, Twitter tags, and one JSON-LD script after JavaScript runs.

Google’s Rich Results Test and the Schema.org Validator were not run. Both need a public URL, and this environment is localhost.

## How the head is built

- Public pages use `resources/js/components/SeoHead.vue`. It renders one Inertia `Head`, so a client navigation replaces the previous page block.
- Document titles go through `pageTitle()` in `resources/js/utils/seo.ts`. The homepage title stays `VisitCamSur | Book CamSur Tours, Hotels & Packages`. Other titles use `{name} | VisitCamSur` and are shortened to about 60 characters.
- Canonical and `og:url` come from the absolute Ziggy route for the active locale.
- `resources/views/app.blade.php` keeps one Inertia-managed title, robots, hreflang, verification tags, and one sitewide Organization JSON-LD. Pages do not print a second top-level Organization. An Article may include a nested publisher Organization.
- JSON-LD is omitted when the required name, price, image, or rating is missing. Listing pages emit `ItemList` only when the loaded list has items. FAQ answers on Home and FAQS stay in the document with `v-show`.
- Package, accommodation, article, and event detail routes receive a server fallback from `DetailPageController`. Experience and destination details do not.

## What was verified after JavaScript

| Page | Result |
| --- | --- |
| `/en` direct load | One title (50 characters), one description, canonical `http://127.0.0.1:8000/en`. JSON-LD is Organization plus a graph of WebSite, TouristDestination, and FAQPage. FAQPage has the five home questions. Collapsed answers stay in the DOM. |
| Home → `/en/tour-package` | Previous FAQ graph is gone. Title `CamSur Tour Packages \| VisitCamSur`. ItemList of 8. First item URL `/en/packages/35`. |
| Client navigation to `/en/packages/35` | Title `The Golden Hour Getaway \| VisitCamSur`. Product name and offer price `2870` match the API. Image is the CloudFront photo. No aggregate rating, because the API rating is empty. Types: Organization + Product. |
| Direct `/en/accommodations/16` | Title matches the API name. LodgingBusiness. `priceRange` `PHP 17300.21` matches `total_amount`. |
| Direct `/en/events/4` | Title, visible heading, description, `startDate`, and free offer price `0` match the API. No location node, because the API has no venue text. |
| Direct `/en/packages/999999` | Fallback title `Tour Package \| VisitCamSur` and the translated fallback description. `og:image` is the logo. JSON-LD is Organization only. No Product. |
| `/en/articles` | ItemList `numberOfItems` 233, matching the API count. First item is Daldagon Peak at `/en/articles/235` with no query string. |
| `/en/articles/235` | Article headline `Daldagon Peak`, image present, canonical without the card query string. One top-level Organization. Publisher is nested on the Article. |
| `/en/experiences` | ItemList of 6. |
| `/en/experiences/1/articles/214` | First paint title is `CamSur Experience \| VisitCamSur`. After the client fetch, title and TouristAttraction name become `What to do?`. |
| `/en/winter-packages` | ItemList of 4. |
| `/en/upcoming-events-packages` | Visible empty state. Organization only. ItemList correctly omitted. |
| `/en/faqs` | Title `CamSur FAQs \| VisitCamSur`. FAQPage follows the visible questions. Filtering to Beaches & islands left the three matching questions. |
| `/en/help-center` | FAQPage with 8 questions. |
| `/en/contact-us`, `/en/privacy-policy`, `/en/terms-of-use`, `/en/how-to-get-here/airplane` | WebPage, one title, locale canonical. |
| `/en/cwc` | TouristAttraction. Image `…/images/CWC Assets/bgx.jpg`. Title truncated to 60 characters. |
| `/en/gota` | Resort. Page body renders. |
| `/en/villas` | WebPage. Title truncated to 60 characters. |

Client navigation replaces the previous page script. Checked pages had one `title`, one description, one canonical, the Blade Organization script, and one page JSON-LD script.

Desktop layout of the home FAQ, a package, a stay, an event, articles, and category pages still rendered. The home and FAQS chevron is a 40px circle; open state is `rotate: 180deg`. At a 390px viewport the home page had no horizontal overflow. A mobile screenshot timed out, so the mobile pixels were not captured.

These routes were wired in code and were not opened in the browser during this pass: destinations listing, a destination detail, bus, and private vehicle.

## Validation issues

1. **First HTML response is the homepage head on every URL.** A raw-HTML audit of `/en`, `/en/tour-package`, `/en/packages/35`, `/en/packages/999999`, `/en/accommodations/16`, `/en/events/4`, `/en/faqs`, `/en/help-center`, `/en/contact-us`, `/en/cwc`, and `/en/privacy-policy` found the same result on each: one title (`VisitCamSur | Book CamSur Tours, Hotels & Packages`), zero description metas, zero canonicals, and one JSON-LD script (Organization). Page metadata appears after hydration. Google can execute JavaScript. A crawler that reads only the first HTML sees the homepage title on every URL.

2. **Experience and destination details have no server fallback.** `/en/experiences/1/articles/214` shows the generic title until the client request returns. Destination detail follows the same pattern.

3. **Long category and villa titles are cut at about 60 characters.** CWC and Villa Del Rey both rendered with an ellipsis inside the 60-character limit.

4. **Public validators were not executed.** Localhost cannot be submitted to the Rich Results Test or the Schema.org Validator. The in-browser checks confirm the JSON parses and the expected `@type` values are present.

5. **Sitemap and page head disagree in a few places.** `SitemapController::siteUrl()` is hardcoded to `https://book.visitcamsur.com`. `/faqs` is a public FAQ page and is absent from the sitemap. Events, destination details, and experience details are absent. `/reviews` and `/chat-with-us` are listed, and those Vue pages emit no description, canonical, or JSON-LD. `/en/camsur-pickleball` is listed and can render the in-app category page, while the unprefixed `/camsur-pickleball` redirects to `https://pickleball.camsur.com/`.

6. **Article cards append the whole record as a query string.** The ItemList URL for article 235 is clean. The card `href` still carries `fallback[...]`. Shared card links are noisy.

7. **Empty-description and missing-image behavior is implemented and only partly observed.** A missing package omits Product and uses the logo for `og:image`. A live package with a photo keeps that photo in the Product node. A live record that has a name and an empty description or an empty image was not found in this pass.

8. **Upcoming events currently have no ItemList** because the API list is empty. That matches the rule.

## Vue page review

`SeoHead` is the only component that should write public metadata. Child category components should keep rendering content and leave the head to the page that owns the route.

### Already using SeoHead

| Vue file | Route | Schema | Notes |
| --- | --- | --- | --- |
| `pages/Home.vue` | `/` | WebSite, TouristDestination, FAQPage of the five home FAQs | Verified. Keep answers in the DOM. |
| `pages/TourPackages.vue` | `/tour-package` | ItemList → `packages.show` | Verified, 8 items. |
| `pages/PackageDetails.vue` | `/packages/{id}` | Product with Offer when a price exists | Verified against package 35 and the missing-id fallback. `seoImage` is separate from the logo used for social tags. |
| `pages/AccomodationPackages.vue` | `/accommodations` | ItemList → `accommodations.show` | Wired. Browser pass in this review did not re-open the listing. |
| `pages/AccomodationPackagesWinter.vue` | `/winter-packages` | ItemList | Verified, 4 items. |
| `pages/AccomodationDetails.vue` | `/accommodations/{id}` | LodgingBusiness | Verified on stay 16. Same image split as packages. |
| `pages/AccomodationPackagesUpcomingEvents.vue` | `/upcoming-events-packages` | ItemList only when events exist | Verified empty state. |
| `pages/EventDetails.vue` | `/events/{id}` | Event | Verified on event 4, including the server fallback. |
| `pages/Experiences.vue` | `/experiences` | ItemList, skipping rows with no article id | Verified, 6 items. Also imported by `Categories.vue`, but `experiences` is not a category route, so the two heads do not stack today. |
| `pages/ExperienceDetails.vue` | `/experiences/{id}/articles/{articleID}` | TouristAttraction | Verified after client fetch. Add a server fallback before relying on the first HTML title. |
| `pages/Destinations.vue` | `/destinations` | ItemList | Wired. The listing was not rechecked in the main window after the API returned (the API has 4 destinations). Same unused embed inside `Categories.vue`. |
| `pages/DestinationDetails.vue` | `/destinations/{id}` | TouristDestination | Wired. Not opened in the browser. No server fallback. |
| `pages/Articles.vue` | `/articles` | ItemList | Verified, 233 items. |
| `pages/ArticleDetails.vue` | `/articles/{id}` | Article | Verified on article 235. |
| `pages/Categories.vue` | `/{slug}` for `cwc`, `pili-grove`, `villa-del-rey`, `gota`, and localized `camsur-pickleball` | CWC TouristAttraction, Pili Grove TouristAttraction, pickleball SportsActivityLocation, Gota Resort, Villa Del Rey LodgingBusiness | CWC and Gota verified. This file owns the head for those URLs. `keywords` in `seoMap` are unused because `SeoHead` does not emit a keywords meta. |
| `pages/FAQS.vue` | `/faqs` | FAQPage of the questions currently visible | Verified, including topic filter. Missing from the sitemap. |
| `pages/HelpCenter.vue` | `/help-center` | FAQPage of its own eight questions | Verified. |
| `pages/ContactUs.vue` | `/contact-us` | WebPage | Verified. `/contact` is not this route. |
| `pages/PrivacyPolicy.vue` | `/privacy-policy` | WebPage | Verified. |
| `pages/TermsOfUse.vue` | `/terms-of-use` | WebPage | Verified in an iframe audit. |
| `pages/HowToGetHere/Airplane.vue` | `/how-to-get-here/airplane` | WebPage | Verified. |
| `pages/HowToGetHere/Bus.vue` | `/how-to-get-here/bus` | WebPage | Same pattern as airplane. Not opened in the browser. |
| `pages/HowToGetHere/PrivateVehicle.vue` | `/how-to-get-here/private-vehicle` | WebPage | Same pattern as airplane. Not opened in the browser. |
| `pages/Villas/Villas.vue` | `/villas`, and embedded on `/villa-del-rey` | WebPage only when the Inertia component is `Villas/Villas` | `/villas` verified. The category embed correctly leaves the head to `Categories.vue`. |

### Public routes worth adding SeoHead

| Vue file | Route | Recommendation |
| --- | --- | --- |
| `pages/Reviews.vue` | `/reviews` | In the sitemap and has no `<Head>` at all. Add `SeoHead` with a WebPage. Review markup is useful only when a review has a real author, body, and the item it reviews. The page currently calls `https://admin.visitcamsur.com/api/reviews` directly, so a later schema pass should use the same API base as the rest of the site. |
| `pages/CWC/ZeachBar.vue` | `/cwc/zeach-bar` | Public menu, listed in the sitemap, title is only `Zeach Bar`. Add `SeoHead` and a WebPage. A Menu or FoodEstablishment node is useful once each item has a name and a price from the CWC menu API. |
| `pages/CWC/ZeachBarDetail.vue` | `/cwc/zeach-bar/{id}` | Title is the menu-item name or `Menu Item`, with no description or canonical. Add `SeoHead`. A MenuItem node is useful when the item has a name; omit price and image when the API omits them. |
| `pages/ChatWithUs.vue` | `/chat-with-us` | Listed in the sitemap. The page is a heading plus the site chrome and has no head tags. A one-line WebPage is enough if the page stays public. It is a weak landing page. |

`pages/home_test.vue` (`/home_test`) already has its own `Head` and points a booking URL at `https://book.visitcamsur.com/`. Leave it off the public SEO set. It should be excluded from indexing.

### Keep the current title and add no new schema

These pages are booking, payment, account, or authentication flows. A public Product or Offer graph here would describe a private session.

| Vue file | Route | Current head |
| --- | --- | --- |
| `pages/BookingPage.vue` | `/packages/{id}/book` | Translated booking title |
| `pages/CartBookingPage.vue` | `/cart-booking` | Translated cart-booking title |
| `pages/TripCart.vue` | `/trip-cart` | Trip-cart title |
| `pages/BookingSummary.vue` | `/booking-summary` | Booking-summary title |
| `pages/UnionBankSuccess.vue` | `/unionbank/success` | Processing title |
| `pages/UserBookings.vue` | `/my-bookings` | No head component |
| `pages/UserBookingDetails.vue` | `/my-bookings/{reference}` | No head component |
| `pages/UserProfile.vue` | `/profile` | No head component |
| `pages/UserLikedPackages.vue` | `/profile/liked-packages` | No head component |
| `pages/UserFavoriteActivities.vue` | `/profile/favorite-activities` | No head component |
| `pages/UserLikedDestinations.vue` | `/profile/liked-destinations` | No head component |
| `pages/Setting.vue` | `/setting` | No head component |
| `pages/settings/Profile.vue` | settings profile | `Profile settings` |
| `pages/settings/Password.vue` | settings password | `Password settings` |
| `pages/settings/Appearance.vue` | settings appearance | `Appearance settings` |
| `pages/Dashboard.vue` | `/dashboard` | `Dashboard` |
| `pages/auth/Login.vue` | login | Translated title with ` - Visit CamSur` |
| `pages/auth/Register.vue` | register | Translated title with ` - Visit CamSur` |
| `pages/auth/ForgotPassword.vue` | forgot password | Translated title |
| `pages/auth/ResetPassword.vue` | reset password | Translated title |
| `pages/auth/VerifyEmail.vue` | verify email | Translated title |
| `pages/auth/ConfirmPassword.vue` | confirm password | Translated title |

A later pass can add `noindex` on these routes. That is separate from giving them WebPage or Product schema.

### Routed through another page, so they should not grow their own head

`Categories.vue` renders these as the page body. The parent already emits `SeoHead` for the slugs that are actually routed (`cwc`, `pili-grove`, `villa-del-rey`, `gota`, localized `camsur-pickleball`).

| Vue file | Used as |
| --- | --- |
| `pages/CWC.vue` | Body of `/cwc`. The old `/cwc` route that rendered this file directly is commented out. |
| `pages/Categories/PiliGrove.vue` | Body of `/pili-grove`. |
| `pages/Categories/Gota.vue` | Body of `/gota`. `Categories/Gota copy.vue` is an unused copy. |
| `pages/Categories/PickleBall.vue` | Body of localized `/camsur-pickleball`. |
| `pages/Villas/Villas.vue` | Body of `/villa-del-rey`, with its own `SeoHead` switched off. |

These imports exist in `Categories.vue` and their slugs are not in the route constraint, so they are not public URLs today:

`Categories/Foods.vue`, `Categories/Hotels.vue`, `Categories/Hotspring.vue`, `Categories/Islands.vue`, `Categories/Lake.vue`, `Categories/Mountains.vue`, `Categories/Waterfalls.vue`, `Categories/What-to-do.vue`, `pages/Experiences.vue`, `pages/Destinations.vue`.

`Categories/TourPackages_old.vue` still contains `<Head title="Tour Packages" />`. The `tour-package` slug is commented out of the category route map, and the live listing is `TourPackages.vue`. If that old component is mounted again, its `Head` will overwrite the category head. Remove that `Head` before reviving the embed.

### Unused page files

Do not add SEO to these unless a route starts rendering them:

- `pages/Welcome.vue` (`<Head title="Welcome">`)
- `pages/WinterPackages.vue` (the live winter route renders `AccomodationPackagesWinter.vue`)
- `pages/Villas/Villas copy.vue` (`<Head title="Villas" />`)
- `pages/Categories/Gota copy.vue`

### Shared components

| Component | SEO use |
| --- | --- |
| `components/SeoHead.vue` | The only head writer for public pages. Keep it as a render function. Inertia drops component nodes placed inside `Head`, and a real `<script>` tag in a Vue template is stripped by the compiler. |
| `components/FaqAnswer.vue` | Renders FAQ body copy. Useful only as visible answer text. It should not emit JSON-LD of its own. |
| `components/Reviews.vue` | Review UI. Useful later as the source of review text on a package or stay, and only when the API provides both a rating and a review count. |
| `components/AppHeader.vue`, `AppFooter.vue`, `Breadcrumbs.vue` | Navigation and footer links. BreadcrumbList schema is possible later from the real breadcrumb trail. The header and footer should not add meta tags. |
| Layouts and `components/ui/*` | No page-level metadata. |

## Completed 27 October 2026

Checked against `http://127.0.0.1:8000` with the Inertia SSR server and `bootstrap/ssr/ssr.js`.

- The first HTML response has one title, one description, one canonical, and the page JSON-LD while SSR is running. Package 35 is `The Golden Hour Getaway | VisitCamSur` with Product and Offer. Article 235 is `Daldagon Peak | VisitCamSur`. Experience 1 / article 214 is `What to do? | VisitCamSur` with TouristAttraction. Destination 5 is `Hunongan Cove | VisitCamSur` with TouristDestination. The Blade title is used only when SSR does not return a head.
- Experience and destination details receive a server fallback. Destination data comes from the admin API. `https://www.visitcamsur.com/api/destinations/{id}` returns marketing-site HTML, so it cannot supply the name. The destinations listing now reads `VITE_EXTERNAL_API_BASE/destinations`. The browser showed an ItemList of 4, first item Hunongan Cove, at `/en/destinations/5` with no fallback query.
- Bus renders `Bus to CamSur | VisitCamSur`. Private vehicle renders `Drive to CamSur | VisitCamSur`.
- Reviews, Zeach Bar, and Chat with Us have a WebPage. Zeach Bar item 1 becomes `Cereal Bowl | VisitCamSur` with MenuItem price `265.00` after the menu loads.
- Sitemap URLs use `APP_URL`. This machine's value is `http://localhost`. The sitemap includes `/faqs`, `/events/{id}`, `/destinations/{id}`, and `/experiences/{id}/articles/{articleId}`. It does not list pickleball. `/en/camsur-pickleball` returns 302 to `https://pickleball.camsur.com/`.
- Booking, cart, account, auth, and `/home_test` send `noindex, nofollow` in the first HTML. Login's title is `Log in - Visit CamSur`. Those pages did not get Product or WebPage schema.
- Article cards link to `/en/articles/235` with no `fallback` query.

## Still outside this codebase

1. QA and production each need their own SSR process. `INERTIA_SSR_ENABLED` defaults to true, and the bundle path is `bootstrap/ssr/ssr.js`. Supervisor still has to run `php artisan inertia:start-ssr` on qa.book.visitcamsur.com and on book.visitcamsur.com, then restart it after every deploy. `APP_URL` on each server must be that server's public origin.
2. Rich Results Test and Schema.org Validator still need a public URL. Localhost cannot be submitted.
3. `/home_test` is noindex. Its SSR render stops because the template calls `route()` before Ziggy is available on the server, so the first HTML title stays the site fallback until JavaScript runs.