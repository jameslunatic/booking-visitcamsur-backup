<template>
    <Head>
        <title>{{ $t('meta.destinations.title') }}</title>
        <meta name="description" :content="$t('meta.destinations.description')" />
        <meta
            name="keywords"
            content="CamSur destinations, Caramoan, Tigaon, Libmanan, Pasacao, Siruma, Lagonoy, CamSur places to visit, Bicol destinations"
        />
        <link rel="canonical" href="https://qa.book.visitcamsur.com/destinations" />

        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://qa.book.visitcamsur.com/destinations" />
        <meta property="og:title" :content="$t('meta.destinations.ogTitle')" />
        <meta property="og:description" :content="$t('meta.destinations.description')" />
        <meta property="og:image" content="https://qa.book.visitcamsur.com/images/Home%20Assets/Home%20version%20999.jpg" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" :content="$t('meta.destinations.ogTitle')" />
        <meta name="twitter:description" :content="$t('meta.destinations.description')" />
        <meta name="twitter:image" content="https://qa.book.visitcamsur.com/images/Home%20Assets/Home%20version%20999.jpg" />
    </Head>

    <div
        class="relative flex min-h-screen flex-col bg-gradient-to-b from-[var(--color-skyblue)] via-[var(--color-skyblue-light)] to-transparent"
        style="background: linear-gradient(to bottom, var(--color-skyblue) 0%, var(--color-skyblue-light) 30%, transparent 60%)"
    >
        <!-- Background Image Overlay -->
        <div
            class="pointer-events-none absolute top-0 left-0 h-96 w-full bg-cover bg-center bg-no-repeat opacity-30"
            style="background-image: url('/images/bgg.png')"
        ></div>
        <div class="flex min-h-screen flex-col">
            <AppHeader :user="user" :isLoading="isLoadingUser" overlay :on-light="false" />
            <CategoryIcons />
            <section class="container mx-auto mt-8 max-w-6xl flex-1 px-4 md:mt-10">
                <div class="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-0 md:mb-2">
                    <div>
                        <h2 class="text-lg font-bold text-black md:text-xl">{{ $t('destinations.title') }}</h2>
                        <p class="text-xs text-slate-500 md:text-sm">{{ $t('tours.subtitle') }}</p>
                    </div>
                </div>
                <template v-if="loadingDestinations">
                    <div class="flex flex-col gap-6 md:gap-8">
                        <div v-for="n in 4" :key="n" class="h-96 animate-pulse rounded-xl bg-slate-100 md:h-112"></div>
                    </div>
                </template>
                <template v-else>
                    <div class="flex flex-col gap-6 md:gap-8">
                        <Link
                            v-for="pkg in destinations"
                            :key="pkg.id"
                            :href="route('destinations.show', pkg.id)"
                            :data="{ fallback: pkg }"
                            class="relative flex h-full min-h-[16rem] flex-col overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-lg md:min-h-[20rem]"
                        >
                            <div class="relative mb-3 flex h-88 items-center justify-center overflow-hidden rounded bg-slate-200 md:h-96">
                                <img
                                    :src="getPackageImage(pkg)"
                                    :alt="pkg.title || pkg.name"
                                    class="h-full w-full object-cover"
                                    @error="
                                        (event) => {
                                            const target = event.target as HTMLImageElement;
                                            if (target) target.src = '/images/logo_blue.png';
                                        }
                                    "
                                />

                                <!-- TODO: discover what statuses are possible for destinations -->
                                <template
                                    v-if="pkg.status && ['special offer', 'discounted', 'discount', 'offer'].includes(pkg.status.toLowerCase())"
                                >
                                    <div class="absolute top-2 left-2 rounded bg-blue-600 px-2 py-1 text-xs font-semibold text-white capitalize">
                                        {{ pkg.status }}
                                    </div>
                                </template>
                            </div>
                            <div class="flex flex-1 flex-col p-3 md:p-4">
                                <div class="mb-1 line-clamp-2 text-sm font-semibold text-slate-800 md:text-base">{{ pkg.title || pkg.name }}</div>
                                <!-- address -->
                                <div class="mb-2 flex items-center gap-1 text-xs text-slate-500">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke-width="1.5"
                                        stroke="currentColor"
                                        class="h-3 w-3 text-slate-700 md:h-4 md:w-4"
                                    >
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                        <path
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                            d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                                        />
                                    </svg>
                                    <span class="line-clamp-1">{{ pkg.address || '' }}</span>
                                </div>
                                <!-- description -->
                                <div class="mb-2 line-clamp-3 text-xs text-slate-600">{{ pkg.description || pkg.summary || '' }}</div>
                                <!-- socials stats -->
                                <div class="mb-2 flex items-center gap-2 text-xs">
                                    <span v-if="pkg.rating || pkg.average_rating" class="flex items-center gap-0.5 text-yellow-500">
                                        <svg class="h-3 w-3 md:h-4 md:w-4" fill="currentColor" viewBox="0 0 20 20">
                                            <path
                                                d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z"
                                            />
                                        </svg>
                                        {{ pkg.rating || pkg.average_rating }}
                                    </span>
                                    <span class="text-slate-400">|</span>
                                    <HeartIcon class="h-4 w-4 text-slate-400 md:h-5 md:w-5" />
                                    <span class="text-slate-500">{{ pkg.likes_count || '0' }}</span>
                                    <span class="text-slate-400">|</span>
                                    <CommentIcon class="h-4 w-4 text-slate-400 md:h-5 md:w-5" />
                                    <span class="text-slate-500">{{ pkg.comments_count || '0' }}</span>
                                </div>
                            </div>
                        </Link>
                    </div>
                    <!-- Pagination Controls -->
                    <div class="col-span-full mt-6 flex justify-center gap-3 md:gap-4">
                        <button
                            class="rounded bg-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 disabled:opacity-50 md:px-4"
                            :disabled="currentPage === 1 || loadingDestinations"
                            @click="fetchDestinations(currentPage - 1)"
                        >
                            {{ $t('pagination.previous') }}
                        </button>
                        <span class="flex items-center text-sm text-slate-600">{{
                            $t('pagination.pageOf', { current: currentPage, last: lastPage })
                        }}</span>
                        <button
                            class="rounded bg-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 disabled:opacity-50 md:px-4"
                            :disabled="currentPage === lastPage || loadingDestinations"
                            @click="fetchDestinations(currentPage + 1)"
                        >
                            {{ $t('pagination.next') }}
                        </button>
                    </div>
                </template>
            </section>
            <AppFooter />
        </div>
    </div>
</template>

<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import CategoryIcons from '@/components/CategoryIcons.vue';
import { Head, Link } from '@inertiajs/vue3';
import axios from 'axios';
import { onMounted, ref } from 'vue';
import CommentIcon from '../components/icons/CommentIcon.vue';
import HeartIcon from '../components/icons/HeartIcon.vue';

const destinations = ref<any[]>([]);
const loadingDestinations = ref(true);
const destinationsError = ref('');

const currentPage = ref(1);
const lastPage = ref(1);

async function fetchDestinations(page = 1, useCache = true) {
    loadingDestinations.value = true;
    destinationsError.value = '';
    // Try cache first
    if (useCache) {
        const cache = localStorage.getItem('destinationsList');
        if (cache) {
            const parsed = JSON.parse(cache);
            if (parsed.timestamp && Date.now() - parsed.timestamp < 10 * 60 * 1000) {
                // 10 min
                destinations.value = parsed.data;
                currentPage.value = parsed.currentPage;
                lastPage.value = parsed.lastPage;
                loadingDestinations.value = false;
                // Fetch fresh in background
                fetchDestinations(page, false);
                return;
            }
        }
    }
    try {
        const res = await fetch(`https://www.visitcamsur.com/api/destinations?page=${page}`, {
            headers: {
                Accept: 'application/json',
            },
        });
        if (!res.ok) throw new Error('Failed to fetch destinations');
        const data = await res.json();
        destinations.value = Array.isArray(data.data) ? data.data : data;
        currentPage.value = data.current_page || 1;
        lastPage.value = data.last_page || 1;
        // Save to cache
        localStorage.setItem(
            'destinationsList',
            JSON.stringify({
                data: destinations.value,
                currentPage: currentPage.value,
                lastPage: lastPage.value,
                timestamp: Date.now(),
            }),
        );
    } catch (e: any) {
        destinationsError.value = e.message || 'Error loading tour destinations';
        // Try cache as fallback
        const cache = localStorage.getItem('destinationsList');
        if (cache) {
            const parsed = JSON.parse(cache);
            destinations.value = parsed.data;
            currentPage.value = parsed.currentPage;
            lastPage.value = parsed.lastPage;
        }
    } finally {
        loadingDestinations.value = false;
    }
}

onMounted(() => {
    fetchUser();
    fetchDestinations();
});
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
        const res = await axios.get('https://www.visitcamsur.com/api/user');
        user.value = res.data;
        console.log(user.value);
    } catch (err) {
        console.error('Invalid token or expired', err);
        // logout();
    } finally {
        isLoadingUser.value = false;
    }
};

function getPackageImage(pkg: any) {
    if (pkg.featured_image && pkg.featured_image.full_url) return pkg.featured_image.full_url;
    if (pkg.images && pkg.images.length > 0 && pkg.images[0].full_url) return pkg.images[0].full_url;
    if (pkg.images && pkg.images.length > 0 && pkg.images[0].url) return pkg.images[0].url;
    return '/images/logo_blue.png';
}
</script>
