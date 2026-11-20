<?php

use App\Http\Controllers\DetailPageController;
use App\Http\Controllers\SitemapController;
use App\Http\Middleware\SetLocale;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

$pages = [
    // 'tour-package' => 'TourPackages',
    'cwc' => 'CWC',
    'pili-grove' => 'PiliGrove',
    'villa-del-rey' => 'VillaDelRey',
    'gota' => 'Gota',
];

// Dynamic sitemap — generated from admin API + static routes (Phase 4)
Route::get('/sitemap.xml', [SitemapController::class, 'index'])->name('sitemap');

// CamSur Pickleball now lives on its own site. Redirect every request for the
// old internal URL to the external site. Inertia::location() returns a 409 with
// an X-Inertia-Location header for Inertia (XHR) visits and a 302 for direct
// browser hits, so both a cached front-end bundle and a bookmarked link end up
// on https://pickleball.camsur.com/. This route is declared BEFORE the generic
// /{slug} route so it always wins.
Route::get('/camsur-pickleball', function () {
    return Inertia::location('https://pickleball.camsur.com/');
})->name('camsur-pickleball.redirect');

// Payment gateway return URL — kept un-prefixed so the URL registered with the
// gateway keeps working unchanged.
Route::get('/unionbank/success', function () {
    return Inertia::render('UnionBankSuccess');
})->name('unionbank.success');

Route::get('dashboard', action: function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';

// Constrain this route so it doesn't catch auth routes like /login or /register.
//
// 'camsur-pickleball' is intentionally kept in the slug pattern (but NOT in
// $pages) so Ziggy's `wheres` still accepts it. Older/cached front-end bundles
// call route('categories.show', { slug: 'camsur-pickleball' }); if the pattern
// rejected that slug, Ziggy would THROW and crash the whole CategoryIcons
// component (making every icon disappear). Because @routes injects this pattern
// fresh on each page load, allowing the slug here fixes the crash immediately —
// even for stale cached JS. Actual navigation to /camsur-pickleball still hits
// the dedicated redirect route declared above (it wins by registration order).
$slugPattern = array_merge(array_keys($pages), ['camsur-pickleball']);

// Public pages live under a language prefix: /en/..., /ko/..., etc.
// SetLocale reads the prefix and sets it as the URL default, so existing
// route('name', ...) calls (PHP and Ziggy) keep working without passing it.
Route::prefix('{locale}')->where(['locale' => implode('|', SetLocale::SUPPORTED)])->group(function () use ($slugPattern) {
    Route::get('/', function () {
        return Inertia::render('Home');
    })->name('home');

    Route::get('/home_test', function () {
        return Inertia::render('home_test');
    })->name('home_test');

    Route::get('/camsur-pickleball', function () {
        return Inertia::location('https://pickleball.camsur.com/');
    })->name('camsur-pickleball.locale');

    Route::get('/{slug}', function ($slug) {
        // Safety net: if this ever renders for pickleball (e.g. redirect route
        // removed), send it to the external site instead of a missing page.
        if ($slug === 'camsur-pickleball') {
            return Inertia::location('https://pickleball.camsur.com/');
        }

        return Inertia::render("Categories", [
            'slug' => $slug,
            'label' => ucwords(str_replace('-', ' ', $slug))
        ]);
    })->whereIn('slug', $slugPattern)->name('categories.show');

    Route::get('/booking/{id}', function () {
        return inertia('BookingPage'); // or return view('booking-page');
    });

    Route::get('/trip-cart', function () {
        return Inertia::render('TripCart');
    })->name('trip-cart');

    Route::get('/cart-booking', function () {
        return Inertia::render('CartBookingPage');
    })->name('cart-booking');

    Route::get('/tour-package', function () {
        return Inertia::render('TourPackages');
    })->name('tour-package');

    Route::get('/packages/{id}', [DetailPageController::class, 'package'])->name('packages.show');

    Route::get('/accommodations', function () {
        return Inertia::render('AccomodationPackages');
    })->name('accommodations');

    Route::get('/winter-packages', function () {
        return Inertia::render('AccomodationPackagesWinter');
    })->name('winter-packages');

    Route::get('/upcoming-events-packages', function () {
        return Inertia::render('AccomodationPackagesUpcomingEvents');
    })->name('upcoming-events');

    Route::get('/events/{id}', [DetailPageController::class, 'event'])->name('events.show');

    Route::get('/accommodations/{id}', [DetailPageController::class, 'accommodation'])->name('accommodations.show');

    Route::get('/destinations/{id}', [DetailPageController::class, 'destination'])->name('destinations.show');

    // Route::get('/experiences/{id}', function ($id) {
    //     $fallback = request()->input('fallback');
    //     return Inertia::render('ExperienceDetails', ['id' => $id, 'fallback' => $fallback]);
    // })->name('experiences.show');

    Route::get('/experiences/{id}/articles/{articleID}', [DetailPageController::class, 'experience'])->name('experiences.show');

    Route::get('/articles/{id}', [DetailPageController::class, 'article'])->name('articles.show');

    Route::get('/packages/{id}/book', function ($id) {
        $fallback = request()->input('fallback');
        return Inertia::render('BookingPage', ['id' => $id, 'fallback' => $fallback]);
    })->name('packages.book');

    Route::get('/destinations', function () {
        return Inertia::render('Destinations');
    })->name('destinations');

    Route::get('/experiences', function () {
        return Inertia::render('Experiences');
    })->name('experiences');

    Route::get('/articles', function () {
        return Inertia::render('Articles');
    })->name('articles');

    Route::get('/reviews', function () {
        return Inertia::render('Reviews');
    })->name('reviews');

    Route::get('profile', function () {
        return Inertia::render('UserProfile');
    })->name('profile.edit');

    Route::get('profile/liked-packages', function () {
        return Inertia::render('UserLikedPackages');
    })->name('profile.liked-packages');

    Route::get('profile/favorite-activities', function () {
        return Inertia::render('UserFavoriteActivities');
    })->name('profile.favorite-activities');

    Route::get('profile/liked-destinations', function () {
        return Inertia::render('UserLikedDestinations');
    })->name('profile.liked-destinations');

    Route::get('/privacy-policy', function () {
        return Inertia::render('PrivacyPolicy');
    })->name('privacy');

    Route::get('/terms-of-use', function () {
        return Inertia::render('TermsOfUse');
    })->name('terms');

    Route::get('/help-center', function () {
        return Inertia::render('HelpCenter');
    })->name('help');

    Route::get('/faqs', function () {
        return Inertia::render('FAQS');
    })->name('faqs');

    Route::get('/contact-us', function () {
        return Inertia::render('ContactUs');
    })->name('contact');

    Route::get('/chat-with-us', function () {
        return Inertia::render('ChatWithUs');
    })->name('chat');

    Route::get('/setting', function () {
        return Inertia::render('Setting');
    })->name('setting');

    Route::get('/booking-summary', function () {
        return Inertia::render('BookingSummary');
    })->name('booking-summary');

    Route::get('/my-bookings', function () {
        return Inertia::render('UserBookings');
    })->name('my-bookings');

    Route::get('/my-bookings/{reference}', function (string $reference) {
        return Inertia::render('UserBookingDetails', ['reference' => $reference]);
    })->name('my-bookings.show');

    // Review QR link: a guest, walk-in or owner reviews one stay. The signed token
    // in ?token= is read client-side and checked by the admin API.
    Route::get('/review/{bookingReference}', function (string $bookingReference) {
        return Inertia::render('BookingReview', ['bookingReference' => $bookingReference]);
    })->name('review');

    Route::get('/villas', function () {
        return Inertia::render('Villas/Villas');
    })->name('villas');

    Route::get('/cwc/zeach-bar', function () {
        return Inertia::render('CWC/ZeachBar');
    })->name('cwc.zeach-bar');

    Route::get('/cwc/zeach-bar/{id}', function ($id) {
        return Inertia::render('CWC/ZeachBarDetail', ['id' => $id]);
    })->name('cwc.zeach-bar.show');

    Route::get('/how-to-get-here/airplane', function () {
        return Inertia::render('HowToGetHere/Airplane');
    })->name('how-to-get-here.airplane');

    Route::get('/how-to-get-here/bus', function () {
        return Inertia::render('HowToGetHere/Bus');
    })->name('how-to-get-here.bus');

    Route::get('/how-to-get-here/private-vehicle', function () {
        return Inertia::render('HowToGetHere/PrivateVehicle');
    })->name('how-to-get-here.private-vehicle');

    // Route::get('/cwc', function () {
    //     return Inertia::render('CWC');
    // })->name('cwc');

    // Aliases matching the admin API resource names; they point at the
    // existing pages so current links and route names stay valid.
    Route::get('/tour-packages', fn () => redirect()->route('tour-package', request()->query(), 301));
    Route::get('/tour-packages/{id}', fn ($id) => redirect()->route('packages.show', ['id' => $id, ...request()->query()], 301));
    Route::get('/accommodation-packages', fn () => redirect()->route('accommodations', request()->query(), 301));
    Route::get('/accommodation-packages/{id}', fn ($id) => redirect()->route('accommodations.show', ['id' => $id, ...request()->query()], 301));
});

// Backward compatibility: un-prefixed public URLs (old links, bookmarks,
// hard-coded hrefs) redirect to the same path under the visitor's saved locale
// (English when none is saved), keeping the query string.
$redirectToLocale = function (Request $request) {
    $path = $request->path() === '/' ? '' : '/' . $request->path();
    $query = $request->getQueryString();

    return redirect('/' . SetLocale::preferred($request) . $path . ($query ? '?' . $query : ''), 301);
};

Route::get('/', $redirectToLocale);

Route::fallback(function (Request $request) use ($redirectToLocale) {
    if (! $request->isMethod('GET') || in_array($request->segment(1), SetLocale::SUPPORTED, true)) {
        abort(404);
    }

    return $redirectToLocale($request);
});
