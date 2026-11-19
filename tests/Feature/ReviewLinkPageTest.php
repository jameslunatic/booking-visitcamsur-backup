<?php

use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    // There is no Vite build in the test environment.
    $this->withoutVite();
});

it('renders the review page in every locale without a login', function (string $locale) {
    $this->get("/{$locale}/review/TOUR-2026-ABC123?token=secret")
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('BookingReview')
            ->where('bookingReference', 'TOUR-2026-ABC123'));
})->with(['en', 'de', 'fr', 'ja', 'ko', 'zh']);

it('does not put the token into the page props', function () {
    $this->get('/en/review/TOUR-2026-ABC123?token=secret-token-value')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->missing('token'));
});

// The URL carries a secret token, so search engines must be told to skip it. The site has one
// robots tag (resources/views/app.blade.php); a second, conflicting one would be sloppy.
it('marks the review page noindex with a single robots tag', function () {
    $html = $this->get('/en/review/TOUR-2026-ABC123?token=secret')->assertOk()->getContent();

    expect(substr_count($html, 'name="robots"'))->toBe(1)
        ->and($html)->toContain('name="robots" content="noindex, nofollow"');
});

it('keeps the public reviews list indexable', function () {
    $html = $this->get('/en/reviews')->assertOk()->getContent();

    expect($html)->toContain('name="robots" content="index, follow');
});

it('has a named review route', function () {
    expect(route('review', ['locale' => 'en', 'bookingReference' => 'TOUR-2026-ABC123'], false))
        ->toBe('/en/review/TOUR-2026-ABC123');
});

// The admin email and QR link have no language prefix, so the redirect must keep the token.
it('keeps the token when an un-prefixed review link is redirected to a locale', function () {
    $response = $this->get('/review/TOUR-2026-ABC123?token=secret-token-value');

    $response->assertRedirect();
    expect($response->headers->get('Location'))
        ->toMatch('#/(en|de|fr|ja|ko|zh)/review/TOUR-2026-ABC123\?token=secret-token-value$#');
});

function localeKeys(string $locale, string $group): array
{
    $messages = json_decode(file_get_contents(resource_path("js/locales/{$locale}.json")), true, flags: JSON_THROW_ON_ERROR);

    return array_keys($messages[$group] ?? []);
}

// A key missing from a non-English locale renders "translation unavailable", so guard every group the review flow uses.
it('has every review key in all six locales', function (string $locale, string $group) {
    $expected = localeKeys('en', $group);

    expect($expected)->not->toBeEmpty();

    foreach ($expected as $key) {
        expect(localeKeys($locale, $group))->toContain($key);
    }
})->with(function () {
    foreach (['en', 'de', 'fr', 'ja', 'ko', 'zh'] as $locale) {
        yield "{$locale} reviewLink" => [$locale, 'reviewLink'];
        yield "{$locale} bookingDetails" => [$locale, 'bookingDetails'];
        yield "{$locale} reviews" => [$locale, 'reviews'];
        yield "{$locale} guestPhoto" => [$locale, 'guestPhoto'];
    }
});
