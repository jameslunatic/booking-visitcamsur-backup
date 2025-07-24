<template>
    <div class="flex min-h-screen flex-col bg-gray-50">
        <AppHeader />

        <main class="flex-1">
            <div v-if="loading" class="flex h-96 items-center justify-center">Loading...</div>
            <div v-else-if="error" class="flex h-96 items-center justify-center text-red-500">{{ error }}</div>
            <div v-else class="mx-auto max-w-3xl p-4">
                <!-- Image Gallery -->
                <div v-if="pkg && pkg.images && pkg.images.length" class="relative mb-6">
                    <img
                        :src="getImageUrl(pkg.images[galleryIndex])"
                        :alt="pkg.images[galleryIndex].alt_text || pkg.title"
                        class="h-72 w-full rounded-xl object-cover md:h-96"
                        @error="onImageError($event)"
                    />
                    <!-- Prev Button -->
                    <button
                        v-if="pkg.images.length > 1"
                        @click="prevImage"
                        class="absolute top-1/2 left-2 -translate-y-1/2 rounded-full bg-white/80 p-2 shadow hover:bg-white focus:outline-none"
                        aria-label="Previous image"
                    >
                        <svg class="h-6 w-6 text-gray-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <!-- Next Button -->
                    <button
                        v-if="pkg.images.length > 1"
                        @click="nextImage"
                        class="absolute top-1/2 right-2 -translate-y-1/2 rounded-full bg-white/80 p-2 shadow hover:bg-white focus:outline-none"
                        aria-label="Next image"
                    >
                        <svg class="h-6 w-6 text-gray-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                    <div v-if="pkg.images.length > 1" class="absolute inset-x-0 bottom-2 flex justify-center gap-2">
                        <button
                            v-for="(img, idx) in pkg.images"
                            :key="img.id"
                            @click="galleryIndex = idx"
                            :class="['h-2 w-2 rounded-full', galleryIndex === idx ? 'bg-blue-600' : 'border border-gray-300 bg-white']"
                            :aria-label="'Go to image ' + (idx + 1)"
                        ></button>
                    </div>
                </div>
                <!-- Title, Location, Status -->
                <div class="mb-2 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 class="text-2xl font-bold text-gray-900">{{ pkg.title }}</h1>
                        <div v-if="pkg.location" class="mt-1 flex items-center gap-1 text-sm text-gray-600">
                            <svg class="h-4 w-4 text-blue-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"
                                />
                                <circle cx="12" cy="11" r="3" />
                            </svg>
                            {{ pkg.location }}
                        </div>
                    </div>
                    <div
                        v-if="pkg.status && ['special offer', 'discounted', 'discount', 'offer'].includes(pkg.status.toLowerCase())"
                        class="self-start md:self-auto"
                    >
                        <span class="rounded bg-blue-600 px-3 py-1 text-xs font-semibold text-white capitalize">{{ pkg.status }}</span>
                    </div>
                </div>
                <!-- Rating & Reviews Summary -->
                <div class="mb-4 flex items-center gap-3">
                    <span class="text-2xl font-bold text-yellow-400">{{ pkg.average_rating || '4.9' }}</span>
                    <div class="flex items-center">
                        <template v-for="i in 5">
                            <svg
                                v-if="i <= Math.round(pkg.average_rating || 5)"
                                :key="i"
                                class="h-5 w-5 text-yellow-400"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                            >
                                <path
                                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z"
                                />
                            </svg>
                        </template>
                    </div>
                    <span class="ml-2 text-base text-gray-500">{{ pkg.total_reviews || '0' }} reviews</span>
                </div>
                <!-- Price Options -->
                <div v-if="pkg.pricing_tiers" class="mb-4">
                    <div class="mb-1 font-semibold">Package Selection</div>
                    <div v-for="tier in parsePricing(pkg.pricing_tiers)" :key="tier.pax" class="mb-1 flex items-center gap-2">
                        <input type="radio" :id="'tier-' + tier.pax" name="tier" v-model="selectedTier" :value="tier.pax" />
                        <label :for="'tier-' + tier.pax" class="flex-1">{{ tier.pax === 1 ? 'Solo' : `Group of ${tier.pax}` }}</label>
                        <span class="font-semibold text-blue-700">₱ {{ tier.price.toLocaleString() }}</span>
                        <span class="text-xs text-gray-500">per person</span>
                    </div>
                </div>
                <!-- Booking Actions -->
                <div class="mb-6 flex gap-2">
                    <button class="rounded bg-blue-600 px-6 py-2 font-semibold text-white transition hover:bg-blue-700">Book Now</button>
                    <button class="rounded border border-gray-300 px-4 py-2 text-gray-700 transition hover:bg-gray-100">Save</button>
                    <button class="rounded border border-gray-300 px-4 py-2 text-gray-700 transition hover:bg-gray-100">Share</button>
                </div>
                <!-- Description -->
                <div v-if="pkg.description" class="mb-4 text-gray-700">
                    <span v-if="!showFullDescription"
                        >{{ shortDescription
                        }}<button v-if="isDescriptionLong" @click="showFullDescription = true" class="ml-2 text-blue-600 underline">
                            See more
                        </button></span
                    >
                    <span v-else
                        >{{ pkg.description
                        }}<button @click="showFullDescription = false" class="ml-2 text-blue-600 underline">See less</button></span
                    >
                </div>

                <!-- Tabs for Details -->
                <div class="mt-8">
                    <div class="mb-4 flex border-b border-gray-200">
                        <button
                            v-for="tab in tabs"
                            :key="tab.key"
                            @click="activeTab = tab.key"
                            :class="[
                                'px-4 py-2 font-semibold focus:outline-none',
                                activeTab === tab.key ? 'border-b-2 border-blue-600 text-blue-700' : 'text-gray-500 hover:text-blue-600',
                            ]"
                        >
                            {{ tab.label }}
                        </button>
                    </div>
                    <div v-if="activeTab === 'inclusions'">
                        <div v-if="(pkg.included_items && pkg.included_items.length) || (pkg.inclusions && pkg.inclusions.length)">
                            <div class="mb-2 font-semibold">Includes</div>
                            <ul class="space-y-1">
                                <li
                                    v-for="inc in pkg.included_items && pkg.included_items.length ? pkg.included_items : pkg.inclusions"
                                    :key="inc.id"
                                    class="flex items-center gap-2"
                                >
                                    <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24">
                                        <circle cx="12" cy="12" r="10" stroke="#2563eb" stroke-width="2" fill="white" />
                                        <path stroke="#2563eb" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4" />
                                    </svg>
                                    <span class="text-gray-800">{{ inc.title }}</span>
                                </li>
                            </ul>
                        </div>
                        <div v-else class="text-gray-400">No inclusions listed.</div>
                    </div>
                    <div v-else-if="activeTab === 'itinerary'">
                        <div v-if="pkg.itinerary_items">
                            <div class="mb-2 font-semibold">Itinerary</div>
                            <ul class="space-y-2">
                                <li v-for="item in parseItinerary(pkg.itinerary_items)" :key="item.time + item.activity">
                                    <span class="font-bold text-blue-700">{{ item.time }}</span>
                                    <span class="ml-2 text-gray-800">{{ item.activity }}</span>
                                </li>
                            </ul>
                        </div>
                        <div v-else class="text-gray-400">No itinerary available.</div>
                    </div>
                    <div v-else-if="activeTab === 'reviews'">
                        <div class="mb-2 text-lg font-semibold">Rating & Reviews</div>
                        <div class="text-gray-400">(Reviews coming soon...)</div>
                    </div>
                </div>

                <!-- Don't miss these Recommendations -->
                <div v-if="recommendations.length" class="mt-10">
                    <h2 class="mb-4 text-lg font-bold text-gray-900">Don't miss these</h2>
                    <div class="flex flex-col gap-4">
                        <div v-for="rec in recommendations" :key="rec.id" class="flex items-center gap-4 rounded-xl bg-white p-3 shadow-sm">
                            <img :src="getRecommendationImage(rec)" :alt="rec.title" class="h-16 w-16 rounded-lg object-cover" />
                            <div class="min-w-0 flex-1">
                                <div class="truncate font-semibold text-gray-900">{{ rec.title }}</div>
                                <div class="mt-1 flex items-center gap-2 text-sm text-gray-500">
                                    <svg class="h-4 w-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path
                                            d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z"
                                        />
                                    </svg>
                                    <span>{{ rec.average_rating || '4.9' }}</span>
                                    <span class="text-gray-400">|</span>
                                    <span>₱ {{ getRecLowestPrice(rec.pricing_tiers).toLocaleString() }}</span>
                                    <span class="text-xs text-gray-400">per person</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>

        <AppFooter />
    </div>
</template>

<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import { computed, onMounted, ref } from 'vue';

const props = defineProps<{ id: string; fallback?: any }>();
const pkg = ref<any | null>(props.fallback || null);
const loading = ref(true);
const error = ref('');
const selectedTier = ref<number | null>(null);
const galleryIndex = ref(0);
const showFullDescription = ref(false);
const searchQuery = ref('');
const recommendations = ref<any[]>([]);
const cacheKey = `packageDetails_${props.id}`;

function handleSearch() {
    if (searchQuery.value.trim()) {
        alert('Searching for: ' + searchQuery.value);
    }
}

function parsePricing(pricing: string) {
    try {
        const arr = JSON.parse(pricing);
        if (Array.isArray(arr)) return arr;
    } catch {}
    return [];
}
function parseItinerary(itinerary: string) {
    try {
        const items = JSON.parse(itinerary);
        if (Array.isArray(items)) return items;
    } catch {}
    return [];
}

function getImageUrl(img: any) {
    if (!img) return '/images/logo_blue.png';
    if (img.url) return img.url;
    return '/images/logo_blue.png';
}

function onImageError(event: Event) {
    const t = event.target as HTMLImageElement;
    if (t) t.src = '/images/logo_blue.png';
}

function getRecommendationImage(rec: any) {
    if (rec.images && rec.images.length && rec.images[0].url) return rec.images[0].url;
    return '/images/logo_blue.png';
}
function getRecLowestPrice(pricingTiers: string | null | undefined) {
    if (!pricingTiers) return 0;
    try {
        const tiers = JSON.parse(pricingTiers);
        if (Array.isArray(tiers) && tiers.length > 0) {
            return Math.min(...tiers.map((t: any) => t.price));
        }
    } catch {}
    return 0;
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

const tabs = [
    { key: 'inclusions', label: 'Inclusions' },
    { key: 'itinerary', label: 'Itinerary' },
    { key: 'reviews', label: 'Ratings & Reviews' },
];
const activeTab = ref('inclusions');

async function fetchRecommendations() {
    try {
        const res = await fetch('https://www.visitcamsur.com/api/tour-packages', { headers: { Accept: 'application/json' } });
        if (!res.ok) return;
        const data = await res.json();
        let recs = Array.isArray(data.data) ? data.data : data;
        recs = recs.filter((p: any) => p.id !== pkg.value?.id).slice(0, 5);
        recommendations.value = recs;
    } catch {}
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
            // Fetch fresh in background
            fetchPackageDetails(false);
            return;
        }
    }
    await fetchPackageDetails(true);
});

async function fetchPackageDetails(updateCache = true) {
    try {
        const res = await fetch(`https://www.visitcamsur.com/api/tour-packages/${props.id}`, {
            headers: { Accept: 'application/json' },
        });
        if (!res.ok) throw new Error('Failed to fetch package details');
        const data = await res.json();
        pkg.value = data.data || data;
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
        // Default select first tier
        const tiers = parsePricing(pkg.value.pricing_tiers);
        if (tiers.length) selectedTier.value = tiers[0].pax;
        await fetchRecommendations();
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
        error.value = e.message || 'Error loading package';
    } finally {
        loading.value = false;
    }
}
</script>

<style scoped></style>
