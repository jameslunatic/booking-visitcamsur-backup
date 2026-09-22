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

function getSmallestPaxTier(pricingTiers: string | null | undefined): string {
    if (!pricingTiers) return '0';

    try {
        const tiers = typeof pricingTiers === 'string'
            ? JSON.parse(pricingTiers)
            : pricingTiers;

        if (!Array.isArray(tiers) || !tiers.length) {
            return '0';
        }

        const smallest = tiers.reduce((smallest, current) =>
            Number(current.pax) < Number(smallest.pax)
                ? current
                : smallest
        );

        const total = Math.round(
            Number(smallest.price) * Number(smallest.pax)
        );

        return total.toLocaleString('en-PH', {
            maximumFractionDigits: 0,
        });
    } catch {
        return '0';
    }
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
        // const cache = localStorage.getItem('packageList');
        // if (cache) {
        //     const parsed = JSON.parse(cache);
        //     packages.value = parsed.data;
        //     currentPage.value = parsed.currentPage;
        //     lastPage.value = parsed.lastPage;
        // }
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
        class="relative flex min-h-screen flex-col bg-gradient-to-b from-[var(--color-skyblue)] via-[var(--color-skyblue-light)] to-transparent"
        style="background: linear-gradient(to bottom, var(--color-skyblue) 0%, var(--color-skyblue-light) 30%, transparent 60%)"
    >
        <!-- Background Image Overlay -->
        <div
            class="pointer-events-none absolute top-0 left-0 h-96 w-full bg-cover bg-center bg-no-repeat opacity-30"
            style="background-image: url('/images/bgg.png')"
        ></div>

        <Head>
            <title>CamSur Tour Packages — Curated Adventures Across Camarines Sur | VisitCamSur</title>
            <meta name="description" content="Browse and book curated tour packages across Camarines Sur — Caramoan island hopping, Mt. Isarog hikes, waterfall trekking, wakeboarding, and more. Best prices on VisitCamSur." />
            <meta name="keywords" content="CamSur tour packages, Camarines Sur tours, Caramoan tour packages, Bicol travel packages, CamSur day tours, island hopping packages, adventure tours Philippines" />
            <link rel="canonical" href="https://qa.book.visitcamsur.com/tour-package" />

            <meta property="og:type" content="website" />
            <meta property="og:url" content="https://qa.book.visitcamsur.com/tour-package" />
            <meta property="og:title" content="CamSur Tour Packages — Curated Adventures Across Camarines Sur" />
            <meta property="og:description" content="Browse curated tour packages — Caramoan island hopping, Mt. Isarog hikes, waterfall trekking, wakeboarding, and more." />
            <meta property="og:image" content="https://qa.book.visitcamsur.com/images/logo_blue.png" />

            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content="CamSur Tour Packages — Curated Adventures Across Camarines Sur" />
            <meta name="twitter:description" content="Browse curated tour packages — Caramoan island hopping, Mt. Isarog hikes, and more." />
            <meta name="twitter:image" content="https://qa.book.visitcamsur.com/images/logo_blue.png" />
        </Head>
        <ToastContainer />

        <!-- Tour Packages -->
        <AppHeader :user="user" />
        <section class="container mx-auto mt-8 max-w-6xl flex-1 px-4 md:my-10">
            <div class="flex justify-between">
                    <div>
                        <h2 class="text-lg font-bold text-black md:text-xl">Tour Packages</h2>
                        <p class="text-xs text-slate-700 md:text-sm">Curated experiences for the perfect CamSur adventure</p>
                    </div>

                    <div class="p-3">
                        <div class="relative inline-block w-48">
                            <select
                                v-model="sortBy"
                                class="w-full appearance-none rounded-lg border border-gray-300 bg-white px-4 py-2 pr-10 text-sm shadow-sm transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            >
                            <option value="recommended">Recommended</option>
                            <option value="price-asc">Price: Low to High</option>
                            <option value="price-desc">Price: High to Low</option>
                            <option value="rating-desc">Rating: High to Low</option>
                            <option value="rating-asc">Rating: Low to High</option>
                        </select>

                            <!-- Dropdown Icon -->
                            <div class="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-500">
                                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </div>
                        </div>
                    </div>
            </div>
            <div class=" grid grid-cols-1 gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                <template v-if="loadingPackages">
                    <div v-for="n in 4" :key="n" class="h-48 animate-pulse rounded-xl bg-slate-100 md:h-56"></div>
                </template>
                <template v-else-if="packagesError">
                    <template v-if="demoPackages.length">
                        <div v-for="pkg in demoPackages" :key="pkg.id" class="relative flex flex-col rounded-xl bg-white p-3 md:p-4">
                            <div class="relative mb-3 flex h-28 items-center justify-center overflow-hidden rounded bg-gray-200 md:h-32">
                                <img
                                    :src="pkg.image"
                                    :alt="pkg.title"
                                    class="h-full w-full object-cover duration-[4500ms] ease-in-out hover:scale-110 hover:transition-transform"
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
                            <div class="mb-1 line-clamp-2 text-sm font-semibold text-slate-800 md:text-base">{{ pkg.title }}</div>
                            <div class="mb-2 flex items-center gap-1 text-xs text-slate-700">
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
                                <span class="line-clamp-1">{{ pkg.location }}</span>
                            </div>
                            <div class="mb-2 line-clamp-2 text-xs text-slate-600">{{ pkg.description }}</div>
                            <div class="mb-2 flex items-center gap-2 text-xs">
                                <span class="flex items-center gap-0.5 text-yellow-500">
                                    <svg class="h-3 w-3 md:h-4 md:w-4" fill="currentColor" viewBox="0 0 20 20">
                                        <path
                                            d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z"
                                        />
                                    </svg>
                                    {{ pkg.rating }}
                                </span>
                                <span class="text-slate-400">|</span>
                                <span class="text-slate-500">{{ pkg.booked }} Booked</span>
                            </div>
                            <div class="mt-auto text-base font-bold text-[var(--color-skyblue)] md:text-lg">
                                from ₱ {{ pkg.price.toLocaleString() }} <span class="text-xs font-normal text-slate-500 md:text-sm">per person</span>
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
                        class="w-full flex-shrink-0"
                    >
                        <div
                            class="relative flex w-full flex-col gap-0 overflow-hidden rounded-xl bg-white shadow-sm transition-shadow duration-200 hover:shadow-lg"
                        >
                            <!-- Image -->
                            <div
                                class="relative flex h-32 shrink-0 items-center justify-center overflow-hidden rounded-t bg-gray-200 md:h-40"
                            >
                                <img
                                    :src="pkg._computedImage"
                                    :alt="pkg.title || pkg.name"
                                    class="h-full w-full object-cover duration-[4500ms] ease-in-out hover:scale-110 hover:transition-transform"
                                    loading="lazy"
                                    @error="
                                        (event) => {
                                            const target = event.target as HTMLImageElement;
                                            if (target) target.src = '/images/logo_blue.png';
                                        }
                                    "
                                />

                                <!-- Social Stats -->
                                <div
                                    class="absolute top-2 right-2 flex items-center gap-3 rounded-full bg-white/95 px-3 py-1 text-[10px] font-medium text-slate-700 shadow"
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

                                    <span class="flex items-center gap-1">
                                        <img
                                            src="/images/comment.svg"
                                            alt="Vector"
                                            class="h-3 w-3"
                                        />
                                        {{ pkg.comments_count ?? 0 }}
                                    </span>

                                    <span class="flex items-center gap-1">
                                        <img
                                            src="/images/share.svg"
                                            alt="Vector"
                                            class="h-3 w-3"
                                        />
                                        {{ pkg.share_count ?? 0 }}
                                    </span>
                                </div>

                                <!-- Status -->
                                <template
                                    v-if="
                                        pkg.status &&
                                        ['special offer', 'discounted', 'discount', 'offer'].includes(
                                            pkg.status.toLowerCase()
                                        )
                                    "
                                >
                                    <div
                                        class="absolute top-2 left-2 rounded-md bg-[var(--color-skyblue)] px-2 py-1 text-[11px] font-semibold capitalize text-white shadow-sm"
                                    >
                                        {{ pkg.status }}
                                    </div>
                                </template>
                            </div>

                            <!-- Card Content -->
                            <div class="flex flex-1 flex-col p-2.5">
                                <!-- Title + Rating -->
                                <div
                                    class="mb-1 flex min-h-[2.5rem] items-start justify-between gap-2"
                                >
                                    <!-- LEFT -->
                                    <div
                                        class="min-w-0 flex-1 line-clamp-2 text-[13px] font-semibold leading-5 text-slate-800 md:text-sm md:leading-5"
                                    >
                                        {{ pkg.title || pkg.name }}
                                    </div>

                                    <!-- RIGHT -->
                                    <div class="flex shrink-0 flex-col items-end gap-0.5">
                                        <span class="flex items-center gap-1 whitespace-nowrap">
                                            <svg
                                                class="-mt-0.5 h-3 w-3 text-yellow-500 md:h-3.5 md:w-3.5"
                                                fill="currentColor"
                                                viewBox="0 0 20 20"
                                            >
                                                <path
                                                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z"
                                                />
                                            </svg>

                                            <span class="text-xs text-yellow-500">
                                                {{ pkg.average_rating ? formatRating(pkg.average_rating) : '0.0' }}
                                            </span>

                                            <span class="text-xs text-slate-300">
                                                ({{ pkg.total_reviews ?? 0 }})
                                            </span>
                                        </span>

                                        <span class="text-[10px] text-slate-500">
                                            {{ pkg.booked ? pkg.booked.toLocaleString() : '0' }} Booked
                                        </span>
                                    </div>
                                </div>

                                <!-- Description -->
                                <div
                                    class="mb-1.5 h-[2.25rem] overflow-hidden text-[11px] leading-4 text-gray-600"
                                >
                                    <span class="line-clamp-2">
                                        {{ pkg.description || pkg.summary || '' }}
                                    </span>
                                </div>

                                <!-- Location -->
                                <div
                                    class="mb-1.5 flex max-w-full items-center gap-1 self-start rounded-md bg-gray-100 px-1.5 py-1 text-[10px] font-medium text-gray-500"
                                >
                                    <img
                                        src="/images/location.svg"
                                        alt="Vector"
                                        class="ml-0.5 h-3.5 w-3.5 shrink-0"
                                    />

                                    <span class="min-w-0 truncate">
                                        {{ pkg.location || pkg.address || pkg.destination_name || '' }}
                                    </span>
                                </div>

                                <!-- Price + Actions -->
                                <div class="mt-auto w-full">
                                    <!-- Price -->
                                    <div
                                        class="w-full rounded-lg border border-sky-100 bg-sky-50/60 px-2.5 py-1.5"
                                    >
                                        <div
                                            class="flex flex-1 items-center justify-between gap-2"
                                        >
                                            <!-- Price -->
                                            <div class="min-w-0">
                                                <div
                                                    class="text-[9px] font-bold uppercase tracking-wide text-gray-400"
                                                >
                                                    Total Package Price
                                                </div>

                                                <div
                                                    class="mt-0.5 flex flex-wrap items-baseline gap-x-1"
                                                >
                                                    <span
                                                        class="text-lg font-extrabold leading-none text-skyblue"
                                                    >
                                                        ₱ {{ getSmallestPaxTier(pkg.pricing_tiers) }}
                                                    </span>

                                                    <span
                                                        class="text-[10px] font-medium text-gray-500"
                                                    >
                                                    </span>
                                                </div>
                                            </div>

                                            <!-- Guests -->
                                            <div
                                                class="shrink-0 rounded-md bg-white px-2 py-1 text-center shadow-sm"
                                            >
                                                <div
                                                    class="text-[8px] uppercase tracking-wide text-gray-400"
                                                >
                                                    {{ pkg.min_people === 1 ? 'guest' : 'guests' }}
                                                </div>

                                                <div class="text-xs font-bold text-gray-700">
                                                    {{ pkg.min_people }}
                                                </div>
                                            </div>
                                        </div>

                                        <div
                                            class="mt-1 border-t border-sky-100 pt-1 text-[9px] text-gray-400"
                                        >
                                            Starting price for {{ pkg.min_people }}
                                            {{ pkg.min_people === 1 ? 'guest' : 'guests' }}
                                        </div>
                                    </div>

                                    <!-- Actions -->
                                    <div class="mt-2 flex w-full items-center gap-1.5">
                                        <!-- Add to Trip -->
                                        <button
                                            @click.stop.prevent="addToCart(pkg)"
                                            :disabled="pkg._isInCart"
                                            :class="[
                                                'flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-xs font-semibold transition-colors',
                                                pkg._isInCart
                                                    ? 'cursor-not-allowed border border-green-300 bg-green-100 text-green-700'
                                                    : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50',
                                            ]"
                                        >
                                            <span v-if="pkg._isInCart" class="mx-auto flex items-center justify-center gap-1">
                                                <svg width="20" height="20" viewBox="0 0 67 67" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path
                                                        fill-rule="evenodd"
                                                        clip-rule="evenodd"
                                                        d="M33.5 67C26.8743 67 20.3975 65.0353 14.8884 61.3542C9.37937 57.6732 5.08559 52.4412 2.55005 46.3199C0.0145142 40.1986 -0.648896 33.4629 0.643708 26.9645C1.93631 20.4661 5.12688 14.497 9.81194 9.81194C14.497 5.12688 20.4661 1.93631 26.9645 0.643708C33.4629 -0.648896 40.1986 0.0145142 46.3199 2.55005C52.4412 5.08559 57.6732 9.37937 61.3542 14.8884C65.0353 20.3975 67 26.8743 67 33.5C67 42.3848 63.4706 50.9056 57.1881 57.1881C50.9056 63.4706 42.3848 67 33.5 67ZM52.733 21.856C52.3152 21.4382 51.8191 21.1067 51.2731 20.8805C50.7271 20.6544 50.142 20.538 49.551 20.538C48.9601 20.538 48.3749 20.6544 47.8289 20.8805C47.283 21.1067 46.7869 21.4382 46.369 21.856L27.341 40.886L19.116 32.661C18.6981 32.2432 18.2021 31.9117 17.6561 31.6855C17.1101 31.4594 16.525 31.343 15.934 31.343C15.3431 31.343 14.7579 31.4594 14.2119 31.6855C13.666 31.9117 13.1699 32.2432 12.752 32.661C12.3341 33.0789 12.0027 33.575 11.7765 34.1209C11.5504 34.6669 11.434 35.252 11.434 35.843C11.434 36.434 11.5504 37.0191 11.7765 37.5651C12.0027 38.1111 12.3341 38.6071 12.752 39.025L24.066 50.339C25.0161 51.1462 26.2318 51.5726 27.478 51.5357C28.7241 51.4987 29.9124 51.0011 30.813 50.139L52.733 28.219C53.576 27.3752 54.0496 26.2313 54.0496 25.0385C54.0496 23.8458 53.576 22.7018 52.733 21.858V21.856Z"
                                                        fill="green"
                                                    />
                                                </svg>
                                            </span>
                                            <span v-else class="mx-auto flex items-center justify-center gap-1">
                                                <svg width="20" height="20" viewBox="0 0 145 131" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path
                                                        fill-rule="evenodd"
                                                        clip-rule="evenodd"
                                                        d="M144.33 30.792L131.842 83.975C131.677 84.6785 131.375 85.3425 130.954 85.9293C130.532 86.5161 129.999 87.0141 129.385 87.3948C128.771 87.7756 128.088 88.0316 127.375 88.1483C126.662 88.265 125.933 88.2401 125.23 88.075C125.115 88.048 125.014 87.996 124.903 87.962C124.768 87.972 124.638 88.003 124.503 88.003H42.503C41.8822 87.9965 41.2671 87.8842 40.684 87.671C39.4187 87.6899 38.1856 87.2719 37.1927 86.4875C36.1997 85.7031 35.5076 84.6003 35.233 83.365L19.131 11H5.5C4.04131 11 2.64237 10.4205 1.61092 9.38908C0.579466 8.35763 0 6.95869 0 5.5C0 4.04131 0.579466 2.64237 1.61092 1.61092C2.64237 0.579466 4.04131 0 5.5 0H22.5C23.9267 0.123663 25.2914 0.639655 26.443 1.49088C27.5946 2.3421 28.4882 3.49535 29.025 4.823L33.292 24H138.5C138.661 24 138.812 24.034 138.969 24.047C139.8 24.0377 140.623 24.2186 141.373 24.5757C142.124 24.9328 142.783 25.4567 143.3 26.1075C143.817 26.7582 144.179 27.5186 144.358 28.3305C144.536 29.1424 144.527 29.9843 144.33 30.792ZM35.739 35L45.084 77H122.184L132.047 35H35.747H35.739ZM49 95C52.5601 95 56.0402 96.0557 59.0003 98.0335C61.9603 100.011 64.2675 102.823 65.6298 106.112C66.9922 109.401 67.3487 113.02 66.6541 116.512C65.9596 120.003 64.2453 123.211 61.7279 125.728C59.2106 128.245 56.0033 129.96 52.5116 130.654C49.02 131.349 45.4008 130.992 42.1117 129.63C38.8226 128.267 36.0114 125.96 34.0336 123C32.0557 120.04 31 116.56 31 113C31 108.226 32.8964 103.648 36.2721 100.272C39.6477 96.8964 44.2261 95 49 95ZM49 120.02C50.3884 120.02 51.7457 119.608 52.9001 118.837C54.0545 118.066 54.9543 116.969 55.4856 115.686C56.017 114.404 56.156 112.992 55.8851 111.63C55.6143 110.269 54.9456 109.018 53.9639 108.036C52.9821 107.054 51.7313 106.386 50.3695 106.115C49.0078 105.844 47.5963 105.983 46.3136 106.514C45.0308 107.046 43.9345 107.945 43.1631 109.1C42.3917 110.254 41.98 111.612 41.98 113C41.98 114.862 42.7196 116.647 44.0361 117.964C45.3526 119.28 47.1382 120.02 49 120.02ZM114 95C117.56 95 121.04 96.0557 124 98.0335C126.96 100.011 129.267 102.823 130.63 106.112C131.992 109.401 132.349 113.02 131.654 116.512C130.96 120.003 129.245 123.211 126.728 125.728C124.211 128.245 121.003 129.96 117.512 130.654C114.02 131.349 110.401 130.992 107.112 129.63C103.823 128.267 101.011 125.96 99.0336 123C97.0557 120.04 96 116.56 96 113C96 108.226 97.8964 103.648 101.272 100.272C104.648 96.8964 109.226 95 114 95ZM114 120.02C115.388 120.02 116.746 119.608 117.9 118.837C119.055 118.066 119.954 116.969 120.486 115.686C121.017 114.404 121.156 112.992 120.885 111.63C120.614 110.269 119.946 109.018 118.964 108.036C117.982 107.054 116.731 106.386 115.37 106.115C114.008 105.844 112.596 105.983 111.314 106.514C110.031 107.046 108.934 107.945 108.163 109.1C107.392 110.254 106.98 111.612 106.98 113C106.98 114.862 107.72 116.647 109.036 117.964C110.353 119.28 112.138 120.02 114 120.02Z"
                                                        fill="#252618"
                                                    />
                                                </svg>
                                            </span>
                                        </button>

                                        <!-- Book Now -->
                                        <button
                                            @click.stop.prevent="bookNow(pkg)"
                                            class="flex h-9 flex-1 cursor-pointer items-center justify-center rounded-lg bg-[var(--color-skyblue)] px-3 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-skyblue-dark)]/90"
                                        >
                                            Book Now
                                        </button>
                                    </div>

                                    <!-- Promo -->
                                    <template v-if="getFirstPromoTag(pkg)">
                                        <div
                                            :class="[
                                                'mt-1.5 flex w-fit items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold',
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
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 24 24"
                                                fill="currentColor"
                                                class="h-3.5 w-3.5"
                                            >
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
                            </div>
                        </div>
                    </Link>
                </template>
            </div>
            <div class="col-span-full my-10 flex justify-center gap-3 md:gap-4">
                <button class="rounded bg-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 disabled:opacity-50 md:px-4" :disabled="currentPage === 1 || loadingPackages" @click="fetchPackages(currentPage - 1)">Previous</button>
                <span class="flex items-center text-sm text-slate-600">Page {{ currentPage }} of {{ lastPage }}</span>
                <button
                    class="rounded bg-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 disabled:opacity-50 md:px-4"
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
