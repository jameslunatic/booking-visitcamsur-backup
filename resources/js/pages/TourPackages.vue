<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import ToastContainer from '@/components/ToastContainer.vue';
import { useCart } from '@/composables/useCart';
import { useToast } from '@/composables/useToast';
import { Head, Link } from '@inertiajs/vue3';
import axios from 'axios';
import { computed, onMounted, ref } from 'vue';

defineOptions({
    name: 'TourPackages',
});

const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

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
    likes_count?: number | null;
    comments_count?: number | null;
    share_count?: number | null;
    featured_image?: TourImage | null;
    images?: TourImage[];
    pricing_tiers?: PricingTier[] | string;
    status?: string;
};

const packages = ref<any[]>([]);
const loadingPackages = ref<boolean>(true);
const packagesError = ref<string>('');
const currentPage = ref<number>(1);
const lastPage = ref<number>(1);
const user = ref(null);
const isLoadingUser = ref(true);
const sortBy = ref<'recommended' | 'price-asc' | 'price-desc' | 'rating-desc' | 'rating-asc'>('recommended');

// Like functionality state
const likedPackages = ref<Set<number>>(new Set());
const likingPackages = ref<Set<number>>(new Set());

// Cart functionality
const { addToCart: addToCartComposable, getCartItems } = useCart();
const { showSuccess } = useToast();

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

function getLowestPrice(pricingTiers: any) {
    // Robust: handle array or JSON string
    if (pricingTiers == null) return 0;
    try {
        if (Array.isArray(pricingTiers)) {
            const nums = pricingTiers.map((t: any) => Number(t?.price)).filter((n: number) => Number.isFinite(n));
            return nums.length ? Math.min(...nums) : 0;
        }
        if (typeof pricingTiers === 'string') {
            const tiers = JSON.parse(pricingTiers);
            if (Array.isArray(tiers) && tiers.length > 0) {
                const nums = tiers.map((t: any) => Number(t?.price)).filter((n: number) => Number.isFinite(n));
                return nums.length ? Math.min(...nums) : 0;
            }
        }
    } catch {}
    return 0;
}

function formatPriceNoDecimals(value: number) {
    const amount = Math.round(Number(value) || 0);
    return `₱ ${amount.toLocaleString('en-PH', { maximumFractionDigits: 0, minimumFractionDigits: 0 })}`;
}

function formatRating(avg: number | null | undefined) {
    const n = Number(avg);
    const val = Number.isFinite(n) ? n : 0;
    return val.toFixed(1);
}

function getFirstPromoTag(pkg: any) {
    if (pkg && Array.isArray(pkg.promo_tags) && pkg.promo_tags.length > 0) {
        return pkg.promo_tags[0];
    }
    return null;
}

function isPackageInCart(pkg: TourPackage): boolean {
    const cartItems = getCartItems.value;
    return cartItems.some((item) => item.id === pkg.id.toString());
}

function packagePrice(pkg: TourPackage): number {
    if (Array.isArray(pkg.pricing_tiers) && pkg.pricing_tiers.length > 0) {
        return Math.min(...pkg.pricing_tiers.map((t) => t.price));
    }
    if (typeof pkg.pricing_tiers === 'string') {
        return getLowestPrice(pkg.pricing_tiers);
    }
    return pkg.price_per_person ?? 0;
}

function packageRating(pkg: TourPackage): number {
    return (pkg.rating ?? pkg.average_rating ?? 0) as number;
}

// Memoized package data with computed prices and ratings for better performance
const packageData = computed(() => {
    return packages.value.map((pkg) => ({
        ...pkg,
        _computedPrice: packagePrice(pkg),
        _computedRating: packageRating(pkg),
        _computedImage: getPackageImage(pkg),
        _isInCart: isPackageInCart(pkg),
    }));
});

const sortedPackages = computed(() => {
    const list = [...packageData.value];
    switch (sortBy.value) {
        case 'price-asc':
            return list.sort((a, b) => a._computedPrice - b._computedPrice);
        case 'price-desc':
            return list.sort((a, b) => b._computedPrice - a._computedPrice);
        case 'rating-asc':
            return list.sort((a, b) => a._computedRating - b._computedRating);
        case 'rating-desc':
            return list.sort((a, b) => b._computedRating - a._computedRating);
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
        const res = await fetch(`${API_BASE}/tour-packages?page=${page}`, {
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
        const res = await axios.get(`${API_BASE}/user`);
        user.value = res.data;
        console.log(user.value);
        await fetchUserLikedPackages();
    } catch (err) {
        console.error('Invalid token or expired', err);
        // logout();
    } finally {
        isLoadingUser.value = false;
    }
};

// Fetch user's liked packages
async function fetchUserLikedPackages() {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
        const response = await axios.get(`${API_BASE}/likes/user/`, {
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: 'application/json',
            },
        });

        if (response.data && response.data.success && Array.isArray(response.data.data)) {
            // Clear existing liked packages
            likedPackages.value.clear();

            // Add tour packages that are liked
            response.data.data.forEach((like: any) => {
                if (like.type === 'tour_package' && like.resource_id) {
                    likedPackages.value.add(like.resource_id);
                }
            });
        }
    } catch (error) {
        console.error('Error fetching user liked packages:', error);
    }
}

function addToCart(pkg: TourPackage) {
    console.log('[Cart] Adding to cart:', pkg.title || pkg.name);

    // Get the lowest price tier (not just price)
    let lowestTier = null;
    let price = 0;
    let pax = 1; // Default fallback

    if (pkg.pricing_tiers) {
        try {
            const tiers = typeof pkg.pricing_tiers === 'string' ? JSON.parse(pkg.pricing_tiers) : pkg.pricing_tiers;
            if (Array.isArray(tiers) && tiers.length > 0) {
                // Find the tier with the lowest pax (smallest group size)
                lowestTier = [...tiers].sort((a: any, b: any) => (a.pax ?? 0) - (b.pax ?? 0))[0];
                price = lowestTier?.price || 0;
                pax = lowestTier?.pax || 1;
            }
        } catch (e) {
            console.error('Failed to parse pricing tiers:', e);
        }
    }

    // Fallback to price_per_person if pricing_tiers parsing fails
    if (price === 0 && pkg.price_per_person) {
        price = pkg.price_per_person;
    }

    // Get package image
    let image = '/images/logo_blue.png';
    if (pkg.featured_image?.full_url) {
        image = pkg.featured_image.full_url;
    } else if (pkg.images?.[0]?.full_url) {
        image = pkg.images[0].full_url;
    } else if (pkg.images?.[0]?.url) {
        image = pkg.images[0].url;
    }

    const cartItem = {
        id: pkg.id.toString(),
        title: pkg.title || pkg.name || '',
        image: image,
        price: price,
        pax: pax, // Use the actual lowest tier pax
        // date: new Date().toISOString().slice(0, 10), // Today's date as default
        // date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10), // Set to tomorrow's date
        date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10), // Set to day after tomorrow
        adult: 1, // Default to 1 adult
        child: 0,
        senior: 0,
        type: 'tour_package' as const,
    };

    addToCartComposable(cartItem);
    showSuccess(`"${pkg.title || pkg.name}" added to your trip cart!`, 'Added to Cart');
}

function bookNow(pkg: TourPackage) {
    console.log('[Booking] Starting booking for:', pkg.title || pkg.name);
    // Navigate to booking page with package details
    window.location.href = `/packages/${pkg.id}/book`;
}

// Like functionality
async function toggleLike(packageId: number, event: Event) {
    event.preventDefault();
    event.stopPropagation();

    if (likingPackages.value.has(packageId)) return; // Prevent multiple clicks

    const token = localStorage.getItem('token');
    if (!token) {
        // Redirect to login or show login modal
        // alert('Please login to like packages');
        // return;
        window.location.href = '/login';
    }

    likingPackages.value.add(packageId);

    try {
        await axios.post(
            `${API_BASE}/likes/toggle`,
            {
                type: 'tour_package',
                id: packageId,
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            },
        );

        // Toggle the liked state
        if (likedPackages.value.has(packageId)) {
            likedPackages.value.delete(packageId);
            // Update the like count in the packages array
            const pkg = packages.value.find((p) => p.id === packageId);
            if (pkg) {
                pkg.likes_count = Math.max(0, (pkg.likes_count || 0) - 1);
            }
        } else {
            likedPackages.value.add(packageId);
            // Update the like count in the packages array
            const pkg = packages.value.find((p) => p.id === packageId);
            if (pkg) {
                pkg.likes_count = (pkg.likes_count || 0) + 1;
            }
        }
    } catch (error) {
        console.error('Error toggling like:', error);
        alert('Failed to update like. Please try again.');
    } finally {
        likingPackages.value.delete(packageId);
    }
}

function isLiked(packageId: number): boolean {
    return likedPackages.value.has(packageId);
}

onMounted(() => {
    fetchUser();
    fetchPackages();
});
</script>
<style scoped>
/* .fade-enter-active,
.fade-leave-active {
    transition: opacity 1s ease;
}
.fade-enter-from,
.fade-leave-to {
    opacity: 0;
} */

/* -------- Forward (normal slide) -------- */
.slide-enter-active,
.slide-leave-active {
    transition:
        transform 0.6s ease,
        opacity 0.6s ease;
    position: absolute;
    inset: 0;
}

.no-scrollbar {
    -ms-overflow-style: none;
    /* IE and Edge */
    scrollbar-width: none;
    /* Firefox */
}

/* entering from right */
.slide-enter-from {
    transform: translateX(100%);
    opacity: 0.5;
}

.slide-enter-to {
    transform: translateX(0);
    opacity: 1;
}

/* leaving to left */
.slide-leave-from {
    transform: translateX(0);
    opacity: 1;
}

.slide-leave-to {
    transform: translateX(-100%);
    opacity: 0.5;
}

.feature-card {
    position: relative;
    display: flex;
    align-items: stretch;
    border-radius: 1rem;
    overflow: hidden;
}

.feature-card-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    position: absolute;
    inset: 0;
    z-index: 0;
}

.feature-card-overlay {
    position: relative;
    z-index: 1;
    width: 50%;
    min-width: 160px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: flex-start;
    height: 100%;
}

.feature-card-cwc {
    background: linear-gradient(120deg, #ffd600 70%, rgba(255, 214, 0, 0) 100%);
    clip-path: ellipse(90% 100% at 0% 50%);
}

.feature-card-pili {
    background: linear-gradient(120deg, #13704b 70%, rgba(19, 112, 75, 0) 100%);
    clip-path: ellipse(90% 100% at 0% 50%);
}

@media (max-width: 768px) {
    .feature-card-overlay {
        width: 70%;
        min-width: 120px;
        padding: 1.25rem;
    }

    .feature-card {
        min-height: 120px;
    }
}

/* Like functionality styles */
.filter-red {
    filter: invert(27%) sepia(51%) saturate(2878%) hue-rotate(346deg) brightness(104%) contrast(97%);
}
</style>
<template>
    <div
        class="relative flex min-h-screen flex-col bg-gradient-to-b from-[var(--color-skyblue)] via-[var(--color-skyblue-light)] to-white"
        style="background: linear-gradient(to bottom, var(--color-skyblue) 0%, var(--color-skyblue-light) 30%, white 60%)"
    >
        <!-- Background Image Overlay -->
        <div
            class="pointer-events-none absolute top-0 left-0 h-96 w-full bg-cover bg-center bg-no-repeat opacity-30"
            style="background-image: url('/images/bgg.png')"
        ></div>

        <Head title="Tour Packages" />
        <ToastContainer />

        <!-- Tour Packages -->
        <AppHeader :user="user" />
        <section class="container mx-auto mt-8 max-w-6xl flex-1 px-4 md:mt-10">
            <div class="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-0 md:mb-2">
                <div>
                    <h2 class="text-lg font-bold text-black md:text-xl">Tour Packages</h2>
                    <p class="text-xs text-gray-700 md:text-sm">Curated experiences for the perfect CamSur adventure</p>
                </div>
                <div class="flex items-center gap-2 text-xs text-gray-600 md:text-sm">
                    <label for="sortBy">Sort by</label>
                    <select
                        id="sortBy"
                        v-model="sortBy"
                        class="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none md:text-sm"
                    >
                        <option value="recommended">Recommended</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                        <option value="rating-desc">Rating: High to Low</option>
                        <option value="rating-asc">Rating: Low to High</option>
                    </select>
                </div>
            </div>
            <div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3 xl:grid-cols-3">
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
                                    class="h-full w-full object-cover hover:transition-transform duration-[4500ms] ease-in-out hover:scale-110"
                                    @error="
                                        (event) => {
                                            const target = event.target as HTMLImageElement;
                                            if (target) target.src = '/images/logo_blue.png';
                                        }
                                    "
                                />
                                <div class="absolute top-2 left-2 rounded bg-[var(--color-skyblue)] px-2 py-1 text-xs font-semibold text-white">
                                    Special Offer
                                </div>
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
                            <div class="mt-auto text-base font-bold text-[var(--color-skyblue)] md:text-lg">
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
                        <div class="relative mb-0 flex items-center justify-center overflow-hidden rounded bg-gray-200 md:h-65 hover:shadow-3xl">
                            <img
                                :src="pkg._computedImage"
                                :alt="pkg.title || pkg.name"
                                class="h-full w-full object-cover hover:transition-transform duration-[4500ms] ease-in-out hover:scale-110"
                                loading="lazy"
                                @error="
                                    (event) => {
                                        const target = event.target as HTMLImageElement;
                                        if (target) target.src = '/images/logo_blue.png';
                                    }
                                "
                            />
                            <div
                                class="absolute top-2 right-2 flex items-center gap-3 rounded-full bg-white/95 px-3 py-1 text-[10px] font-medium text-gray-700 shadow"
                            >
                                <span
                                    class="flex cursor-pointer items-center gap-1 transition-transform hover:scale-110"
                                    @click="toggleLike(pkg.id, $event)"
                                    :class="{ 'opacity-50': likingPackages.has(pkg.id) }"
                                >
                                    <img
                                        :src="isLiked(pkg.id) ? '/images/heart.svg' : '/images/heart.svg'"
                                        alt="Vector"
                                        class="h-3 w-3"
                                        :class="{ 'filter-red': isLiked(pkg.id) }"
                                    />
                                    {{ pkg.likes_count ?? 0 }}
                                </span>
                                <!-- <span class="flex items-center gap-1">
                                    <img src="/images/comment.svg" alt="Vector" class="h-3 w-3" />
                                    {{ pkg.comments_count ?? 0 }}
                                </span>
                                <span class="flex items-center gap-1">
                                    <img src="/images/share.svg" alt="Vector" class="h-3 w-3" />
                                    {{ pkg.share_count ?? 0 }}
                                </span> -->
                            </div>
                            <template v-if="pkg.status && ['special offer', 'discounted', 'discount', 'offer'].includes(pkg.status.toLowerCase())">
                                <div
                                    class="absolute top-2 left-2 rounded bg-[var(--color-skyblue)] px-2 py-1 text-xs font-semibold text-white capitalize"
                                >
                                    {{ pkg.status }}
                                </div>
                            </template>
                        </div>
                        <div class="flex flex-1 flex-col p-3 md:p-4">
                            <div class="mb-1 line-clamp-2 text-sm font-semibold text-gray-800 md:text-base">{{ pkg.title || pkg.name }}</div>
                            <!-- Location layout -->
                            <div class="mb-2 flex items-center gap-1 text-xs text-gray-700">
                                <img src="/images/location.svg" alt="Vector" class="h-3.5 w-3.5 md:h-4 md:w-4" />
                                <span class="line-clamp-1">{{ pkg.location || pkg.address || pkg.destination_name || '' }}</span>
                            </div>
                            <div class="mb-2 line-clamp-3 text-xs text-gray-600">{{ pkg.description || pkg.summary || '' }}</div>
                            <!-- Rating and booked -->
                            <div class="mb-3 flex items-center gap-2 text-xs">
                                <!-- <span class="flex items-center gap-1 text-yellow-500">
                                    <img src="/images/star.svg" alt="Vector" class="h-3 w-3" />
                                    <span class="font-bold text-amber-500">{{ formatRating(pkg.average_rating) }}</span>
                                    <span class="text-gray-500">({{ pkg.total_reviews ?? 0 }})</span>
                                </span>
                                <span class="text-gray-400">•</span> -->
                                <span class="text-gray-600">{{ pkg.total_bookings ?? 0 }} Booked</span>
                            </div>
                            <!-- Price and promo tag badge -->
                            <div class="mt-auto flex items-center justify-between">
                                <div class="flex flex-col leading-tight">
                                    <span class="text-base font-extrabold text-[var(--color-skyblue)] md:text-lg">{{
                                        formatPriceNoDecimals(pkg._computedPrice)
                                    }}</span>
                                    <span class="text-xs font-normal text-gray-500 md:text-sm">per person</span>
                                </div>
                                <template v-if="getFirstPromoTag(pkg)">
                                    <div
                                        :class="[
                                            'flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold',
                                            getFirstPromoTag(pkg)?.name === 'Discounted Price'
                                                ? 'bg-green-100 text-[#4CAF50]'
                                                : getFirstPromoTag(pkg)?.name === 'Promo Price'
                                                  ? 'bg-sky-100 text-[#00BCD4]'
                                                  : getFirstPromoTag(pkg)?.name === 'Exclusive Offer'
                                                    ? 'bg-amber-100 text-[#795548]'
                                                    : getFirstPromoTag(pkg)?.name === 'Save Now'
                                                      ? 'bg-blue-100 text-[#607D8B]'
                                                      : getFirstPromoTag(pkg)?.name === 'Special Offer'
                                                        ? 'bg-blue-100 text-[#2196F3]'
                                                        : getFirstPromoTag(pkg)?.name === 'Hot Deal'
                                                          ? 'bg-orange-100 text-[#FF5722]'
                                                          : getFirstPromoTag(pkg)?.name === 'Bundle Deal'
                                                            ? 'bg-lime-100 text-[#CDDC39]'
                                                            : getFirstPromoTag(pkg)?.name === 'Price Drop'
                                                              ? 'bg-indigo-100 text-[#3F51B5]'
                                                              : getFirstPromoTag(pkg)?.name === 'Flash Sale'
                                                                ? 'bg-pink-100 text-[#E91E63]'
                                                                : getFirstPromoTag(pkg)?.name === 'Member Price'
                                                                  ? 'bg-yellow-100 text-[#FFC107]'
                                                                  : getFirstPromoTag(pkg)?.name === 'Best Price'
                                                                    ? 'bg-cyan-100 text-[#009688]'
                                                                    : 'bg-gray-100 text-gray-700',
                                        ]"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="h-3.5 w-3.5">
                                            <path
                                                fill-rule="evenodd"
                                                d="M5.25 2.25a3 3 0 0 0-3 3v4.318a3 3 0 0 0 .879 2.121l9.58 9.581c.92.92 2.39 1.186 3.548.428a18.849 18.849 0 0 0 5.441-5.44c.758-1.16.492-2.629-.428-3.548l-9.58-9.581a3 3 0 0 0-2.122-.879H5.25ZM6.375 7.5a1.125 1.125 0 1 0 0-2.25 1.125 1.125 0 0 0 0 2.25Z"
                                                clip-rule="evenodd"
                                            />
                                        </svg>
                                        {{ getFirstPromoTag(pkg)?.name }}
                                    </div>
                                </template>
                            </div>
                            <!-- Action Buttons -->
                            <div class="mt-3 flex gap-2">
                                <button
                                    @click.stop.prevent="addToCart(pkg)"
                                    :disabled="pkg._isInCart"
                                    :class="[
                                        'flex-1 cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold transition-colors',
                                        pkg._isInCart
                                            ? 'cursor-not-allowed border border-green-300 bg-green-50 text-green-700'
                                            : 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50',
                                    ]"
                                >
                                    <span v-if="pkg._isInCart" class="flex items-center justify-center gap-1">
                                        <svg class="h-3 w-3" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                        Added to Cart
                                    </span>
                                    <span v-else>Add to Trip Cart</span>
                                </button>
                                <button
                                    @click.stop.prevent="bookNow(pkg)"
                                    class="flex-1 cursor-pointer rounded-lg bg-[var(--color-skyblue)] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-skyblue-dark)]/90"
                                >
                                    Book Now
                                </button>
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
        <AppFooter />
    </div>
</template>
