<script setup lang="ts">
import ImageSlot from '@/components/Villas/ImageSlot.vue';
import AppHeader from '@/components/AppHeader.vue';
import { locale, t } from '@/utils/i18n';
import { bindPageScroll } from '@/utils/pageScroll';
import { Link, router } from '@inertiajs/vue3';
import axios from 'axios';
import { computed, onMounted, onUnmounted, ref } from 'vue';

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

const winterStrip = [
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

const winterByType = (type: string) => winterStays.value.find((item) => item.room_type === type) ?? null;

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

const dateRangeLabel = computed(() => {
    const format = (value: string) => {
        const [year, month, day] = value.split('-').map(Number);
        if (!year || !month || !day) return '';
        return new Date(year, month - 1, day).toLocaleDateString(locale.value, { month: 'short', day: 'numeric' });
    };
    const end = (value: string) => {
        const [year, month, day] = value.split('-').map(Number);
        if (!year || !month || !day) return '';
        return new Date(year, month - 1, day).toLocaleDateString(locale.value, { month: 'short', day: 'numeric', year: '2-digit' });
    };
    if (checkIn.value && checkOut.value) return `${format(checkIn.value)} – ${end(checkOut.value)}`;
    return '';
});

const photoIndex = ref(0);
const photosPaused = ref(false);
const reduceMotion = ref(false);
const winterStripVisible = ref(false);
const winterPaused = ref(false);
const winterStripLine = ref<HTMLElement | null>(null);
const winterTrack = ref<HTMLElement | null>(null);
let photoTimer: ReturnType<typeof setInterval> | undefined;
let winterTimer: ReturnType<typeof setInterval> | undefined;
let winterObserver: IntersectionObserver | undefined;
let unbindWinterScroll = () => {};

const featuredPhotos = computed(() =>
    tileStays.value.map((tile) => ({
        slot: tile.slot,
        label: tile.stay?.room_type || tile.type,
    })),
);

const showPhoto = (index: number) => {
    const total = featuredPhotos.value.length || 1;
    photoIndex.value = (index + total) % total;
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

const advanceWinterStrip = () => {
    const track = winterTrack.value;
    if (!track || winterPaused.value) return;
    const step = track.clientWidth * 0.34;
    const max = track.scrollWidth - track.clientWidth;
    const next = track.scrollLeft + step;
    track.scrollTo({ left: next > max - 8 ? 0 : next, behavior: 'smooth' });
};

const revealWinterStrip = () => {
    if (winterStripVisible.value) return;
    const line = winterStripLine.value;
    if (!line) return;
    const top = line.getBoundingClientRect().top;
    if (top > window.innerHeight) return;
    winterStripVisible.value = true;
    winterObserver?.disconnect();
    unbindWinterScroll();
    if (!reduceMotion.value) winterTimer = setInterval(advanceWinterStrip, 3200);
};

onMounted(() => {
    fetchUser();
    loadStays();
    loadWinter();
    reduceMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduceMotion.value) {
        photoTimer = setInterval(() => {
            if (photosPaused.value) return;
            showPhoto(photoIndex.value + 1);
        }, 4500);
    }
    unbindWinterScroll = bindPageScroll(revealWinterStrip);
    if (winterStripLine.value) {
        winterObserver = new IntersectionObserver(() => revealWinterStrip(), { threshold: 0 });
        winterObserver.observe(winterStripLine.value);
    }
});

onUnmounted(() => {
    if (photoTimer) clearInterval(photoTimer);
    if (winterTimer) clearInterval(winterTimer);
    winterObserver?.disconnect();
    unbindWinterScroll();
});
</script>

<template>
    <div class="bg-white font-sans text-[#5c564e]">
        <AppHeader :user="user" :is-loading="isLoadingUser" />

        <section class="relative min-h-[calc(100svh-88px)]">
            <div class="absolute inset-0">
                <ImageSlot
                    name="Resort pool hero"
                    src="/images/Villas/Villa BG.png"
                    alt="Villa del Rey resort pool"
                    fill
                    position="center center"
                />
            </div>
            <div class="relative z-10 flex min-h-[calc(100svh-88px)] flex-col items-center px-4 pt-8 pb-6 text-center">
                <div class="mb-4 w-52">
                    <ImageSlot
                        name="Villa del Rey logo"
                        src="/images/Villas/logo.png"
                        alt="Villa del Rey"
                        ratio="3/2"
                        fit="contain"
                    />
                </div>
                <h1 class="max-w-3xl font-serif text-3xl text-[#035095] md:text-4xl">
                    {{ t('venues.villaDelRey.heroTitle') }}
                </h1>
                <p class="mt-2 max-w-xl text-sm text-[#16324f] md:text-base">
                    {{ t('venues.villaDelRey.heroSupport') }}
                </p>
                <div class="flex-1" />

                <form
                    class="villa-glass relative mt-8 w-fit max-w-[96%] overflow-hidden rounded-lg border border-white/80 bg-white/45 p-3 text-[#16324f] shadow-[0_12px_40px_rgba(8,30,55,0.22)] backdrop-blur-xl transition duration-300 hover:bg-white/55 md:p-4"
                    @submit.prevent="checkAvailability"
                >
                    <span class="villa-glass-sheen pointer-events-none absolute inset-y-0 w-1/3" aria-hidden="true" />
                    <div class="relative flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-5">
                        <p class="font-serif text-3xl text-[#16324f]">{{ t('venues.villaDelRey.reservation') }}</p>
                        <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-4">
                        <div class="flex min-w-48 flex-col text-left">
                            <span class="text-[11px] tracking-wide text-[#5c6b7a]">{{ t('venues.villaDelRey.chooseDate') }}</span>
                            <span v-if="dateRangeLabel" class="mt-0.5 text-sm font-medium text-[#16324f]">{{ dateRangeLabel }}</span>
                            <div class="mt-1 flex flex-wrap items-center gap-2 text-sm">
                                <input v-model="checkIn" type="date" :min="todayIso()" :aria-label="t('venues.villaDelRey.checkIn')" class="bg-transparent text-sm text-[#16324f] outline-none" />
                                <span aria-hidden="true">–</span>
                                <input v-model="checkOut" type="date" :min="checkIn || todayIso()" :aria-label="t('venues.villaDelRey.checkOut')" class="bg-transparent text-sm text-[#16324f] outline-none" />
                            </div>
                        </div>
                        <div class="flex flex-col gap-4 lg:ml-10 lg:flex-row lg:items-center lg:gap-4">
                        <div v-for="counter in [
                            { field: 'adults', label: t('venues.villaDelRey.adult'), value: adults },
                            { field: 'children', label: t('venues.villaDelRey.child'), value: children },
                            { field: 'senior', label: t('venues.villaDelRey.senior'), value: seniors },
                        ]" :key="counter.field" class="flex flex-col items-center gap-1 text-xs text-[#5c6b7a]">
                            {{ counter.label }}
                            <div class="flex items-center gap-2 text-[#16324f]">
                                <button
                                    type="button"
                                    class="flex size-8 items-center justify-center rounded-full border border-[#1a3a52]/70 bg-white/50 text-lg leading-none transition hover:bg-[#16324f] hover:text-white focus-visible:ring-2 focus-visible:ring-[#035095] active:scale-90 disabled:opacity-40"
                                    :aria-label="t('venues.villaDelRey.decrease', { label: counter.label })"
                                    :disabled="counter.value === 0"
                                    @click="bump(counter.field === 'senior' ? 'seniors' : counter.field === 'children' ? 'children' : 'adults', -1)"
                                >
                                    −
                                </button>
                                <span class="min-w-4 text-center text-sm font-medium">{{ counter.value }}</span>
                                <button
                                    type="button"
                                    class="flex size-8 items-center justify-center rounded-full border border-[#1a3a52]/70 bg-white/50 text-lg leading-none transition hover:bg-[#16324f] hover:text-white focus-visible:ring-2 focus-visible:ring-[#035095] active:scale-90 disabled:opacity-40"
                                    :aria-label="t('venues.villaDelRey.increase', { label: counter.label })"
                                    :disabled="guestTotal >= 10"
                                    @click="bump(counter.field === 'senior' ? 'seniors' : counter.field === 'children' ? 'children' : 'adults', 1)"
                                >
                                    +
                                </button>
                            </div>
                        </div>
                        </div>
                        </div>
                        <button
                            type="submit"
                            class="w-full rounded-md bg-[#0b3a5c] px-7 py-3.5 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] transition hover:-translate-y-0.5 hover:bg-[#082c48] hover:shadow-lg focus-visible:ring-2 focus-visible:ring-[#035095] active:translate-y-0 lg:w-auto"
                        >
                            {{ t('venues.villaDelRey.checkAvailability') }}
                        </button>
                    </div>
                    <p v-if="formMessage" class="relative mt-3 text-sm text-[#8a1f1f]" role="alert">{{ formMessage }}</p>
                </form>
            </div>
        </section>

        <section
            class="relative min-h-[22rem] w-full overflow-hidden md:min-h-[34rem]"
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
                <p class="mb-3 text-lg tracking-widest text-[#d4a017]" aria-hidden="true">★★★★★</p>
                <blockquote class="max-w-3xl font-serif text-xl md:text-3xl">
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

        <section class="px-4 pt-16 pb-16 md:px-8 md:pt-20">
            <h2 class="px-4 text-center font-serif text-5xl text-[#035095] md:text-6xl">{{ t('venues.villaDelRey.accommodation') }}</h2>
            <p class="mx-auto mt-4 max-w-3xl px-4 text-center">{{ t('venues.villaDelRey.accommodationIntro') }}</p>

            <p v-if="loadingStays" class="mt-10 px-4 text-center">{{ t('venues.villaDelRey.loading') }}</p>
            <p v-else-if="staysError" class="mt-10 px-4 text-center" role="alert">{{ t('venues.villaDelRey.loadError') }}</p>
            <p v-else-if="!featured" class="mt-10 px-4 text-center">{{ t('venues.villaDelRey.empty') }}</p>

            <div v-if="!loadingStays && featured" class="mt-12 grid items-start gap-8 md:grid-cols-2">
                <div class="relative" @mouseenter="photosPaused = true" @mouseleave="photosPaused = false">
                    <div class="relative aspect-[3/2] overflow-hidden">
                        <div
                            v-for="(photo, index) in featuredPhotos"
                            :key="photo.slot"
                            class="absolute inset-0 transition-opacity duration-700"
                            :class="index === photoIndex ? 'opacity-100' : 'pointer-events-none opacity-0'"
                        >
                            <ImageSlot :name="photo.slot" :alt="photo.slot" fill />
                        </div>
                    </div>
                    <div
                        v-if="featured.room_type || guestsOf(featured) || areaOf(featured)"
                        class="pointer-events-none absolute right-3 bottom-16 z-10 max-w-[55%] rounded bg-black/45 px-3 py-2 text-right text-white"
                    >
                        <p v-if="featured.room_type" class="text-sm font-semibold tracking-wide">{{ featured.room_type }}</p>
                        <p v-if="guestsOf(featured) || areaOf(featured)" class="text-sm">
                            <span v-if="guestsOf(featured)">{{ guestsLabel(guestsOf(featured)) }}</span>
                            <span v-if="areaOf(featured)"> {{ areaOf(featured) }}</span>
                        </p>
                    </div>
                    <div class="absolute bottom-3 left-3 z-20 flex gap-2">
                        <button
                            v-for="(photo, index) in featuredPhotos"
                            :key="`thumb-${photo.slot}`"
                            type="button"
                            class="h-14 w-20 overflow-hidden rounded-sm ring-2 focus-visible:ring-[#035095]"
                            :class="index === photoIndex ? 'ring-white' : 'ring-white/50'"
                            :aria-label="photo.label"
                            :aria-current="index === photoIndex ? 'true' : undefined"
                            @click="showPhoto(index)"
                        >
                            <ImageSlot :name="photo.slot" ratio="4/3" :alt="photo.slot" />
                        </button>
                    </div>
                </div>
                <div class="px-2 md:px-10">
                    <div class="mb-3 flex items-center gap-2">
                        <span class="tracking-widest text-[#d4a017]" :aria-label="ratingOf(featured) ? String(ratingOf(featured)) : '5'">
                            <template v-if="ratingOf(featured)">
                                <span v-for="star in 5" :key="star">{{ star <= starCount(ratingOf(featured) || 0) ? '★' : '☆' }}</span>
                            </template>
                            <template v-else>★★★★★</template>
                        </span>
                        <span class="text-sm">
                            {{ t('venues.villaDelRey.reviewsNote', { count: reviewsOf(featured) || 2 }) }}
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
                        <Link :href="detailsHref(featured.id)" class="px-1 py-2.5 text-sm font-semibold text-[#16324f] underline underline-offset-4">
                            {{ t('venues.villaDelRey.moreDetails') }}
                        </Link>
                    </div>
                </div>
            </div>
        </section>

        <section class="flex flex-col gap-16">
            <article v-for="row in experiences" :key="row.slot" class="grid items-stretch md:grid-cols-2">
                <div
                    class="flex h-full flex-col items-center justify-center px-6 py-10 text-center md:px-16"
                    :class="row.photoFirst ? 'order-1 md:order-2' : 'order-1'"
                >
                    <h2 class="font-serif text-4xl text-[#035095] md:text-5xl">{{ t(row.titleKey) }}</h2>
                    <p class="mt-4 max-w-md">{{ t(row.bodyKey) }}</p>
                </div>
                <div :class="row.photoFirst ? 'order-2 md:order-1' : 'order-2'">
                    <ImageSlot :name="row.slot" ratio="3/2" :alt="row.slot" />
                </div>
            </article>
        </section>

        <section class="py-10 md:py-20">
            <h2 class="px-4 text-center font-serif text-4xl text-[#035095] md:text-5xl">{{ t('venues.villaDelRey.winterTitle') }}</h2>
            <p class="mx-auto mt-3 max-w-3xl px-4 text-center">{{ t('venues.villaDelRey.winterIntro') }}</p>

            <p v-if="loadingWinter" class="mt-8 px-4 text-center">{{ t('venues.villaDelRey.loading') }}</p>
            <p v-else-if="winterError" class="mt-8 px-4 text-center" role="alert">{{ t('venues.villaDelRey.loadError') }}</p>

            <div class="mt-6 grid items-start gap-4 px-4 lg:grid-cols-2">
                <div class="grid grid-cols-2 grid-rows-2 gap-1.5 max-lg:auto-rows-[minmax(7rem,22vh)] lg:h-[min(42vh,420px)]">
                    <ImageSlot name="Winter feature — night wake park" alt="Winter feature night wake park" fill class="h-full min-h-0" />
                    <div class="relative row-span-2 min-h-0">
                        <ImageSlot name="Winter feature — rider with board" alt="Winter feature rider with board" dark fill class="absolute inset-0" />
                    </div>
                    <ImageSlot name="Winter feature — wakeboard close-up" alt="Winter feature wakeboard close-up" fill class="h-full min-h-0" />
                </div>
                <div v-if="winterFeature" class="px-2 md:px-6">
                    <div class="mb-3 flex items-center gap-2">
                        <span class="tracking-widest text-[#d4a017]" :aria-label="ratingOf(winterFeature) ? String(ratingOf(winterFeature)) : '5'">
                            <template v-if="ratingOf(winterFeature)">
                                <span v-for="star in 5" :key="star">{{ star <= starCount(ratingOf(winterFeature) || 0) ? '★' : '☆' }}</span>
                            </template>
                            <template v-else>★★★★★</template>
                        </span>
                        <span class="text-sm">
                            {{ t('venues.villaDelRey.reviewsNote', { count: reviewsOf(winterFeature) || 2 }) }}
                        </span>
                    </div>
                    <h3 class="font-serif text-3xl text-[#035095] md:text-4xl">{{ winterFeature.title }}</h3>
                    <p v-if="summaryOf(winterFeature)" class="mt-3 line-clamp-4">{{ summaryOf(winterFeature) }}</p>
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
                        <Link :href="detailsHref(winterFeature.id)" class="px-1 py-2.5 text-sm font-semibold text-[#16324f] underline underline-offset-4">
                            {{ t('venues.villaDelRey.moreDetails') }}
                        </Link>
                    </div>
                </div>
                <p v-else-if="!loadingWinter && !winterError" class="px-4 text-center lg:text-left">{{ t('venues.villaDelRey.empty') }}</p>
            </div>

            <div ref="winterStripLine" class="h-px" />
            <div
                v-show="winterStripVisible"
                class="mt-4 px-4 pb-2"
                @mouseenter="winterPaused = true"
                @mouseleave="winterPaused = false"
            >
                <div ref="winterTrack" class="flex snap-x gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-3 lg:overflow-visible">
                    <article v-for="group in winterStrip" :key="group.type" class="grid h-60 w-[85%] shrink-0 snap-start grid-cols-2 grid-rows-2 gap-1 lg:w-auto">
                        <ImageSlot :name="group.supportA" :alt="group.supportA" tone="brown" fill class="min-h-0" />
                        <div class="relative row-span-2 min-h-0">
                            <ImageSlot :name="group.main" :alt="group.main" tone="brown" fill class="absolute inset-0" />
                            <div class="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent px-2 pt-8 pb-3 text-center text-white">
                                <p class="font-serif text-2xl">{{ group.type }}</p>
                                <p v-if="guestsOf(winterByType(group.type)) || areaOf(winterByType(group.type))" class="text-sm">
                                    <span v-if="guestsOf(winterByType(group.type))">{{ guestsLabel(guestsOf(winterByType(group.type))) }}</span>
                                    <span v-if="areaOf(winterByType(group.type))"> {{ areaOf(winterByType(group.type)) }}</span>
                                </p>
                            </div>
                        </div>
                        <ImageSlot :name="group.supportB" :alt="group.supportB" tone="brown" fill class="min-h-0" />
                    </article>
                </div>
            </div>
        </section>

        <section class="px-4 py-14 text-center">
            <h2 class="font-serif text-5xl text-[#6aa0d0] md:text-6xl">{{ t('venues.villaDelRey.gettingHere') }}</h2>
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
            <h2 class="text-center font-serif text-4xl text-[#16324f] md:text-5xl">{{ t('venues.villaDelRey.ourSocial') }}</h2>
            <p class="mt-1 text-center font-serif text-4xl text-[#035095] md:text-5xl">{{ t('venues.villaDelRey.socialName') }}</p>
            <div class="mt-6 flex max-w-full gap-3 overflow-x-auto pb-2">
                <div v-for="photo in 10" :key="photo" class="w-36 shrink-0">
                    <ImageSlot :name="`Social photo ${String(photo).padStart(2, '0')}`" ratio="1/1" :alt="`Social photo ${String(photo).padStart(2, '0')}`" />
                </div>
            </div>
        </section>
    </div>
</template>

<style scoped>
.villa-glass-sheen {
    background: linear-gradient(115deg, transparent, rgba(255, 255, 255, 0.72), transparent);
    animation: villa-sheen 7s ease-in-out infinite;
}

@keyframes villa-sheen {
    0%,
    50% {
        transform: translateX(-160%);
    }
    80%,
    100% {
        transform: translateX(420%);
    }
}

@media (prefers-reduced-motion: reduce) {
    .villa-glass-sheen {
        animation: none;
        opacity: 0;
    }
}
</style>
