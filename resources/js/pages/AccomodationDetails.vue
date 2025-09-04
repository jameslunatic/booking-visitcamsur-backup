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
                <Card class="h-full mb-5">
                    <div class="bg-gray-500 w-full h-100 rounded-xl"></div>

                </Card>
                <h1 class="mb-1 text-xl font-bold text-gray-900 md:text-2xl">{{ pkg.description }}</h1>
                <p class="mb-1 text-gray-500">{{ pkg.title }}</p>
                <!-- Info Row: Location, Heart, Comment, Share -->
                <div class="mb-4 flex flex-wrap items-center gap-3 text-gray-500 md:gap-6">
                    <div class="flex items-center gap-1">
                        <LocationIcon class="h-4 w-4 text-blue-500 md:h-5 md:w-5" />
                        <span class="text-xs text-gray-600 md:text-sm">Camarines Sur Watersports Complex</span>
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
                <div>
                    <div class="flex">
                    <svg width="33" height="32" viewBox="0 0 65 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clip-path="url(#clip0_663_414)">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M15.5 0H49.5C53.4782 0 57.2936 1.58026 60.1066 4.39331C62.9197 7.20636 64.5 11.0218 64.5 15V49C64.5 52.9782 62.9197 56.7936 60.1066 59.6067C57.2936 62.4197 53.4782 64 49.5 64H15.5C11.5218 64 7.70644 62.4197 4.8934 59.6067C2.08035 56.7936 0.5 52.9782 0.5 49V15C0.5 11.0218 2.08035 7.20636 4.8934 4.39331C7.70644 1.58026 11.5218 0 15.5 0ZM44.5 36H36.5V45C36.5 46.0609 36.0786 47.0782 35.3284 47.8284C34.5783 48.5785 33.5609 49 32.5 49C31.4391 49 30.4217 48.5785 29.6716 47.8284C28.9214 47.0782 28.5 46.0609 28.5 45V36H19.5C18.4391 36 17.4217 35.5785 16.6716 34.8284C15.9214 34.0782 15.5 33.0609 15.5 32C15.5 30.9391 15.9214 29.9218 16.6716 29.1716C17.4217 28.4215 18.4391 28 19.5 28H28.5V20C28.5 18.9391 28.9214 17.9218 29.6716 17.1716C30.4217 16.4215 31.4391 16 32.5 16C33.5609 16 34.5783 16.4215 35.3284 17.1716C36.0786 17.9218 36.5 18.9391 36.5 20V28H44.5C45.5609 28 46.5783 28.4215 47.3284 29.1716C48.0786 29.9218 48.5 30.9391 48.5 32C48.5 33.0609 48.0786 34.0782 47.3284 34.8284C46.5783 35.5785 45.5609 36 44.5 36Z" fill="#2eb9f2"/>
                    </g>
                    <defs>
                    <clipPath id="clip0_663_414">
                    <rect width="64" height="64" fill="white" transform="translate(0.5)"/>
                    </clipPath>
                    </defs>
                    </svg>

                    <div class="justify-center font-semibold mx-3 mt-0.5">Inclusions</div>
                    </div>
                    <div class="grid grid-cols-1">
                        <div class="flex mt-3 mx-3" v-for="(item, idx) in pkg.inclusion" :key="item?.id || item?.title || idx">
                            <svg class="w-5 h-5" viewBox="0 0 67 67" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M33.5029 67C26.8773 67 20.4004 65.0353 14.8913 61.3542C9.3823 57.6732 5.08852 52.4412 2.55298 46.3199C0.0174439 40.1986 -0.645967 33.4629 0.646638 26.9645C1.93924 20.4661 5.12981 14.497 9.81487 9.81194C14.4999 5.12688 20.4691 1.93631 26.9674 0.643708C33.4658 -0.648896 40.2015 0.0145142 46.3228 2.55005C52.4442 5.08559 57.6762 9.37937 61.3572 14.8884C65.0382 20.3975 67.0029 26.8743 67.0029 33.5C67.0029 42.3848 63.4735 50.9056 57.191 57.1881C50.9086 63.4706 42.3877 67 33.5029 67ZM52.7359 21.856C52.3181 21.4382 51.822 21.1067 51.276 20.8805C50.7301 20.6544 50.1449 20.538 49.554 20.538C48.963 20.538 48.3778 20.6544 47.8319 20.8805C47.2859 21.1067 46.7898 21.4382 46.3719 21.856L27.344 40.886L19.1189 32.661C18.7011 32.2432 18.205 31.9117 17.659 31.6855C17.1131 31.4594 16.5279 31.343 15.937 31.343C15.346 31.343 14.7608 31.4594 14.2149 31.6855C13.6689 31.9117 13.1728 32.2432 12.7549 32.661C12.3371 33.0789 12.0056 33.575 11.7795 34.1209C11.5533 34.6669 11.4369 35.252 11.4369 35.843C11.4369 36.434 11.5533 37.0191 11.7795 37.5651C12.0056 38.1111 12.3371 38.6071 12.7549 39.025L24.069 50.339C25.0191 51.1462 26.2347 51.5726 27.4809 51.5357C28.7271 51.4987 29.9153 51.0011 30.816 50.139L52.7359 28.219C53.579 27.3752 54.0525 26.2313 54.0525 25.0385C54.0525 23.8458 53.579 22.7018 52.7359 21.858V21.856Z" fill="#2eb9f2"/>
                            </svg>
                            <p class="mx-3 text-sm"> {{ item.title }} </p>
                        </div>
                    </div>
                </div>
                <div class="my-6 md:my-8">
                    <div class="flex flex-col gap-3 sm:flex-row">
                        <button
                            @click="addToTripCart"
                            :disabled="isInCart"
                            :class="[
                                'flex-1 rounded-lg py-3 text-sm font-semibold transition-colors',
                                isInCart
                                    ? 'border border-green-300 bg-green-50 text-green-700 cursor-not-allowed'
                                    : 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                            ]"
                        >
                            <span v-if="isInCart" class="flex items-center justify-center gap-2">
                                <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                                Added to Cart
                            </span>
                            <span v-else>Add to Trip Cart</span>
                        </button>
                        <button
                            @click="bookNow"
                            class="flex-1 rounded-lg bg-[#2eb9f2] py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-500"
                        >
                            Book Now
                        </button>
                    </div>
                </div>
                <!-- Accordion -->
                <div class="my-6 md:my-8">
                    <div class="rounded-lg bg-white p-3 shadow md:rounded-xl md:p-4">
                        <!-- <div class="font-semibold text-gray-900 text-base md:text-lg mb-3 md:mb-4">Important Information</div> -->
                        <div>
                            <div v-for="(item, idx) in accordionItems" :key="item.title" class="mb-2 border-b border-gray-300 last:border-b-0">
                                <button
                                    @click="openAccordion = openAccordion === idx ? null : idx"
                                    class="flex w-full items-center justify-between py-2 text-left focus:outline-none md:py-3"
                                >
                                    <span class="text-sm font-medium text-gray-800 md:text-base">{{ item.title }}</span>
                                    <svg
                                        :class="[
                                            openAccordion === idx ? 'rotate-180' : '',
                                            'h-4 w-4 text-gray-400 transition-transform md:h-5 md:w-5',
                                        ]"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>
                                <div v-if="openAccordion === idx" class="pb-3 text-xs text-gray-600 md:text-sm">
                                    {{ item.content }}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Info Row: Rating, Duration, Max -->

                <!-- Description Box -->
        <AppFooter />
        </div>
    </div>
</template>

<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
// import Breadcrumbs from '@/components/Breadcrumbs.vue';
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
// import CardContent from '@/components/ui/card/CardContent.vue';
// import CardDescription from '@/components/ui/card/CardDescription.vue';

const props = defineProps<{ id: string; fallback?: any }>();
const pkg = ref<any | null>(props.fallback || null);
const loading = ref(true);
const error = ref('');
// const showFullDescription = ref(false);
// const recommendations = ref<any[]>([]);
const cacheKey = `packageDetails_${props.id}`;

// Cart functionality similar to Tour Packages
const { addToCart, getCartItems } = useCart();
const { showSuccess } = useToast();

const isInCart = computed(() => {
    if (!pkg.value) return false;
    return !!getCartItems.value.find((item) => item.id === String(pkg.value.id) && item.type === 'accommodation');
});

function addToTripCart() {
    if (!pkg.value) return;
    if (isInCart.value) return;
    addToCart({
        id: String(pkg.value.id),
        type: 'accommodation',
        title: pkg.value.title,
        image: pkg.value.featured_image || '',
        price: Number(pkg.value.price) || 0,
        pax: 1,
    });
    showSuccess('Added to Trip Cart');
}

function bookNow() {
    if (!pkg.value) return;
    // Navigate to booking page similar to tour packages
    router.visit(`/packages/${pkg.value.id}/book?type=accommodation`);
}

// Use Vite env base URL for external API calls
const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;
// const todayStr = new Date().toISOString().slice(0, 10);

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
