<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import Card from '@/components/ui/card/Card.vue';
import CardDescription from '@/components/ui/card/CardDescription.vue';
import CardTitle from '@/components/ui/card/CardTitle.vue';
import { Link, router } from '@inertiajs/vue3';
// import { get } from '@vueuse/core';
import { useCart } from '@/composables/useCart';
import { useToast } from '@/composables/useToast';
import axios from 'axios';
import { onMounted, ref } from 'vue';
defineOptions({
    name: 'AccomodationPackages',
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

const accomodation = ref<any[]>([]);
const loadingPackages = ref(true);
const packagesError = ref('');

const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

const currentPage = ref(1);
const lastPage = ref(1);

async function fetchAccomodationPackages(page = 1, useCache = true) {
    loadingPackages.value = true;
    packagesError.value = '';
    // Try cache first
    if (useCache) {
        const cache = localStorage.getItem('packageList');
        if (cache) {
            const parsed = JSON.parse(cache);
            if (parsed.timestamp && Date.now() - parsed.timestamp < 10 * 60 * 1000) {
                // 10 min
                accomodation.value = parsed.data;
                currentPage.value = parsed.currentPage;
                lastPage.value = parsed.lastPage;
                loadingPackages.value = false;
                // Fetch fresh in background
                fetchAccomodationPackages(page, false);
                return;
            }
        }
    }
    try {
        // const res = await fetch(`https://qa.admin.visitcamsur.com/api/tour-packages?page=${page}`, {
        //     headers: {
        //         Accept: 'application/json',
        //     },
        // });
        const res = await fetch(`${API_BASE}/accommodation-packages?page=${page}`, {
            headers: {
                Accept: 'application/json',
            },
        });
        if (!res.ok) throw new Error('Failed to fetch accomodation packages');
        const data = await res.json();
        accomodation.value = Array.isArray(data.data) ? data.data : data;
        currentPage.value = data.current_page || 1;
        lastPage.value = data.last_page || 1;
        // Save to cache
        localStorage.setItem(
            'packageList',
            JSON.stringify({
                data: accomodation.value,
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
            accomodation.value = parsed.data;
            currentPage.value = parsed.currentPage;
            lastPage.value = parsed.lastPage;
        }
    } finally {
        loadingPackages.value = false;
    }
}

onMounted(() => {
    fetchUser();
    fetchAccomodationPackages();
});

// Cart
const { addToCart } = useCart();
const { showSuccess } = useToast();

// function addToTripCart(item: any) { ...old simple add... }
function addToTripCart(item: any) {
    // Resolve image
    const image = (item?.images?.[0]?.url || item?.images?.[0]) ?? '/images/logo_blue.png';

    // Resolve price per person and pax similar to tour packages page
    const pricePerPerson = Number(item?.amount_per_pax ?? item?.price_per_person ?? item?.total_amount ?? 0);
    const pax = Number(item?.number_of_pax ?? 1) || 1;

    // Booking must be made at least 1 day in advance → use day after tomorrow
    const dayAfterTomorrow = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

    const cartItem = {
        id: String(item.id),
        title: item.title || item.description || 'Accommodation Package',
        image,
        price: pricePerPerson,
        pax,
        // date: new Date().toISOString().slice(0, 10), // today
        date: dayAfterTomorrow,
        adult: pax,
        child: 0,
        senior: 0,
        type: 'accommodation' as const,
    };

    addToCart(cartItem);
    showSuccess(`"${cartItem.title}" added to your trip cart!`, 'Added to Cart');
}
</script>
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
        <AppHeader :user="user" />
        <section class="container mx-auto mt-8 max-w-6xl flex-1 px-4 md:my-10">
            <h2 class="text-lg font-bold text-black md:text-xl">Accomodation Packages</h2>
            <p class="text-xs text-slate-700 md:text-sm">Comfortable stays for your CamSur Adventure</p>
            <div class="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                <Link v-for="item in accomodation" :key="item.id" :href="route('accomodations.show', item.id)" class="w-full flex-shrink-0">
                    <Card class="h-full transition-shadow hover:shadow-lg">
                        <!-- Image/Placeholder -->
                        <div class="h-45 w-full overflow-hidden rounded-t-xl bg-gray-500">
                            <img
                                :src="item.featured_image?.full_url || '/images/logo_blue.png'"
                                :alt="item.title || item.name"
                                class="h-full w-full rounded-t-xl object-cover duration-[4500ms] ease-in-out hover:scale-110 hover:transition-transform"
                                @error="
                                    (event) => {
                                        const target = event.target as HTMLImageElement;
                                        if (target) target.src = '/images/logo_blue.png';
                                    }
                                "
                            />
                        </div>

                        <!-- Description and Title -->
                        <div class="px-5">
                            <CardTitle class="ml-auto">
                                {{ item.title }}
                            </CardTitle>
                            <!-- <CardDescription class="my-3">
                                    {{ item.description }}
                                </CardDescription> -->
                        </div>

                        <!-- Days, Nights, and Pax Information -->
                        <div class="px-5">
                            <CardDescription> {{ item.number_of_days }} Days and {{ item.number_of_nights }} Nights </CardDescription>
                            <CardDescription> Good for {{ item.number_of_pax }} Pax </CardDescription>
                        </div>

                        <!-- Price Section -->
                        <div v-if="item.id === 9 || item.id === 10" class="inline-flex gap-1 px-5">
                            <p class="font-semibold text-[#2eb9f2]">₱{{ (item.total_amount/item.number_of_nights).toFixed(2) }}</p>
                            per night
                        </div>

                        <div v-else class="inline-flex gap-1 px-5">
                            <p class="font-semibold text-[#2eb9f2]">₱{{ (item.total_amount/item.number_of_nights/2).toFixed(2) }}</p>
                            per person
                        </div>

                        <!-- Action Buttons (Add to Cart & Book Now) -->
                        <div class="mx-5 mb-6">
                            <div class="flex flex-col gap-2 sm:flex-row">
                                <button
                                    @click.stop.prevent="addToTripCart(item)"
                                    class="flex-1 rounded-lg border border-slate-300 bg-white py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                                >
                                    Add to Trip Cart
                                </button>
                                <button
                                    @click.stop.prevent="router.visit(`${route('packages.book', item.id)}?type=accommodation`)"
                                    class="flex-1 rounded-lg bg-[var(--color-skyblue)] py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-skyblue-dark)]"
                                >
                                    Book Now
                                </button>
                            </div>
                        </div>
                    </Card>
                </Link>
            </div>
        </section>
        <AppFooter />
    </div>
</template>
