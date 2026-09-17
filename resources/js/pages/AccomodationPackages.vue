<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import Card from '@/components/ui/card/Card.vue';
import CardTitle from '@/components/ui/card/CardTitle.vue';
import { Head, Link, router } from '@inertiajs/vue3';
// import { get } from '@vueuse/core';
import { useCart } from '@/composables/useCart';
import { useToast } from '@/composables/useToast';
import axios from 'axios';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { computed, onMounted, ref, watch } from 'vue';
defineOptions({
    name: 'AccomodationPackagesWinter',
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
const selectedTag = ref('');
const sortBy = ref<'recommended' | 'price-asc' | 'price-desc' | 'rating-desc' | 'rating-asc'>('recommended');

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
const { addToCart, getCartItems } = useCart();
const { showSuccess } = useToast();

// Computed property to add _isInCart to each accommodation
const accomodationWithCart = computed(() => {
    return accomodation.value.map((item) => ({
        ...item,
        _isInCart: !!getCartItems.value.find((cartItem) => cartItem.id === String(item.id) && cartItem.type === 'accommodation'),
    }));
});

const upcomingWithCart = computed(() => {
    return accomodation.value
        .filter(
            (item) =>
                item.seasonal_tags?.some((tag) => tag.slug === 'cwc-wakefest') || item.seasonal_tags?.some((tag) => tag.slug === 'featured-package'),
        ) //Replace this feature-package as feature-event
        .sort((a, b) => new Date(a.available_from) - new Date(b.available_from))
        .map((item) => ({
            ...item,
            _isInCart: !!getCartItems.value.find(
                (cartItem) =>
                    (cartItem.id === String(item.id) &&
                        cartItem.type === 'accommodation' &&
                        cartItem.seasonal_tags?.some((tag) => tag.slug === 'cwc-wakefest')) ||
                    cartItem.seasonal_tags?.some((tag) => tag.slug === 'featured-package'),
            ),
        }));
});

const filterPackages = computed(() => {
    let list = [...accomodationWithCart.value];

    if (selectedTag.value) {
        list = list.filter((pkg) => pkg.seasonal_tags?.some((tag) => tag.slug.toLowerCase() === selectedTag.value.toLowerCase()));
    }

    return list;
});

const allTags = computed(() => {
    const map = new Map();

    accomodationWithCart.value.forEach((pkg) => {
        pkg.seasonal_tags?.forEach((tag) => {
            if (!map.has(tag.slug)) {
                map.set(tag.slug, {
                    slug: tag.slug,
                    name: tag.name,
                });
            }
        });
    });

    return Array.from(map.values());
});

const introBanner = ref(false);
let introBannerTimeout: any = null;

watch(introBanner, (newVal) => {
    if (newVal) {
        document.documentElement.style.overflow = 'hidden';
        // Auto-close intro banner after 30 seconds
        introBannerTimeout = setTimeout(() => {
            introBanner.value = false;
        }, 500000000); //change this to 30000 for 30 seconds
    } else {
        document.documentElement.style.overflow = '';
        // Clear timeout if banner is closed manually
        if (introBannerTimeout) {
            clearTimeout(introBannerTimeout);
        }
    }
});

onMounted(async () => {
    if (!upcomingWithCart.value.length) {
        introBanner.value = false;
    } else {
        introBanner.value = true;
    }
});

function getPackageImage(pkg: any) {
    if (pkg.featured_image && pkg.featured_image.full_url) return pkg.featured_image.full_url;
    if (pkg.images && pkg.images.length > 0 && pkg.images[0].full_url) return pkg.images[0].full_url;
    if (pkg.images && pkg.images.length > 0 && pkg.images[0].url) return pkg.images[0].url;
    return '/images/logo_blue.png';
}

watch(selectedTag, (val) => {
    console.log('Selected:', val);
});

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
        title: item.title || item.description || 'Experiences Package',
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

function bookNow(accommodation: any) {
    if (!accommodation) return;
    // Navigate to booking page
    router.visit(`/packages/${accommodation.id}/book?type=accommodation`);
}
</script>
<template>
    <Head>
        <title>CamSur Accommodation Packages — Book Hotels, Villas & Resorts | VisitCamSur</title>
        <meta
            name="description"
            content="Find and book the best accommodation packages in Camarines Sur — villas, cabins, resorts, and hotels. Curated stays from Villa Del Rey, Gota Village Resort, and more on VisitCamSur."
        />
        <meta
            name="keywords"
            content="CamSur accommodations, Camarines Sur hotels, Villa Del Rey, Gota Village Resort, CamSur villas, Caramoan resorts, Camarines Sur stays"
        />
        <link rel="canonical" href="https://qa.book.visitcamsur.com/accommodations" />

        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://qa.book.visitcamsur.com/accommodations" />
        <meta property="og:title" content="CamSur Accommodation Packages — Book Hotels, Villas & Resorts" />
        <meta property="og:description" content="Find and book the best accommodations in Camarines Sur. Villas, cabins, resorts, and hotels." />
        <meta property="og:image" content="https://qa.book.visitcamsur.com/images/logo_blue.png" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="CamSur Accommodation Packages" />
        <meta name="twitter:description" content="Find and book the best accommodations in Camarines Sur." />
        <meta name="twitter:image" content="https://qa.book.visitcamsur.com/images/logo_blue.png" />
    </Head>

    <div
        class="relative flex min-h-screen flex-col bg-gradient-to-b from-[var(--color-skyblue)] via-[var(--color-skyblue-light)] to-transparent"
        style="background: linear-gradient(to bottom, var(--color-skyblue) 0%, var(--color-skyblue-light) 30%, transparent 60%)"
    >
        <!-- Background Image Overlay -->
        <div v-if="introBanner" class="fixed inset-0 top-0 left-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div class="relative flex h-screen w-full items-center justify-center">
                <div class="h-auto w-full max-w-7xl">
                    <div v-if="upcomingWithCart && upcomingWithCart.length > 0">
                        <Swiper
                            v-if="upcomingWithCart.length > 0"
                            :modules="[Autoplay, Pagination, Navigation]"
                            :slides-per-view="1"
                            :loop="true"
                            :pagination="{ clickable: true }"
                            :autoplay="{ delay: 1000000000, disableOnInteraction: false }"
                            :speed="500"
                            :navigation="true"
                            class="h-full w-full overflow-hidden rounded-lg"
                        >
                            <SwiperSlide v-for="(item, index) in upcomingWithCart" :key="`banner-${index}`">
                                <Link :href="route('accommodations.show', item.id)" @click="introBanner = false">
                                    <div class="relative flex h-80 w-full flex-col items-center justify-between bg-gray-900/0 md:h-200">
                                        <div
                                            class="text-md absolute top-3 left-6 z-50 mt-2 mr-2 mb-1 flex items-center gap-2 rounded-full bg-white px-6 py-2 text-slate-700"
                                        >
                                            <span class="pl-1">
                                                <svg width="20" height="20" viewBox="0 0 65 57" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path
                                                        fill-rule="evenodd"
                                                        clip-rule="evenodd"
                                                        d="M61.4622 30.0819H55.7402C54.9623 30.0905 54.2128 29.7898 53.6565 29.246C53.1002 28.7022 52.7825 27.9594 52.7732 27.1815V26.0819C52.7783 25.2935 53.0915 24.538 53.6459 23.9774C54.2003 23.4169 54.9519 23.0958 55.7402 23.0819H61.4622C62.2505 23.0958 63.0021 23.4169 63.5565 23.9774C64.1109 24.538 64.4241 25.2935 64.4292 26.0819V27.1815C64.42 27.9594 64.1023 28.7022 63.546 29.246C62.9896 29.7898 62.2401 30.0905 61.4622 30.0819ZM59.4292 16.2821L54.6752 19.4823C54.0183 19.9051 53.2235 20.0572 52.4566 19.9081C51.6897 19.7591 51.01 19.3196 50.5592 18.6815L49.9692 17.7821C49.7512 17.4603 49.5991 17.0987 49.5219 16.7177C49.4447 16.3367 49.4438 15.9437 49.5193 15.5624C49.5949 15.1811 49.7453 14.8188 49.9619 14.496C50.1785 14.1732 50.457 13.896 50.7812 13.6815L55.5352 10.4823C55.8569 10.2613 56.2194 10.1057 56.6015 10.0263C56.9837 9.94683 57.3778 9.94497 57.7609 10.0194C58.144 10.0939 58.5085 10.244 58.833 10.4608C59.1576 10.6776 59.4357 10.9567 59.6512 11.2821L60.2412 12.1815C60.4572 12.5041 60.6075 12.8664 60.6835 13.247C60.7596 13.6276 60.7599 14.0196 60.6845 14.4003C60.6091 14.781 60.4595 15.1428 60.2441 15.4657C60.0287 15.7886 59.7518 16.0663 59.4292 16.2821ZM48.2352 9.98233C47.7831 10.6199 47.1028 11.058 46.3355 11.2069C45.5682 11.3559 44.7731 11.2042 44.1152 10.7821L43.2382 10.1815C42.9167 9.96459 42.6411 9.6868 42.4273 9.36318C42.2135 9.03957 42.0656 8.67665 41.9921 8.2958C41.9186 7.91495 41.921 7.52339 41.9991 7.14346C42.0772 6.76353 42.2295 6.40293 42.4472 6.08194L45.6582 1.28213C46.1103 0.644291 46.7909 0.204561 47.5584 0.0555681C48.3259 -0.0934247 49.1213 0.0599784 49.7792 0.482326L50.6562 1.08194C50.9777 1.29889 51.2533 1.57668 51.4671 1.90029C51.681 2.22391 51.8289 2.58683 51.9023 2.96768C51.9758 3.34853 51.9734 3.74009 51.8953 4.12002C51.8172 4.49995 51.665 4.86055 51.4472 5.18154L48.2352 9.98233ZM47.7812 39.1815C45.9692 39.5815 41.2972 40.4819 35.8422 41.5819C35.4492 45.6819 33.3612 56.4823 22.2632 56.4823C14.9172 56.4823 10.9952 51.4817 8.93622 46.8817C7.00622 47.1817 3.38322 47.0821 1.30222 43.7821C-1.62778 38.9821 1.30222 35.5819 1.30222 35.5819L26.8192 7.28213C26.8192 7.28213 30.9842 3.08213 34.1102 7.28213L49.6032 32.7821C49.6032 32.7821 53.4292 37.9815 47.7792 39.1815H47.7812ZM15.0172 45.6815C15.2832 46.6815 16.9932 52.0823 22.2642 51.9823C28.8792 51.6823 30.7312 46.8819 31.0432 42.5819C25.1602 43.7819 19.0802 44.9815 15.0152 45.6815H15.0172Z"
                                                        fill="#202020"
                                                    />
                                                </svg>
                                            </span>
                                            <span>Featured Package</span>
                                        </div>
                                        <img :src="item.featured_image.url" alt="" />
                                        <!-- <Swiper
                                    :modules="[Autoplay]"
                                    :slides-per-view="1"
                                    :loop="true"
                                    :autoplay="{ delay: 3000, disableOnInteraction: false }"
                                    :speed="500"
                                    :allow-touch-move="false"
                                    class="absolute w-full h-[2000px] rounded-lg overflow-hidden pointer-events-none"
                                    >
                                        <SwiperSlide v-for="image in item.images">

                                            <img :src=image.url alt="" class="w-full object-contain">
                                        </SwiperSlide>

                                    </Swiper> -->
                                        <div class="absolute bottom-0 z-10 w-full bg-gray-900/50 pt-5 pb-10 text-white">
                                            <div class="flex flex-col gap-2 px-6">
                                                <!-- <div class="text-sm md:text-xl font-semibold w-300 flex flex-row items-center gap-2">
                                                <p>
                                                    <span>{{
                                                        new Date(item.recommended_start_date).toLocaleDateString('en-US', {
                                                        month: 'short',
                                                        day: '2-digit'
                                                        })
                                                    }} -
                                                    {{
                                                        new Date(item.recommended_end_date).toLocaleDateString('en-US', {
                                                        day: '2-digit'
                                                        })
                                                    }}
                                                    </span>
                                                </p>
                                            </div> -->
                                                <h2 class="text-2xl font-bold md:text-3xl">{{ item.slug || item.name }}</h2>
                                                <p class="line-clamp-2 text-xs md:text-sm">{{ item.description || item.summary || '' }}</p>
                                            </div>
                                            <!-- <div class="flex items-center justify-between">
                                            <div class="flex flex-col">
                                                <span class="text-lg md:text-2xl font-bold">{{ formatPriceNoDecimals(item.amount_per_pax || item.price_per_person || item.total_amount || 0) }}</span>
                                                <span class="text-xs md:text-sm text-gray-300">per person</span>
                                            </div>
                                             <div class="flex flex-col items-center gap-2">
                                                <p class="text-2xl font-bold">BOOK NOW</p>
                                                <div id="countdown"></div>
                                            </div>
                                        </div> -->
                                        </div>
                                    </div>
                                </Link>
                            </SwiperSlide>
                        </Swiper>
                    </div>
                </div>
                <button
                    @click="introBanner = false"
                    aria-label="Close intro banner"
                    class="absolute top-6 right-6 z-20 rounded-full bg-black/60 p-3 text-white transition-all hover:bg-black/80"
                >
                    <svg width="24" height="24" viewBox="0 0 36 35" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            fill-rule="evenodd"
                            clip-rule="evenodd"
                            d="M24.91 17.485L35.1029 27.3947C35.3865 27.6699 35.6115 27.9968 35.765 28.3566C35.9185 28.7165 35.9975 29.1022 35.9975 29.4918C35.9975 29.8813 35.9185 30.267 35.765 30.6269C35.6115 30.9867 35.3865 31.3136 35.1029 31.5888L32.4914 34.1278C32.2083 34.4035 31.8721 34.6222 31.502 34.7715C31.1319 34.9207 30.7351 34.9976 30.3344 34.9976C29.9337 34.9976 29.537 34.9207 29.1669 34.7715C28.7967 34.6222 28.4605 34.4035 28.1774 34.1278L17.9846 24.218L7.85271 34.0684C7.56937 34.3442 7.23289 34.563 6.86253 34.7123C6.49216 34.8616 6.09518 34.9384 5.69425 34.9384C5.29332 34.9384 4.89627 34.8616 4.5259 34.7123C4.15554 34.563 3.81913 34.3442 3.53579 34.0684L0.948605 31.5532C0.664948 31.2777 0.439978 30.9506 0.286446 30.5905C0.132915 30.2304 0.053834 29.8445 0.053834 29.4547C0.053834 29.0649 0.132915 28.6789 0.286446 28.3188C0.439978 27.9588 0.664948 27.6316 0.948605 27.3562L11.0805 17.5057L0.887603 7.59599C0.604004 7.32079 0.379032 6.99394 0.225519 6.63411C0.0720055 6.27427 -0.00701904 5.88851 -0.00701904 5.49895C-0.00701904 5.10939 0.0720055 4.72367 0.225519 4.36384C0.379032 4.004 0.604004 3.67712 0.887603 3.40192L3.49915 0.862936C3.78221 0.587214 4.1184 0.368473 4.48851 0.219224C4.85863 0.0699753 5.25543 -0.00683594 5.65612 -0.00683594C6.05681 -0.00683594 6.45353 0.0699753 6.82365 0.219224C7.19376 0.368473 7.52995 0.587214 7.81301 0.862936L18.0059 10.7727L28.1286 0.931168C28.412 0.655391 28.7484 0.436615 29.1188 0.287348C29.4892 0.138081 29.8862 0.0612519 30.2871 0.0612519C30.688 0.0612519 31.0851 0.138081 31.4554 0.287348C31.8258 0.436615 32.1622 0.655391 32.4455 0.931168L35.0327 3.44642C35.3164 3.72189 35.5414 4.04902 35.6949 4.4091C35.8484 4.76918 35.9275 5.15515 35.9275 5.54494C35.9275 5.93473 35.8484 6.3207 35.6949 6.68078C35.5414 7.04086 35.3164 7.36799 35.0327 7.64346L24.91 17.485Z"
                            fill="white"
                        />
                    </svg>
                </button>
            </div>
        </div>

        <div
            class="pointer-events-none absolute top-0 left-0 h-96 w-full bg-cover bg-center bg-no-repeat opacity-30"
            style="background-image: url('/images/bgg.png')"
        ></div>
        <AppHeader :user="user" />
        <section class="container mx-auto mt-8 max-w-6xl flex-1 px-4 md:my-10">
            <div class="flex justify-between">
                <div>
                    <h2 class="text-lg font-bold text-black md:text-xl">Experiences Packages</h2>
                    <p class="text-xs text-slate-700 md:text-sm">Rest well. Explore more.</p>
                </div>

                <div class="p-3">
                    <div class="relative inline-block w-48">
                        <select
                            v-model="selectedTag"
                            class="w-full appearance-none rounded-lg border border-gray-300 bg-white px-4 py-2 pr-10 text-sm shadow-sm transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        >
                            <option value="">All Packages</option>
                            <option v-for="tag in allTags" :key="tag" :value="tag.slug">
                                {{ tag.name }}
                            </option>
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
            <div class="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                <Link v-for="item in filterPackages" :key="item.id" :href="route('accommodations.show', item.id)" class="w-full flex-shrink-0">
                    <Card class="h-full transition-shadow hover:shadow-lg">
                        <!-- Image/Placeholder -->
                        <div class="h-100 w-full overflow-hidden rounded-t-xl bg-gray-500">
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
                        <div class="mx-6 mb-3 flex flex-wrap gap-2">
                            <div class="mb-1 flex gap-2 text-xs">
                                <span class="line-clamp-2">{{ item.description }}</span>
                            </div>
                            <div class="mb-1 flex gap-2 rounded-xl bg-gray-100 px-2 py-1 text-xs text-gray-400">
                                <span class="pl-1">
                                    <svg width="12" height="14" viewBox="0 0 148 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <g clip-path="url(#clip0_663_331)">
                                            <path
                                                fill-rule="evenodd"
                                                clip-rule="evenodd"
                                                d="M118 150H30C22.0435 150 14.4129 146.839 8.78679 141.213C3.1607 135.587 0 127.956 0 120V44C0 36.0435 3.1607 28.4129 8.78679 22.7868C14.4129 17.1607 22.0435 14 30 14H36V5.5C36 4.04131 36.5795 2.64237 37.6109 1.61092C38.6424 0.579466 40.0413 0 41.5 0C42.9587 0 44.3576 0.579466 45.3891 1.61092C46.4205 2.64237 47 4.04131 47 5.5V14H103V5.5C103 4.04131 103.579 2.64237 104.611 1.61092C105.642 0.579466 107.041 0 108.5 0C109.959 0 111.358 0.579466 112.389 1.61092C113.421 2.64237 114 4.04131 114 5.5V14H118C125.956 14 133.587 17.1607 139.213 22.7868C144.839 28.4129 148 36.0435 148 44V120C148 127.956 144.839 135.587 139.213 141.213C133.587 146.839 125.956 150 118 150ZM137 47C137 44.1109 136.431 41.2501 135.325 38.581C134.22 35.9118 132.599 33.4865 130.556 31.4436C128.513 29.4008 126.088 27.7803 123.419 26.6747C120.75 25.569 117.889 25 115 25H114V35.5C114 36.9587 113.421 38.3576 112.389 39.3891C111.358 40.4205 109.959 41 108.5 41C107.041 41 105.642 40.4205 104.611 39.3891C103.579 38.3576 103 36.9587 103 35.5V25H47V35.5C47 36.9587 46.4205 38.3576 45.3891 39.3891C44.3576 40.4205 42.9587 41 41.5 41C40.0413 41 38.6424 40.4205 37.6109 39.3891C36.5795 38.3576 36 36.9587 36 35.5V25H33C27.1652 25 21.5695 27.3178 17.4436 31.4436C13.3178 35.5695 11 41.1652 11 47V50H137V47ZM137 61H11V117C11 122.835 13.3178 128.431 17.4436 132.556C21.5695 136.682 27.1652 139 33 139H115C117.889 139 120.75 138.431 123.419 137.325C126.088 136.22 128.513 134.599 130.556 132.556C132.599 130.513 134.22 128.088 135.325 125.419C136.431 122.75 137 119.889 137 117V61ZM113.5 119H99.5C98.0413 119 96.6423 118.421 95.6109 117.389C94.5795 116.358 94 114.959 94 113.5C94 112.041 94.5795 110.642 95.6109 109.611C96.6423 108.579 98.0413 108 99.5 108H113.5C114.959 108 116.358 108.579 117.389 109.611C118.421 110.642 119 112.041 119 113.5C119 114.959 118.421 116.358 117.389 117.389C116.358 118.421 114.959 119 113.5 119ZM113.5 89H99.5C98.0413 89 96.6423 88.4205 95.6109 87.3891C94.5795 86.3576 94 84.9587 94 83.5C94 82.0413 94.5795 80.6424 95.6109 79.6109C96.6423 78.5795 98.0413 78 99.5 78H113.5C114.959 78 116.358 78.5795 117.389 79.6109C118.421 80.6424 119 82.0413 119 83.5C119 84.9587 118.421 86.3576 117.389 87.3891C116.358 88.4205 114.959 89 113.5 89ZM80.5 119H66.5C65.0413 119 63.6424 118.421 62.6109 117.389C61.5795 116.358 61 114.959 61 113.5C61 112.041 61.5795 110.642 62.6109 109.611C63.6424 108.579 65.0413 108 66.5 108H80.5C81.9587 108 83.3577 108.579 84.3891 109.611C85.4205 110.642 86 112.041 86 113.5C86 114.959 85.4205 116.358 84.3891 117.389C83.3577 118.421 81.9587 119 80.5 119ZM80.5 89H66.5C65.0413 89 63.6424 88.4205 62.6109 87.3891C61.5795 86.3576 61 84.9587 61 83.5C61 82.0413 61.5795 80.6424 62.6109 79.6109C63.6424 78.5795 65.0413 78 66.5 78H80.5C81.9587 78 83.3577 78.5795 84.3891 79.6109C85.4205 80.6424 86 82.0413 86 83.5C86 84.9587 85.4205 86.3576 84.3891 87.3891C83.3577 88.4205 81.9587 89 80.5 89ZM47.5 119H33.5C32.0413 119 30.6424 118.421 29.6109 117.389C28.5795 116.358 28 114.959 28 113.5C28 112.041 28.5795 110.642 29.6109 109.611C30.6424 108.579 32.0413 108 33.5 108H47.5C48.9587 108 50.3576 108.579 51.3891 109.611C52.4205 110.642 53 112.041 53 113.5C53 114.959 52.4205 116.358 51.3891 117.389C50.3576 118.421 48.9587 119 47.5 119ZM47.5 89H33.5C32.0413 89 30.6424 88.4205 29.6109 87.3891C28.5795 86.3576 28 84.9587 28 83.5C28 82.0413 28.5795 80.6424 29.6109 79.6109C30.6424 78.5795 32.0413 78 33.5 78H47.5C48.9587 78 50.3576 78.5795 51.3891 79.6109C52.4205 80.6424 53 82.0413 53 83.5C53 84.9587 52.4205 86.3576 51.3891 87.3891C50.3576 88.4205 48.9587 89 47.5 89Z"
                                                fill="grey"
                                            />
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_663_331">
                                                <rect width="148" height="150" fill="white" />
                                            </clipPath>
                                        </defs>
                                    </svg>
                                </span>
                                <span>{{ item.duration_text }}</span>
                            </div>
                            <div
                                v-if="!item.seasonal_tags?.some((tag) => tag.slug === 'featured-event')"
                                class="mb-1 flex gap-2 rounded-xl bg-gray-100 px-2 py-1 text-xs text-gray-400"
                            >
                                <span class="pl-1">
                                    <svg width="12" height="14" viewBox="0 0 35 33" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <g clip-path="url(#clip0_663_38)">
                                            <path
                                                d="M1.5 31.2V26.8C1.5 26.8 1.62 21.3 7 21.3H19.1C19.1 21.3 24.6 21.98 24.6 26.8V31.2"
                                                stroke="gray"
                                                stroke-width="3"
                                                stroke-linecap="round"
                                            />
                                            <path
                                                d="M29 21.3C29 21.3 33.4 22.37 33.4 26.8V31.2"
                                                stroke="gray"
                                                stroke-width="3"
                                                stroke-linecap="round"
                                            />
                                            <path
                                                d="M23.5 1.5C23.5 1.5 29 2.8501 29 8.1001C29 13.3501 23.5 14.7 23.5 14.7"
                                                stroke="gray"
                                                stroke-width="3"
                                                stroke-linecap="round"
                                            />
                                            <path
                                                d="M12.5 14.689C16.1418 14.689 19.094 11.7367 19.094 8.09498C19.094 4.45321 16.1418 1.50098 12.5 1.50098C8.85824 1.50098 5.90601 4.45321 5.90601 8.09498C5.90601 11.7367 8.85824 14.689 12.5 14.689Z"
                                                stroke="gray"
                                                stroke-width="3"
                                                stroke-linecap="round"
                                            />
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_663_38">
                                                <rect width="34.906" height="32.69" fill="black" />
                                            </clipPath>
                                        </defs>
                                    </svg>
                                </span>
                                <span>Good for {{ item.number_of_pax }} Pax</span>
                            </div>
                            <div
                                v-if="item.recommended_start_date !== null && item.recommended_end_date !== null"
                                class="flex gap-2 rounded-xl bg-[#eff6ff] px-2 py-1 text-xs text-[#155dfc]"
                            >
                                <span class="pl-1">
                                    <svg width="12" height="14" viewBox="0 0 46 44" fill="#155dfc" xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            fill-rule="evenodd"
                                            clip-rule="evenodd"
                                            d="M20.2424 1.72417C20.488 1.20172 20.8773 0.759966 21.3647 0.450538C21.852 0.141111 22.4175 -0.0231934 22.9948 -0.0231934C23.5722 -0.0231934 24.1376 0.141111 24.625 0.450538C25.1124 0.759966 25.5016 1.20172 25.7472 1.72417L31.0209 12.9488L43.3275 14.4953C43.9005 14.5672 44.4411 14.8008 44.8862 15.1687C45.3312 15.5366 45.6623 16.0235 45.8408 16.5726C46.0192 17.1217 46.0377 17.7103 45.8939 18.2695C45.7502 18.8287 45.4503 19.3354 45.0292 19.7305L35.9828 28.2151L38.3139 40.3962C38.4225 40.9633 38.3674 41.5496 38.155 42.0865C37.9426 42.6235 37.5817 43.0889 37.1145 43.4282C36.6473 43.7676 36.0931 43.967 35.5168 44.0031C34.9405 44.0392 34.3658 43.9104 33.86 43.6319L22.9948 37.6501L12.1297 43.6319C11.6238 43.9104 11.0492 44.0392 10.4729 44.0031C9.89652 43.967 9.34234 43.7676 8.87516 43.4282C8.40798 43.0889 8.04704 42.6235 7.83463 42.0865C7.62222 41.5496 7.56716 40.9633 7.67573 40.3962L10.0068 28.2151L0.960467 19.7305C0.539352 19.3354 0.239435 18.8287 0.0957214 18.2695C-0.0479921 17.7103 -0.0295724 17.1217 0.148904 16.5726C0.32738 16.0235 0.65845 15.5366 1.10349 15.1687C1.54854 14.8008 2.0892 14.5672 2.66212 14.4953L14.9688 12.9488L20.2424 1.72417Z"
                                            stroke-width="4"
                                            stroke="#155dfc"
                                        />
                                        <defs>
                                            <!-- <linearGradient id="paint0_linear_663_84" x1="44.9957" y1="43.9999" x2="0.997269" y2="-0.00344669" gradientUnits="userSpaceOnUse"> -->
                                            <!-- <stop stop-color="#FB9928"/>
                                    <stop offset="0.628" stop-color="#FFD800"/>
                                    <stop offset="1" stop-color="#FFD800"/> -->
                                            <!-- </linearGradient> -->
                                        </defs>
                                    </svg>
                                </span>

                                <span
                                    >{{
                                        new Date(item.recommended_start_date).toLocaleDateString('en-US', {
                                            month: 'short',
                                            day: '2-digit',
                                        })
                                    }}
                                    -
                                    {{
                                        new Date(item.recommended_end_date).toLocaleDateString('en-US', {
                                            month: 'short',
                                            day: '2-digit',
                                        })
                                    }}</span
                                >
                            </div>
                            <div
                                v-if="item.has_shuttle_service !== false"
                                class="flex items-center justify-center gap-2 rounded-xl bg-[#dbfce7] p-1 px-2 text-xs text-green-700"
                            >
                                <span class="pl-1">
                                    <svg width="15" height="10" viewBox="0 0 88 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            fill-rule="evenodd"
                                            clip-rule="evenodd"
                                            d="M23.8836 43.6196H60.0423C60.0423 43.6196 59.0891 31.7906 70.1071 31.7906C81.125 31.7906 79.7991 43.6196 79.7991 43.6196H85.3906C85.3906 43.6196 88 42.8116 88 40.6624V24.7671L85.0178 5.54487C85.0178 5.54487 84.0047 0 78.6808 0H3.00852C3.00852 0 0.0263668 0.503104 0.0263668 4.06624V39.1837C0.0263668 39.1837 -0.589076 43.6196 4.12683 43.6196C4.12683 42.2711 3.43535 31.7906 13.8188 31.7906C24.8569 31.7906 23.8836 43.6196 23.8836 43.6196ZM23.8836 4.06624H39.9127V19.9615H23.8836V4.06624ZM44.0132 4.06624H60.0423V19.9615H44.0132V4.06624ZM64.1427 4.06624H77.1897C77.1897 4.06624 80.3769 4.39893 80.9174 7.0235C81.4579 9.64807 83.8995 25.876 83.8995 25.876H69.7343L64.1427 19.9615M5.99068 4.06624H20.1559V19.9615H4.12683V5.91453C4.12683 5.42433 4.3232 4.95421 4.67274 4.60759C5.02228 4.26097 5.49636 4.06624 5.99068 4.06624ZM14.0052 34.9123C15.4101 34.9123 16.7834 35.3254 17.9515 36.0994C19.1196 36.8734 20.03 37.9735 20.5677 39.2606C21.1053 40.5477 21.2459 41.964 20.9719 43.3304C20.6978 44.6967 20.0213 45.9518 19.0279 46.9369C18.0345 47.922 16.7689 48.5929 15.391 48.8646C14.0131 49.1364 12.5849 48.9969 11.287 48.4638C9.98905 47.9307 8.8797 47.0279 8.0992 45.8695C7.3187 44.7112 6.9021 43.3493 6.9021 41.9562C6.9021 40.088 7.65047 38.2964 8.98256 36.9754C10.3147 35.6544 12.1214 34.9123 14.0052 34.9123ZM69.9975 34.9123C71.4023 34.9123 72.7756 35.3254 73.9437 36.0994C75.1119 36.8734 76.0223 37.9735 76.5599 39.2606C77.0975 40.5477 77.2382 41.964 76.9641 43.3304C76.69 44.6967 76.0135 45.9518 75.0201 46.9369C74.0267 47.922 72.7611 48.5929 71.3832 48.8646C70.0053 49.1364 68.5771 48.9969 67.2792 48.4638C65.9813 47.9307 64.8719 47.0279 64.0914 45.8695C63.3109 44.7112 62.8943 43.3493 62.8943 41.9562C62.8943 40.088 63.6427 38.2964 64.9748 36.9754C66.3069 35.6544 68.1136 34.9123 69.9975 34.9123Z"
                                            fill="#008236"
                                        />
                                    </svg>
                                </span>
                                <span>Shuttle included</span>
                            </div>
                        </div>

                        <div v-if="!item.seasonal_tags?.some((tag) => tag.slug === 'featured-event')" class="m-6 mt-auto flex items-center">
                            <div class="flex flex-wrap items-center">
                                <div
                                    v-if="item.seasonal_tags?.some((tag) => tag.name === 'Winter Package')"
                                    class="flex flex-col justify-start leading-tight"
                                >
                                    <div>
                                        <span class="text-base font-extrabold text-skyblue md:text-lg"
                                            >$ {{ item.amount_per_pax_usd.toLocaleString() }}</span
                                        >
                                    </div>
                                    <div class="text-xs text-gray-400">
                                        <span v-if="item.number_of_pax === 1">per night</span>
                                        <span v-else-if="item.number_of_pax > 1"> per person </span>
                                    </div>

                                    <!-- <span class="text-xs font-normal text-gray-500 md:text-sm">{{pkg.room_type}} Stay, good for {{ pkg.number_of_pax }} pax</span> -->
                                </div>
                                <div v-else class="flex flex-col leading-tight">
                                    <div>
                                        <span class="text-base font-extrabold text-skyblue md:text-lg">₱ {{ item.total_amount_usd }}</span>
                                    </div>
                                    <div class="text-xs text-gray-400">
                                        <!-- <span v-if="item.number_of_pax === 1">per night</span>
                                        <span v-else-if="item.number_of_pax > 1"> per person </span> -->
                                        <span> Package Price </span>
                                    </div>
                                    <!-- <span class="text-xs font-normal text-gray-500 md:text-sm">{{pkg.room_type}} Stay, good for {{ pkg.number_of_pax }} pax</span> -->
                                </div>
                            </div>
                            <div class="mt-3 ml-auto flex flex-wrap items-center justify-end gap-2">
                                <button
                                    @click.stop.prevent="addToTripCart(item)"
                                    :disabled="item._isInCart"
                                    :class="[
                                        'flex h-9 w-9 cursor-pointer rounded-lg text-xs font-semibold transition-colors',
                                        item._isInCart
                                            ? 'cursor-not-allowed border border-green-300 bg-green-100 text-green-700'
                                            : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50',
                                    ]"
                                >
                                    <span v-if="item._isInCart" class="mx-auto flex items-center justify-center gap-1">
                                        <svg width="18" height="18" viewBox="0 0 67 67" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                fill-rule="evenodd"
                                                clip-rule="evenodd"
                                                d="M33.5 67C26.8743 67 20.3975 65.0353 14.8884 61.3542C9.37937 57.6732 5.08559 52.4412 2.55005 46.3199C0.0145142 40.1986 -0.648896 33.4629 0.643708 26.9645C1.93631 20.4661 5.12688 14.497 9.81194 9.81194C14.497 5.12688 20.4661 1.93631 26.9645 0.643708C33.4629 -0.648896 40.1986 0.0145142 46.3199 2.55005C52.4412 5.08559 57.6732 9.37937 61.3542 14.8884C65.0353 20.3975 67 26.8743 67 33.5C67 42.3848 63.4706 50.9056 57.1881 57.1881C50.9056 63.4706 42.3848 67 33.5 67ZM52.733 21.856C52.3152 21.4382 51.8191 21.1067 51.2731 20.8805C50.7271 20.6544 50.142 20.538 49.551 20.538C48.9601 20.538 48.3749 20.6544 47.8289 20.8805C47.283 21.1067 46.7869 21.4382 46.369 21.856L27.341 40.886L19.116 32.661C18.6981 32.2432 18.2021 31.9117 17.6561 31.6855C17.1101 31.4594 16.525 31.343 15.934 31.343C15.3431 31.343 14.7579 31.4594 14.2119 31.6855C13.666 31.9117 13.1699 32.2432 12.752 32.661C12.3341 33.0789 12.0027 33.575 11.7765 34.1209C11.5504 34.6669 11.434 35.252 11.434 35.843C11.434 36.434 11.5504 37.0191 11.7765 37.5651C12.0027 38.1111 12.3341 38.6071 12.752 39.025L24.066 50.339C25.0161 51.1462 26.2318 51.5726 27.478 51.5357C28.7241 51.4987 29.9124 51.0011 30.813 50.139L52.733 28.219C53.576 27.3752 54.0496 26.2313 54.0496 25.0385C54.0496 23.8458 53.576 22.7018 52.733 21.858V21.856Z"
                                                fill="green"
                                            />
                                        </svg>
                                    </span>
                                    <span v-else class="mx-auto flex items-center justify-center gap-1">
                                        <svg width="18" height="18" viewBox="0 0 145 131" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                fill-rule="evenodd"
                                                clip-rule="evenodd"
                                                d="M144.33 30.792L131.842 83.975C131.677 84.6785 131.375 85.3425 130.954 85.9293C130.532 86.5161 129.999 87.0141 129.385 87.3948C128.771 87.7756 128.088 88.0316 127.375 88.1483C126.662 88.265 125.933 88.2401 125.23 88.075C125.115 88.048 125.014 87.996 124.903 87.962C124.768 87.972 124.638 88.003 124.503 88.003H42.503C41.8822 87.9965 41.2671 87.8842 40.684 87.671C39.4187 87.6899 38.1856 87.2719 37.1927 86.4875C36.1997 85.7031 35.5076 84.6003 35.233 83.365L19.131 11H5.5C4.04131 11 2.64237 10.4205 1.61092 9.38908C0.579466 8.35763 0 6.95869 0 5.5C0 4.04131 0.579466 2.64237 1.61092 1.61092C2.64237 0.579466 4.04131 0 5.5 0H22.5C23.9267 0.123663 25.2914 0.639655 26.443 1.49088C27.5946 2.3421 28.4882 3.49535 29.025 4.823L33.292 24H138.5C138.661 24 138.812 24.034 138.969 24.047C139.8 24.0377 140.623 24.2186 141.373 24.5757C142.124 24.9328 142.783 25.4567 143.3 26.1075C143.817 26.7582 144.179 27.5186 144.358 28.3305C144.536 29.1424 144.527 29.9843 144.33 30.792ZM35.739 35L45.084 77H122.184L132.047 35H35.747H35.739ZM49 95C52.5601 95 56.0402 96.0557 59.0003 98.0335C61.9603 100.011 64.2675 102.823 65.6298 106.112C66.9922 109.401 67.3487 113.02 66.6541 116.512C65.9596 120.003 64.2453 123.211 61.7279 125.728C59.2106 128.245 56.0033 129.96 52.5116 130.654C49.02 131.349 45.4008 130.992 42.1117 129.63C38.8226 128.267 36.0114 125.96 34.0336 123C32.0557 120.04 31 116.56 31 113C31 108.226 32.8964 103.648 36.2721 100.272C39.6477 96.8964 44.2261 95 49 95ZM49 120.02C50.3884 120.02 51.7457 119.608 52.9001 118.837C54.0545 118.066 54.9543 116.969 55.4856 115.686C56.017 114.404 56.156 112.992 55.8851 111.63C55.6143 110.269 54.9456 109.018 53.9639 108.036C52.9821 107.054 51.7313 106.386 50.3695 106.115C49.0078 105.844 47.5963 105.983 46.3136 106.514C45.0308 107.046 43.9345 107.945 43.1631 109.1C42.3917 110.254 41.98 111.612 41.98 113C41.98 114.862 42.7196 116.647 44.0361 117.964C45.3526 119.28 47.1382 120.02 49 120.02ZM114 95C117.56 95 121.04 96.0557 124 98.0335C126.96 100.011 129.267 102.823 130.63 106.112C131.992 109.401 132.349 113.02 131.654 116.512C130.96 120.003 129.245 123.211 126.728 125.728C124.211 128.245 121.003 129.96 117.512 130.654C114.02 131.349 110.401 130.992 107.112 129.63C103.823 128.267 101.011 125.96 99.0336 123C97.0557 120.04 96 116.56 96 113C96 108.226 97.8964 103.648 101.272 100.272C104.648 96.8964 109.226 95 114 95ZM114 120.02C115.388 120.02 116.746 119.608 117.9 118.837C119.055 118.066 119.954 116.969 120.486 115.686C121.017 114.404 121.156 112.992 120.885 111.63C120.614 110.269 119.946 109.018 118.964 108.036C117.982 107.054 116.731 106.386 115.37 106.115C114.008 105.844 112.596 105.983 111.314 106.514C110.031 107.046 108.934 107.945 108.163 109.1C107.392 110.254 106.98 111.612 106.98 113C106.98 114.862 107.72 116.647 109.036 117.964C110.353 119.28 112.138 120.02 114 120.02Z"
                                                fill="#252618"
                                            />
                                        </svg>
                                    </span>
                                </button>
                                <button
                                    @click.stop.prevent="bookNow(item)"
                                    class="text-md flex-3 cursor-pointer rounded-lg bg-[var(--color-skyblue)] px-3 py-1.5 font-semibold text-white transition-colors hover:bg-[var(--color-skyblue-dark)]/90"
                                >
                                    Book Now
                                </button>
                            </div>
                            <!-- <div v-if="item.seasonal_tags?.some(tag => tag.name === 'Winter Package')" class="inline-flex gap-1 px-5">
                            <p class="font-semibold text-[#2eb9f2]">${{ (item.amount_per_pax_usd).toLocaleString() }}</p>
                            per night
                        </div>

                        <div v-else class="inline-flex gap-1 px-5">
                            <p class="font-semibold text-[#2eb9f2]">₱{{ item.amount_per_pax.toLocaleString() }}</p>
                            per person
                        </div>


                        <div class="mx-5 mb-6">
                            <div class="flex flex-col gap-2 sm:flex-row">
                                <button
                                    @click.stop.prevent="addToTripCart(item)"
                                    class="flex w-15 rounded-lg border border-slate-300 bg-white items-center justify-center text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                                >
                                    <svg width="25" height="25" viewBox="0 0 145 131" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path fill-rule="evenodd" clip-rule="evenodd" d="M144.33 30.792L131.842 83.975C131.677 84.6785 131.375 85.3425 130.954 85.9293C130.532 86.5161 129.999 87.0141 129.385 87.3948C128.771 87.7756 128.088 88.0316 127.375 88.1483C126.662 88.265 125.933 88.2401 125.23 88.075C125.115 88.048 125.014 87.996 124.903 87.962C124.768 87.972 124.638 88.003 124.503 88.003H42.503C41.8822 87.9965 41.2671 87.8842 40.684 87.671C39.4187 87.6899 38.1856 87.2719 37.1927 86.4875C36.1997 85.7031 35.5076 84.6003 35.233 83.365L19.131 11H5.5C4.04131 11 2.64237 10.4205 1.61092 9.38908C0.579466 8.35763 0 6.95869 0 5.5C0 4.04131 0.579466 2.64237 1.61092 1.61092C2.64237 0.579466 4.04131 0 5.5 0H22.5C23.9267 0.123663 25.2914 0.639655 26.443 1.49088C27.5946 2.3421 28.4882 3.49535 29.025 4.823L33.292 24H138.5C138.661 24 138.812 24.034 138.969 24.047C139.8 24.0377 140.623 24.2186 141.373 24.5757C142.124 24.9328 142.783 25.4567 143.3 26.1075C143.817 26.7582 144.179 27.5186 144.358 28.3305C144.536 29.1424 144.527 29.9843 144.33 30.792ZM35.739 35L45.084 77H122.184L132.047 35H35.747H35.739ZM49 95C52.5601 95 56.0402 96.0557 59.0003 98.0335C61.9603 100.011 64.2675 102.823 65.6298 106.112C66.9922 109.401 67.3487 113.02 66.6541 116.512C65.9596 120.003 64.2453 123.211 61.7279 125.728C59.2106 128.245 56.0033 129.96 52.5116 130.654C49.02 131.349 45.4008 130.992 42.1117 129.63C38.8226 128.267 36.0114 125.96 34.0336 123C32.0557 120.04 31 116.56 31 113C31 108.226 32.8964 103.648 36.2721 100.272C39.6477 96.8964 44.2261 95 49 95ZM49 120.02C50.3884 120.02 51.7457 119.608 52.9001 118.837C54.0545 118.066 54.9543 116.969 55.4856 115.686C56.017 114.404 56.156 112.992 55.8851 111.63C55.6143 110.269 54.9456 109.018 53.9639 108.036C52.9821 107.054 51.7313 106.386 50.3695 106.115C49.0078 105.844 47.5963 105.983 46.3136 106.514C45.0308 107.046 43.9345 107.945 43.1631 109.1C42.3917 110.254 41.98 111.612 41.98 113C41.98 114.862 42.7196 116.647 44.0361 117.964C45.3526 119.28 47.1382 120.02 49 120.02ZM114 95C117.56 95 121.04 96.0557 124 98.0335C126.96 100.011 129.267 102.823 130.63 106.112C131.992 109.401 132.349 113.02 131.654 116.512C130.96 120.003 129.245 123.211 126.728 125.728C124.211 128.245 121.003 129.96 117.512 130.654C114.02 131.349 110.401 130.992 107.112 129.63C103.823 128.267 101.011 125.96 99.0336 123C97.0557 120.04 96 116.56 96 113C96 108.226 97.8964 103.648 101.272 100.272C104.648 96.8964 109.226 95 114 95ZM114 120.02C115.388 120.02 116.746 119.608 117.9 118.837C119.055 118.066 119.954 116.969 120.486 115.686C121.017 114.404 121.156 112.992 120.885 111.63C120.614 110.269 119.946 109.018 118.964 108.036C117.982 107.054 116.731 106.386 115.37 106.115C114.008 105.844 112.596 105.983 111.314 106.514C110.031 107.046 108.934 107.945 108.163 109.1C107.392 110.254 106.98 111.612 106.98 113C106.98 114.862 107.72 116.647 109.036 117.964C110.353 119.28 112.138 120.02 114 120.02Z" fill="gray" stroke-width="1"/>
                                    </svg>
                                </button>
                                <button
                                    @click.stop.prevent="router.visit(`${route('packages.book', item.id)}?type=accommodation`)"
                                    class="flex-1 rounded-lg bg-[var(--color-skyblue)] py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-skyblue-dark)]"
                                >
                                    Book Now
                                </button>
                            </div> -->
                        </div>
                    </Card>
                </Link>
            </div>
        </section>
        <AppFooter />
    </div>
</template>
<style>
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
</style>
