<!-- This page displays all the public reviews on the site -->
<template>
    <SeoHead
        :title="$t('meta.reviews.title')"
        :description="$t('meta.reviews.description')"
        :canonical="namedUrl('reviews')"
        :image="absoluteAsset('/images/logo_blue.png')"
        :json-ld="webPage($t('meta.reviews.title'), $t('meta.reviews.description'), namedUrl('reviews'))"
    />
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
                    <p v-if="reviewsError" class="py-6 text-sm text-red-600">{{ reviewsError }}</p>
                    <p v-else-if="!filteredReviews.length" class="py-6 text-sm text-slate-500">{{ $t('reviews.empty') }}</p>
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
                                    <span>{{ getInitials(reviewerName(pkg)) }}</span>
                                </div>
                                <div class="flex-1">
                                    <div class="text-sm font-semibold text-gray-900">
                                        {{ reviewerName(pkg) }}
                                    </div>
                                    <div class="flex gap-2 text-xs text-gray-500">
                                        <span>{{ formatDate(pkg.created_at) }}</span>
                                        <span v-if="pkg.booking?.bookable_snapshot?.title">| {{ pkg.booking.bookable_snapshot.title }}</span>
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
                                <span v-if="pkg.is_featured" class="ml-3 rounded-full bg-yellow-100 px-2 py-0.5 text-xs font-semibold text-yellow-800">
                                    {{ $t('reviews.featured') }}
                                </span>
                            </div>
                            <!-- Review Content -->
                            <div v-if="pkg.title" class="text-base font-semibold text-gray-900">{{ pkg.title }}</div>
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
                            <!-- Admin reply -->
                            <div v-if="pkg.admin_reply" class="mt-3 rounded-lg border-l-4 border-sky-300 bg-sky-50 p-3">
                                <div class="text-xs font-semibold text-sky-800">
                                    {{ $t('reviews.adminReply') }}
                                    <span v-if="pkg.admin_replied_at" class="font-normal text-sky-600">· {{ formatDate(pkg.admin_replied_at) }}</span>
                                </div>
                                <div class="mt-1 text-sm whitespace-pre-line text-gray-800">{{ pkg.admin_reply }}</div>
                            </div>
                        </div>
                    </div>
                    <div v-if="lastPage > 1" class="my-6 flex items-center justify-center gap-4 text-sm">
                        <button
                            type="button"
                            class="rounded-md border bg-white px-4 py-2 font-semibold disabled:opacity-40"
                            :disabled="currentPage <= 1"
                            @click="goToPage(currentPage - 1)"
                        >
                            {{ $t('reviews.previous') }}
                        </button>
                        <span class="text-slate-600">{{ currentPage }} / {{ lastPage }}</span>
                        <button
                            type="button"
                            class="rounded-md border bg-white px-4 py-2 font-semibold disabled:opacity-40"
                            :disabled="currentPage >= lastPage"
                            @click="goToPage(currentPage + 1)"
                        >
                            {{ $t('reviews.next') }}
                        </button>
                    </div>
                </template>
            </section>
            <AppFooter />
        </div>
    </div>
</template>

<script setup lang="ts">
import { t } from '@/utils/i18n';
import SeoHead from '@/components/SeoHead.vue';
import { absoluteAsset, namedUrl, webPage } from '@/utils/seo';
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import axios from 'axios';
import { computed, onMounted, ref } from 'vue';

const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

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

function reviewerName(review: any): string {
    const name = [review.user?.first_name, review.user?.last_name].filter(Boolean).join(' ');
    return name || t('comments.anonymous');
}

// No local cache: a review hidden by an admin must disappear on the next load.
async function fetchReviews(page = 1) {
    loadingReviews.value = true;
    reviewsError.value = '';
    try {
        localStorage.removeItem('reviewList'); // drop the cache older builds wrote
    } catch {}
    try {
        const res = await fetch(`${API_BASE}/reviews?page=${page}`, {
            headers: {
                Accept: 'application/json',
            },
        });
        if (!res.ok) throw new Error('Failed to fetch reviews');
        const data = await res.json();
        reviews.value = Array.isArray(data.data) ? data.data : [];
        currentPage.value = data.current_page || 1;
        lastPage.value = data.last_page || 1;
    } catch (e: any) {
        reviewsError.value = t('reviews.loadFailed');
    } finally {
        loadingReviews.value = false;
    }
}

function goToPage(page: number) {
    if (page < 1 || page > lastPage.value || page === currentPage.value) return;
    fetchReviews(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
