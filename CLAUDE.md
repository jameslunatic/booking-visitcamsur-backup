# CLAUDE.md — Visit CamSur Booking Site

Laravel + Inertia.js + Vue 3 (TypeScript, Vite, Tailwind 4). No vue-router: routes live in `routes/web.php` and each renders a page with `Inertia::render('Name', props)`. Pages are in `resources/js/pages/*.vue`, shared components in `resources/js/components/`. The data API is the separate admin project (`VITE_EXTERNAL_API_BASE`, includes `/api`).

## Working rules (for Claude)

- No git or GitHub commands (no commit, push, PR, gh). The user commits.
- Do not run builds just to preview.
- Browser: Claude uses the built-in browser (the `mcp__Claude_Browser__*` tools) to check pages and UI changes that PHP tests cannot show. Only against the local dev server (`localhost`), never production URLs, and never with real credentials or real bookings. The site calls the admin API at `VITE_EXTERNAL_API_BASE`: before testing any page that posts data (review, booking, payment), check that it points at a local or test admin, never the live one, and ask the user if it is unclear. Prefer `get_page_text` / `read_page` over screenshots to save tokens. Start the dev server with `preview_start` (Vite dev, not a build). Do not sign out of anything the user is signed in to.
- No deployment or CI config.
- Discuss before changing: when the user asks to investigate or "let's discuss", report findings and ask focused questions first. Do not edit code until the user confirms the direction.
- Keep token use low: short replies, Grep/Glob before Read, read large files with offsets.
- Subagents: use `Explore` for broad searches and multi-file tracing; keep design decisions and edits in the main thread.
- Prefer existing skills, connectors and plugins over manual work when they fit.
- Tests and commands run only in the throwaway Docker sandbox, never against a real database or the live API:
  `bash scripts/sandbox.sh php artisan test --compact` (full suite) or `--filter=Name`
  `bash scripts/sandbox.sh npx vue-tsc --noEmit` (type check)
  The sandbox has no network, in-memory SQLite and a random `APP_KEY`. Use `SANDBOX_NETWORK=bridge` only when a command truly needs the internet (for example `npm ci`).
  Tests that render a page call `$this->withoutVite()` because there is no build.

## Conventions

- Vue 3 `<script setup lang="ts">`, Inertia for navigation, Tailwind for styling, accessible markup.
- Texts: never hard-code UI strings. Use `t('group.key')` in script and `$t('group.key')` in templates.
- Locales: `resources/js/locales/{en,de,fr,ja,ko,zh}.json`, nested keys, `{name}` placeholders. Add every new key to all six files: there is no English fallback, so a missing key shows "translation unavailable". Have a native speaker review non-English strings.
- Pages are served under `/{locale}/...` (`SetLocale` middleware, `URL::defaults` so `route()` needs no locale). Un-prefixed URLs use the `visitcamsur_locale` cookie, else English.
- API calls: `axios` or `fetch` with `import.meta.env.VITE_EXTERNAL_API_BASE`. Guests send no token; logged-in users send `Authorization: Bearer <localStorage token>`.
- New env keys: names only in `.env.example`.
- Keep changes small and reversible.
- Commit messages: at the end of a finished phase, write a detailed Conventional Commits message (type(scope): summary, then a bullet list of changes and tests). Claude does not run git. Never add a Co-Authored-By line.

## Review link (QR) page

- Route `/{locale}/review/{bookingReference}?token=...` renders `BookingReview.vue`. The link comes from the admin project's review QR email or screen.
- It calls the admin API `GET|POST /review-links/{reference}?token=`. States: `invalid` (404), `not_ready` (neutral line only, no booking details), `ready` (form), `submitted` (review already submitted). No account is needed; a logged-in owner's token is sent so the review is credited to them.
- The form is the shared `components/ReviewForm.vue`, also used by `UserBookingDetails.vue`.
