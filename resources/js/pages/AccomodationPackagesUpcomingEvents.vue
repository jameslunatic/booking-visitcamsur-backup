<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import { eventCollectionUrls, fetchAllEvents } from '@/utils/eventsApi';
import { locale, t } from '@/utils/i18n';
import { Head, router } from '@inertiajs/vue3';
import axios from 'axios';
import { computed, onMounted, ref } from 'vue';

defineOptions({
    name: 'AccomodationPackagesUpcomingEvents',
});

const EVENTS_API = eventCollectionUrls()[0];
const EVENTS_CACHE_KEY = `upcomingEventsList:${EVENTS_API}`;
const DATE_LOCALES: Record<string, string> = {
    en: 'en-US',
    de: 'de-DE',
    fr: 'fr-FR',
    ja: 'ja-JP',
    ko: 'ko-KR',
    zh: 'zh-CN',
};
const KNOWN_EVENT_TYPES = ['sports', 'cultural', 'festival', 'music', 'food'];

const user = ref(null);
const isLoadingUser = ref(true);

const fetchUser = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
        isLoadingUser.value = false;
        return;
    }

    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

    try {
        const res = await axios.get(`${import.meta.env.VITE_EXTERNAL_API_BASE}/user`);
        user.value = res.data;
    } catch (err) {
        console.error('Invalid token or expired', err);
    } finally {
        isLoadingUser.value = false;
    }
};

const events = ref<any[]>([]);
const loadingPackages = ref(true);
const packagesError = ref('');

const currentPage = ref(1);
const lastPage = ref(1);
const selectedTag = ref('');
const focusedEvent = ref('');

function eventImages(item: any): string[] {
    const fromList = (item?.images || []).map((img: any) => img?.full_url || img?.url).filter(Boolean);
    if (fromList.length) return fromList;
    if (item?.first_image_url) return [item.first_image_url];
    return [];
}

function formatEventDuration(item: any) {
    if (!item?.start_date || !item?.end_date) return '';
    const start = new Date(item.start_date);
    const end = new Date(item.end_date);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return '';

    const dayMs = 1000 * 60 * 60 * 24;
    const span = Math.round((end.getTime() - start.getTime()) / dayMs);
    const days = Math.max(1, span + 1);
    const nights = Math.max(0, days - 1);

    if (nights === 0) return `${days} ${days === 1 ? t('common.day') : t('common.days')}`;
    return `${days} ${days === 1 ? t('common.day') : t('common.days')}, ${nights} ${nights === 1 ? t('common.night') : t('common.nights')}`;
}

function formatEventDates(item: any) {
    if (!item?.end_date) return '';

    const opts: Intl.DateTimeFormatOptions = {
        month: 'short',
        day: '2-digit',
    };

    return new Date(item.end_date).toLocaleDateString(DATE_LOCALES[locale.value] || 'en-US', opts);
}

function eventTypeLabel(type: string) {
    const key = String(type || '').toLowerCase();
    if (KNOWN_EVENT_TYPES.includes(key)) return t(`events.types.${key}`);
    const label = key.replace(/[-_]/g, ' ');
    return label.charAt(0).toUpperCase() + label.slice(1);
}

function formatUsd(value: number) {
    return Number(value).toLocaleString(undefined, {
        minimumFractionDigits: value % 1 === 0 ? 0 : 2,
        maximumFractionDigits: 2,
    });
}

function manilaDateKey(value: string | Date): string {
    return new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Manila',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    }).format(typeof value === 'string' ? new Date(value) : value);
}

function isCurrentEvent(event: any): boolean {
    if (event?.is_active === false) return false;

    const endValue = event?.end_date || event?.start_date;
    if (!endValue) return true;

    const end = new Date(endValue);
    if (Number.isNaN(end.getTime())) return true;

    return manilaDateKey(end) >= manilaDateKey(new Date());
}

function applyEventList(list: any[], page = 1, last = 1) {
    events.value = list
        .filter((event: any) => isCurrentEvent(event))
        .sort((a: any, b: any) => new Date(a.start_date).getTime() - new Date(b.start_date).getTime());

    currentPage.value = page;
    lastPage.value = last;
}

function readEventCache() {
    const cache = localStorage.getItem(EVENTS_CACHE_KEY);
    if (!cache) return null;
    try {
        const parsed = JSON.parse(cache);
        if (!eventCollectionUrls().includes(parsed?.source) || !Array.isArray(parsed.data)) return null;
        return parsed;
    } catch {
        return null;
    }
}

async function fetchEvents() {
    loadingPackages.value = true;
    packagesError.value = '';

    try {
        const { items, source } = await fetchAllEvents();
        applyEventList(items);
        localStorage.removeItem('upcomingEventsList');
        localStorage.setItem(
            EVENTS_CACHE_KEY,
            JSON.stringify({
                source,
                data: events.value,
                currentPage: currentPage.value,
                lastPage: lastPage.value,
                timestamp: Date.now(),
            }),
        );
    } catch (e) {
        console.error(e);
        const cached = readEventCache();
        if (cached) {
            applyEventList(cached.data, cached.currentPage || 1, cached.lastPage || 1);
            packagesError.value = '';
        } else {
            packagesError.value = 'events.loadError';
        }
    } finally {
        loadingPackages.value = false;
    }
}

const filterPackages = computed(() => {
    let list = [...events.value];

    if (selectedTag.value) {
        const tag = selectedTag.value.toLowerCase();
        list = list.filter((event) => {
            if (String(event.type || '').toLowerCase() === tag) return true;
            return [...(event.seasonal_tags || []), ...(event.featured_tags || [])].some(
                (item) => String(item.slug || item.name || '').toLowerCase() === tag,
            );
        });
    }

    if (focusedEvent.value) {
        const focus = focusedEvent.value.toLowerCase();
        list.sort((a, b) => {
            const aMatch = String(a.slug || a.id).toLowerCase() === focus ? -1 : 0;
            const bMatch = String(b.slug || b.id).toLowerCase() === focus ? -1 : 0;
            return aMatch - bMatch;
        });
    }

    return list;
});

const allTags = computed(() => {
    const map = new Map<string, { slug: string; name: string }>();

    events.value.forEach((event) => {
        if (event.type && !map.has(event.type)) {
            map.set(event.type, {
                slug: event.type,
                name: eventTypeLabel(event.type),
            });
        }

        [...(event.seasonal_tags || []), ...(event.featured_tags || [])].forEach((tag: any) => {
            if (tag?.slug && !map.has(tag.slug)) {
                map.set(tag.slug, { slug: tag.slug, name: tag.name || tag.slug });
            }
        });
    });

    return Array.from(map.values());
});

function viewEventPackages(item: any) {
    if (!item?.id) return;
    router.visit(route('events.show', { locale: locale.value, id: item.id }));
}

onMounted(() => {
    document.body.style.overflow = 'auto';
    focusedEvent.value = new URLSearchParams(window.location.search).get('event') || '';
    fetchUser();
    fetchEvents();
});
</script>

<template>
    <Head>
        <title>{{ $t('meta.upcomingEvents.title') }}</title>
        <meta name="description" :content="$t('meta.upcomingEvents.description')" />
        <meta
            name="keywords"
            content="CamSur events, Camarines Sur festivals, event packages CamSur, Bicol festivals, festival packages Philippines"
        />
        <link rel="canonical" href="https://book.visitcamsur.com/upcoming-events-packages" />

        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://book.visitcamsur.com/upcoming-events-packages" />
        <meta property="og:title" :content="$t('meta.upcomingEvents.ogTitle')" />
        <meta property="og:description" :content="$t('meta.upcomingEvents.description')" />
        <meta property="og:image" content="https://book.visitcamsur.com/images/Home%20Assets/offers.png" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" :content="$t('meta.upcomingEvents.ogTitle')" />
        <meta name="twitter:description" :content="$t('meta.upcomingEvents.description')" />
        <meta name="twitter:image" content="https://book.visitcamsur.com/images/Home%20Assets/offers.png" />
    </Head>

    <div
        class="relative flex min-h-screen flex-col bg-gradient-to-b from-[var(--color-skyblue)] via-[var(--color-skyblue-light)] to-transparent"
        style="background: linear-gradient(to bottom, var(--color-skyblue) 0%, var(--color-skyblue-light) 30%, transparent 60%)"
    >
        <div
            class="pointer-events-none absolute top-0 left-0 h-96 w-full bg-cover bg-center bg-no-repeat opacity-30"
            style="background-image: url('/images/bgg.png')"
        ></div>
        <AppHeader :user="user" overlay :on-light="false" />
        <section class="container mx-auto mt-8 max-w-6xl flex-1 px-4 md:my-10">
            <div class="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h2 class="text-lg font-bold text-black md:text-xl">{{ $t('home.upcomingEvents') }}</h2>
                    <p class="text-xs text-slate-700 md:text-sm">{{ $t('accommodations.subtitle') }}</p>
                </div>

                <div v-if="allTags.length" class="relative inline-block w-48">
                    <select
                        v-model="selectedTag"
                        class="w-full appearance-none rounded-lg border border-gray-300 bg-white px-4 py-2 pr-10 text-sm shadow-sm transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    >
                        <option value="">{{ $t('accommodations.allPackages') }}</option>
                        <option v-for="tag in allTags" :key="tag.slug" :value="tag.slug">
                            {{ tag.name }}
                        </option>
                    </select>
                    <div class="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-500">
                        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </div>
            </div>

            <div v-if="loadingPackages" class="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                <div v-for="n in 3" :key="n" class="h-[28rem] animate-pulse rounded-2xl bg-white/70"></div>
            </div>

            <div v-else-if="packagesError && !filterPackages.length" class="mt-10 text-center text-red-600">
                {{ $t(packagesError) }}
            </div>

            <div v-else-if="!filterPackages.length" class="mt-10 text-center text-slate-600">
                {{ $t('events.empty') }}
            </div>

            <div v-else class="mt-6 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
                <article
                    v-for="item in filterPackages"
                    :key="item.id"
                    class="flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl bg-white shadow-sm"
                    @click="viewEventPackages(item)"
                >
                    <div class="h-44 shrink-0 overflow-hidden bg-gray-100">
                        <img
                            :src="eventImages(item)[0] || '/images/logo_blue.png'"
                            :alt="item.title"
                            class="h-full w-full object-cover"
                            @error="
                                (event) => {
                                    const target = event.target as HTMLImageElement;
                                    if (target) target.src = '/images/logo_blue.png';
                                }
                            "
                        />
                    </div>

                    <div class="flex flex-1 flex-col px-5 pt-4 pb-5">
                        <h3 class="line-clamp-2 min-h-12 text-base leading-6 font-bold text-slate-900">
                            {{ item.title }}
                        </h3>
                        <p class="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-slate-500">
                            {{ item.short_description || item.description || '\u00a0' }}
                        </p>

                        <div class="mt-3 flex h-7 items-center">
                            <span
                                v-if="formatEventDates(item)"
                                class="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2 py-1 text-xs font-medium text-blue-600"
                            >
                                <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                                    <circle cx="12" cy="12" r="8" />
                                    <path stroke-linecap="round" d="M12 8v4l2.5 1.5" />
                                </svg>
                                {{ formatEventDates(item) }}
                            </span>
                        </div>

                        <div class="mt-4 flex min-h-[7.25rem] flex-col rounded-xl border border-sky-100 bg-sky-50/80 px-3 py-3">
                            <p class="text-[10px] font-bold tracking-wide text-gray-400 uppercase">
                                {{ $t('accommodations.priceStartsAt') }}
                            </p>
                            <p class="mt-1 text-2xl leading-none font-extrabold text-sky-500">
                                <template v-if="item.is_free">{{ $t('events.free') }}</template>
                                <template v-else-if="item.price != null">${{ formatUsd(Number(item.price)) }}</template>
                                <template v-else>—</template>
                            </p>
                            <p class="mt-2 line-clamp-2 min-h-8 border-t border-sky-100 pt-2 text-[11px] leading-4 text-gray-400">
                                {{ item.venue || item.address || $t('accommodations.lowestPriceNote') }}
                            </p>
                        </div>

                        <button
                            type="button"
                            class="mt-auto w-full rounded-lg bg-sky-400 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-500"
                            @click.stop="viewEventPackages(item)"
                        >
                            {{ $t('actions.viewPackages') }}
                        </button>
                    </div>
                </article>
            </div>
        </section>
        <AppFooter />
    </div>
</template>
