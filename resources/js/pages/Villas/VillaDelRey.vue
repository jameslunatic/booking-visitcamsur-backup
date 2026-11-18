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
const ACCOMMODATION_PACKAGES = 'https://admin.visitcamsur.com/api/accommodation-packages';
const THREE_DAY_GROUP = 'The Ultimate Three-Day Escape';
const TROPICABLE_GROUP = 'The Tropicable Winter Escape';
const villaMapUrl =
    'https://www.google.com/maps/place/Villa+del+Rey+Hotel+and+Resort/@13.5920369,123.2503785,17z/data=!3m1!4b1!4m9!3m8!1s0x33a192fede57800b:0x1fbe0364432f6c43!5m2!4m1!1i2!8m2!3d13.5920369!4d123.2503785!16s%2Fg%2F1tcvfm7h?entry=ttu&g_ep=EgoyMDI2MTExNS4wIKXMDSoASAFQAw%3D%3D';
const villaMapEmbed = 'https://maps.google.com/maps?q=13.5920369,123.2503785&z=17&output=embed';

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
    package_group?: string | null;
    images?: { url?: string; full_url?: string }[];
};

const stays = ref<Stay[]>([]);
const winterStays = ref<Stay[]>([]);
const loadingStays = ref(true);
const loadingWinter = ref(true);
const staysError = ref(false);
const winterError = ref(false);

const inGroup = (item: Stay, group: string) => item.package_group?.trim() === group;

async function loadPackages() {
    try {
        const res = await fetch(ACCOMMODATION_PACKAGES, {
            headers: { Accept: 'application/json' },
        });
        if (!res.ok) throw new Error('Failed to fetch accommodation packages');
        const data = await res.json();
        const rows: Stay[] = Array.isArray(data.data) ? data.data : Array.isArray(data) ? data : [];
        stays.value = rows.filter((item) => inGroup(item, THREE_DAY_GROUP));
        winterStays.value = rows.filter((item) => inGroup(item, TROPICABLE_GROUP));
    } catch {
        staysError.value = true;
        winterError.value = true;
    } finally {
        loadingStays.value = false;
        loadingWinter.value = false;
    }
}

const featured = computed(() => stays.value.find((item) => item.room_type === 'Villa') ?? null);

const roomTiles = [
    { type: 'Cabana', slot: 'Room 01 — pitched-roof exterior', find: 'room-01' },
    { type: 'Dwell', slot: 'Room 02 — green exterior', find: 'room-02-green' },
    { type: 'Cabin', slot: 'Room 03 — modern white exterior', find: 'room-03' },
] as const;

const tileStays = computed(() =>
    roomTiles.map((tile) => ({
        ...tile,
        stay: stays.value.find((item) => item.room_type === tile.type) ?? null,
    })),
);

const tropicableOrder = [
    'Winter Weekly Package (Single Rider)',
    'Winter Weekly Package (Minimum Of Two)',
    'Winter Monthly Package (Single Rider)',
    'Winter Monthly Package (Minimum Of Two)',
];

const slugLabel = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const orderedTropicable = computed(() =>
    [...winterStays.value].sort((a, b) => {
        const left = tropicableOrder.indexOf(a.title || '');
        const right = tropicableOrder.indexOf(b.title || '');
        return (left < 0 ? tropicableOrder.length : left) - (right < 0 ? tropicableOrder.length : right);
    }),
);

const selectedWinterId = ref<number | null>(null);

const winterFeature = computed(() => {
    const rows = orderedTropicable.value;
    return rows.find((item) => item.id === selectedWinterId.value) ?? rows.find((item) => item.title === 'Winter Monthly Package (Single Rider)') ?? rows[0] ?? null;
});

const chooseWinter = (id: number) => {
    selectedWinterId.value = id;
};

const winterStrip = computed(() =>
    orderedTropicable.value.map((stay) => {
        const type = stay.room_type || 'Stay';
        return {
            stay,
            type,
            find: slugLabel(stay.title || type),
            supportA: `${type} — supporting photo 01`,
            supportB: `${type} — supporting photo 02`,
            main: `${type} — tall main photo`,
        };
    }),
);

const photoAt = (stay: Stay | null, index: number) => {
    const image = stay?.images?.[index];
    return image?.full_url || image?.url || '';
};

const missingDetail = (stay: Stay | null, type?: string) => {
    if (!stay) return type ? `No ${type} package` : 'No server image';
    return `${stay.title || type || 'Package'} · #${stay.id}`;
};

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

const storyPhoto = '/images/Villa%20Del%20Rey%20Assets/c2.png';

const slides = [
    { name: 'Testimonial 01 — wakeboarding rider', src: storyPhoto },
    { name: 'Testimonial 02 — pool deck', src: storyPhoto },
    { name: 'Testimonial 03 — fairway morning', src: storyPhoto },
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
        find: tile.find,
        label: tile.stay?.room_type || tile.type,
        stay: tile.stay,
        src: photoAt(tile.stay, 0),
        detail: missingDetail(tile.stay, tile.type),
    })),
);

const activePhoto = computed(() => featuredPhotos.value[photoIndex.value] ?? null);

const winterFrames = computed(() => [
    { name: 'Winter feature — night wake park', index: 0, dark: false },
    { name: 'Winter feature — rider with board', index: 1, dark: true },
    { name: 'Winter feature — wakeboard close-up', index: 2, dark: false },
]);

const showPhoto = (index: number) => {
    const total = featuredPhotos.value.length || 1;
    photoIndex.value = (index + total) % total;
};

const experiences = [
    {
        titleKey: 'venues.villaDelRey.wakeTitle',
        bodyKey: 'venues.villaDelRey.wakeBody',
        slot: 'Wakeboarding — rider and water spray',
        find: 'wakeboarding',
        src: '/images/CWC%20Assets/2.jpg',
        photoFirst: false,
    },
    {
        titleKey: 'venues.villaDelRey.golfTitle',
        bodyKey: 'venues.villaDelRey.golfBody',
        slot: 'Golf — driving range bays',
        find: 'golf',
        src: '/images/Pili%20Grove%20Assets/bgs.jpg',
        photoFirst: true,
    },
    {
        titleKey: 'venues.villaDelRey.pickleTitle',
        bodyKey: 'venues.villaDelRey.pickleBody',
        slot: 'Pickleball — indoor blue and orange court',
        find: 'pickleball',
        src: '/images/Pickleball%20Assets/2.jpg',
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
    loadPackages();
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

        <section class="resort-pool-hero relative min-h-[calc(100svh-88px)]">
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
                <div class="villa-del-rey-logo mb-4 w-52">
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
                    class="reservation villa-glass relative mt-8 w-fit max-w-[96%] overflow-hidden rounded-lg border border-white/80 bg-white/45 p-3 text-[#16324f] shadow-[0_12px_40px_rgba(8,30,55,0.22)] backdrop-blur-xl transition duration-300 hover:bg-white/55 md:p-4"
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
            class="sample-story relative min-h-[22rem] w-full overflow-hidden md:min-h-[34rem]"
            tabindex="0"
            role="region"
            :aria-label="t('venues.villaDelRey.storiesLabel')"
            @keydown="onStoriesKey"
        >
            <div class="absolute inset-0">
                <ImageSlot :name="activeSlide.name" :src="activeSlide.src" detail="No server image" fill dark :alt="activeSlide.name" />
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

        <section class="accommodation px-4 pt-16 pb-16 md:px-8 md:pt-20">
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
                            <ImageSlot :name="photo.slot" :src="photo.src" :detail="photo.detail" :alt="photo.slot" fill />
                        </div>
                        <div class="absolute inset-x-3 bottom-3 z-20 flex items-end justify-between gap-3">
                            <div class="flex gap-2">
                                <button
                                    v-for="(photo, index) in featuredPhotos"
                                    :key="`thumb-${photo.slot}`"
                                    type="button"
                                    class="relative h-24 w-36 shrink-0 overflow-hidden rounded-sm ring-2 focus-visible:ring-[#035095]"
                                    :class="[photo.find, index === photoIndex ? 'ring-white' : 'ring-white/50']"
                                    :aria-label="guestsOf(photo.stay) ? `${photo.label}, ${guestsLabel(guestsOf(photo.stay))} 35 sqm` : photo.label"
                                    :aria-current="index === photoIndex ? 'true' : undefined"
                                    @click="showPhoto(index)"
                                >
                                    <ImageSlot :name="photo.slot" :src="photo.src" :detail="photo.detail" ratio="4/3" :alt="photo.slot" />
                                    <span class="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-1 pt-5 pb-1 text-center text-white">
                                        <span class="block font-serif text-sm leading-none">{{ photo.label }}</span>
                                        <span v-if="guestsOf(photo.stay)" class="mt-0.5 block text-[11px] leading-tight">
                                            {{ guestsLabel(guestsOf(photo.stay)) }} <span class="square-meters">35 sqm</span>
                                        </span>
                                    </span>
                                </button>
                            </div>
                            <div
                                v-if="activePhoto && (activePhoto.label || guestsOf(activePhoto.stay))"
                                class="villa-1-guest pointer-events-none min-w-0 shrink pb-1 text-right text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]"
                            >
                                <p v-if="activePhoto.label" class="text-2xl font-semibold leading-none tracking-wide">{{ activePhoto.label }}</p>
                                <p v-if="guestsOf(activePhoto.stay)" class="mt-1 text-sm leading-tight">
                                    {{ guestsLabel(guestsOf(activePhoto.stay)) }} <span class="square-meters">35 sqm</span>
                                </p>
                            </div>
                        </div>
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
            <article v-for="row in experiences" :key="row.slot" class="grid items-stretch md:grid-cols-2" :class="row.find">
                <div
                    class="flex h-full flex-col items-center justify-center px-6 py-10 text-center md:px-16"
                    :class="row.photoFirst ? 'order-1 md:order-2' : 'order-1'"
                >
                    <h2 class="font-serif text-4xl text-[#035095] md:text-5xl">{{ t(row.titleKey) }}</h2>
                    <p class="mt-4 max-w-md">{{ t(row.bodyKey) }}</p>
                </div>
                <div :class="row.photoFirst ? 'order-2 md:order-1' : 'order-2'">
                    <ImageSlot :name="row.slot" :src="row.src" detail="No server image" ratio="3/2" :alt="row.slot" />
                </div>
            </article>
        </section>

        <section class="tropicable-winter-escape pt-10 pb-4 md:pt-20 md:pb-6">
            <h2 class="px-4 text-center font-serif text-4xl text-[#035095] md:text-5xl">{{ t('venues.villaDelRey.winterTitle') }}</h2>
            <p class="mx-auto mt-3 max-w-3xl px-4 text-center">{{ t('venues.villaDelRey.winterIntro') }}</p>

            <p v-if="loadingWinter" class="mt-8 px-4 text-center">{{ t('venues.villaDelRey.loading') }}</p>
            <p v-else-if="winterError" class="mt-8 px-4 text-center" role="alert">{{ t('venues.villaDelRey.loadError') }}</p>

            <div class="mt-6 grid items-start gap-4 px-4 lg:grid-cols-2">
                <div class="winter-feature-photos overflow-hidden rounded-2xl max-lg:min-h-[22rem] lg:h-[min(42vh,420px)]">
                    <Transition name="winter-fade" mode="out-in">
                        <div v-if="winterFeature" :key="winterFeature.id" class="grid h-full grid-cols-2 grid-rows-2 gap-1.5 max-lg:auto-rows-[minmax(7rem,22vh)]">
                            <template v-for="frame in winterFrames" :key="frame.name">
                                <div v-if="frame.dark" class="relative row-span-2 min-h-0">
                                    <ImageSlot
                                        :name="frame.name"
                                        :src="photoAt(winterFeature, frame.index)"
                                        :detail="missingDetail(winterFeature)"
                                        :alt="frame.name"
                                        dark
                                        fill
                                        class="absolute inset-0"
                                    />
                                </div>
                                <ImageSlot
                                    v-else
                                    :name="frame.name"
                                    :src="photoAt(winterFeature, frame.index)"
                                    :detail="missingDetail(winterFeature)"
                                    :alt="frame.name"
                                    fill
                                    class="h-full min-h-0"
                                />
                            </template>
                        </div>
                    </Transition>
                </div>
                <Transition name="winter-fade" mode="out-in">
                <div v-if="winterFeature" :key="`copy-${winterFeature.id}`" class="px-2 md:px-6">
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
                </Transition>
                <p v-if="!loadingWinter && !winterError && !winterFeature" class="px-4 text-center lg:text-left">{{ t('venues.villaDelRey.empty') }}</p>
            </div>

            <div ref="winterStripLine" class="h-px" />
            <div
                v-show="winterStripVisible"
                class="mt-4 px-4 pb-2"
                @mouseenter="winterPaused = true"
                @mouseleave="winterPaused = false"
            >
                <div ref="winterTrack" class="flex snap-x gap-3 overflow-x-auto pb-3 lg:grid lg:grid-cols-4 lg:overflow-visible">
                    <button
                        v-for="group in winterStrip"
                        :key="group.stay.id"
                        type="button"
                        class="winter-package group grid h-60 w-[85%] shrink-0 snap-start grid-cols-2 grid-rows-2 gap-1.5 rounded-2xl p-0 text-left ring-2 transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:ring-[#035095] active:translate-y-0 motion-reduce:transform-none motion-reduce:transition-none lg:w-auto"
                        :class="[group.find, winterFeature?.id === group.stay.id ? 'ring-[#035095] shadow-lg' : 'ring-transparent']"
                        :aria-pressed="winterFeature?.id === group.stay.id"
                        :aria-label="group.stay.title ? `${group.type}, ${group.stay.title}` : group.type"
                        @click="chooseWinter(group.stay.id)"
                    >
                        <ImageSlot :name="group.supportA" :src="photoAt(group.stay, 0)" :detail="missingDetail(group.stay, group.type)" :alt="group.supportA" tone="brown" fill class="min-h-0 overflow-hidden rounded-xl" />
                        <div class="relative row-span-2 min-h-0 overflow-hidden rounded-xl">
                            <ImageSlot :name="group.main" :src="photoAt(group.stay, 1)" :detail="missingDetail(group.stay, group.type)" :alt="group.main" tone="brown" fill class="absolute inset-0" />
                            <div class="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent px-2 pt-8 pb-2 text-center text-white">
                                <p class="font-serif text-2xl leading-none">{{ group.type }}</p>
                                <p v-if="guestsOf(group.stay)" class="text-sm">{{ guestsLabel(guestsOf(group.stay)) }}</p>
                                <p v-if="group.stay.title" class="mt-0.5 line-clamp-2 text-[11px] leading-tight">{{ group.stay.title }}</p>
                            </div>
                        </div>
                        <ImageSlot :name="group.supportB" :src="photoAt(group.stay, 2)" :detail="missingDetail(group.stay, group.type)" :alt="group.supportB" tone="brown" fill class="min-h-0 overflow-hidden rounded-xl" />
                    </button>
                </div>
            </div>
        </section>

        <section class="getting-here px-4 pt-6 pb-14 text-center">
            <h2 class="font-serif text-5xl text-[#6aa0d0] md:text-6xl">{{ t('venues.villaDelRey.gettingHere') }}</h2>
            <p class="mx-auto mt-4 max-w-2xl">{{ t('venues.villaDelRey.gettingIntro') }}</p>
            <div class="mx-auto mt-8 grid max-w-4xl gap-8 text-left md:grid-cols-2">
                <div class="private-vehicle">
                    <h3 class="font-serif text-2xl text-[#035095]">{{ t('venues.villaDelRey.privateVehicle') }}</h3>
                    <a class="open-in-google-maps mt-2 inline-block underline underline-offset-4" :href="villaMapUrl" target="_blank" rel="noopener noreferrer">
                        {{ t('venues.villaDelRey.openMap') }}
                    </a>
                </div>
                <div class="shuttle">
                    <h3 class="font-serif text-2xl text-[#035095]">{{ t('venues.villaDelRey.shuttle') }}</h3>
                    <a class="open-in-google-maps mt-2 inline-block underline underline-offset-4" :href="villaMapUrl" target="_blank" rel="noopener noreferrer">
                        {{ t('venues.villaDelRey.openMap') }}
                    </a>
                </div>
            </div>
            <div class="villa-del-rey-location-map mx-auto mt-8 w-[77%] overflow-hidden rounded-2xl">
                <iframe
                    class="aspect-video w-full border-0"
                    :src="villaMapEmbed"
                    title="Villa del Rey Hotel and Resort"
                    loading="lazy"
                    referrerpolicy="no-referrer-when-downgrade"
                    allowfullscreen
                />
            </div>
            <a class="open-in-google-maps mt-4 inline-block font-semibold text-[#035095] underline underline-offset-4" :href="villaMapUrl" target="_blank" rel="noopener noreferrer">
                {{ t('venues.villaDelRey.openMap') }}
            </a>
        </section>

        <section class="px-4 pb-16">
            <h2 class="text-center font-serif text-4xl text-[#16324f] md:text-5xl">{{ t('venues.villaDelRey.ourSocial') }}</h2>
            <p class="mt-1 text-center font-serif text-4xl text-[#035095] md:text-5xl">{{ t('venues.villaDelRey.socialName') }}</p>
            <div class="mt-6 flex max-w-full gap-3 overflow-x-auto pb-2">
                <div v-for="photo in 10" :key="photo" class="w-36 shrink-0">
                    <ImageSlot :name="`Social photo ${String(photo).padStart(2, '0')}`" detail="No server image" ratio="1/1" :alt="`Social photo ${String(photo).padStart(2, '0')}`" />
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

.winter-package :deep(img) {
    transition: transform 0.5s ease;
}

.winter-package:hover :deep(img) {
    transform: scale(1.06);
}

.winter-fade-enter-active,
.winter-fade-leave-active {
    transition: opacity 0.45s ease;
}

.winter-fade-enter-from,
.winter-fade-leave-to {
    opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
    .villa-glass-sheen {
        animation: none;
        opacity: 0;
    }

    .winter-fade-enter-active,
    .winter-fade-leave-active,
    .winter-package :deep(img) {
        transition: none;
    }

    .winter-package:hover :deep(img) {
        transform: none;
    }
}
</style>
