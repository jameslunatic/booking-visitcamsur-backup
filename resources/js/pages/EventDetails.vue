<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import Card from '@/components/ui/card/Card.vue';
import { fetchEventById } from '@/utils/eventsApi';
import { locale, t } from '@/utils/i18n';
import { limitSeoTitle } from '@/utils/seo';
import { Head, Link } from '@inertiajs/vue3';
import axios from 'axios';
import { computed, onMounted, ref, watch } from 'vue';

const props = defineProps<{ id: string }>();

const EVENTS_API = import.meta.env.VITE_EXTERNAL_API_BASE as string;

const user = ref(null);
const isLoadingUser = ref(true);
const event = ref<any>(null);
const loading = ref(true);
const error = ref('');
const currentIndex = ref(0);

const images = computed(() => {
    const list = (event.value?.images || []).map((img: any) => img?.full_url || img?.url).filter(Boolean);
    if (list.length) return list;
    if (event.value?.first_image_url) return [event.value.first_image_url];
    return [];
});
const SITE_URL = 'https://qa.book.visitcamsur.com';
const seoTitle = computed(() => limitSeoTitle(event.value?.title ? `${event.value.title} | VisitCamSur` : t('meta.eventDetails.title')));
const seoDescription = computed(() => {
    const summary = event.value?.short_description || event.value?.description;
    if (!summary) return t('meta.eventDetails.description');
    const text = String(summary)
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    return text.length > 160 ? `${text.slice(0, 157)}...` : text;
});
const seoImage = computed(() => {
    const image = images.value[0];
    if (!image) return `${SITE_URL}/images/Home%20Assets/offers.png`;
    return image.startsWith('http') ? image : `https://admin.visitcamsur.com${image.startsWith('/') ? '' : '/'}${image}`;
});
const canonicalUrl = computed(() => `${SITE_URL}/events/${props.id}`);

const SECTION_LABELS = ['About the Course', 'Plan Your Visit', 'Race briefing', 'Categories', 'Organizer', 'Date', 'Venue'];
const SECTION_KEYS: Record<string, string> = {
    'About the Course': 'events.sections.aboutCourse',
    'Plan Your Visit': 'events.sections.planVisit',
    'Race briefing': 'events.sections.briefing',
    Categories: 'events.sections.categories',
};
const KNOWN_EVENT_TYPES = ['sports', 'cultural', 'festival', 'music', 'food'];

const descriptionParts = computed(() => {
    const raw = String(event.value?.description || '')
        .replace(/\u2028/g, '\n')
        .replace(/\s+/g, ' ')
        .trim();
    if (!raw) return { intro: '', sections: [] as { title: string; body: string }[] };

    const pattern = new RegExp(`(${SECTION_LABELS.join('|')})\\s*:?\\s*`, 'g');
    const matches = [...raw.matchAll(pattern)];
    if (!matches.length) return { intro: raw, sections: [] as { title: string; body: string }[] };

    const intro = raw.slice(0, matches[0].index).trim();
    const sections = matches
        .map((match, index) => {
            const start = (match.index ?? 0) + match[0].length;
            const end = index + 1 < matches.length ? (matches[index + 1].index ?? raw.length) : raw.length;
            const label = match[1];
            return {
                title: SECTION_KEYS[label] ? t(SECTION_KEYS[label]) : label,
                body: raw.slice(start, end).trim(),
            };
        })
        .filter((section) => section.body && !['Date', 'Venue', 'Organizer'].includes(section.title));

    return { intro, sections };
});

const typeLabel = computed(() => {
    const type = String(event.value?.type || '').toLowerCase();
    if (!type) return t('events.fallbackType');
    if (KNOWN_EVENT_TYPES.includes(type)) return t(`events.types.${type}`);
    return type.charAt(0).toUpperCase() + type.slice(1);
});

function showPhoto(index: number) {
    if (!images.value.length) return;
    currentIndex.value = (index + images.value.length) % images.value.length;
}

async function fetchUser() {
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
}

async function fetchEvent() {
    loading.value = true;
    error.value = '';
    event.value = null;
    currentIndex.value = 0;

    try {
        event.value = await fetchEventById(props.id);
    } catch (e) {
        console.error(e);
        error.value = 'events.detailError';
    } finally {
        loading.value = false;
    }
}

function onImageError(e: Event) {
    const target = e.target as HTMLImageElement | null;
    if (target) target.src = '/images/logo_blue.png';
}

onMounted(() => {
    document.body.style.overflow = 'auto';
    fetchUser();
    fetchEvent();
});

watch(() => props.id, fetchEvent);
</script>

<template>
    <div
        class="relative flex min-h-screen flex-col bg-gradient-to-b from-[var(--color-skyblue)] via-[var(--color-skyblue-light)] to-transparent"
        style="background: linear-gradient(to bottom, var(--color-skyblue) 0%, var(--color-skyblue-light) 30%, transparent 60%)"
    >
        <div
            class="pointer-events-none absolute top-0 left-0 h-96 w-full bg-cover bg-center bg-no-repeat opacity-30"
            style="background-image: url('/images/bgg.png')"
        ></div>

        <Head>
            <title>{{ seoTitle }}</title>
            <meta name="description" :content="seoDescription" />
            <link rel="canonical" :href="canonicalUrl" />
            <meta property="og:type" content="event" />
            <meta property="og:url" :content="canonicalUrl" />
            <meta property="og:title" :content="seoTitle" />
            <meta property="og:description" :content="seoDescription" />
            <meta property="og:image" :content="seoImage" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" :content="seoTitle" />
            <meta name="twitter:description" :content="seoDescription" />
            <meta name="twitter:image" :content="seoImage" />
        </Head>

        <AppHeader :user="user" :isLoading="isLoadingUser" overlay :on-light="false" />

        <div v-if="loading" class="flex h-96 items-center justify-center text-xl font-semibold text-slate-800">
            {{ $t('common.loading') }}
        </div>
        <div v-else-if="error" class="flex h-96 items-center justify-center px-6 text-center text-xl font-semibold text-red-700">
            {{ $t(error) }}
        </div>

        <div v-else class="mx-auto w-full max-w-6xl flex-1 px-4 py-6 md:px-6 md:py-8">
            <Link
                :href="route('upcoming-events', { locale })"
                class="mb-5 inline-flex min-h-12 items-center text-lg font-semibold text-[#035095] underline-offset-4 hover:underline"
            >
                ← {{ $t('events.back') }}
            </Link>

            <Card class="gap-0 overflow-hidden rounded-3xl border-0 bg-white shadow-md">
                <div class="relative h-[280px] w-full overflow-hidden bg-slate-200 sm:h-[380px] md:h-[460px]">
                    <div
                        class="flex h-full transition-transform duration-500 ease-in-out"
                        :style="{ transform: `translateX(-${currentIndex * 100}%)` }"
                    >
                        <div v-for="(src, index) in images" :key="`${src}-${index}`" class="h-full min-w-full">
                            <img
                                :src="src"
                                :alt="$t('events.photoAlt', { title: event.title, n: index + 1 })"
                                class="h-full w-full object-cover"
                                @error="onImageError"
                            />
                        </div>
                    </div>

                    <div v-if="!images.length" class="flex h-full w-full items-center justify-center bg-white">
                        <img src="/images/logo_blue.png" :alt="event.title" class="max-h-40 object-contain" />
                    </div>

                    <template v-if="images.length > 1">
                        <button
                            type="button"
                            :aria-label="$t('events.previousPhoto')"
                            class="absolute top-1/2 left-3 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-2xl font-bold text-slate-900 shadow-md"
                            @click="showPhoto(currentIndex - 1)"
                        >
                            ‹
                        </button>
                        <button
                            type="button"
                            :aria-label="$t('events.nextPhoto')"
                            class="absolute top-1/2 right-3 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-2xl font-bold text-slate-900 shadow-md"
                            @click="showPhoto(currentIndex + 1)"
                        >
                            ›
                        </button>
                        <div class="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-black/40 px-3 py-2">
                            <button
                                v-for="(src, index) in images"
                                :key="`dot-${index}`"
                                type="button"
                                :aria-label="$t('events.viewPhoto', { n: index + 1 })"
                                class="h-3.5 w-3.5 rounded-full"
                                :class="index === currentIndex ? 'bg-white' : 'bg-white/50'"
                                @click="currentIndex = index"
                            ></button>
                        </div>
                    </template>
                </div>

                <div class="px-5 py-6 md:px-8 md:py-8">
                    <p class="text-base font-bold tracking-wide text-[#035095] uppercase">
                        {{ typeLabel }}
                    </p>
                    <h1 class="mt-2 text-3xl leading-tight font-bold text-slate-950 md:text-5xl">
                        {{ event.title }}
                    </h1>
                    <p v-if="event.short_description" class="mt-4 max-w-4xl text-xl leading-relaxed text-slate-800">
                        {{ event.short_description }}
                    </p>

                    <div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <div v-if="event.date_range_text" class="rounded-2xl border border-sky-100 bg-sky-50 p-5">
                            <p class="text-base font-bold text-[#035095]">{{ $t('events.when') }}</p>
                            <p class="mt-1 text-xl leading-snug font-semibold text-slate-950">{{ event.date_range_text }}</p>
                        </div>
                        <div v-if="event.venue || event.address" class="rounded-2xl border border-sky-100 bg-sky-50 p-5">
                            <p class="text-base font-bold text-[#035095]">{{ $t('events.where') }}</p>
                            <p class="mt-1 text-xl leading-snug font-semibold text-slate-950">{{ event.venue || event.address }}</p>
                        </div>
                        <div v-if="event.organizer_name" class="rounded-2xl border border-sky-100 bg-sky-50 p-5">
                            <p class="text-base font-bold text-[#035095]">{{ $t('events.organizer') }}</p>
                            <p class="mt-1 text-xl leading-snug font-semibold text-slate-950">{{ event.organizer_name }}</p>
                        </div>
                        <div v-if="event.is_free" class="rounded-2xl border border-sky-100 bg-sky-50 p-5">
                            <p class="text-base font-bold text-[#035095]">{{ $t('events.price') }}</p>
                            <p class="mt-1 text-xl leading-snug font-semibold text-slate-950">{{ $t('events.free') }}</p>
                        </div>
                        <div v-else-if="event.price != null" class="rounded-2xl border border-sky-100 bg-sky-50 p-5">
                            <p class="text-base font-bold text-[#035095]">{{ $t('events.price') }}</p>
                            <p class="mt-1 text-xl leading-snug font-semibold text-slate-950">{{ event.price }}</p>
                        </div>
                    </div>

                    <div v-if="descriptionParts.intro" class="mt-8 max-w-4xl">
                        <h2 class="text-2xl font-bold text-slate-950">{{ $t('events.about') }}</h2>
                        <p class="mt-3 text-lg leading-8 text-slate-800">{{ descriptionParts.intro }}</p>
                    </div>

                    <div v-for="section in descriptionParts.sections" :key="section.title" class="mt-8 max-w-4xl">
                        <h2 class="text-2xl font-bold text-slate-950">{{ section.title }}</h2>
                        <p class="mt-3 text-lg leading-8 text-slate-800">{{ section.body }}</p>
                    </div>
                </div>
            </Card>
        </div>

        <AppFooter />
    </div>
</template>
