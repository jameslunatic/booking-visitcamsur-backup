<template>
    <div class="flex min-h-screen flex-col bg-white">
        <Head title="Trip Cart" />
        <AppHeader :user="user" :isLoading="isLoadingUser" />

        <!-- Main Content -->
        <main class="flex-1">
            <!-- Page Header -->
            <div class="mx-auto max-w-4xl px-4 py-4 md:p-4">
                <div class="mb-4 flex items-center justify-between">
                    <button @click="goBack" class="flex items-center text-gray-700">
                        <svg class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <h1 class="text-lg font-bold text-black">Trip Cart</h1>
                    <div class="w-6"></div>
                    <!-- Spacer for centering -->
                </div>
            </div>

            <!-- Cart Content -->
            <div class="mx-auto max-w-4xl px-4 pb-20">
                <!-- Cart Items -->
                <div v-if="cartItems.length > 0" class="mb-6">
                    <div
                        v-for="item in cartItems"
                        :key="`${item.id}-${item.date}`"
                        class="mb-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
                    >
                        <div class="flex items-start gap-3">
                            <!-- Checkbox -->
                            <div class="mt-1">
                                <div class="flex h-5 w-5 items-center justify-center rounded border-2 border-blue-600 bg-blue-600">
                                    <svg class="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                        <path
                                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                        />
                                    </svg>
                                </div>
                            </div>

                            <!-- Item Image -->
                            <div class="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-gray-200">
                                <img :src="item.image" :alt="item.title" class="h-full w-full object-cover" />
                            </div>

                            <!-- Item Details -->
                            <div class="min-w-0 flex-1">
                                <h3 class="line-clamp-2 font-semibold text-gray-900">{{ item.title }}</h3>
                                <div class="mt-2 space-y-1 text-sm text-gray-600">
                                    <div class="flex items-center gap-2">
                                        <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                            <path
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                                            />
                                        </svg>
                                        <span>Group of {{ item.pax }}</span>
                                    </div>
                                    <div v-if="item.date" class="flex items-center gap-2">
                                        <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                            <path
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                            />
                                        </svg>
                                        <span>{{ formatDate(item.date) }}</span>
                                    </div>
                                </div>
                                <div class="mt-2 text-lg font-bold text-blue-700">₱ {{ item.price.toLocaleString() }}</div>
                            </div>

                            <!-- Action Buttons -->
                            <div class="flex flex-col gap-2">
                                <button @click="removeFromCart(item.id, item.date)" class="p-2 text-gray-400 hover:text-red-500">
                                    <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                        <path
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                        />
                                    </svg>
                                </button>
                                <button @click="editItem(item)" class="p-2 text-gray-400 hover:text-blue-500">
                                    <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                        <path
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                        />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Empty Cart State -->
                <div v-else class="mb-6 py-12 text-center">
                    <div class="mx-auto mb-4 h-24 w-24 text-gray-300">
                        <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m6 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01"
                            />
                        </svg>
                    </div>
                    <h3 class="mb-2 text-lg font-medium text-gray-900">Your trip cart is empty</h3>
                    <p class="mb-4 text-gray-500">Start adding some amazing experiences to your cart!</p>
                    <Link
                        :href="route('home')"
                        class="inline-flex items-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                    >
                        Explore Packages
                    </Link>
                </div>

                <!-- You might also like -->
                <div v-if="recommendations.length > 0" class="mb-6">
                    <h2 class="mb-4 text-lg font-bold text-black">You might also like</h2>
                    <div class="flex gap-4 overflow-x-auto pb-2">
                        <div
                            v-for="rec in recommendations"
                            :key="rec.id"
                            class="w-64 flex-shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-white"
                        >
                            <div class="h-32 bg-gray-200">
                                <img :src="getPackageImage(rec)" :alt="rec.title" class="h-full w-full object-cover" />
                            </div>
                            <div class="p-3">
                                <h3 class="line-clamp-2 text-sm font-semibold text-gray-900">{{ rec.title }}</h3>
                                <div class="mt-2 flex items-center gap-1 text-xs text-gray-600">
                                    <svg class="h-3 w-3 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                                        <path
                                            d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z"
                                        />
                                    </svg>
                                    <span>{{ rec.rating || '0.0' }} ({{ rec.reviews_count || 0 }}) {{ rec.booked || 0 }} Booked</span>
                                </div>
                                <div class="mt-2 text-sm font-bold text-blue-700">from ₱{{ getLowestPrice(rec.pricing_tiers).toLocaleString() }}</div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Featured Destinations -->
                <div v-if="featuredDestinations.length > 0" class="mb-6">
                    <h2 class="mb-4 text-lg font-bold text-black">Featured Destinations</h2>
                    <div class="flex gap-4 overflow-x-auto pb-2">
                        <div
                            v-for="dest in featuredDestinations"
                            :key="dest.id"
                            class="w-64 flex-shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-white"
                        >
                            <div class="relative h-32 bg-gray-200">
                                <img :src="getDestinationImage(dest)" :alt="dest.title" class="h-full w-full object-cover" />
                                <div
                                    v-if="dest.logo"
                                    class="absolute bottom-2 left-2 rounded bg-white/90 px-2 py-1 text-xs font-medium text-gray-700"
                                >
                                    {{ dest.logo }}
                                </div>
                            </div>
                            <div class="p-3">
                                <h3 class="line-clamp-2 text-sm font-semibold text-gray-900">{{ dest.title }}</h3>
                                <div class="mt-2 text-sm font-bold text-blue-700">
                                    from ₱{{ getLowestPrice(dest.pricing_tiers).toLocaleString() }}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>

        <!-- Bottom Bar -->
        <div v-if="cartItems.length > 0" class="fixed right-0 bottom-0 left-0 border-t border-gray-200 bg-white px-4 py-4">
            <div class="flex items-center justify-between">
                <div>
                    <div class="text-sm text-gray-600">Subtotal ({{ getCartItemCount }} item{{ getCartItemCount !== 1 ? 's' : '' }} selected)</div>
                    <div class="text-xl font-bold text-black">₱ {{ getCartTotal.toLocaleString() }}</div>
                </div>
                <button
                    @click="proceedToBooking"
                    class="rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-orange-600"
                >
                    Book now
                </button>
            </div>
        </div>
    </div>

    <AppFooter />
</template>

<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import { useCart } from '@/composables/useCart';
import { Head, Link } from '@inertiajs/vue3';
import axios from 'axios';
import { onMounted, ref } from 'vue';

const { cartItems, getCartItemCount, getCartTotal, removeFromCart } = useCart();

// User state
const user = ref(null);
const isLoadingUser = ref(true);

const recommendations = ref<any[]>([]);
const featuredDestinations = ref<any[]>([]);

const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

onMounted(async () => {
    await fetchUser();
    await fetchRecommendations();
    await fetchFeaturedDestinations();
});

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

async function fetchRecommendations() {
    try {
        const res = await fetch(`${API_BASE}/tour-packages?limit=5`, {
            headers: { Accept: 'application/json' },
        });
        if (!res.ok) return;
        const data = await res.json();
        recommendations.value = Array.isArray(data.data) ? data.data.slice(0, 5) : data.slice(0, 5);
    } catch (error) {
        console.error('Failed to fetch recommendations:', error);
    }
}

async function fetchFeaturedDestinations() {
    try {
        const res = await fetch(`${API_BASE}/destinations?featured=1&limit=5`, {
            headers: { Accept: 'application/json' },
        });
        if (!res.ok) return;
        const data = await res.json();
        featuredDestinations.value = Array.isArray(data.data) ? data.data.slice(0, 5) : data.slice(0, 5);
    } catch (error) {
        console.error('Failed to fetch featured destinations:', error);
    }
}

function goBack() {
    window.history.back();
}

function editItem(item: any) {
    // Navigate to package details page
    window.location.href = `/packages/${item.id}`;
}

function proceedToBooking() {
    // TODO: Implement booking flow
    alert('Booking functionality coming soon!');
}

function formatDate(dateString: string): string {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    return date.toLocaleDateString('en-US', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
    });
}

function getPackageImage(pkg: any): string {
    if (pkg.featured_image?.full_url) return pkg.featured_image.full_url;
    if (pkg.images?.[0]?.full_url) return pkg.images[0].full_url;
    if (pkg.images?.[0]?.url) return pkg.images[0].url;
    return '/images/logo_blue.png';
}

function getDestinationImage(dest: any): string {
    if (dest.featured_image?.full_url) return dest.featured_image.full_url;
    if (dest.images?.[0]?.full_url) return dest.images[0].full_url;
    if (dest.images?.[0]?.url) return dest.images[0].url;
    return '/images/logo_blue.png';
}

function getLowestPrice(pricingTiers: any): number {
    if (!pricingTiers) return 0;
    try {
        const tiers = typeof pricingTiers === 'string' ? JSON.parse(pricingTiers) : pricingTiers;
        if (Array.isArray(tiers) && tiers.length > 0) {
            const prices = tiers.map((t: any) => Number(t?.price)).filter((p: number) => !isNaN(p));
            return prices.length ? Math.min(...prices) : 0;
        }
    } catch {}
    return 0;
}
</script>

<style scoped>
.line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}
</style>
