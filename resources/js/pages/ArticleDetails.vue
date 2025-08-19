<template>
    <div class="flex min-h-screen flex-col bg-white">
        <AppHeader :user="user"/>
        <CategoryIcons />
        <div v-if="loading" class="flex h-96 items-center justify-center">Loading...</div>
        <div v-else-if="error" class="flex h-96 items-center justify-center text-red-500">{{ error }}</div>
        <div v-else class="mx-auto max-w-4xl px-4 py-4 md:p-4">
            <!-- Breadcrumb -->
            <Breadcrumbs :breadcrumbs="breadcrumbItems" class="mb-4" />
            <!-- Title -->
            <h1 class="mb-2 text-xl md:text-2xl font-bold text-gray-900">{{ pkg.title }}</h1>
            <!-- Location and Date -->
             <!-- Info Row: Location, Heart, Comment, Share -->
            <div class="mb-4 flex flex-wrap items-center gap-3 md:gap-6 text-gray-500">
                <div v-if="pkg.address" class="flex items-center gap-1">
                    <LocationIcon class="h-4 w-4 md:h-5 md:w-5 text-blue-500" />
                    <span class="text-xs md:text-sm text-gray-600">{{ pkg.address }}</span>
                </div>
                <div class="flex items-center gap-1">
                    <span class="text-xs md:text-sm text-gray-600">Published:</span>
                    <span class="text-xs md:text-sm text-gray-600 font-medium">
                        {{ formatDate(pkg.created_at) }}
                    </span>
                </div>
            </div>

            <!-- Stats -->
             <div class="mb-4 flex flex-wrap items-center gap-3 md:gap-6 text-gray-500">
                <div class="flex items-center gap-1">
                    <HeartIcon class="h-4 w-4 md:h-5 md:w-5" />
                    <span class="text-xs md:text-sm">6.5k</span>
                </div>
                <div class="flex items-center gap-1">
                    <CommentIcon class="h-4 w-4 md:h-5 md:w-5" />
                    <span class="text-xs md:text-sm">1.1k</span>
                </div>
                <div class="flex items-center gap-1">
                    <ShareIcon class="h-4 w-4 md:h-5 md:w-5" />
                    <span class="text-xs md:text-sm">974</span>
                </div>
            </div>

            <!-- Image -->
            <div class="mb-6 flex flex-col md:flex-row gap-3 md:gap-4">
                <div class="flex-1">
                    <img
                        :src="getImageUrl(pkg.images[0])"
                        :alt="pkg.images[0]?.alt_text || pkg.title"
                        class="h-48 md:h-72 lg:h-96 w-full rounded-lg md:rounded-xl object-cover"
                        @error="onImageError($event)"
                    />
                </div>
                <div class="flex flex-row md:flex-col gap-3 md:gap-4 w-full md:w-48">
                    <img
                        v-if="pkg.images[1]"
                        :src="getImageUrl(pkg.images[1])"
                        :alt="pkg.images[1]?.alt_text || pkg.title"
                        class="h-24 md:h-32 w-1/2 md:w-full rounded-lg md:rounded-xl object-cover"
                        @error="onImageError($event)"
                    />
                    <img
                        v-if="pkg.images[2]"
                        :src="getImageUrl(pkg.images[2])"
                        :alt="pkg.images[2]?.alt_text || pkg.title"
                        class="h-24 md:h-32 w-1/2 md:w-full rounded-lg md:rounded-xl object-cover"
                        @error="onImageError($event)"
                    />
                </div>
            </div>

            <!-- Tags Section -->
            <div v-if="pkg.tags && pkg.tags.length" class="mb-6">
                <div class="flex flex-wrap gap-2">
                    <span
                        v-for="tag in pkg.tags"
                        :key="tag.id"
                        class="px-3 py-1 rounded-full text-sm font-medium"
                        :style="{ backgroundColor: tag.color || '#e0e7ef', color: '#fff' }"
                        :title="tag.description || tag.name"
                    >
                        {{ tag.name }}
                    </span>
                </div>
            </div>

            <!-- Content -->
            <div class="max-w-none">
                <div v-html="pkg.description" class="mb-4 text-gray-700"></div>
            </div>

        </div>
        <AppFooter />
    </div>
</template>

<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import Breadcrumbs from '@/components/Breadcrumbs.vue';
import CategoryIcons from '../components/CategoryIcons.vue';
import LocationIcon from '../components/icons/LocationIcon.vue';
import HeartIcon from '../components/icons/HeartIcon.vue';
import CommentIcon from '../components/icons/CommentIcon.vue';
import ShareIcon from '../components/icons/ShareIcon.vue';
import { computed, onMounted, ref, watch } from 'vue';
import { router } from '@inertiajs/vue3';
import axios from 'axios';

onMounted(() => {
    fetchUser();
});
const user = ref(null);

const fetchUser = async () => {
    const token = localStorage.getItem('token');
    if (!token) return;

    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

    try {
        const res = await axios.get('https://www.visitcamsur.com/api/user');
        user.value = res.data;
        console.log(user.value)
    } catch (err) {
        console.error('Invalid token or expired', err);
        // logout();
    }
};

const props = defineProps<{ id: string; fallback?: any }>();
const pkg = ref<any | null>(props.fallback || null);
const loading = ref(true);
const error = ref('');
const galleryIndex = ref(0);
const showFullDescription = ref(false);
const searchQuery = ref('');
const recommendations = ref<any[]>([]);
const cacheKey = `articleDetails_${props.id}`;

function formatDate(dateString: string): string {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString; // fallback if invalid
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}

// function handleSearch() {
//     if (searchQuery.value.trim()) {
//         alert('Searching for: ' + searchQuery.value);
//     }
// }

// function parsePricing(pricing: string) {
//     if (!pricing) return [];
    
//     try {
//         // Handle both regular JSON and escaped JSON strings
//         let cleanPricing = pricing;
        
//         // If it's already a string with escaped quotes, parse it directly
//         if (typeof pricing === 'string' && pricing.includes('\\"')) {
//             const arr = JSON.parse(pricing);
//             if (Array.isArray(arr)) return arr;
//         }
        
//         // If it's a regular JSON string
//         const arr = JSON.parse(pricing);
//         if (Array.isArray(arr)) return arr;
//     } catch (error) {
//         console.error('Error parsing pricing tiers:', error, 'Raw data:', pricing);
//     }
//     return [];
// }
// function parseItinerary(itinerary: string) {
//     try {
//         const items = JSON.parse(itinerary);
//         if (Array.isArray(items)) return items;
//     } catch {}
//     return [];
// }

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

// function getRecommendationImage(rec: any) {
//     if (rec.images && rec.images.length && rec.images[0].url) return rec.images[0].url;
//     return '/images/logo_blue.png';
// }
// function getRecLowestPrice(pricingTiers: string | null | undefined) {
//     if (!pricingTiers) return 0;
//     try {
//         const tiers = JSON.parse(pricingTiers);
//         if (Array.isArray(tiers) && tiers.length > 0) {
//             return Math.min(...tiers.map((t: any) => t.price));
//         }
//     } catch {}
//     return 0;
// }

// function prevImage() {
//     if (!pkg.value?.images?.length) return;
//     galleryIndex.value = (galleryIndex.value - 1 + pkg.value.images.length) % pkg.value.images.length;
// }
// function nextImage() {
//     if (!pkg.value?.images?.length) return;
//     galleryIndex.value = (galleryIndex.value + 1) % pkg.value.images.length;
// }

// const shortDescription = computed(() => {
//     if (!pkg.value?.description) return '';
//     return pkg.value.description.length > 180 ? pkg.value.description.slice(0, 180) + '...' : pkg.value.description;
// });
// const isDescriptionLong = computed(() => {
//     return !!pkg.value?.description && pkg.value.description.length > 180;
// });

const breadcrumbItems = computed(() => [
    { title: 'Articles', href: '/articles' },
    { title: pkg.value?.title || 'Article Details', href: '#' }
]);

// const tabs = [
//     { key: 'inclusions', label: 'Inclusions' },
//     { key: 'itinerary', label: 'Itinerary' },
//     { key: 'reviews', label: 'Ratings & Reviews' },
// ];
// const activeTab = ref('inclusions');

// async function fetchRecommendations() {
//     try {
//         const res = await fetch('https://www.visitcamsur.com/api/tour-articles', { headers: { Accept: 'application/json' } });
//         if (!res.ok) return;
//         const data = await res.json();
//         let recs = Array.isArray(data.data) ? data.data : data;
//         recs = recs.filter((p: any) => p.id !== pkg.value?.id).slice(0, 5);
//         recommendations.value = recs;
//     } catch {}
// }

// // Article Selection state
// const selectedDate = ref<string>('');
// const quantity = ref<number>(1); // default 1 group
// const storedPricingTiers = ref<any[]>([]);

// const pricingTiers = computed(() => {
//     // Use stored pricing tiers if available, otherwise parse from pkg.value
//     if (storedPricingTiers.value.length > 0) {
//         return storedPricingTiers.value;
//     }
    
//     if (!pkg.value) {
//         console.log('pkg.value is null/undefined');
//         return [];
//     }
    
//     console.log('pkg.value keys:', Object.keys(pkg.value), 'pricing_tiers field:', pkg.value.pricing_tiers);
    
//     const tiers = parsePricing(pkg.value.pricing_tiers || '[]');
//     console.log('Pricing tiers parsed:', tiers, 'Raw data:', pkg.value.pricing_tiers, 'pkg.value exists:', !!pkg.value);
    
//     // Store the tiers for future use
//     if (tiers.length > 0) {
//         storedPricingTiers.value = tiers;
//     }
    
//     return tiers;
// });

// // Watch for changes in pricingTiers and set selectedTier
// const selectedTier = ref<number | null>(null);

// // Watch for changes in pricingTiers
// watch(pricingTiers, (newTiers) => {
//     if (newTiers.length > 0 && !selectedTier.value) {
//         selectedTier.value = newTiers[0].pax;
//         console.log('Selected tier set to:', selectedTier.value);
//     }
// }, { immediate: true });

// const totalPrice = computed(() => {
//     const tier = pricingTiers.value.find((t: any) => t.pax === selectedTier.value);
//     if (!tier) return 0;
//     return tier.price * quantity.value;
// });

// // Accordion state and items
// const openAccordion = ref<number|null>(null);
// const accordionItems = [
//     {
//         title: 'Pick-up & meet-up information',
//         content: 'Details about pick-up and meet-up locations will be provided after booking. Please check your email for confirmation and instructions.'
//     },
//     {
//         title: 'Before you book',
//         content: 'Please review all article details, inclusions, and exclusions before booking. Contact support for any questions.'
//     },
//     {
//         title: 'Terms & Conditions',
//         content: 'By booking, you agree to our terms and conditions. Cancellations and changes are subject to our policy.'
//     },
//     {
//         title: 'How to use',
//         content: 'Show your booking confirmation at the venue. Follow the instructions provided in your confirmation email.'
//     },
// ];

// // Preview images for 'Here's what's ahead'
// const previewImages = computed(() => {
//     if (pkg.value?.preview_images && pkg.value.preview_images.length) return pkg.value.preview_images;
//     if (pkg.value?.images && pkg.value.images.length) return pkg.value.images;
//     return [];
// });

// // Reviews for the section
// const reviews = computed(() => {
//     if (pkg.value?.reviews && pkg.value.reviews.length) return pkg.value.reviews;
//     // Example fallback reviews
//     return [
//         {
//             name: 'Juan D.',
//             date: '6 June 2023',
//             rating: 5,
//             comment: 'Hidden gem! The tour was worth it: refreshing waters and peaceful vibes all around.'
//         },
//         {
//             name: 'Jane S.',
//             date: '4 June 2023',
//             rating: 4,
//             comment: 'Great article, but the hike was a bit challenging for beginners.'
//         }
//     ];
// });
// // Helper to get initials for avatar fallback
// function getInitials(name: string) {
//     return name.split(' ').map(n => n[0]).join('').toUpperCase();
// }

// function navigateToBooking() {
//     router.visit(`/articles/${props.id}/book`);
// }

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
            fetchArticleDetails(false);
            return;
        }
    }
    await fetchArticleDetails(true);
});

async function fetchArticleDetails(updateCache = true) {
    try {
        const res = await fetch(`https://admin.visitcamsur.com/api/articles/${props.id}`, {
            headers: { Accept: 'application/json' },
        });
        if (!res.ok) throw new Error('Failed to fetch article details');
        const data = await res.json();
        
        // Only update pkg.value if we're not in background refresh mode
        if (updateCache) {
            pkg.value = data.data || data;
        }
        // Fallback for missing fields
        if (props.fallback) {
            if (!pkg.value.average_rating && props.fallback.average_rating) {
                pkg.value.average_rating = props.fallback.average_rating;
            }
            if (!pkg.value.total_reviews && props.fallback.total_reviews) {
                pkg.value.total_reviews = props.fallback.total_reviews;
            }
        }
        // // Pricing tiers will be handled by the watcher
        // await fetchRecommendations();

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
        error.value = e.message || 'Error loading article';
    } finally {
        loading.value = false;
    }
}
</script>

<style scoped></style>
