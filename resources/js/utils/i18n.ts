import { router } from '@inertiajs/vue3';
import { computed, ref, type App } from 'vue';

import de from '@/locales/de.json';
import en from '@/locales/en.json';
import fr from '@/locales/fr.json';
import ja from '@/locales/ja.json';
import ko from '@/locales/ko.json';
import zh from '@/locales/zh.json';

export const SUPPORTED_LOCALES = ['en', 'ko', 'ja', 'zh', 'de', 'fr'] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';
export const LOCALE_STORAGE_KEY = 'visitcamsur_locale';

/** Native names, shown as-is in every UI language. */
export const LOCALE_LABELS: Record<Locale, string> = {
    en: 'English',
    ko: '한국어',
    ja: '日本語',
    zh: '中文',
    de: 'Deutsch',
    fr: 'Français',
};

type Messages = { [key: string]: string | Messages };
const messages: Record<Locale, Messages> = { en, ko, ja, zh, de, fr };

const OG_LOCALES: Record<Locale, string> = { en: 'en_PH', ko: 'ko_KR', ja: 'ja_JP', zh: 'zh_CN', de: 'de_DE', fr: 'fr_FR' };

export const isLocale = (value: unknown): value is Locale => SUPPORTED_LOCALES.includes(value as Locale);

const currentLocale = ref<Locale>(DEFAULT_LOCALE);
export const locale = computed(() => currentLocale.value);

const lookup = (locale: Locale, key: string): string | undefined => {
    let node: string | Messages | undefined = messages[locale];
    for (const part of key.split('.')) {
        if (node === undefined || typeof node === 'string') return undefined;
        node = node[part];
    }
    return typeof node === 'string' && node !== '' ? node : undefined;
};

// `{name}` inserts a param; `{name|one|other}` picks the singular when the param equals 1 (e.g. `{days} {days|day|days}`).
const interpolate = (text: string, params?: Record<string, string | number>) =>
    params
        ? text
              .replace(/\{(\w+)\|([^|{}]*)\|([^|{}]*)\}/g, (match, name, one, other) =>
                  name in params ? (Number(params[name]) === 1 ? one : other) : match,
              )
              .replace(/\{(\w+)\}/g, (match, name) => (name in params ? String(params[name]) : match))
        : text;

/**
 * Translate a key such as `navigation.tourPackages`, with `{name}` placeholders.
 *
 * A key missing from a non-English locale does NOT fall back to English: it
 * renders the localized "translation unavailable" string so gaps are visible.
 * A key missing from English itself (a developer error) renders the key.
 */
export function t(key: string, params?: Record<string, string | number>): string {
    const active = currentLocale.value;
    const text = lookup(active, key);
    if (text !== undefined) return interpolate(text, params);

    if (import.meta.env.DEV) console.warn(`[i18n] Missing "${key}" for locale "${active}"`);
    if (active === DEFAULT_LOCALE) return key;
    return lookup(active, 'common.unavailable') ?? 'Translation unavailable';
}

/**
 * Read a dynamic (API-provided) field in the active locale. Uses
 * `entity[`${field}_translations`][locale]` when the backend provides it and
 * falls back to the untranslated `entity[field]` otherwise.
 */
export function getTranslatedField<T extends Record<string, any>>(
    entity: T | null | undefined,
    fieldName: string,
    forLocale: Locale = currentLocale.value,
): any {
    if (!entity) return '';
    const translated = entity[`${fieldName}_translations`]?.[forLocale];
    if (translated !== undefined && translated !== null && translated !== '') return translated;
    return entity[fieldName] ?? '';
}

/**
 * Display label for a backend booking/payment status key ("confirmed",
 * "partially_paid", ...). The key itself is never changed. Statuses we have
 * no label for are backend data, so they are shown as-is.
 */
export function statusLabel(status: string | null | undefined): string {
    if (!status) return '—';
    const key = status.toLowerCase().replace(/[\s-]+/g, '_');
    return lookup(DEFAULT_LOCALE, `status.${key}`) !== undefined ? t(`status.${key}`) : status;
}

function persistLocale(value: Locale) {
    try {
        localStorage.setItem(LOCALE_STORAGE_KEY, value);
    } catch {
        // Storage can be unavailable (private mode); the URL still carries the locale.
    }
    // Mirror to a cookie so the server can redirect un-prefixed URLs to the saved choice.
    document.cookie = `${LOCALE_STORAGE_KEY}=${value}; path=/; max-age=31536000; SameSite=Lax`;
}

/** Same URL with its `/{locale}` segment swapped; query string and hash kept. */
export function localizedUrl(target: Locale, href: string = window.location.href): string {
    const url = new URL(href, window.location.origin);
    const segments = url.pathname.split('/').filter(Boolean);
    const routeSegments = isLocale(segments[0]) ? segments.slice(1) : segments;

    // Authentication routes are intentionally unprefixed. They use the saved
    // locale cookie/server fallback instead of a locale path segment.
    const authRoutes = [
        'login',
        'register',
        'forgot-password',
        'reset-password',
        'verify-email',
        'confirm-password',
        'email/verification-notification',
        'auth/google/redirect',
        'auth/google/callback',
    ];
    const authPath = authRoutes.some((path) => routeSegments[0] === path || (routeSegments[0] === path.split('/')[0] && routeSegments.length > 1));

    if (authPath) {
        // Remove any stale locale prefix from an old cached URL, but keep the
        // authentication route itself unprefixed.
        const normalized = isLocale(segments[0]) ? segments.slice(1) : segments;
        url.pathname = '/' + normalized.join('/');
    } else {
        if (isLocale(segments[0])) segments[0] = target;
        else segments.unshift(target);
        url.pathname = '/' + segments.join('/');
    }

    return url.pathname + url.search + url.hash;
}

export function switchLocale(target: Locale) {
    if (!isLocale(target)) return;
    persistLocale(target);
    if (target === currentLocale.value) return;

    // Update the current Vue page immediately. The Inertia visit still
    // synchronizes the server-side locale and route URL after navigation.
    applyLocale(target);
    router.visit(localizedUrl(target), { preserveScroll: true });
}

/** Keep <html lang>, og:locale and hreflang alternates in step with Inertia navigation. */
function syncDocument(active: Locale) {
    document.documentElement.lang = active;

    let og = document.head.querySelector('meta[property="og:locale"]');
    if (!og) {
        og = document.createElement('meta');
        og.setAttribute('property', 'og:locale');
        document.head.appendChild(og);
    }
    og.setAttribute('content', OG_LOCALES[active]);

    document.head.querySelectorAll('meta[property="og:locale:alternate"], link[rel="alternate"][hreflang]').forEach((el) => el.remove());
    for (const code of SUPPORTED_LOCALES) {
        if (code !== active) {
            const meta = document.createElement('meta');
            meta.setAttribute('property', 'og:locale:alternate');
            meta.setAttribute('content', OG_LOCALES[code]);
            document.head.appendChild(meta);
        }
    }
    if (!isLocale(window.location.pathname.split('/')[1])) return;
    const alternates: [string, Locale][] = [...SUPPORTED_LOCALES.map((code) => [code, code] as [string, Locale]), ['x-default', DEFAULT_LOCALE]];
    for (const [hreflang, code] of alternates) {
        const link = document.createElement('link');
        link.rel = 'alternate';
        link.hreflang = hreflang;
        link.href = window.location.origin + localizedUrl(code).replace(/[?#].*$/, '');
        document.head.appendChild(link);
    }
}

type ZiggyConfig = { defaults?: Record<string, string> };

/** `@routes` declares `const Ziggy`, which route() reads but which is not on globalThis until published. */
function ziggyConfig(): ZiggyConfig | undefined {
    const published = (globalThis as { Ziggy?: ZiggyConfig }).Ziggy;
    if (published) return published;

    try {
        const lexical = (0, eval)('typeof Ziggy === "undefined" ? undefined : Ziggy') as ZiggyConfig | undefined;
        if (lexical) {
            (globalThis as { Ziggy?: ZiggyConfig }).Ziggy = lexical;
            return lexical;
        }
    } catch {
        // The Blade script is absent during some tests.
    }

    return undefined;
}

function applyLocale(value: unknown) {
    const next = isLocale(value) ? value : DEFAULT_LOCALE;
    currentLocale.value = next;
    // Ziggy's route() reads this config on each call. Replace the locale default
    // so later visits, including Home, stay on the language chosen on this page.
    const ziggy = ziggyConfig();
    if (ziggy) ziggy.defaults = { ...(ziggy.defaults ?? {}), locale: next };
    if (typeof document !== 'undefined') syncDocument(next);
}

export const i18n = {
    install(app: App, options: { initialLocale?: unknown } = {}) {
        applyLocale(options.initialLocale);

        // The URL (via the server's currentLocale prop) always wins over storage.
        if (typeof window !== 'undefined') {
            try {
                const saved = localStorage.getItem(LOCALE_STORAGE_KEY);
                if (isLocale(saved)) persistLocale(saved);
            } catch {
                // ignore
            }
            router.on('navigate', (event) => applyLocale(event.detail.page.props.currentLocale));
        }

        app.config.globalProperties.$t = t;
        app.config.globalProperties.$tf = getTranslatedField;
        app.config.globalProperties.$status = statusLabel;
    },
};

export function useI18n() {
    return { t, locale, getTranslatedField, statusLabel, switchLocale, localizedUrl };
}
