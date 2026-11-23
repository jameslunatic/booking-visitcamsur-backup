<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import ToastContainer from '@/components/ToastContainer.vue';
import Card from '@/components/ui/card/Card.vue';
import CardDescription from '@/components/ui/card/CardDescription.vue';
import CardTitle from '@/components/ui/card/CardTitle.vue';
import { useCart } from '@/composables/useCart';
import { useToast } from '@/composables/useToast';
import { t } from '@/utils/i18n';
import { Head, Link, router } from '@inertiajs/vue3';
import axios from 'axios';
import { onMounted, ref } from 'vue';

defineOptions({
    name: 'WinterPackages',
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
    } finally {
        isLoadingUser.value = false;
    }
};

const winterPackages = ref<any[]>([]);
const loadingPackages = ref(true);
const packagesError = ref('');

const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

const currentPage = ref(1);
const lastPage = ref(1);

async function fetchWinterPackages(page = 1, useCache = true) {
    loadingPackages.value = true;
    packagesError.value = '';

    // Try cache first
    if (useCache) {
        const cache = localStorage.getItem('winterPackagesList');
        if (cache) {
            const parsed = JSON.parse(cache);
            if (parsed.timestamp && Date.now() - parsed.timestamp < 10 * 60 * 1000) {
                // 10 min
                winterPackages.value = parsed.data;
                currentPage.value = parsed.currentPage;
                lastPage.value = parsed.lastPage;
                loadingPackages.value = false;
                // Fetch fresh in background
                fetchWinterPackages(page, false);
                return;
            }
        }
    }

    try {
        const res = await fetch(`${API_BASE}/accommodation-packages?seasonal=winter-package&page=${page}`, {
            headers: {
                Accept: 'application/json',
            },
        });
        if (!res.ok) throw new Error('Failed to fetch winter packages');
        const data = await res.json();
        winterPackages.value = Array.isArray(data.data) ? data.data : data;
        currentPage.value = data.current_page || 1;
        lastPage.value = data.last_page || 1;

        // Save to cache
        localStorage.setItem(
            'winterPackagesList',
            JSON.stringify({
                data: winterPackages.value,
                currentPage: currentPage.value,
                lastPage: lastPage.value,
                timestamp: Date.now(),
            }),
        );
    } catch (e: any) {
        packagesError.value = t('errors.loadAccommodations');
        // Try cache as fallback
        const cache = localStorage.getItem('winterPackagesList');
        if (cache) {
            const parsed = JSON.parse(cache);
            winterPackages.value = parsed.data;
            currentPage.value = parsed.currentPage;
            lastPage.value = parsed.lastPage;
        }
    } finally {
        loadingPackages.value = false;
    }
}

onMounted(() => {
    fetchUser();
    fetchWinterPackages();
});

// Cart
const { addToCart } = useCart();
const { showSuccess } = useToast();

function addToTripCart(item: any) {
    // Resolve image
    const image = (item?.images?.[0]?.url || item?.images?.[0]) ?? '/images/logo_blue.png';

    // Resolve price per person and pax
    const pricePerPerson = Number(item?.amount_per_pax ?? item?.price_per_person ?? item?.total_amount ?? 0);
    const pax = Number(item?.number_of_pax ?? 1) || 1;

    // Booking must be made at least 1 day in advance → use day after tomorrow
    const dayAfterTomorrow = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

    const cartItem = {
        id: String(item.id),
        title: item.title || item.description || 'Winter Package',
        image,
        price: pricePerPerson,
        pax,
        date: dayAfterTomorrow,
        adult: pax,
        child: 0,
        senior: 0,
        type: 'accommodation' as const,
    };

    addToCart(cartItem);
    showSuccess(t('cart.addedMessage', { title: cartItem.title }), t('cart.addedTitle'));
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
        <Head>
            <title>{{ $t('meta.winter.title') }}</title>
            <meta name="description" :content="$t('meta.winter.description')" />
            <link rel="canonical" href="https://qa.book.visitcamsur.com/winter-packages" />
            <meta property="og:type" content="website" />
            <meta property="og:url" content="https://qa.book.visitcamsur.com/winter-packages" />
            <meta property="og:title" :content="$t('meta.winter.ogTitle')" />
            <meta property="og:description" :content="$t('meta.winter.description')" />
            <meta property="og:image" content="https://qa.book.visitcamsur.com/images/Home%20Assets/winter%20package.png" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" :content="$t('meta.winter.ogTitle')" />
            <meta name="twitter:description" :content="$t('meta.winter.description')" />
            <meta name="twitter:image" content="https://qa.book.visitcamsur.com/images/Home%20Assets/winter%20package.png" />
        </Head>
        <AppHeader :user="user" :isLoading="isLoadingUser" overlay :on-light="false" />

        <section class="container mx-auto mt-8 max-w-6xl flex-1 px-4 md:my-10">
            <h2 class="text-lg font-bold text-black md:text-xl">{{ $t('winter.title') }}</h2>
            <p class="text-xs text-slate-700 md:text-sm">{{ $t('winter.subtitle') }}</p>

            <!-- Loading State -->
            <div v-if="loadingPackages" class="mt-8 flex items-center justify-center">
                <div class="text-lg text-gray-500">{{ $t('winter.loading') }}</div>
            </div>

            <!-- Error State -->
            <div v-else-if="packagesError" class="mt-8 flex items-center justify-center">
                <div class="text-lg text-red-500">{{ packagesError }}</div>
            </div>

            <!-- Packages Grid -->
            <div v-else class="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                <Link
                    v-for="item in winterPackages"
                    :key="item.id"
                    :href="route('accommodations.show', item.id)"
                    :data="{ fallback: item }"
                    class="w-full flex-shrink-0"
                >
                    <Card class="h-full transition-shadow hover:shadow-lg">
                        <!-- Image/Placeholder -->
                        <div class="relative h-45 w-full overflow-hidden rounded-t-xl bg-gray-500">
                            <img
                                :src="item.featured_image?.url || '/images/logo_blue.png'"
                                :alt="item.title || item.name"
                                class="h-full w-full rounded-t-xl object-cover duration-[4500ms] ease-in-out hover:scale-110 hover:transition-transform"
                                @error="
                                    (event) => {
                                        const target = event.target as HTMLImageElement;
                                        if (target) target.src = '/images/logo_blue.png';
                                    }
                                "
                            />
                            <!-- Seasonal Tag -->
                            <div
                                v-if="item.seasonal_tags && item.seasonal_tags.length > 0"
                                class="absolute top-2 left-2 rounded-full px-2 py-1 text-xs font-medium"
                                :style="{
                                    backgroundColor: item.seasonal_tags[0].color + '20',
                                    color: item.seasonal_tags[0].color,
                                }"
                            >
                                {{ item.seasonal_tags[0].name }}
                            </div>
                        </div>

                        <!-- Description and Title -->
                        <div class="px-5">
                            <CardTitle class="ml-auto">
                                {{ item.title }}
                            </CardTitle>
                            <CardDescription class="mt-2">
                                {{ item.description }}
                            </CardDescription>
                        </div>

                        <!-- Days, Nights, and Pax Information -->
                        <div class="px-5">
                            <CardDescription>{{ item.duration_text }}</CardDescription>
                            <CardDescription>{{ $t('accommodations.goodForPax', { count: item.number_of_pax }) }}</CardDescription>
                        </div>

                        <!-- Price Section -->
                        <div class="inline-flex gap-1 px-5">
                            <p class="font-semibold text-[#2eb9f2]">$ {{ item.amount_per_pax_usd.toLocaleString() }}</p>
                            {{ $t('common.perPerson') }}
                        </div>

                        <!-- Action Buttons (Add to Cart & Book Now) -->
                        <div class="mx-5 my-2 mb-6">
                            <div class="flex flex-col gap-2 sm:flex-row">
                                <button
                                    @click.stop.prevent="addToTripCart(item)"
                                    class="flex-1 rounded-lg border border-gray-300 bg-white py-3 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50"
                                >
                                    {{ $t('actions.addToTripCart') }}
                                </button>
                                <button
                                    @click.stop.prevent="router.visit(`${route('packages.book', item.id)}?type=accommodation`)"
                                    class="flex-1 rounded-lg bg-[var(--color-skyblue)] py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-skyblue-dark)]"
                                >
                                    {{ $t('actions.book') }}
                                </button>
                            </div>
                        </div>
                    </Card>
                </Link>
            </div>

            <!-- Pagination -->
            <div v-if="lastPage > 1" class="mt-8 flex justify-center gap-3">
                <button
                    class="rounded bg-gray-200 px-3 py-2 text-sm font-semibold text-gray-700 disabled:opacity-50"
                    :disabled="currentPage === 1 || loadingPackages"
                    @click="fetchWinterPackages(currentPage - 1)"
                >
                    {{ $t('pagination.previous') }}
                </button>
                <span class="flex items-center text-sm text-gray-600">{{ $t('pagination.pageOf', { current: currentPage, last: lastPage }) }}</span>
                <button
                    class="rounded bg-gray-200 px-3 py-2 text-sm font-semibold text-gray-700 disabled:opacity-50"
                    :disabled="currentPage === lastPage || loadingPackages"
                    @click="fetchWinterPackages(currentPage + 1)"
                >
                    {{ $t('pagination.next') }}
                </button>
            </div>
        </section>

        <AppFooter />

        <!-- Toast Container -->
        <ToastContainer />
    </div>
</template>
