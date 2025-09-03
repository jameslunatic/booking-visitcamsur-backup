<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { Head, Link } from '@inertiajs/vue3';
import axios from 'axios';

defineOptions({
  name: "TourPackages"
});

type TourImage = {
  id: number;
  url: string;
  full_url?: string;
  alt_text?: string | null;
  is_featured?: boolean;
  sort_order?: number;
};

type PricingTier = { pax: number; price: number };

type TourPackage = {
  id: number;
  title: string;
  name?: string;
  description?: string | null;
  summary?: string | null;
  location?: string | null;
  address?: string | null;
  destination_name?: string | null;
  activity?: string | null;
  price_per_person?: number | null;
  formatted_price?: string | null;
  price_range?: string | null;
  average_rating?: number | null;
  rating?: number | null;
  total_reviews?: number | null;
  total_bookings?: number | null;
  booked?: number | null;
  bookings_count?: number | null;
  featured_image?: TourImage | null;
  images?: TourImage[];
  pricing_tiers?: PricingTier[] | string;
  status?: string;
};

const packages = ref<TourPackage[]>([]);
const loadingPackages = ref<boolean>(true);
const packagesError = ref<string>('');
const currentPage = ref<number>(1);
const lastPage = ref<number>(1);
const user = ref(null);
const isLoadingUser = ref(true);
const sortBy = ref<'recommended' | 'price-asc' | 'price-desc' | 'rating-desc' | 'rating-asc'>('recommended');

const demoPackages = [
    {
        id: 1,
        title: 'Nalatala Falls Day Tour Package',
        location: 'Bula, Camarines Sur',
        description: 'Cool off, unwind, and enjoy nature at its best.',
        rating: 4.9,
        booked: 100,
        price: 3500,
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
    },
    {
        id: 2,
        title: 'Caramoan Island Hopping',
        location: 'Caramoan, Camarines Sur',
        description: 'Explore the stunning islands and beaches of Caramoan.',
        rating: 4.8,
        booked: 85,
        price: 4200,
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80',
    },
    {
        id: 3,
        title: 'Mt. Isarog Adventure',
        location: 'Naga City, Camarines Sur',
        description: 'Hike and discover the beauty of Mt. Isarog National Park.',
        rating: 4.7,
        booked: 60,
        price: 3800,
        image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
    },
    {
        id: 4,
        title: 'CWC Wakeboarding Experience',
        location: 'Pili, Camarines Sur',
        description: 'Try wakeboarding at the world-class CWC park.',
        rating: 4.9,
        booked: 150,
        price: 5000,
        image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
    },
];

function getPackageImage(pkg: any) {
    if (pkg.featured_image && pkg.featured_image.full_url) return pkg.featured_image.full_url;
    if (pkg.images && pkg.images.length > 0 && pkg.images[0].full_url) return pkg.images[0].full_url;
    if (pkg.images && pkg.images.length > 0 && pkg.images[0].url) return pkg.images[0].url;
    return '/images/logo_blue.png';
}

function getLowestPrice(pricingTiers: string | null | undefined) {
    if (!pricingTiers) return 0;
    try {
        const tiers = JSON.parse(pricingTiers);
        if (Array.isArray(tiers) && tiers.length > 0) {
            return Math.min(...tiers.map((t: any) => t.price));
        }
    } catch {}
    return 0;
}

function packagePrice(pkg: TourPackage): number {
    if (Array.isArray(pkg.pricing_tiers) && pkg.pricing_tiers.length > 0) {
        return Math.min(...pkg.pricing_tiers.map(t => t.price));
    }
    if (typeof pkg.pricing_tiers === 'string') {
        return getLowestPrice(pkg.pricing_tiers);
    }
    return pkg.price_per_person ?? 0;
}

function packageRating(pkg: TourPackage): number {
    return (pkg.rating ?? pkg.average_rating ?? 0) as number;
}

const sortedPackages = computed(() => {
    const list = [...packages.value];
    switch (sortBy.value) {
        case 'price-asc':
            return list.sort((a, b) => packagePrice(a) - packagePrice(b));
        case 'price-desc':
            return list.sort((a, b) => packagePrice(b) - packagePrice(a));
        case 'rating-asc':
            return list.sort((a, b) => packageRating(a) - packageRating(b));
        case 'rating-desc':
            return list.sort((a, b) => packageRating(b) - packageRating(a));
        default:
            return list; // recommended/default order from API
    }
});

async function fetchPackages(page = 1, useCache = true) {
    loadingPackages.value = true;
    packagesError.value = '';
    // Try cache first
    if (useCache) {
        const cache = localStorage.getItem('packageList');
        if (cache) {
            const parsed = JSON.parse(cache);
            if (parsed.timestamp && Date.now() - parsed.timestamp < 10 * 60 * 1000) {
                // 10 min
                packages.value = parsed.data;
                currentPage.value = parsed.currentPage;
                lastPage.value = parsed.lastPage;
                loadingPackages.value = false;
                // Fetch fresh in background
                fetchPackages(page, false);
                return;
            }
        }
    }
    try {
        const res = await fetch(`https://qa.admin.visitcamsur.com/api/tour-packages?page=${page}`, {
            headers: {
                Accept: 'application/json',
            },
        });
        if (!res.ok) throw new Error('Failed to fetch tour packages');
        const data = await res.json();
        packages.value = Array.isArray(data.data) ? data.data : data;
        currentPage.value = data.current_page || 1;
        lastPage.value = data.last_page || 1;
        // Save to cache
        localStorage.setItem(
            'packageList',
            JSON.stringify({
                data: packages.value,
                currentPage: currentPage.value,
                lastPage: lastPage.value,
                timestamp: Date.now(),
            }),
        );
    } catch (e: any) {
        packagesError.value = e.message || 'Error loading tour packages';
        // Try cache as fallback
        const cache = localStorage.getItem('packageList');
        if (cache) {
            const parsed = JSON.parse(cache);
            packages.value = parsed.data;
            currentPage.value = parsed.currentPage;
            lastPage.value = parsed.lastPage;
        }
    } finally {
        loadingPackages.value = false;
    }
}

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

onMounted(() => {
    fetchUser();
    fetchPackages();
});
</script>
<template>
    <div class="flex min-h-screen flex-col bg-white">
        <Head title="Tour Packages" />

        <!-- Tour Packages -->
        <section class="container mx-auto mt-8 max-w-6xl flex-1 px-4 md:mt-10">
            <div class="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-0 md:mb-2">
                <div>
                    <h2 class="text-lg font-bold text-black md:text-xl">Tour Packages</h2>
                    <p class="text-xs text-gray-500 md:text-sm">Curated experiences for the perfect CamSur adventure</p>
                </div>
                <div class="flex items-center gap-2 text-xs text-gray-600 md:text-sm">
                    <label for="sortBy">Sort by</label>
                    <select id="sortBy" v-model="sortBy" class="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option value="recommended">Recommended</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                        <option value="rating-desc">Rating: High to Low</option>
                        <option value="rating-asc">Rating: Low to High</option>
                    </select>
                </div>
            </div>
            <div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3 xl:grid-cols-4">
                <template v-if="loadingPackages">
                    <div v-for="n in 4" :key="n" class="h-48 animate-pulse rounded-xl bg-gray-100 md:h-56"></div>
                </template>
                <template v-else-if="packagesError">
                    <template v-if="demoPackages.length">
                        <div v-for="pkg in demoPackages" :key="pkg.id" class="relative flex flex-col rounded-xl bg-white p-3 md:p-4">
                            <div class="relative mb-3 flex h-28 items-center justify-center overflow-hidden rounded bg-gray-200 md:h-32">
                                <img
                                    :src="pkg.image"
                                    :alt="pkg.title"
                                    class="h-full w-full object-cover"
                                    @error="
                                        (event) => {
                                            const target = event.target as HTMLImageElement;
                                            if (target) target.src = '/images/logo_blue.png';
                                        }
                                    "
                                />
                                <div class="absolute top-2 left-2 rounded bg-blue-600 px-2 py-1 text-xs font-semibold text-white">Special Offer</div>
                            </div>
                            <div class="mb-1 line-clamp-2 text-sm font-semibold text-gray-800 md:text-base">{{ pkg.title }}</div>
                            <div class="mb-2 flex items-center gap-1 text-xs text-gray-500">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke-width="1.5"
                                    stroke="currentColor"
                                    class="h-3 w-3 text-gray-700 md:h-4 md:w-4"
                                >
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                    <path
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                                    />
                                </svg>
                                <span class="line-clamp-1">{{ pkg.location }}</span>
                            </div>
                            <div class="mb-2 line-clamp-2 text-xs text-gray-600">{{ pkg.description }}</div>
                            <div class="mb-2 flex items-center gap-2 text-xs">
                                <span class="flex items-center gap-0.5 text-yellow-500">
                                    <svg class="h-3 w-3 md:h-4 md:w-4" fill="currentColor" viewBox="0 0 20 20">
                                        <path
                                            d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z"
                                        />
                                    </svg>
                                    {{ pkg.rating }}
                                </span>
                                <span class="text-gray-400">|</span>
                                <span class="text-gray-500">{{ pkg.booked }} Booked</span>
                            </div>
                            <div class="mt-auto text-base font-bold text-blue-700 md:text-lg">
                                from ₱ {{ pkg.price.toLocaleString() }} <span class="text-xs font-normal text-gray-500 md:text-sm">per person</span>
                            </div>
                        </div>
                    </template>
                    <template v-else>
                        <div class="col-span-full text-center text-red-500">{{ packagesError }}</div>
                    </template>
                </template>
                <template v-else>
                    <Link
                        v-for="pkg in sortedPackages"
                        :key="pkg.id"
                        :href="route('packages.show', pkg.id)"
                        :data="{ fallback: pkg }"
                        class="relative flex h-full min-h-[16rem] flex-col overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-lg md:min-h-[20rem]"
                    >
                        <div class="relative mb-3 flex h-28 items-center justify-center overflow-hidden rounded bg-gray-200 md:h-32">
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
                            <template v-if="pkg.status && ['special offer', 'discounted', 'discount', 'offer'].includes(pkg.status.toLowerCase())">
                                <div class="absolute top-2 left-2 rounded bg-blue-600 px-2 py-1 text-xs font-semibold text-white capitalize">
                                    {{ pkg.status }}
                                </div>
                            </template>
                        </div>
                        <div class="flex flex-1 flex-col p-3 md:p-4">
                            <div class="mb-1 line-clamp-2 text-sm font-semibold text-gray-800 md:text-base">{{ pkg.title || pkg.name }}</div>
                            <div class="mb-2 flex items-center gap-1 text-xs text-gray-500">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke-width="1.5"
                                    stroke="currentColor"
                                    class="h-3 w-3 text-gray-700 md:h-4 md:w-4"
                                >
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                    <path
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                                    />
                                </svg>
                                <span class="line-clamp-1">{{ pkg.location || pkg.address || pkg.destination_name || '' }}</span>
                            </div>
                            <div class="mb-2 line-clamp-3 text-xs text-gray-600">{{ pkg.description || pkg.summary || '' }}</div>
                            <div class="mb-2 flex items-center gap-2 text-xs">
                                <span class="flex items-center gap-0.5 text-yellow-500">
                                    <svg class="h-3 w-3 md:h-4 md:w-4" fill="currentColor" viewBox="0 0 20 20">
                                        <path
                                            d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z"
                                        />
                                    </svg>
                                    {{ pkg.rating || pkg.average_rating || '4.9' }}
                                </span>
                                <span class="text-gray-400">|</span>
                                <span class="text-gray-500">{{ pkg.booked || pkg.bookings_count || '0' }} Booked</span>
                            </div>
                            <div class="mt-auto text-base font-bold text-blue-700 md:text-lg">
                                from ₱ {{ getLowestPrice(pkg.pricing_tiers as string).toLocaleString() }}
                                <span class="text-xs font-normal text-gray-500 md:text-sm">per person</span>
                            </div>
                        </div>
                    </Link>
                </template>
            </div>
            <div class="col-span-full mt-6 flex justify-center gap-3 md:gap-4">
                <button
                    class="rounded bg-gray-200 px-3 py-2 text-sm font-semibold text-gray-700 disabled:opacity-50 md:px-4"
                    :disabled="currentPage === 1 || loadingPackages"
                    @click="fetchPackages(currentPage - 1)"
                >
                    Previous
                </button>
                <span class="flex items-center text-sm text-gray-600">Page {{ currentPage }} of {{ lastPage }}</span>
                <button
                    class="rounded bg-gray-200 px-3 py-2 text-sm font-semibold text-gray-700 disabled:opacity-50 md:px-4"
                    :disabled="currentPage === lastPage || loadingPackages"
                    @click="fetchPackages(currentPage + 1)"
                >
                    Next
                </button>
            </div>
        </section>
    </div>
</template>
