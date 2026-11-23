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
            <AppHeader :user="user" :isLoading="isLoadingUser" overlay :on-light="false" />

            <!-- <CategoryIcons /> -->
            <Head>
                <title>{{ seoTitle }}</title>
                <meta name="description" :content="seoDescription" />
                <link rel="canonical" :href="canonicalUrl" />
                <meta property="og:type" content="website" />
                <meta property="og:url" :content="canonicalUrl" />
                <meta property="og:title" :content="seoTitle" />
                <meta property="og:description" :content="seoDescription" />
                <meta property="og:image" :content="seoImage" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" :content="seoTitle" />
                <meta name="twitter:description" :content="seoDescription" />
                <meta name="twitter:image" :content="seoImage" />
            </Head>
            <div v-if="loading" class="flex h-96 items-center justify-center">{{ $t('common.loading') }}</div>
            <div v-else-if="error" class="flex h-96 items-center justify-center text-red-500">{{ error }}</div>
            <div v-else class="mx-auto max-w-4xl px-4 py-4 md:p-4">
                <!-- Breadcrumb -->
                <Breadcrumbs :breadcrumbs="breadcrumbItems" class="mb-4" />
                <!-- Title -->
                <h1 class="mb-2 text-xl font-bold text-gray-900 md:text-2xl">{{ pkg.title }}</h1>
                <!-- Info Row: Location, Heart, Comment, Share -->
                <div class="mb-4 flex flex-wrap items-center gap-3 text-gray-500 md:gap-6">
                    <div class="flex items-center gap-1">
                        <LocationIcon class="h-4 w-4 text-blue-500 md:h-5 md:w-5" />
                        <span class="text-xs text-gray-600 md:text-sm">{{ pkg.address }}</span>
                    </div>
                </div>

                <!-- Image Gallery (3 images: 1 large left, 2 stacked right) -->
                <div class="mb-6 flex flex-col gap-3 md:flex-row md:gap-4">
                    <div v-if="pkg.images.length == 1" class="w-full">
                        <img
                            :src="getImageUrl(pkg.images[0])"
                            :alt="pkg.images[0]?.alt_text || pkg.title"
                            class="h-48 w-full rounded-lg object-cover md:h-72 md:rounded-xl lg:h-96"
                            @error="onImageError($event)"
                        />
                    </div>
                    <div v-else>
                        <div class="flex-1">
                            <img
                                :src="getImageUrl(pkg.images[0])"
                                :alt="pkg.images[0]?.alt_text || pkg.title"
                                class="h-48 w-full rounded-lg object-cover md:h-72 md:rounded-xl lg:h-96"
                                @error="onImageError($event)"
                            />
                        </div>
                        <div class="flex w-full flex-row gap-3 md:w-48 md:flex-col md:gap-4">
                            <img
                                v-if="pkg.images[1]"
                                :src="getImageUrl(pkg.images[1])"
                                :alt="pkg.images[1]?.alt_text || pkg.title"
                                class="h-24 w-1/2 rounded-lg object-cover md:h-32 md:w-full md:rounded-xl"
                                @error="onImageError($event)"
                            />
                            <img
                                v-if="pkg.images[2]"
                                :src="getImageUrl(pkg.images[2])"
                                :alt="pkg.images[2]?.alt_text || pkg.title"
                                class="h-24 w-1/2 rounded-lg object-cover md:h-32 md:w-full md:rounded-xl"
                                @error="onImageError($event)"
                            />
                        </div>
                    </div>
                </div>

                <!-- Tags Section -->
                <div v-if="pkg.tags && pkg.tags.length" class="mb-6">
                    <div class="flex flex-wrap gap-2">
                        <span
                            v-for="tag in pkg.tags"
                            :key="tag.id"
                            class="rounded-full px-3 py-1 text-sm font-medium"
                            :style="{ backgroundColor: tag.color || '#e0e7ef', color: '#fff' }"
                            :title="tag.description || tag.name"
                        >
                            {{ tag.name }}
                        </span>
                    </div>
                </div>

                <!-- Description Box -->
                <div class="mb-6 rounded-lg bg-blue-50 p-3 text-gray-700 md:rounded-xl md:p-4">
                    <div class="text-sm md:text-base">
                        <span v-if="!showFullDescription">
                            {{ shortDescription }}
                            <button
                                v-if="isDescriptionLong"
                                @click="showFullDescription = true"
                                class="ml-2 text-sm font-semibold text-blue-600 md:text-base"
                            >
                                {{ $t('common.seeMore') }}
                            </button>
                        </span>
                        <span v-else>
                            {{ pkg.description }}
                            <button @click="showFullDescription = false" class="ml-2 text-sm font-semibold text-blue-600 md:text-base">
                                {{ $t('common.seeLess') }}
                            </button>
                        </span>
                    </div>
                </div>

                <!-- Two Column: Destination Information (left) & Opening Hours (right) -->
                <div class="my-6 md:my-8">
                    <div class="flex flex-col gap-6 md:flex-row">
                        <!--
                        Destination Information Section (Left) -->
                        <div class="flex-1 rounded-lg bg-white p-6 shadow md:rounded-xl">
                            <div class="mb-3 text-2xl font-semibold text-gray-900">{{ $t('destinations.information') }}</div>
                            <div class="flex flex-col gap-2 text-gray-700">
                                <div>
                                    <span class="font-medium">{{ $t('destinations.contactNumber') }}</span>
                                    <span v-if="pkg.contact_number">{{ pkg.contact_number }}</span>
                                    <span v-else class="text-gray-400">{{ $t('common.notAvailable') }}</span>
                                </div>
                                <div>
                                    <span class="font-medium">{{ $t('destinations.website') }}</span>
                                    <span v-if="pkg.website">
                                        <a :href="pkg.website" target="_blank" rel="noopener" class="text-blue-600 underline">{{ pkg.website }}</a>
                                    </span>
                                    <span v-else class="text-gray-400">{{ $t('common.notAvailable') }}</span>
                                </div>
                                <div>
                                    <span class="font-medium">{{ $t('destinations.status') }}</span>
                                    <span>{{ pkg.status || 'active' }}</span>
                                </div>
                                <div>
                                    <span class="font-medium">{{ $t('destinations.hasAccommodation') }}</span>
                                    <span>{{ pkg.has_accommodation === false ? $t('common.no') : $t('common.yes') }}</span>
                                </div>
                            </div>
                        </div>
                        <!-- Opening Hours (Right) -->
                        <div class="flex-1 rounded-lg bg-white p-4 shadow md:rounded-xl md:p-6">
                            <div class="mb-2 text-2xl font-semibold text-gray-900 md:mb-3">{{ $t('destinations.openingHours') }}</div>
                            <div>
                                <table class="w-full text-sm md:text-base">
                                    <tbody>
                                        <tr
                                            v-for="day in ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']"
                                            :key="day"
                                            class="h-8"
                                        >
                                            <td class="py-2 font-medium text-gray-700 capitalize">{{ day }}</td>
                                            <td class="py-2 text-right text-gray-600">
                                                {{ pkg.opening_hours?.[day] || $t('destinations.closed') }}
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    <!-- TODO: implement review fetch logic -->
                    <!-- Reviews -->
                    <div class="my-6 md:my-8">
                        <div class="rounded-lg bg-white p-3 shadow md:rounded-xl md:p-4">
                            <div class="mb-3 text-base font-semibold text-gray-900 md:mb-4 md:text-lg">{{ $t('reviews.title') }}</div>
                            <div v-if="pkg.value?.total_reviews > 0" class="mb-3 flex items-center gap-3 md:mb-4 md:gap-4">
                                <div class="flex items-center gap-2">
                                    <span class="text-2xl font-bold text-yellow-500 md:text-3xl">{{ pkg.value?.average_rating }}</span>
                                    <svg
                                        v-for="i in 5"
                                        :key="i"
                                        class="h-5 w-5 md:h-6 md:w-6"
                                        :class="[(pkg.value?.average_rating || 0) >= i ? 'text-yellow-400' : 'text-gray-200']"
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path
                                            d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z"
                                        />
                                    </svg>
                                </div>
                                <div class="text-xs text-slate-700 md:text-sm">({{ pkg.value?.total_reviews || reviews.length }} reviews)</div>
                            </div>
                            <!-- Rating distribution (placeholder) -->
                            <div class="mb-3 md:mb-4">
                                <div v-for="i in 5" :key="i" class="mb-1 flex items-center gap-2">
                                    <span class="text-xs text-gray-600 md:text-sm">{{ 6 - i }}</span>
                                    <div class="h-2 flex-1 rounded bg-gray-200">
                                        <div class="h-2 rounded bg-yellow-400" :style="{ width: Math.random() * 80 + 10 + '%' }"></div>
                                    </div>
                                </div>
                            </div>
                            <!-- User reviews -->
                            <div v-if="reviews.length">
                                <div
                                    v-for="(review, idx) in reviews"
                                    :key="idx"
                                    class="flex gap-3 border-b border-gray-300 py-3 last:border-b-0 md:py-4"
                                >
                                    <!-- Avatar -->
                                    <div
                                        class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700 md:h-10 md:w-10 md:text-lg"
                                    >
                                        <span v-if="review.avatar">
                                            <img
                                                :src="review.avatar"
                                                alt="avatar"
                                                class="h-full w-full rounded-full object-cover"
                                                @error="onImageError($event)"
                                            />
                                        </span>
                                        <span v-else>{{ getInitials(review.name) }}</span>
                                    </div>
                                    <div class="flex-1">
                                        <div class="flex items-center gap-2">
                                            <span class="text-sm font-semibold text-gray-900 md:text-base">{{ review.name }}</span>
                                            <span class="text-xs text-gray-400">{{ review.date }}</span>
                                        </div>
                                        <div class="mb-1 flex items-center gap-1">
                                            <svg
                                                v-for="i in 5"
                                                :key="i"
                                                class="h-3 w-3 md:h-4 md:w-4"
                                                :class="[review.rating >= i ? 'text-yellow-400' : 'text-gray-200']"
                                                fill="currentColor"
                                                viewBox="0 0 20 20"
                                            >
                                                <path
                                                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z"
                                                />
                                            </svg>
                                        </div>
                                        <div class="text-xs text-gray-700 md:text-sm">{{ review.comment }}</div>
                                    </div>
                                </div>
                            </div>
                            <div v-else class="text-sm text-gray-400 md:text-base">{{ $t('reviews.empty') }}</div>
                        </div>
                    </div>
                </div>

                <!-- Comments Section For Destination-->
                <Comments :id="pkg.id" :type="'destination'" :user="user ?? undefined" />
            </div>
            <AppFooter />
        </div>
    </div>
</template>

<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import Breadcrumbs from '@/components/Breadcrumbs.vue';
import Comments from '@/components/Comments.vue';
import { t } from '@/utils/i18n';
import { limitSeoTitle } from '@/utils/seo';
import { Head } from '@inertiajs/vue3';
import axios from 'axios';
import { computed, onMounted, ref } from 'vue';
import LocationIcon from '../components/icons/LocationIcon.vue';

onMounted(() => {
    fetchUser();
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

const props = defineProps<{ id: string; fallback?: any }>();
const pkg = ref<any | null>(props.fallback || null);
const SITE_URL = 'https://qa.book.visitcamsur.com';
const seoTitle = computed(() => {
    const name = pkg.value?.title || pkg.value?.name;
    return limitSeoTitle(name ? `${name} | VisitCamSur` : t('meta.destinationDetails.title'));
});
const seoDescription = computed(() => {
    const summary = pkg.value?.summary || pkg.value?.description;
    if (!summary) return t('meta.destinationDetails.description');
    const text = String(summary)
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    return text.length > 160 ? `${text.slice(0, 157)}...` : text;
});
const seoImage = computed(() => {
    const image =
        pkg.value?.featured_image?.full_url || pkg.value?.featured_image?.url || pkg.value?.images?.[0]?.full_url || pkg.value?.images?.[0]?.url;
    if (!image) return `${SITE_URL}/images/Home%20Assets/Home%20version%20999.jpg`;
    return image.startsWith('http') ? image : `https://admin.visitcamsur.com${image.startsWith('/') ? '' : '/'}${image}`;
});
const canonicalUrl = computed(() => `${SITE_URL}/destinations/${props.id}`);
const loading = ref(true);
const error = ref('');
const galleryIndex = ref(0);
const showFullDescription = ref(false);
const searchQuery = ref('');
const recommendations = ref<any[]>([]);
const cacheKey = `destinationDetails_${props.id}`;

function handleSearch() {
    if (searchQuery.value.trim()) {
        alert('Searching for: ' + searchQuery.value);
    }
}

function getImageUrl(img: any) {
    if (!img) return '/images/logo_blue.png';
    if (img.full_url) return img.full_url;
    if (img.url) return img.url;
    return '/images/logo_blue.png';
}

function onImageError(event: Event) {
    const t = event.target as HTMLImageElement;
    if (t) t.src = '/images/logo_blue.png';
}

function prevImage() {
    if (!pkg.value?.images?.length) return;
    galleryIndex.value = (galleryIndex.value - 1 + pkg.value.images.length) % pkg.value.images.length;
}
function nextImage() {
    if (!pkg.value?.images?.length) return;
    galleryIndex.value = (galleryIndex.value + 1) % pkg.value.images.length;
}

const shortDescription = computed(() => {
    if (!pkg.value?.description) return '';
    return pkg.value.description.length > 180 ? pkg.value.description.slice(0, 180) + '...' : pkg.value.description;
});
const isDescriptionLong = computed(() => {
    return !!pkg.value?.description && pkg.value.description.length > 180;
});

const breadcrumbItems = computed(() => [
    { title: t('destinations.breadcrumb'), href: '/destination' },
    { title: pkg.value?.title || t('destinations.details'), href: '#' },
]);

// Preview images for 'Here's what's ahead'
const previewImages = computed(() => {
    if (pkg.value?.preview_images && pkg.value.preview_images.length) return pkg.value.preview_images;
    if (pkg.value?.images && pkg.value.images.length) return pkg.value.images;
    return [];
});

// Reviews for the section
const reviews = computed(() => {
    if (pkg.value?.reviews && pkg.value.reviews.length) return pkg.value.reviews;
    // Example fallback reviews
    return [
        {
            name: 'Juan D.',
            date: '6 June 2023',
            rating: 5,
            comment: 'Hidden gem! The tour was worth it: refreshing waters and peaceful vibes all around.',
        },
        {
            name: 'Jane S.',
            date: '4 June 2023',
            rating: 4,
            comment: 'Great experience, but the hike was a bit challenging for beginners.',
        },
    ];
});
// Helper to get initials for avatar fallback
function getInitials(name: string) {
    return name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase();
}

onMounted(async () => {
    loading.value = true;
    error.value = '';
    // Try cache first
    const cache = localStorage.getItem(cacheKey);
    if (cache) {
        const parsed = JSON.parse(cache);
        if (parsed.timestamp && Date.now() - parsed.timestamp < 10 * 60 * 1000) {
            // 10 min
            pkg.value = parsed.data;
            loading.value = false;
            // Fetch fresh in background but don't overwrite current data
            fetchDestinationDetails(false);
            return;
        }
    }
    await fetchDestinationDetails(true);
});

async function fetchDestinationDetails(updateCache = true) {
    try {
        const res = await fetch(`https://www.visitcamsur.com/api/destinations/${props.id}`, {
            headers: { Accept: 'application/json' },
        });
        if (!res.ok) throw new Error('Failed to fetch destination details');
        const data = await res.json();

        // Only update pkg.value if we're not in background refresh mode
        if (updateCache) {
            pkg.value = data.data || data;
        }
        // Fallback for missing fields
        if (props.fallback) {
            if (!pkg.value.itinerary_items && props.fallback.itinerary_items) {
                pkg.value.itinerary_items = props.fallback.itinerary_items;
            }
            if ((!pkg.value.included_items || !pkg.value.included_items.length) && props.fallback.included_items) {
                pkg.value.included_items = props.fallback.included_items;
            }
            if ((!pkg.value.inclusions || !pkg.value.inclusions.length) && props.fallback.inclusions) {
                pkg.value.inclusions = props.fallback.inclusions;
            }
            if (!pkg.value.average_rating && props.fallback.average_rating) {
                pkg.value.average_rating = props.fallback.average_rating;
            }
            if (!pkg.value.total_reviews && props.fallback.total_reviews) {
                pkg.value.total_reviews = props.fallback.total_reviews;
            }
        }

        // Save to cache
        if (updateCache) {
            localStorage.setItem(
                cacheKey,
                JSON.stringify({
                    data: pkg.value,
                    timestamp: Date.now(),
                }),
            );
        }
    } catch (e: any) {
        // If fetch fails, use fallback if available
        if (props.fallback) {
            pkg.value = props.fallback;
        }
        error.value = t('errors.loadDestination');
    } finally {
        loading.value = false;
    }
}
</script>

<style scoped></style>
