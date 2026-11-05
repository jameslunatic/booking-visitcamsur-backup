<!-- This page displays all the public reviews on the site -->
<template>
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
            <Head>
                <title>{{ $t('meta.reviews.title') }}</title>
                <meta name="description" :content="$t('meta.reviews.description')" />
                <link rel="canonical" href="https://qa.book.visitcamsur.com/reviews" />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://qa.book.visitcamsur.com/reviews" />
                <meta property="og:title" :content="$t('meta.reviews.title')" />
                <meta property="og:description" :content="$t('meta.reviews.description')" />
                <meta property="og:image" content="https://qa.book.visitcamsur.com/images/Home%20Assets/bg4.jpg" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" :content="$t('meta.reviews.title')" />
                <meta name="twitter:description" :content="$t('meta.reviews.description')" />
                <meta name="twitter:image" content="https://qa.book.visitcamsur.com/images/Home%20Assets/bg4.jpg" />
            </Head>
            <AppHeader :user="user" :isLoading="isLoadingUser" />

            <!-- <CategoryIcons /> -->
            <section class="container mx-auto mt-8 max-w-6xl flex-1 px-4 md:mt-10">
                <div class="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-0 md:mb-2">
                    <div>
                        <h2 class="text-lg font-bold text-black md:text-xl">{{ $t('reviews.pageTitle') }}</h2>
                        <p class="text-xs text-slate-700 md:text-sm">{{ $t('reviews.pageSubtitle') }}</p>
                    </div>
                </div>
                <template v-if="loadingReviews">
                    <div class="flex flex-col gap-6 md:gap-8">
                        <div v-for="n in 4" :key="n" class="h-96 animate-pulse rounded-xl bg-gray-100 md:h-112"></div>
                    </div>
                </template>
                <template v-else>
                    <div
                        v-for="pkg in filteredReviews"
                        :key="pkg.id"
                        :data="{ fallback: pkg }"
                        class="relative flex flex-col overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-lg md:flex-row"
                    >
                        <div class="flex w-full flex-col gap-2 p-6 md:p-8">
                            <!-- Header: Profile, Name, Date, Package -->
                            <div class="mb-2 flex items-center gap-3">
                                <div
                                    class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700 md:h-10 md:w-10 md:text-lg"
                                >
                                    <!-- No avatar for current user, fallback to initials -->
                                    <!-- TODO: add yourself -->
                                    <span>{{ getInitials(pkg.user.first_name + ' ' + pkg.user.last_name) }}</span>
                                </div>
                                <div class="flex-1">
                                    <div class="text-sm font-semibold text-gray-900">
                                        {{ pkg.user.first_name + ' ' + pkg.user.last_name || $t('comments.anonymous') }}
                                    </div>
                                    <div class="flex gap-2 text-xs text-gray-500">
                                        <span>{{ formatDate(pkg.created_at) }}</span>
                                        <span v-if="pkg.booking.bookable_snapshot.title">| {{ pkg.booking.bookable_snapshot.title }}</span>
                                    </div>
                                </div>
                            </div>
                            <!-- Star Rating -->
                            <div class="mb-2 flex items-center">
                                <svg
                                    v-for="i in 5"
                                    :key="i"
                                    class="h-5 w-5 md:h-6 md:w-6"
                                    :class="[pkg.rating >= i ? 'text-yellow-400' : 'text-gray-200']"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path
                                        d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z"
                                    />
                                </svg>
                                <span class="ml-2 text-xs text-gray-500">{{ pkg.rating }}/5</span>
                            </div>
                            <!-- Review Content -->
                            <div class="mb-2 text-base text-gray-800">
                                {{ pkg.description }}
                            </div>
                            <!-- Images Row -->
                            <div
                                v-if="pkg.images && pkg.images.length"
                                class="scrollbar-thin scrollbar-thumb-gray-300 mt-2 flex gap-2 overflow-x-auto"
                                style="padding-bottom: 2px"
                            >
                                <img
                                    v-for="(img, idx) in pkg.images"
                                    :key="idx"
                                    :src="getImageUrl(img)"
                                    :alt="$t('reviews.imageAlt')"
                                    class="h-20 w-20 rounded-lg border object-cover"
                                />
                            </div>
                        </div>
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
import { t } from '@/utils/i18n';
import { Head } from '@inertiajs/vue3';
import axios from 'axios';
import { computed, onMounted, ref } from 'vue';

const reviews = ref<any[]>([]);
const loadingReviews = ref(true);
const reviewsError = ref('');

const currentPage = ref(1);
const lastPage = ref(1);
const searchQuery = ref('');

function getImageUrl(img: any) {
    if (!img) return '/images/logo_blue.png';
    if (img.full_url) return img.full_url;
    if (img.url) return img.url;
    return '/images/logo_blue.png';
}

const filteredReviews = computed(() => {
    const keywords = searchQuery.value.toLowerCase().split(' ').filter(Boolean);

    if (keywords.length === 0) return reviews.value;

    return reviews.value.filter((a) => {
        // lowercase and concatenate the title and description
        const haystack = (a.title?.toLowerCase() || '') + ' ' + (a.description?.toLowerCase() || '');

        return keywords.every((kw) => haystack.includes(kw));
    });
});

function formatDate(dateString: string): string {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString; // fallback if invalid
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}

// Helper to get initials for avatar fallback
function getInitials(name: string) {
    const parts = name.trim().split(' ').filter(Boolean);
    if (parts.length === 0) return '';
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function getBookingImage(url: string) {}

async function fetchReviews(page = 1, useCache = true) {
    loadingReviews.value = true;
    reviewsError.value = '';
    // Try cache first
    if (useCache) {
        const cache = localStorage.getItem('reviewList');
        if (cache) {
            const parsed = JSON.parse(cache);
            if (parsed.timestamp && Date.now() - parsed.timestamp < 10 * 60 * 1000) {
                // 10 min
                reviews.value = parsed.data;
                currentPage.value = parsed.currentPage;
                lastPage.value = parsed.lastPage;
                loadingReviews.value = false;
                // Fetch fresh in background
                fetchReviews(page, false);
                return;
            }
        }
    }
    try {
        const res = await fetch(`https://admin.visitcamsur.com/api/reviews`, {
            headers: {
                Accept: 'application/json',
            },
        });
        if (!res.ok) throw new Error('Failed to fetch reviews');
        const data = await res.json();
        reviews.value = Array.isArray(data.data) ? data.data : data;
        currentPage.value = data.current_page || 1;
        lastPage.value = data.last_page || 1;
        // Save to cache
        localStorage.setItem(
            'reviewList',
            JSON.stringify({
                data: reviews.value,
                currentPage: currentPage.value,
                lastPage: lastPage.value,
                timestamp: Date.now(),
            }),
        );
    } catch (e: any) {
        reviewsError.value = t('reviews.loadFailed');
        // Try cache as fallback
        const cache = localStorage.getItem('reviewList');
        if (cache) {
            const parsed = JSON.parse(cache);
            reviews.value = parsed.data;
            currentPage.value = parsed.currentPage;
            lastPage.value = parsed.lastPage;
        }
    } finally {
        loadingReviews.value = false;
    }
}

onMounted(() => {
    fetchUser();
    fetchReviews();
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

function getReviewImage(pkg: any) {
    if (pkg.featured_image && pkg.featured_image.full_url) return pkg.featured_image.full_url;
    if (pkg.images && pkg.images.length > 0 && pkg.images[0].full_url) return pkg.images[0].full_url;
    if (pkg.images && pkg.images.length > 0 && pkg.images[0].url) return pkg.images[0].url;
    return '/images/logo_blue.png';
}
</script>
