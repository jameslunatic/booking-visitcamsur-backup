<?php

test('redirects the bare root to a locale and serves the home page there', function () {
    // No Vite build in the test environment.
    $this->withoutVite();

    // The site is served under /{locale}; un-prefixed URLs redirect (SetLocale middleware).
    $this->get('/')->assertRedirect();

    $this->get('/en')->assertStatus(200);
});
