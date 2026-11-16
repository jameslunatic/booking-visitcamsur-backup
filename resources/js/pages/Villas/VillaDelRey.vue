<script setup lang="ts">
import ImageSlot from '@/components/Villas/ImageSlot.vue';
import AppHeader from '@/components/AppHeader.vue';
import { locale, t } from '@/utils/i18n';
import { Link, router } from '@inertiajs/vue3';
import axios from 'axios';
import { computed, onMounted, ref } from 'vue';

defineOptions({
    name: 'VillaDelRey',
});

const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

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
        const res = await axios.get(`${API_BASE}/user`);
        user.value = res.data;
    } catch (err) {
        console.error('Invalid token or expired', err);
    } finally {
        isLoadingUser.value = false;
    }
};

type Stay = {
    id: number;
    title?: string;
    slug?: string;
    room_type?: string;
    description?: string;
    summary?: string;
    status?: string;
    availability?: string;
    number_of_pax?: number;
    number_of_guests?: number;
    floor_area?: string | number;
    area?: string | number;
    beds?: string | number;
    bed_type?: string;
    number_of_beds?: number;
    total_amount?: number;
    amount_per_pax?: number;
    total_amount_usd?: number;
    rating?: number;
    average_rating?: number;
    reviews_count?: number;
    review_count?: number;
    seasonal_tags?: { slug?: string }[];
};

const stays = ref<Stay[]>([]);
const winterStays = ref<Stay[]>([]);
const loadingStays = ref(true);
const loadingWinter = ref(true);
const staysError = ref(false);
const winterError = ref(false);

const isListedStay = (item: Stay) => {
    const hasValidSlug = Boolean(item.slug) && item.slug !== 'n/a';
    const hasNoSeasonalTags = !item.seasonal_tags || item.seasonal_tags.length === 0;
    const isValidRoomType = ['Cabana', 'Dwell', 'Cabin', 'Villa'].includes(item.room_type || '');
    return hasValidSlug && hasNoSeasonalTags && isValidRoomType;
};

const isWinterStay = (item: Stay) => item.seasonal_tags?.some((tag) => tag.slug === 'winter-package') ?? false;

async function loadStays() {
    try {
        const res = await fetch(`${API_BASE}/accommodation-packages`, {
            headers: { Accept: 'application/json' },
        });
        if (!res.ok) throw new Error('Failed to fetch accommodation packages');
        const data = await res.json();
        const rows = Array.isArray(data.data) ? data.data : data;
        stays.value = Array.isArray(rows) ? rows.filter(isListedStay) : [];
    } catch {
        staysError.value = true;
    } finally {
        loadingStays.value = false;
    }
}

async function loadWinter() {
    try {
        const res = await fetch(`${API_BASE}/accommodation-packages?seasonal_tags=winter-package`, {
            headers: { Accept: 'application/json' },
        });
        if (!res.ok) throw new Error('Failed to fetch winter packages');
        const data = await res.json();
        const rows = Array.isArray(data.data) ? data.data : data;
        winterStays.value = Array.isArray(rows) ? rows.filter(isWinterStay) : [];
    } catch {
        winterError.value = true;
    } finally {
        loadingWinter.value = false;
    }
}

const featured = computed(() => stays.value.find((item) => item.room_type === 'Villa') ?? null);

const roomTiles = [
    { type: 'Cabana', slot: 'Room 01 — pitched-roof exterior' },
    { type: 'Dwell', slot: 'Room 02 — green exterior' },
    { type: 'Cabin', slot: 'Room 03 — modern white exterior' },
] as const;

const tileStays = computed(() =>
    roomTiles.map((tile) => ({
        ...tile,
        stay: stays.value.find((item) => item.room_type === tile.type) ?? null,
    })),
);

const winterFeature = computed(() => winterStays.value[0] ?? null);

const mosaics = [
    {
        type: 'Cabana',
        supportA: 'Cabana — supporting photo 01',
        supportB: 'Cabana — supporting photo 02',
        main: 'Cabana — tall main photo',
    },
    {
        type: 'Dwell',
        supportA: 'Dwell — supporting photo 01',
        supportB: 'Dwell — supporting photo 02',
        main: 'Dwell — tall main photo',
    },
    {
        type: 'Cabin',
        supportA: 'Cabin — supporting photo 01',
        supportB: 'Cabin — supporting photo 02',
        main: 'Cabin — tall main photo',
    },
] as const;

const mosaicStays = computed(() =>
    mosaics.map((mosaic) => ({
        ...mosaic,
        stay: winterStays.value.find((item) => item.room_type === mosaic.type) ?? null,
    })),
);

const guestsLabel = (count: number | null) => {
    if (!count) return '';
    if (count === 1) return t('venues.villaDelRey.guestOne', { count });
    return t('venues.villaDelRey.guestsCount', { count });
};

const guestsOf = (stay: Stay | null) => {
    const count = Number(stay?.number_of_pax ?? stay?.number_of_guests ?? 0);
    return count > 0 ? count : null;
};

const bedsOf = (stay: Stay | null) => {
    if (!stay) return '';
    if (stay.number_of_beds) return String(stay.number_of_beds);
    if (stay.bed_type) return String(stay.bed_type);
    if (stay.beds) return String(stay.beds);
    return '';
};

const areaOf = (stay: Stay | null) => {
    const area = stay?.floor_area ?? stay?.area;
    return area ? String(area) : '';
};

const summaryOf = (stay: Stay | null) => stay?.summary || stay?.description || '';

const statusOf = (stay: Stay | null) => {
    const status = stay?.status || stay?.availability;
    return typeof status === 'string' && status.trim() ? status : '';
};

const priceOf = (stay: Stay | null) => {
    const php = Number(stay?.total_amount ?? stay?.amount_per_pax ?? 0);
    return php > 0 ? php : null;
};

const usdOf = (stay: Stay | null) => {
    const usd = Number(stay?.total_amount_usd ?? 0);
    return usd > 0 ? usd : null;
};

const ratingOf = (stay: Stay | null) => {
    const rating = Number(stay?.rating ?? stay?.average_rating ?? 0);
    return rating > 0 ? rating : null;
};

const reviewsOf = (stay: Stay | null) => {
    const count = Number(stay?.reviews_count ?? stay?.review_count ?? 0);
    return count > 0 ? count : null;
};

const starCount = (rating: number) => Math.round(Math.min(5, Math.max(0, rating)));

const money = (amount: number) => `₱${amount.toLocaleString()}`;

const detailsHref = (id: number) => route('accommodations.show', { locale: locale.value, id });

const checkIn = ref('');
const checkOut = ref('');
const adults = ref(1);
const children = ref(0);
const seniors = ref(0);
const chosenId = ref<number | null>(null);
const formMessage = ref('');

const guestTotal = computed(() => adults.value + children.value + seniors.value);

const todayIso = () => {
    const now = new Date();
    const pad = (value: number) => String(value).padStart(2, '0');
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
};

const bump = (field: 'adults' | 'children' | 'seniors', delta: number) => {
    const current = field === 'adults' ? adults.value : field === 'children' ? children.value : seniors.value;
    const next = current + delta;
    if (next < 0 || guestTotal.value - current + next > 10) return;
    if (field === 'adults') adults.value = next;
    if (field === 'children') children.value = next;
    if (field === 'seniors') seniors.value = next;
};

const dateProblem = (requireDates: boolean) => {
    const hasIn = Boolean(checkIn.value);
    const hasOut = Boolean(checkOut.value);
    if (!hasIn && !hasOut) return requireDates ? t('venues.villaDelRey.dateRequired') : '';
    if (!hasIn || !hasOut) return t('venues.villaDelRey.dateRequired');
    if (checkIn.value < todayIso()) return t('venues.villaDelRey.datePast');
    if (checkOut.value <= checkIn.value) return t('venues.villaDelRey.dateOrder');
    return '';
};

const visitBook = (id: number, requireDates: boolean) => {
    chosenId.value = id;
    if (guestTotal.value < 1 || guestTotal.value > 10) {
        formMessage.value = t('venues.villaDelRey.guestLimit');
        return;
    }
    const dates = dateProblem(requireDates);
    if (dates) {
        formMessage.value = dates;
        return;
    }
    formMessage.value = '';
    const params = new URLSearchParams({
        type: 'accommodation',
        adult: String(adults.value),
        child: String(children.value),
        senior: String(seniors.value),
    });
    if (checkIn.value) params.set('date', checkIn.value);
    router.visit(`${route('packages.book', { locale: locale.value, id })}?${params.toString()}`);
};

const checkAvailability = () => {
    if (!chosenId.value) {
        formMessage.value = t('venues.villaDelRey.choosePackage');
        return;
    }
    visitBook(chosenId.value, true);
};

const slides = [
    { name: 'Testimonial 01 — wakeboarding rider' },
    { name: 'Testimonial 02 — pool deck' },
    { name: 'Testimonial 03 — fairway morning' },
];
const slideIndex = ref(0);
const activeSlide = computed(() => slides[slideIndex.value]);

const showSlide = (index: number) => {
    slideIndex.value = (index + slides.length) % slides.length;
};

const onStoriesKey = (event: KeyboardEvent) => {
    if (event.key === 'ArrowLeft') showSlide(slideIndex.value - 1);
    if (event.key === 'ArrowRight') showSlide(slideIndex.value + 1);
};

const experiences = [
    {
        titleKey: 'venues.villaDelRey.wakeTitle',
        bodyKey: 'venues.villaDelRey.wakeBody',
        slot: 'Wakeboarding — rider and water spray',
        photoFirst: false,
    },
    {
        titleKey: 'venues.villaDelRey.golfTitle',
        bodyKey: 'venues.villaDelRey.golfBody',
        slot: 'Golf — driving range bays',
        photoFirst: true,
    },
    {
        titleKey: 'venues.villaDelRey.pickleTitle',
        bodyKey: 'venues.villaDelRey.pickleBody',
        slot: 'Pickleball — indoor blue and orange court',
        photoFirst: false,
    },
];

onMounted(() => {
    fetchUser();
    loadStays();
    loadWinter();
});
</script>

<template>
    <div class="bg-[#f6f1e8] font-sans text-[#5c564e]">
        <AppHeader :user="user" :is-loading="isLoadingUser" overlay />

        <section class="relative -mt-[88px] min-h-[760px]">
            <div class="absolute inset-0">
                <ImageSlot
                    name="Resort pool hero"
                    src="/images/Villas/Villa BG.png"
                    alt="Villa del Rey resort pool"
                    fill
                    dark
                    position="center center"
                />
            </div>
            <div class="relative z-10 flex flex-col items-center px-4 pt-36 pb-16 text-center text-white">
                <div class="mb-6 w-56">
                    <ImageSlot
                        name="Villa del Rey logo"
                        src="/images/Villas/logo.png"
                        alt="Villa del Rey"
                        ratio="3/2"
                        dark
                        fit="contain"
                    />
                </div>
                <h1 class="max-w-3xl font-serif text-4xl leading-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] md:text-5xl">
                    {{ t('venues.villaDelRey.heroTitle') }}
                </h1>
                <p class="mt-3 max-w-xl text-sm text-white/90 md:text-base">
                    {{ t('venues.villaDelRey.heroSupport') }}
                </p>

                <form
                    class="mt-8 w-[89%] rounded-2xl bg-[#1d5f93]/75 p-4 text-left shadow-lg backdrop-blur-sm md:p-5"
                    @submit.prevent="checkAvailability"
                >
                    <p class="mb-3 font-serif text-lg text-white">{{ t('venues.villaDelRey.reservation') }}</p>
                    <div class="flex flex-col gap-4 lg:flex-row lg:items-end">
                        <label class="flex flex-1 flex-col gap-1 text-xs text-white">
                            {{ t('venues.villaDelRey.checkIn') }}
                            <input v-model="checkIn" type="date" :min="todayIso()" class="rounded-lg bg-white px-3 py-2 text-sm text-[#16324f]" />
                        </label>
                        <label class="flex flex-1 flex-col gap-1 text-xs text-white">
                            {{ t('venues.villaDelRey.checkOut') }}
                            <input v-model="checkOut" type="date" :min="checkIn || todayIso()" class="rounded-lg bg-white px-3 py-2 text-sm text-[#16324f]" />
                        </label>
                        <div v-for="counter in [
                            { field: 'adults', label: t('venues.villaDelRey.adult'), value: adults },
                            { field: 'children', label: t('venues.villaDelRey.child'), value: children },
                            { field: 'senior', label: t('venues.villaDelRey.senior'), value: seniors },
                        ]" :key="counter.field" class="flex flex-col gap-1 text-xs text-white">
                            {{ counter.label }}
                            <div class="flex items-center gap-2">
                                <button
                                    type="button"
                                    class="flex size-8 items-center justify-center rounded-full border border-white text-lg leading-none focus-visible:ring-2 focus-visible:ring-white"
                                    :aria-label="t('venues.villaDelRey.decrease', { label: counter.label })"
                                    :disabled="counter.value === 0"
                                    @click="bump(counter.field === 'senior' ? 'seniors' : counter.field === 'children' ? 'children' : 'adults', -1)"
                                >
                                    −
                                </button>
                                <span class="min-w-5 text-center text-sm">{{ counter.value }}</span>
                                <button
                                    type="button"
                                    class="flex size-8 items-center justify-center rounded-full border border-white text-lg leading-none focus-visible:ring-2 focus-visible:ring-white"
                                    :aria-label="t('venues.villaDelRey.increase', { label: counter.label })"
                                    :disabled="guestTotal >= 10"
                                    @click="bump(counter.field === 'senior' ? 'seniors' : counter.field === 'children' ? 'children' : 'adults', 1)"
                                >
                                    +
                                </button>
                            </div>
                        </div>
                        <button
                            type="submit"
                            class="rounded-lg bg-[#035095] px-5 py-3 text-sm font-semibold text-white focus-visible:ring-2 focus-visible:ring-white lg:w-auto w-full"
                        >
                            {{ t('venues.villaDelRey.checkAvailability') }}
                        </button>
                    </div>
                    <p v-if="formMessage" class="mt-3 text-sm text-white" role="alert">{{ formMessage }}</p>
                </form>
            </div>
            <svg class="villa-wave relative z-10 block h-16 w-full" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
                <path fill="#7eb6e0" d="M0 42c180-36 360-36 540 0s360 36 540 0 360-36 360 0v48H0V42Z" />
                <path fill="#035095" d="M0 58c180-28 360-28 540 0s360 28 540 0 360-28 360 0v32H0V58Z" />
            </svg>
        </section>

        <section
            class="relative min-h-[240px] outline-none"
            style="aspect-ratio: 3.3 / 1"
            tabindex="0"
            role="region"
            :aria-label="t('venues.villaDelRey.storiesLabel')"
            @keydown="onStoriesKey"
        >
            <div class="absolute inset-0">
                <ImageSlot :name="activeSlide.name" fill dark :alt="activeSlide.name" />
            </div>
            <div class="absolute inset-0 bg-black/50" />
            <div class="absolute inset-0 z-10 flex flex-col items-center justify-center px-16 text-center text-white">
                <button
                    type="button"
                    class="absolute top-1/2 left-4 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 focus-visible:ring-2 focus-visible:ring-white"
                    :aria-label="t('venues.villaDelRey.previousSlide')"
                    @click="showSlide(slideIndex - 1)"
                >
                    ‹
                </button>
                <blockquote class="max-w-2xl font-serif text-xl md:text-3xl">
                    {{ t('venues.villaDelRey.testimonialQuote') }}
                </blockquote>
                <p class="mt-4 text-sm tracking-wide">{{ t('venues.villaDelRey.testimonialName') }}</p>
                <div class="mt-4 flex gap-2">
                    <button
                        v-for="(slide, index) in slides"
                        :key="slide.name"
                        type="button"
                        class="size-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-white"
                        :class="index === slideIndex ? 'bg-white' : 'bg-white/40'"
                        :aria-label="t('venues.villaDelRey.slideDot', { n: index + 1 })"
                        :aria-current="index === slideIndex ? 'true' : undefined"
                        @click="showSlide(index)"
                    />
                </div>
                <button
                    type="button"
                    class="absolute top-1/2 right-4 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 focus-visible:ring-2 focus-visible:ring-white"
                    :aria-label="t('venues.villaDelRey.nextSlide')"
                    @click="showSlide(slideIndex + 1)"
                >
                    ›
                </button>
            </div>
        </section>

        <section class="py-16">
            <h2 class="px-4 text-center font-serif text-5xl text-[#035095] md:text-6xl">{{ t('venues.villaDelRey.accommodation') }}</h2>
            <p class="mx-auto mt-4 max-w-3xl px-4 text-center">{{ t('venues.villaDelRey.accommodationIntro') }}</p>

            <p v-if="loadingStays" class="mt-10 px-4 text-center">{{ t('venues.villaDelRey.loading') }}</p>
            <p v-else-if="staysError" class="mt-10 px-4 text-center" role="alert">{{ t('venues.villaDelRey.loadError') }}</p>
            <p v-else-if="!featured" class="mt-10 px-4 text-center">{{ t('venues.villaDelRey.empty') }}</p>

            <div v-if="!loadingStays && featured" class="mt-10 grid items-center gap-4 px-4 md:grid-cols-2">
                <div class="relative">
                    <ImageSlot name="Featured villa — exterior and pool" ratio="3/2" alt="Featured villa exterior and pool" />
                    <div
                        v-if="featured.room_type || guestsOf(featured) || areaOf(featured)"
                        class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-4 pt-10 pb-4 text-right text-white drop-shadow"
                    >
                        <p v-if="featured.room_type" class="text-sm font-semibold tracking-wide">{{ featured.room_type }}</p>
                        <p v-if="guestsOf(featured) || areaOf(featured)" class="text-sm">
                            <span v-if="guestsOf(featured)">{{ guestsLabel(guestsOf(featured)) }}</span>
                            <span v-if="areaOf(featured)"> {{ areaOf(featured) }}</span>
                        </p>
                    </div>
                </div>
                <div class="px-2 md:px-10">
                    <div v-if="ratingOf(featured)" class="mb-3 flex items-center gap-2">
                        <span class="text-[#d4a017]" :aria-label="String(ratingOf(featured))">
                            <span v-for="star in 5" :key="star">{{ star <= starCount(ratingOf(featured) || 0) ? '★' : '☆' }}</span>
                        </span>
                        <span v-if="reviewsOf(featured)" class="text-sm">
                            {{ t('venues.villaDelRey.reviewsCount', { count: reviewsOf(featured) || 0 }) }}
                        </span>
                    </div>
                    <h3 class="font-serif text-4xl text-[#035095] md:text-5xl">{{ featured.title }}</h3>
                    <p v-if="summaryOf(featured)" class="mt-4 line-clamp-5">{{ summaryOf(featured) }}</p>
                    <dl class="mt-5 space-y-1 text-sm">
                        <div v-if="priceOf(featured)" class="flex gap-2">
                            <dt class="font-semibold text-[#16324f]">{{ t('venues.villaDelRey.startsFrom') }}</dt>
                            <dd>
                                {{ money(priceOf(featured) || 0) }}
                                <span v-if="usdOf(featured)"> · ${{ usdOf(featured)?.toLocaleString() }}</span>
                            </dd>
                        </div>
                        <div v-if="statusOf(featured)" class="flex gap-2">
                            <dt class="font-semibold text-[#16324f]">{{ t('venues.villaDelRey.status') }}</dt>
                            <dd>{{ statusOf(featured) }}</dd>
                        </div>
                        <div v-if="guestsOf(featured)" class="flex gap-2">
                            <dt class="font-semibold text-[#16324f]">{{ t('venues.villaDelRey.guests') }}</dt>
                            <dd>{{ guestsOf(featured) }}</dd>
                        </div>
                        <div v-if="bedsOf(featured)" class="flex gap-2">
                            <dt class="font-semibold text-[#16324f]">{{ t('venues.villaDelRey.beds') }}</dt>
                            <dd>{{ bedsOf(featured) }}</dd>
                        </div>
                    </dl>
                    <div class="mt-6 flex flex-wrap gap-3">
                        <button type="button" class="rounded-lg bg-[#035095] px-5 py-2.5 text-sm font-semibold text-white" @click="visitBook(featured.id, false)">
                            {{ t('venues.villaDelRey.bookNow') }}
                        </button>
                        <Link :href="detailsHref(featured.id)" class="rounded-lg border border-[#035095] px-5 py-2.5 text-sm font-semibold text-[#035095]">
                            {{ t('venues.villaDelRey.moreDetails') }}
                        </Link>
                    </div>
                </div>
            </div>

            <div class="mt-4 grid grid-cols-1 gap-3 px-4 sm:grid-cols-2 lg:grid-cols-3">
                <article v-for="tile in tileStays" :key="tile.slot" class="relative">
                    <ImageSlot :name="tile.slot" ratio="7/6" :alt="tile.slot" />
                    <Link
                        v-if="tile.stay"
                        :href="detailsHref(tile.stay.id)"
                        class="absolute inset-0"
                        :aria-label="tile.stay.title || tile.type"
                    />
                    <div class="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-4 pt-10 pb-4 text-right text-white drop-shadow">
                        <p class="text-sm font-semibold tracking-wide">{{ tile.stay?.room_type || tile.type }}</p>
                        <p v-if="tile.stay && (guestsOf(tile.stay) || areaOf(tile.stay))" class="text-sm">
                            <span v-if="guestsOf(tile.stay)">{{ guestsLabel(guestsOf(tile.stay)) }}</span>
                            <span v-if="areaOf(tile.stay)"> {{ areaOf(tile.stay) }}</span>
                        </p>
                        <p v-else-if="!loadingStays && !tile.stay" class="text-sm">{{ t('venues.villaDelRey.unavailable') }}</p>
                    </div>
                </article>
            </div>
        </section>

        <section>
            <article v-for="row in experiences" :key="row.slot" class="grid items-center md:grid-cols-2">
                <div
                    class="flex flex-col items-center justify-center px-6 py-12 text-center md:px-16"
                    :class="row.photoFirst ? 'order-1 md:order-2' : 'order-1'"
                >
                    <h2 class="font-serif text-3xl text-[#035095] md:text-4xl">{{ t(row.titleKey) }}</h2>
                    <p class="mt-4 max-w-md">{{ t(row.bodyKey) }}</p>
                </div>
                <div :class="row.photoFirst ? 'order-2 md:order-1' : 'order-2'">
                    <ImageSlot :name="row.slot" ratio="3/2" :alt="row.slot" />
                </div>
            </article>
        </section>

        <section class="py-16">
            <h2 class="px-4 text-center font-serif text-5xl text-[#035095] md:text-6xl">{{ t('venues.villaDelRey.winterTitle') }}</h2>
            <p class="mx-auto mt-4 max-w-3xl px-4 text-center">{{ t('venues.villaDelRey.winterIntro') }}</p>

            <p v-if="loadingWinter" class="mt-10 px-4 text-center">{{ t('venues.villaDelRey.loading') }}</p>
            <p v-else-if="winterError" class="mt-10 px-4 text-center" role="alert">{{ t('venues.villaDelRey.loadError') }}</p>

            <div class="mt-10 grid items-center gap-4 px-4 lg:grid-cols-2">
                <div class="grid grid-cols-2 gap-1.5">
                    <ImageSlot class="col-span-2" name="Winter feature — night wake park" ratio="16/9" alt="Winter feature night wake park" dark />
                    <ImageSlot name="Winter feature — wakeboard close-up" ratio="1/1" alt="Winter feature wakeboard close-up" />
                    <ImageSlot name="Winter feature — rider with board" ratio="1/1" alt="Winter feature rider with board" />
                </div>
                <div v-if="winterFeature" class="px-2 md:px-10">
                    <div v-if="ratingOf(winterFeature)" class="mb-3 flex items-center gap-2">
                        <span class="text-[#d4a017]">
                            <span v-for="star in 5" :key="star">{{ star <= starCount(ratingOf(winterFeature) || 0) ? '★' : '☆' }}</span>
                        </span>
                        <span v-if="reviewsOf(winterFeature)" class="text-sm">
                            {{ t('venues.villaDelRey.reviewsCount', { count: reviewsOf(winterFeature) || 0 }) }}
                        </span>
                    </div>
                    <h3 class="font-serif text-4xl text-[#035095] md:text-5xl">{{ winterFeature.title }}</h3>
                    <p v-if="summaryOf(winterFeature)" class="mt-4 line-clamp-5">{{ summaryOf(winterFeature) }}</p>
                    <dl class="mt-5 space-y-1 text-sm">
                        <div v-if="priceOf(winterFeature)" class="flex gap-2">
                            <dt class="font-semibold text-[#16324f]">{{ t('venues.villaDelRey.startsFrom') }}</dt>
                            <dd>
                                {{ money(priceOf(winterFeature) || 0) }}
                                <span v-if="usdOf(winterFeature)"> · ${{ usdOf(winterFeature)?.toLocaleString() }}</span>
                            </dd>
                        </div>
                        <div v-if="statusOf(winterFeature)" class="flex gap-2">
                            <dt class="font-semibold text-[#16324f]">{{ t('venues.villaDelRey.status') }}</dt>
                            <dd>{{ statusOf(winterFeature) }}</dd>
                        </div>
                        <div v-if="guestsOf(winterFeature)" class="flex gap-2">
                            <dt class="font-semibold text-[#16324f]">{{ t('venues.villaDelRey.guests') }}</dt>
                            <dd>{{ guestsOf(winterFeature) }}</dd>
                        </div>
                        <div v-if="bedsOf(winterFeature)" class="flex gap-2">
                            <dt class="font-semibold text-[#16324f]">{{ t('venues.villaDelRey.beds') }}</dt>
                            <dd>{{ bedsOf(winterFeature) }}</dd>
                        </div>
                    </dl>
                    <div class="mt-6 flex flex-wrap gap-3">
                        <button type="button" class="rounded-lg bg-[#035095] px-5 py-2.5 text-sm font-semibold text-white" @click="visitBook(winterFeature.id, false)">
                            {{ t('venues.villaDelRey.bookNow') }}
                        </button>
                        <Link :href="detailsHref(winterFeature.id)" class="rounded-lg border border-[#035095] px-5 py-2.5 text-sm font-semibold text-[#035095]">
                            {{ t('venues.villaDelRey.moreDetails') }}
                        </Link>
                    </div>
                </div>
                <p v-else-if="!loadingWinter && !winterError" class="px-4 text-center lg:text-left">{{ t('venues.villaDelRey.empty') }}</p>
            </div>

            <div class="mt-4 grid grid-cols-1 gap-3 px-4 lg:grid-cols-3">
                <article v-for="mosaic in mosaicStays" :key="mosaic.type">
                    <div class="grid grid-cols-2 grid-rows-2 gap-1.5">
                        <ImageSlot :name="mosaic.supportA" ratio="1/1" :alt="mosaic.supportA" />
                        <div class="relative row-span-2">
                            <ImageSlot :name="mosaic.main" :alt="mosaic.main" dark fill class="absolute inset-0" />
                            <div class="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-3 pt-8 pb-3 text-center text-white drop-shadow">
                                <p class="font-serif text-3xl">{{ mosaic.stay?.room_type || mosaic.type }}</p>
                                <p v-if="guestsOf(mosaic.stay)" class="text-sm">
                                    {{ guestsLabel(guestsOf(mosaic.stay)) }}
                                </p>
                                <p v-else-if="!loadingWinter && !mosaic.stay" class="text-sm">{{ t('venues.villaDelRey.unavailable') }}</p>
                            </div>
                        </div>
                        <ImageSlot :name="mosaic.supportB" ratio="1/1" :alt="mosaic.supportB" />
                    </div>
                </article>
            </div>
        </section>

        <section class="px-4 py-16 text-center">
            <h2 class="font-serif text-4xl text-[#2b7cb5]">{{ t('venues.villaDelRey.gettingHere') }}</h2>
            <p class="mx-auto mt-4 max-w-2xl">{{ t('venues.villaDelRey.gettingIntro') }}</p>
            <div class="mx-auto mt-8 grid max-w-4xl gap-8 text-left md:grid-cols-2">
                <div>
                    <h3 class="font-serif text-2xl text-[#035095]">{{ t('venues.villaDelRey.privateVehicle') }}</h3>
                    <p class="mt-2">{{ t('venues.villaDelRey.directionsPending') }}</p>
                </div>
                <div>
                    <h3 class="font-serif text-2xl text-[#035095]">{{ t('venues.villaDelRey.shuttle') }}</h3>
                    <p class="mt-2">{{ t('venues.villaDelRey.directionsPending') }}</p>
                </div>
            </div>
            <div class="mx-auto mt-8 w-[77%]">
                <ImageSlot name="Villa del Rey location map" ratio="16/9" alt="Villa del Rey location map" />
            </div>
        </section>

        <section class="px-4 pb-16">
            <h2 class="text-center font-serif text-3xl tracking-[0.2em] text-[#035095]">{{ t('venues.villaDelRey.ourSocial') }}</h2>
            <p class="mt-2 text-center">{{ t('venues.villaDelRey.socialName') }}</p>
            <div class="mt-6 flex gap-3 overflow-x-auto pb-2">
                <div v-for="photo in 10" :key="photo" class="w-36 shrink-0">
                    <ImageSlot :name="`Social photo ${String(photo).padStart(2, '0')}`" ratio="1/1" :alt="`Social photo ${String(photo).padStart(2, '0')}`" />
                </div>
            </div>
        </section>
    </div>
</template>
