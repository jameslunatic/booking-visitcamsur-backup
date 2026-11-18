<script setup lang="ts">
import { useCart } from '@/composables/useCart';
import { useToast } from '@/composables/useToast';
import { Head, Link } from '@inertiajs/vue3';
import axios from 'axios';
import { computed, onMounted, ref, shallowRef } from 'vue';
import ToastContainer from '@/components/ToastContainer.vue';

defineOptions({
    name: 'Hotels',
});

const props = defineProps<{
    categoryData: any
}>();

const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

// Cart functionality
const { addToCart: addToCartComposable, getCartItems } = useCart();
const { showSuccess } = useToast();

// Hotel type definition
type HotelImage = {
    id: number;
    url: string;
    full_url?: string;
    alt_text?: string | null;
    is_featured?: boolean;
};

type Hotel = {
    id: number;
    title: string;
    name?: string;
    description?: string | null;
    summary?: string | null;
    location?: string | null;
    address?: string | null;
    price_per_night?: number | null;
    formatted_price?: string | null;
    average_rating?: number | null;
    rating?: number | null;
    total_reviews?: number | null;
    featured_image?: HotelImage | null;
    images?: HotelImage[];
    amenities?: string[];
    room_types?: Array<{
        id: number;
        name: string;
        price: number;
        max_guests: number;
    }>;
};

const hotels = shallowRef<Hotel[]>([]);
const loadingHotels = ref<boolean>(true);
const hotelsError = ref<string>('');
const currentPage = ref<number>(1);
const lastPage = ref<number>(1);
const user = ref(null);
const isLoadingUser = ref(true);
const sortBy = ref<'recommended' | 'price-asc' | 'price-desc' | 'rating-desc' | 'rating-asc'>('recommended');

// Computed properties
const sortedHotels = computed(() => {
    const sorted = [...hotels.value];

    switch (sortBy.value) {
        case 'price-asc':
            return sorted.sort((a, b) => (a.price_per_night || 0) - (b.price_per_night || 0));
        case 'price-desc':
            return sorted.sort((a, b) => (b.price_per_night || 0) - (a.price_per_night || 0));
        case 'rating-desc':
            return sorted.sort((a, b) => (b.average_rating || 0) - (a.average_rating || 0));
        case 'rating-asc':
            return sorted.sort((a, b) => (a.average_rating || 0) - (b.average_rating || 0));
        default: // recommended
            return sorted;
    }
});

// Helper functions
const getHotelImage = (hotel: Hotel) => {
    if (hotel.featured_image?.url) return hotel.featured_image.url;
    if (hotel.images?.length) return hotel.images[0].url;
    return '/images/placeholder-hotel.jpg';
};

const formatPrice = (value: number | null | undefined) => {
    if (value === null || value === undefined) return '₱0';
    return new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', minimumFractionDigits: 0 }).format(value);
};

const formatRating = (avg: number | null | undefined) => {
    if (!avg) return '0.0';
    return avg.toFixed(1);
};

const isHotelInCart = (hotel: Hotel): boolean => {
    const cartItems = getCartItems();
    return cartItems.some((item: any) => item.id === hotel.id && item.type === 'hotel');
};

// Fetch hotels
const fetchHotels = async (page = 1) => {
    try {
        loadingHotels.value = true;
        const response = await axios.get(`${API_BASE}/hotels`, {
            params: {
                page,
                per_page: 12,
            },
        });

        hotels.value = response.data.data || [];
        currentPage.value = response.data.current_page || 1;
        lastPage.value = response.data.last_page || 1;
    } catch (error) {
        console.error('Error fetching hotels:', error);
        hotelsError.value = 'Failed to load hotels. Please try again later.';
    } finally {
        loadingHotels.value = false;
    }
};

// Cart functions
const addToCart = async (hotel: Hotel) => {
    try {
        const cartItem = {
            id: hotel.id,
            type: 'hotel',
            name: hotel.title || hotel.name || 'Unnamed Hotel',
            price: hotel.price_per_night || 0,
            image: getHotelImage(hotel),
            quantity: 1,
            check_in: null,
            check_out: null,
            guests: 2, // Default to 2 guests
        };

        await addToCartComposable(cartItem);
        showSuccess('Hotel added to your trip cart!');
    } catch (error) {
        console.error('Error adding to cart:', error);
    }
};

const bookNow = (hotel: Hotel) => {
    addToCart(hotel);
    // In a real app, you would navigate to the booking page
    // router.push({ name: 'booking', query: { type: 'hotel', id: hotel.id } });
};

// Fetch user data if needed
const fetchUser = async () => {
    try {
        const response = await axios.get('/api/user');
        user.value = response.data;
    } catch (error) {
        console.error('Error fetching user:', error);
    } finally {
        isLoadingUser.value = false;
    }
};

onMounted(() => {
    fetchUser();
    fetchHotels();
});
</script>

<template>
    <div class="container mx-auto px-4 py-8">
        <div class="mb-8 text-center">
            <h1 class="text-3xl font-bold text-gray-900 md:text-4xl">Hotels & Accommodations</h1>
            <p class="mt-2 text-gray-600">Find the perfect place to stay for your CamSur adventure</p>
        </div>

        <!-- Sort and Filter Section -->
        <div class="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div class="text-sm text-gray-600">
                Showing {{ hotels.length }} {{ hotels.length === 1 ? 'hotel' : 'hotels' }}
            </div>
            <div class="flex items-center gap-3">
                <span class="text-sm font-medium text-gray-700">Sort by:</span>
                <select
                    v-model="sortBy"
                    class="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                    <option value="recommended">Recommended</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating-desc">Top Rated</option>
                </select>
            </div>
        </div>

        <!-- Loading State -->
        <div v-if="loadingHotels" class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <div v-for="n in 8" :key="n" class="h-80 animate-pulse rounded-xl bg-gray-100"></div>
        </div>

        <!-- Error State -->
        <div v-else-if="hotelsError" class="rounded-lg bg-red-50 p-6 text-center">
            <p class="text-red-600">{{ hotelsError }}</p>
            <button
                @click="fetchHotels()"
                class="mt-4 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
                Retry
            </button>
        </div>

        <!-- Hotels Grid -->
        <div v-else class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <div
                v-for="hotel in sortedHotels"
                :key="hotel.id"
                class="overflow-hidden rounded-xl bg-white shadow-md transition-shadow duration-300 hover:shadow-lg"
            >
                <!-- Hotel Image -->
                <div class="relative h-48 overflow-hidden">
                    <img
                        :src="getHotelImage(hotel)"
                        :alt="hotel.title || 'Hotel Image'"
                        class="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div v-if="(hotel.average_rating || hotel.rating || 0) > 0" class="absolute bottom-2 right-2 rounded-full bg-black bg-opacity-60 px-2 py-1 text-xs font-semibold text-white">
                        ★ {{ formatRating(hotel.average_rating || hotel.rating) }}
                    </div>
                </div>

                <!-- Hotel Info -->
                <div class="p-4">
                    <h3 class="mb-1 text-lg font-semibold text-gray-900 line-clamp-1">
                        {{ hotel.title || hotel.name }}
                    </h3>

                    <div class="mb-2 flex items-center text-sm text-gray-600">
                        <svg class="mr-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                        </svg>
                        <span class="line-clamp-1">{{ hotel.location || 'CamSur' }}</span>
                    </div>

                    <div v-if="(hotel.total_reviews || 0) > 0" class="mb-3 flex items-center">
                        <div class="flex items-center text-amber-400">
                            <svg v-for="i in 5" :key="i"
                                class="h-4 w-4"
                                :class="{ 'text-gray-300': i > Math.round(hotel.average_rating || hotel.rating || 0) }"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                            >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                        </div>
                        <span class="ml-1 text-xs text-gray-600">
                            ({{ hotel.total_reviews || 0 }} {{ hotel.total_reviews === 1 ? 'review' : 'reviews' }})
                        </span>
                    </div>

                    <div class="mt-3 flex items-center justify-between">
                        <div>
                            <span class="text-lg font-bold text-blue-600">
                                {{ formatPrice(hotel.price_per_night) }}
                            </span>
                            <span class="text-xs text-gray-500">/night</span>
                        </div>
                        <button
                            @click.stop.prevent="addToCart(hotel)"
                            :disabled="isHotelInCart(hotel)"
                            class="rounded-md bg-blue-600 px-3 py-2 text-xs font-medium text-white hover:bg-blue-700 disabled:bg-gray-300 disabled:text-gray-500"
                        >
                            {{ isHotelInCart(hotel) ? 'Added to Cart' : 'Add to Trip' }}
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Pagination -->
        <div v-if="!loadingHotels && !hotelsError && hotels.length > 0" class="mt-8 flex justify-center">
            <nav class="inline-flex rounded-md shadow-sm">
                <button
                    @click="currentPage > 1 && fetchHotels(currentPage - 1)"
                    :disabled="currentPage === 1"
                    class="relative inline-flex items-center rounded-l-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                >
                    Previous
                </button>
                <span class="relative inline-flex items-center border-t border-b border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700">
                    Page {{ currentPage }} of {{ lastPage }}
                </span>
                <button
                    @click="currentPage < lastPage && fetchHotels(currentPage + 1)"
                    :disabled="currentPage >= lastPage"
                    class="relative inline-flex items-center rounded-r-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                >
                    Next
                </button>
            </nav>
        </div>

        <!-- Empty State -->
        <div v-else-if="!loadingHotels && hotels.length === 0" class="py-12 text-center">
            <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
            </svg>
            <h3 class="mt-2 text-sm font-medium text-gray-900">No hotels found</h3>
            <p class="mt-1 text-sm text-gray-500">Try adjusting your search or filter to find what you're looking for.</p>
        </div>
    </div>

    <!-- Toast Notifications -->
    <ToastContainer />
</template>
