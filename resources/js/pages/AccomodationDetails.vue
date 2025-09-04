<template>
    <div class="flex min-h-screen flex-col bg-white">
        <Head :key="props.id" />
        <ToastContainer />
        <AppHeader :user="user" :isLoading="isLoadingUser" />
        <!-- <CategoryIcons /> -->
        <div v-if="loading" class="flex h-96 items-center justify-center">Loading...</div>
            <div v-else-if="error" class="flex h-96 items-center justify-center text-red-500">{{ error }}</div>
            <div v-else class="mx-auto max-w-4xl px-4 py-4 md:p-4">
                <!-- Breadcrumb -->
                <!-- Title -->
                <h1 class="mb-2 text-xl font-bold text-gray-900 md:text-2xl">{{ pkg.title }}</h1>
                <!-- Info Row: Location, Heart, Comment, Share -->
                <div class="mb-4 flex flex-wrap items-center gap-3 text-gray-500 md:gap-6">
                    <div class="flex items-center gap-1">
                        <LocationIcon class="h-4 w-4 text-blue-500 md:h-5 md:w-5" />
                        <span class="text-xs text-gray-600 md:text-sm">{{ pkg.location }}</span>
                    </div>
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
                <!-- Image Gallery -->
                <Card class="w-full">
                    <div class="mb-6 flex flex-col gap-3 md:flex-row md:gap-4 bg-gray-500 w-full">
                    </div>
                    <CardContent>
                    
                    </CardContent>
                </Card>
                <!-- Info Row: Rating, Duration, Max -->
                <div class="my-4 flex flex-wrap items-center gap-3 text-gray-700 md:gap-6">
                    <!-- Rating hidden as requested -->
                    <!-- <div class="flex items-center gap-1">
                        <svg class="h-4 w-4 md:h-5 md:w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z" />
                        </svg>
                        <span class="text-sm md:text-base font-semibold">{{ pkg.average_rating || '4.9' }}</span>
                        <span class="text-xs md:text-sm text-gray-400">/ 5</span>
                    </div> -->
                    <div class="flex items-center gap-1">
                        <svg class="h-4 w-4 text-gray-400 md:h-5 md:w-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                        </svg>
                        <span class="text-sm md:text-base">1 Day</span>
                    </div>
                    <div class="flex items-center gap-1">
                        <svg class="h-4 w-4 text-gray-400 md:h-5 md:w-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m9-4a4 4 0 11-8 0 4 4 0 018 0z"
                            />
                        </svg>
                        <span class="text-sm md:text-base">Max {{ pkg.max_people || 8 }}</span>
                    </div>
                </div>
                <!-- Description Box -->
                <div class="mb-6 rounded-lg bg-blue-50 p-3 text-gray-700 md:rounded-xl md:p-4">
                    <div class="text-sm md:text-base">
                        <span v-if="!showFullDescription">
                            {{  }}
                            <button
                                
                                @click="showFullDescription = true"
                                class="ml-2 text-sm font-semibold text-blue-600 md:text-base"
                            >
                                See More
                            </button>
                        </span>
                        <span v-else>
                            {{ pkg.description }}
                            <button @click="showFullDescription = false" class="ml-2 text-sm font-semibold text-blue-600 md:text-base">
                                See Less
                            </button>
                        </span>
                    </div>
                </div>
        <AppFooter />
        </div>
    </div>
</template>

<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import Breadcrumbs from '@/components/Breadcrumbs.vue';
import { useCart } from '@/composables/useCart';
import { useToast } from '@/composables/useToast';
import { Head, router } from '@inertiajs/vue3';
import axios from 'axios';
import { computed, onMounted, ref } from 'vue';
import CommentIcon from '../components/icons/CommentIcon.vue';
import HeartIcon from '../components/icons/HeartIcon.vue';
import LocationIcon from '../components/icons/LocationIcon.vue';
import ShareIcon from '../components/icons/ShareIcon.vue';
import ToastContainer from '@/components/ToastContainer.vue';
import Card from '@/components/ui/card/Card.vue';
import CardContent from '@/components/ui/card/CardContent.vue';

const props = defineProps<{ id: string; fallback?: any }>();
const pkg = ref<any | null>(props.fallback || null);
const loading = ref(true);
const error = ref('');
const showFullDescription = ref(false);
const recommendations = ref<any[]>([]);
const cacheKey = `packageDetails_${props.id}`;

// Cart functionality

// Check if package is already in cart

// Use Vite env base URL for external API calls
const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;
const todayStr = new Date().toISOString().slice(0, 10);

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
        const res = await axios.get(`${API_BASE}/user`);
        user.value = res.data;
        console.log(user.value);
    } catch (err) {
        console.error('Invalid token or expired', err);
        // logout();
    } finally {
        isLoadingUser.value = false;
    }
};

// Accordion state and items
const openAccordion = ref<number | null>(null);
// const accordionItems = [ ...old items... ];
const accordionItems = [
    {
        title: 'Pick-up & Meet-up Instructions',
        content: 'Detailed Information about pick-up locations and meet-up points will be provided after booking confirmation.',
    },
    {
        title: 'Know before booking',
        content: 'Please ensure you have read and understood all requirements, restrictions, and reccomendations before making your booking.',
    },
    {
        title: 'Use Guide',
        content: 'Instructions on how to use your booking confirmation, what to bring, and how to prepare for your tour experience.',
    },
    {
        title: 'Terms and Conditions',
        content: 'By booking this tour, you agree to our terms and conditions. Cancellation policy, refund policy, and other important terms apply.',
    },
];

// Preview images for 'Here's what's ahead'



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
            fetchPackageDetails(false);
            return;
        }
    }
    await fetchPackageDetails(true);
});

async function fetchPackageDetails(updateCache = true) {
    try {
        const res = await fetch(`${API_BASE}/accommodation-packages/${props.id}`, {
            headers: { Accept: 'application/json' },
        });
        if (!res.ok) throw new Error('Failed to fetch package details');
        const data = await res.json();
        // Only update pkg.value if we're not in background refresh mode
        if (updateCache) {
            pkg.value = data.data || data;
        }
        console.log('package details', pkg.value);
        // Pricing tiers will be handled by the watcher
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