<script setup lang="ts">
import { t } from '@/utils/i18n';
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import { Link } from '@inertiajs/vue3';
import axios from 'axios';
import { onMounted, ref } from 'vue';

defineOptions({ name: 'UserBookings' });

const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

const user = ref<any>(null);
const isLoadingUser = ref(true);
const userEmail = ref<any>(null);
const loading = ref(true);
const error = ref('');
const bookings = ref<any[]>([]);
const previousBookings = ref<any[]>([]);
const upcomingBookings = ref<any[]>([]);
const currentPage = ref(1);
const lastPage = ref(1);
const totalItems = ref(0);
const totalAllItems = ref(0);
const totalPendingCount = ref(0);
const totalConfirmedCount = ref(0);
const totalCancelledCount = ref(0);

async function fetchUser() {
    const token = localStorage.getItem('token');
    if (!token) {
        isLoadingUser.value = false;
        return;
    }
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    try {
        const res = await axios.get(`${API_BASE}/user`);
        user.value = res.data;
        userEmail.value = res.data.email;
        
    } catch {
    } finally {
        isLoadingUser.value = false;
    }
}

async function fetchBookings(page = 1) {
    loading.value = true;
    error.value = '';
    try {
        const token = localStorage.getItem('token');
        
        const res = await fetch(`${API_BASE}/bookings?email=${userEmail.value}&page=${page}`, {
            headers: {
                Accept: 'application/json',
                Authorization: token ? `Bearer ${token}` : '',
            },
        });

        const prevRes = await fetch(`${API_BASE}/bookings?email=${userEmail.value}&status=cancelled`, {
            headers: {
                Accept: 'application/json',
                Authorization: token ? `Bearer ${token}` : '',
            },
        });

        const upcomingRes = await fetch(`${API_BASE}/bookings?email=${userEmail.value}&status=confirmed`, {
            headers: {
                Accept: 'application/json',
                Authorization: token ? `Bearer ${token}` : '',
            },
        });
        if (!res.ok) throw new Error('Failed to load bookings');
        const data = await res.json();
        const prevData = await prevRes.json();
        const upcomingData = await upcomingRes.json();
        // API shape: { success, data: [], pagination: { current_page, last_page, total, ... } }
        bookings.value = Array.isArray(data.data) ? data.data : [];
        previousBookings.value = Array.isArray(prevData.data) ? prevData.data : [];
        upcomingBookings.value = Array.isArray(upcomingData.data) ? upcomingData.data : [];

        const pg = data.pagination || {};
        const pgPrev = prevData.pagination || {};
        const pgUpcoming = upcomingData.pagination || {};

        // ALL DATA
        if (currentTabFilter.value === 'All') {
            currentPage.value = pg.current_page || data.current_page || 1;
            lastPage.value = pg.last_page || data.last_page || 1;
            totalItems.value = pg.total || 0;
        } else if (currentTabFilter.value === 'Previous') {
            // PREVIOUS DATA
            
            currentPage.value = pgPrev.current_page || data.current_page || 1;
            lastPage.value = pgPrev.last_page || data.last_page || 1;
            totalItems.value = pgPrev.total || 0;
        } else if (currentTabFilter.value === 'Upcoming') {
            // UPCOMING DATA
            currentPage.value = pgUpcoming.current_page || data.current_page || 1;
            lastPage.value = pgUpcoming.last_page || data.last_page || 1;
            totalItems.value = pgUpcoming.total || 0;
        }
        console.log(currentTabFilter.value);

        setPendingCount();
        setCancelledCount();
        setConfirmedCount();
        setAllStatusCount();
        // Update tab counts
    } catch (e: any) {
        error.value = t('errors.loadBookings');
    } finally {
        loading.value = false;
    }
}

function goto(page: number) {
    if (page < 1 || page > lastPage.value) return;
    fetchBookings(page);
}

async function setAllStatusCount() {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_BASE}/bookings?email=${userEmail.value}`, {
        headers: {
            Accept: 'application/json',
            Authorization: token ? `Bearer ${token}` : '',
        },
    });
    if (!res.ok) throw new Error('Failed to load bookings');
    const data = await res.json();

    const pg = data.pagination || {};
    totalAllItems.value = pg.total || 0;
}

async function setPendingCount() {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_BASE}/bookings?email=${userEmail.value}&status=pending`, {
        headers: {
            Accept: 'application/json',
            Authorization: token ? `Bearer ${token}` : '',
        },
    });
    if (!res.ok) throw new Error('Failed to load bookings');
    const data = await res.json();

    const pg = data.pagination || {};
    totalPendingCount.value = pg.total || 0;
}

async function setConfirmedCount() {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_BASE}/bookings?email=${userEmail.value}&status=confirmed`, {
        headers: {
            Accept: 'application/json',
            Authorization: token ? `Bearer ${token}` : '',
        },
    });
    if (!res.ok) throw new Error('Failed to load bookings');
    const data = await res.json();

    const pg = data.pagination || {};
    totalConfirmedCount.value = pg.total || 0;
}

async function setCancelledCount() {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_BASE}/bookings?email=${userEmail.value}&status=cancelled`, {
        headers: {
            Accept: 'application/json',
            Authorization: token ? `Bearer ${token}` : '',
        },
    });
    if (!res.ok) throw new Error('Failed to load bookings');
    const data = await res.json();

    const pg = data.pagination || {};
    totalCancelledCount.value = pg.total || 0;
}

onMounted(async () => {
    await fetchUser();
    await fetchBookings();
});

function formatDate(value?: string) {
    if (!value) return '—';
    return String(value).split(' ')[0];
}

function badgeClass(status: string) {
    const s = (status || '').toLowerCase();
    if (s === 'confirmed' || s === 'paid' || s === 'completed') return 'bg-green-100 text-green-700 ring-green-200';
    if (s === 'pending' || s === 'unpaid') return 'bg-yellow-100 text-yellow-800 ring-yellow-200';
    if (s === 'cancelled' || s === 'failed') return 'bg-red-100 text-red-700 ring-red-200';
    return 'bg-gray-100 text-gray-700 ring-gray-200';
}

const tabs = ref([
    { name: 'All', href: '#', current: true, count: totalAllItems }, // Added mock count for demonstration
    { name: 'Previous', href: '#', current: false, count: totalCancelledCount },
    { name: 'Upcoming', href: '#', current: false, count: totalConfirmedCount },
]);
const currentTabFilter = ref('All');

function switchTab(tab: { name: string; href: string; current: boolean }) {
    tabs.value.forEach((t) => (t.current = t.name === tab.name));
    currentTabFilter.value = tab.name;

    fetchBookings();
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
        <AppHeader :user="user" :isLoading="isLoadingUser" overlay :on-light="false" />
        <main class="container mx-auto max-w-6xl px-4 py-6">
            <div class="mb-5 flex items-center justify-between">
                <div>
                    <h1 class="text-2xl font-bold text-gray-900">{{ $t('account.myBookings') }}</h1>
                    <p class="text-sm text-gray-500">{{ $t('bookings.subtitle') }}</p>
                </div>
                <div v-if="totalItems" class="rounded-full bg-[var(--color-skyblue)]/10 px-3 py-1 text-xs font-semibold text-[var(--color-skyblue)]">
                    {{ $t('bookings.totalCount', { count: totalItems }) }}
                </div>
            </div>
            <div v-if="error" class="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{{ error }}</div>

            <div v-if="loading" class="space-y-3">
                <div v-for="i in 3" :key="i" class="animate-pulse rounded-xl border border-gray-200 bg-white p-4 md:p-5">
                    <div class="mb-3 h-4 w-24 rounded bg-gray-200"></div>
                    <div class="h-5 w-2/3 rounded bg-gray-200"></div>
                    <div class="mt-3 h-4 w-1/2 rounded bg-gray-200"></div>
                </div>
            </div>

            <div v-else>
                <div class="my-3 rounded-xl border border-gray-300 bg-white">
                    <div class="ml-3 flex space-x-2 overflow-x-auto">
                        <button
                            v-for="tab in tabs"
                            :key="tab.name"
                            @click.prevent="switchTab(tab)"
                            class="px-4 py-3 text-sm font-semibold whitespace-nowrap transition-all duration-200 sm:text-base"
                            :class="[
                                tab.current
                                    ? 'border-b-2 border-[var(--color-skyblue)] text-[var(--color-skyblue)]'
                                    : 'text-gray-600 hover:border-b-2 hover:border-gray-300 hover:text-gray-900',
                            ]"
                        >
                            {{ $t('bookings.tabs.' + tab.name.toLowerCase()) }}
                            <span
                                v-if="tab.count !== undefined"
                                class="ml-2 inline-flex h-5 w-5 items-center justify-center rounded-full text-xs font-medium"
                                :class="[tab.current ? 'bg-[var(--color-skyblue)] text-white' : 'bg-gray-100 text-gray-700']"
                            >
                                {{ tab.count }}
                            </span>
                        </button>
                    </div>
                </div>
                <div v-if="currentTabFilter === 'All'" class="grid grid-cols-1 gap-4">
                    <div v-if="totalItems === 0" class="rounded-xl border border-gray-200 bg-white p-4 transition-shadow hover:shadow-md md:p-5 flex flex-col items-center">
                        <svg width="200" height="200" viewBox="0 0 417 418" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clip-path="url(#clip0_1711_149)">
                        <path d="M208.5 417.235C323.651 417.235 417 323.886 417 208.735C417 93.5835 323.651 0.234863 208.5 0.234863C93.3486 0.234863 0 93.5835 0 208.735C0 323.886 93.3486 417.235 208.5 417.235Z" fill="#2EB9F2"/>
                        <path opacity="0.5" fill-rule="evenodd" clip-rule="evenodd" d="M97.0816 364H317.106C320.708 363.999 324.243 364.971 327.338 366.814C330.433 368.657 332.973 371.302 334.688 374.47C318.964 388.28 276.917 415.92 210.107 418.01C143.362 415.53 109.383 395.14 80.2676 373.17C82.0794 370.357 84.568 368.044 87.5056 366.442C90.4431 364.839 93.7356 364 97.0816 364Z" fill="white"/>
                        <path opacity="0.5" fill-rule="evenodd" clip-rule="evenodd" d="M97.5195 270.28H317.67C322.974 270.28 328.061 272.387 331.812 276.138C335.562 279.889 337.67 284.976 337.67 290.28V327.75C337.67 333.055 335.562 338.142 331.812 341.892C328.061 345.643 322.974 347.75 317.67 347.75H97.5195C92.2152 347.75 87.1281 345.643 83.3774 341.892C79.6267 338.142 77.5195 333.055 77.5195 327.75V290.28C77.5195 284.976 79.6267 279.889 83.3774 276.138C87.1281 272.387 92.2152 270.28 97.5195 270.28Z" fill="white"/>
                        <path opacity="0.5" fill-rule="evenodd" clip-rule="evenodd" d="M97.082 162.83H317.106C322.41 162.83 327.497 160.723 331.248 156.972C334.999 153.222 337.106 148.134 337.106 142.83V105.54C337.106 100.236 334.999 95.1487 331.248 91.3979C327.497 87.6472 322.41 85.54 317.106 85.54H97.082C91.7777 85.54 86.6906 87.6472 82.9399 91.3979C79.1892 95.1487 77.082 100.236 77.082 105.54V142.83C77.082 148.134 79.1892 153.222 82.9399 156.972C86.6906 160.723 91.7777 162.83 97.082 162.83Z" fill="white"/>
                        <path d="M305.094 121.58H123.094" stroke="#2FB9F2" stroke-width="20" stroke-linecap="round" stroke-dasharray="50 40"/>
                        <path d="M305.094 308.7H123.094" stroke="#2FB9F2" stroke-width="20" stroke-linecap="round" stroke-dasharray="50 40"/>
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M97.082 255.67H317.106C322.41 255.67 327.497 253.563 331.248 249.812C334.999 246.061 337.106 240.974 337.106 235.67V198.38C337.106 193.076 334.999 187.989 331.248 184.238C327.497 180.487 322.41 178.38 317.106 178.38H97.082C91.7777 178.38 86.6906 180.487 82.9399 184.238C79.1892 187.989 77.082 193.076 77.082 198.38V235.67C77.082 240.974 79.1892 246.061 82.9399 249.812C86.6906 253.563 91.7777 255.67 97.082 255.67Z" fill="white"/>
                        <path d="M305.094 215.64H123.094" stroke="#2FB9F2" stroke-width="20" stroke-linecap="round" stroke-dasharray="50 40"/>
                        <path d="M326.094 275.64C360.059 275.64 387.594 248.106 387.594 214.14C387.594 180.175 360.059 152.64 326.094 152.64C292.128 152.64 264.594 180.175 264.594 214.14C264.594 248.106 292.128 275.64 326.094 275.64Z" fill="white" stroke="#202020" stroke-width="20"/>
                        <path d="M371.094 258L406.094 292.69" stroke="#202020" stroke-width="20" stroke-linecap="round"/>
                        </g>
                        <defs>
                        <clipPath id="clip0_1711_149">
                        <rect width="417" height="418" fill="white"/>
                        </clipPath>
                        </defs>
                        </svg>

                        <h3 class="mt-3 text-xl font-medium text-gray-900"><strong>{{ $t('bookings.emptyAll') }}</strong></h3>
                        <p class="mt-1 text-sm text-gray-500">
                            {{ $t('bookings.emptyAllHint') }}
                        </p>
                    </div>
                    <div
                        v-for="b in bookings"
                        :key="b.id"
                        class="rounded-xl border border-gray-200 bg-white p-4 transition-shadow hover:shadow-md md:p-5"
                    >
                        <Link :href="route('my-bookings.show', b.booking_reference || b.reference_number || b.id)">
                            <div class="flex gap-4">
                                <div
                                    class="hidden h-40 w-40 items-center justify-center rounded-xl bg-[var(--color-skyblue)]/10 font-bold text-[var(--color-skyblue)] sm:flex"
                                >
                                    {{ (b.booking_type?.display_name || b.booking_type?.name || 'B')[0] }}
                                </div>
                                <div class="min-w-0 flex-1">
                                    <div class="flex flex-wrap items-center gap-2">
                                        <h3 class="truncate text-base font-semibold text-[var(--color-skyblue)] md:text-lg">
                                            {{ b.booking_reference }}
                                        </h3>
                                        <span class="ml-auto rounded-full px-2 py-0.5 text-xs font-semibold ring-1" :class="badgeClass(b.status)">{{
                                            $status(b.status)
                                        }}</span>
                                    </div>
                                    <div>
                                        <h3 class="truncate text-base font-semibold text-gray-900 md:text-lg">
                                            {{ b.bookable?.title || $t('booking.booking') }}
                                        </h3>
                                    </div>
                                    <div class="text-sm text-gray-600">
                                        {{ b.booking_type?.display_name || (b.booking_type?.name || '').replace('_', ' ') || $t('booking.package') }}
                                    </div>
                                    <div class="my-1 text-sm text-gray-600">
                                        <span class="font-medium">{{ $t('booking.date') }}</span> {{ formatDate(b.travel_date || b.booking_date || b.created_at) }}
                                        <span v-if="b.travel_end_date"> → {{ formatDate(b.travel_end_date) }}</span>
                                    </div>
                                    <div class="mt-2 flex items-center border-t border-gray-300 pt-2">
                                        <div>
                                            <div class="mt-1 text-xs text-gray-500">{{ $t('booking.totalAmount') }}</div>
                                            <div class="text-base font-bold text-[var(--color-skyblue)] md:text-lg">
                                                PHP {{ Number(b.final_amount || b.total_amount || b.amount || 0).toLocaleString() }}.00
                                            </div>
                                        </div>
                                        <div class="ml-auto">
                                            <span
                                                class="rounded-full px-2 py-0.5 text-xs font-semibold ring-1"
                                                :class="badgeClass(b.payment_status)"
                                                >{{ $status(b.payment_status) }}</span
                                            >
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </div>
                    <div v-if="lastPage > 1" class="mt-4 flex items-center justify-between">
                        <button
                            class="rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50 disabled:opacity-50"
                            :disabled="currentPage === 1"
                            @click="goto(currentPage - 1)"
                        >
                            {{ $t('pagination.previous') }}
                        </button>
                        <div class="text-sm text-gray-600">
                            Page {{ currentPage }} of {{ lastPage }}<span v-if="totalItems"> • {{ totalItems }} total</span>
                        </div>
                        <button
                            class="rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50 disabled:opacity-50"
                            :disabled="currentPage === lastPage"
                            @click="goto(currentPage + 1)"
                        >
                            {{ $t('pagination.next') }}
                        </button>
                    </div>
                </div>

                <div v-else-if="currentTabFilter === 'Previous'" class="grid grid-cols-1 gap-4">
                    <div v-if="totalCancelledCount === 0" class="rounded-xl border border-gray-200 bg-white p-4 transition-shadow hover:shadow-md md:p-5 flex flex-col items-center">
                        <svg width="200" height="200" viewBox="0 0 417 418" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clip-path="url(#clip0_1711_140)">
                        <path d="M208.5 417.095C323.651 417.095 417 323.747 417 208.595C417 93.4438 323.651 0.0952148 208.5 0.0952148C93.3486 0.0952148 0 93.4438 0 208.595C0 323.747 93.3486 417.095 208.5 417.095Z" fill="#2FB9F2"/>
                        <path opacity="0.5" fill-rule="evenodd" clip-rule="evenodd" d="M97.5186 363.56H317.669C325.191 363.56 332.869 367.21 335.158 373.85C325.429 381.77 317.258 390.34 289.094 401.5C267.542 410.39 247.762 416.91 208.094 417.5C185.331 417.265 162.737 413.555 141.094 406.5C105.294 394.46 83.9506 376.26 80.5566 372.96C82.3528 370.081 84.8526 367.708 87.8203 366.063C90.788 364.419 94.1257 363.557 97.5186 363.56Z" fill="white"/>
                        <path opacity="0.6" fill-rule="evenodd" clip-rule="evenodd" d="M97.5195 270.1H317.67C322.974 270.1 328.061 272.207 331.812 275.958C335.562 279.709 337.67 284.796 337.67 290.1V327.53C337.67 332.834 335.562 337.922 331.812 341.672C328.061 345.423 322.974 347.53 317.67 347.53H97.5195C92.2152 347.53 87.1281 345.423 83.3774 341.672C79.6267 337.922 77.5195 332.834 77.5195 327.53V290.1C77.5195 284.796 79.6267 279.709 83.3774 275.958C87.1281 272.207 92.2152 270.1 97.5195 270.1Z" fill="white"/>
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M97.5195 177.65H317.67C322.974 177.65 328.061 179.757 331.812 183.508C335.562 187.258 337.67 192.346 337.67 197.65V235.07C337.67 240.374 335.562 245.461 331.812 249.212C328.061 252.963 322.974 255.07 317.67 255.07H97.5195C92.2152 255.07 87.1281 252.963 83.3774 249.212C79.6267 245.461 77.5195 240.374 77.5195 235.07V197.65C77.5195 192.346 79.6267 187.258 83.3774 183.508C87.1281 179.757 92.2152 177.65 97.5195 177.65Z" fill="white"/>
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M97.5195 84.6519H317.67C322.974 84.6519 328.061 86.759 331.812 90.5098C335.562 94.2605 337.67 99.3475 337.67 104.652V142.072C337.67 147.376 335.562 152.463 331.812 156.214C328.061 159.965 322.974 162.072 317.67 162.072H97.5195C92.2152 162.072 87.1281 159.965 83.3774 156.214C79.6267 152.463 77.5195 147.376 77.5195 142.072V104.652C77.5195 99.3475 79.6267 94.2605 83.3774 90.5098C87.1281 86.759 92.2152 84.6519 97.5195 84.6519Z" fill="#2FB9F2" stroke="white" stroke-width="5" stroke-linecap="round" stroke-dasharray="20 15"/>
                        <path d="M305.094 121.5H123.094" stroke="white" stroke-width="20" stroke-linecap="round" stroke-dasharray="50 40"/>
                        <path d="M305.094 215.5H123.094" stroke="#2FB9F2" stroke-width="20" stroke-linecap="round" stroke-dasharray="50 40"/>
                        <path d="M305.094 308.5H123.094" stroke="#2FB9F2" stroke-width="20" stroke-linecap="round" stroke-dasharray="50 40"/>
                        </g>
                        <defs>
                        <clipPath id="clip0_1711_140">
                        <rect width="417" height="417.5" fill="white"/>
                        </clipPath>
                        </defs>
                        </svg>




                        <h3 class="mt-3 text-xl font-medium text-gray-900"><strong>{{ $t('bookings.emptyPast') }}</strong></h3>
                        <p class="mt-1 text-sm text-gray-500">
                            {{ $t('bookings.emptyPastHint') }}
                        </p>
                    </div>
                    <div
                        v-for="b in previousBookings.filter((b) => ['cancelled'].includes(b.status))"
                        :key="b.id"
                        class="rounded-xl border border-gray-200 bg-white p-4 transition-shadow hover:shadow-md md:p-5"
                    >
                        <Link :href="route('my-bookings.show', b.booking_reference || b.reference_number || b.id)">
                            <div class="flex gap-4">
                                <div
                                    class="hidden h-40 w-40 items-center justify-center rounded-xl bg-[var(--color-skyblue)]/10 font-bold text-[var(--color-skyblue)] sm:flex"
                                >
                                    {{ (b.booking_type?.display_name || b.booking_type?.name || 'B')[0] }}
                                </div>
                                <div class="min-w-0 flex-1">
                                    <div class="flex flex-wrap items-center gap-2">
                                        <h3 class="truncate text-base font-semibold text-[var(--color-skyblue)] md:text-lg">
                                            {{ b.booking_reference }}
                                        </h3>
                                        <span class="ml-auto rounded-full px-2 py-0.5 text-xs font-semibold ring-1" :class="badgeClass(b.status)">{{
                                            $status(b.status)
                                        }}</span>
                                    </div>
                                    <div>
                                        <h3 class="truncate text-base font-semibold text-gray-900 md:text-lg">
                                            {{ b.bookable?.title || $t('booking.booking') }}
                                        </h3>
                                    </div>
                                    <div class="text-sm text-gray-600">
                                        {{ b.booking_type?.display_name || (b.booking_type?.name || '').replace('_', ' ') || $t('booking.package') }}
                                    </div>
                                    <div class="my-1 text-sm text-gray-600">
                                        <span class="font-medium">{{ $t('booking.date') }}</span> {{ formatDate(b.travel_date || b.booking_date || b.created_at) }}
                                        <span v-if="b.travel_end_date"> → {{ formatDate(b.travel_end_date) }}</span>
                                    </div>
                                    <div class="mt-2 flex items-center border-t border-gray-300 pt-2">
                                        <div>
                                            <div class="mt-1 text-xs text-gray-500">{{ $t('booking.totalAmount') }}</div>
                                            <div class="text-base font-bold text-[var(--color-skyblue)] md:text-lg">
                                                PHP {{ Number(b.final_amount || b.total_amount || b.amount || 0).toLocaleString() }}.00
                                            </div>
                                        </div>
                                        <div class="ml-auto">
                                            <span
                                                class="rounded-full px-2 py-0.5 text-xs font-semibold ring-1"
                                                :class="badgeClass(b.payment_status)"
                                                >{{ $status(b.payment_status) }}</span
                                            >
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </div>
                    <div v-if="lastPage > 1" class="mt-4 flex items-center justify-between">
                        <button
                            class="rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50 disabled:opacity-50"
                            :disabled="currentPage === 1"
                            @click="goto(currentPage - 1)"
                        >
                            {{ $t('pagination.previous') }}
                        </button>
                        <div class="text-sm text-gray-600">
                            Page {{ currentPage }} of {{ lastPage }}<span v-if="totalItems"> • {{ totalItems }} total</span>
                        </div>
                        <button
                            class="rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50 disabled:opacity-50"
                            :disabled="currentPage === lastPage"
                            @click="goto(currentPage + 1)"
                        >
                            {{ $t('pagination.next') }}
                        </button>
                    </div>
                </div>

                <div v-else-if="currentTabFilter === 'Upcoming'" class="grid grid-cols-1 gap-4">
                    <div v-if="totalConfirmedCount === 0" class="rounded-xl border border-gray-200 bg-white p-4 transition-shadow hover:shadow-md md:p-5 flex flex-col items-center">
                        <svg width="200" height="200" viewBox="0 0 417 417" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clip-path="url(#clip0_1711_161)">
                        <path d="M208.5 417C323.651 417 417 323.651 417 208.5C417 93.3486 323.651 0 208.5 0C93.3486 0 0 93.3486 0 208.5C0 323.651 93.3486 417 208.5 417Z" fill="#2FB9F2"/>
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M95.082 92.4688H325.106C329.084 92.4688 332.9 94.0491 335.713 96.8622C338.526 99.6752 340.106 103.491 340.106 107.469V323.339C340.106 327.317 338.526 331.132 335.713 333.945C332.9 336.758 329.084 338.339 325.106 338.339H95.082C91.1038 338.339 87.2885 336.758 84.4754 333.945C81.6624 331.132 80.082 327.317 80.082 323.339V107.47C80.0819 105.5 80.4698 103.549 81.2235 101.729C81.9773 99.9092 83.0822 98.2555 84.4751 96.8625C85.868 95.4695 87.5216 94.3645 89.3416 93.6107C91.1615 92.8568 93.1121 92.4687 95.082 92.4688Z" fill="white"/>
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M95.082 92.4609H325.106C329.084 92.4609 332.9 94.0413 335.713 96.8543C338.526 99.6674 340.106 103.483 340.106 107.461V153.931H80.082V107.461C80.082 103.483 81.6624 99.6674 84.4754 96.8543C87.2885 94.0413 91.1038 92.4609 95.082 92.4609Z" fill="#ACE3FA"/>
                        <g opacity="0.3">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M106.77 181.04H131.665C132.46 181.04 133.223 181.356 133.786 181.919C134.348 182.481 134.665 183.244 134.665 184.04V208.92C134.665 209.716 134.348 210.479 133.786 211.041C133.223 211.604 132.46 211.92 131.665 211.92H106.77C105.974 211.92 105.211 211.604 104.648 211.041C104.086 210.479 103.77 209.716 103.77 208.92V184.04C103.77 183.244 104.086 182.481 104.648 181.919C105.211 181.356 105.974 181.04 106.77 181.04Z" fill="white" stroke="#202020" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 6"/>
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M152.16 181.04H177.06C177.856 181.04 178.619 181.356 179.181 181.919C179.744 182.481 180.06 183.244 180.06 184.04V208.92C180.06 209.716 179.744 210.479 179.181 211.041C178.619 211.604 177.856 211.92 177.06 211.92H152.16C151.365 211.92 150.601 211.604 150.039 211.041C149.476 210.479 149.16 209.716 149.16 208.92V184.04C149.16 183.244 149.476 182.481 150.039 181.919C150.601 181.356 151.365 181.04 152.16 181.04Z" fill="white" stroke="#202020" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 6"/>
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M198.199 181.04H223.099C223.895 181.04 224.658 181.356 225.221 181.919C225.783 182.481 226.099 183.244 226.099 184.04V208.92C226.099 209.716 225.783 210.479 225.221 211.041C224.658 211.604 223.895 211.92 223.099 211.92H198.199C197.404 211.92 196.64 211.604 196.078 211.041C195.515 210.479 195.199 209.716 195.199 208.92V184.04C195.199 183.244 195.515 182.481 196.078 181.919C196.64 181.356 197.404 181.04 198.199 181.04Z" fill="white" stroke="#202020" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 6"/>
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M243.199 181.04H268.099C268.895 181.04 269.658 181.356 270.221 181.919C270.783 182.481 271.099 183.244 271.099 184.04V208.92C271.099 209.716 270.783 210.479 270.221 211.041C269.658 211.604 268.895 211.92 268.099 211.92H243.199C242.404 211.92 241.64 211.604 241.078 211.041C240.515 210.479 240.199 209.716 240.199 208.92V184.04C240.199 183.244 240.515 182.481 241.078 181.919C241.64 181.356 242.404 181.04 243.199 181.04Z" fill="white" stroke="#202020" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 6"/>
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M288.66 181.04H313.555C314.351 181.04 315.114 181.356 315.677 181.919C316.239 182.481 316.555 183.244 316.555 184.04V208.92C316.555 209.716 316.239 210.479 315.677 211.041C315.114 211.604 314.351 211.92 313.555 211.92H288.66C287.865 211.92 287.101 211.604 286.539 211.041C285.976 210.479 285.66 209.716 285.66 208.92V184.04C285.66 183.244 285.976 182.481 286.539 181.919C287.101 181.356 287.865 181.04 288.66 181.04Z" fill="white" stroke="#202020" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 6"/>
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M106.77 227.02H131.665C132.46 227.02 133.223 227.336 133.786 227.899C134.348 228.461 134.665 229.224 134.665 230.02V254.9C134.665 255.696 134.348 256.459 133.786 257.021C133.223 257.584 132.46 257.9 131.665 257.9H106.77C105.974 257.9 105.211 257.584 104.648 257.021C104.086 256.459 103.77 255.696 103.77 254.9V230.02C103.77 229.224 104.086 228.461 104.648 227.899C105.211 227.336 105.974 227.02 106.77 227.02Z" fill="white" stroke="#202020" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 6"/>
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M152.16 227.02H177.06C177.856 227.02 178.619 227.336 179.181 227.899C179.744 228.461 180.06 229.224 180.06 230.02V254.9C180.06 255.696 179.744 256.459 179.181 257.021C178.619 257.584 177.856 257.9 177.06 257.9H152.16C151.365 257.9 150.601 257.584 150.039 257.021C149.476 256.459 149.16 255.696 149.16 254.9V230.02C149.16 229.224 149.476 228.461 150.039 227.899C150.601 227.336 151.365 227.02 152.16 227.02Z" fill="white" stroke="#202020" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 6"/>
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M198.199 227.02H223.099C223.895 227.02 224.658 227.336 225.221 227.899C225.783 228.461 226.099 229.224 226.099 230.02V254.9C226.099 255.696 225.783 256.459 225.221 257.021C224.658 257.584 223.895 257.9 223.099 257.9H198.199C197.404 257.9 196.64 257.584 196.078 257.021C195.515 256.459 195.199 255.696 195.199 254.9V230.02C195.199 229.224 195.515 228.461 196.078 227.899C196.64 227.336 197.404 227.02 198.199 227.02Z" fill="white" stroke="#202020" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 6"/>
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M243.199 227.02H268.099C268.895 227.02 269.658 227.336 270.221 227.899C270.783 228.461 271.099 229.224 271.099 230.02V254.9C271.099 255.696 270.783 256.459 270.221 257.021C269.658 257.584 268.895 257.9 268.099 257.9H243.199C242.404 257.9 241.64 257.584 241.078 257.021C240.515 256.459 240.199 255.696 240.199 254.9V230.02C240.199 229.224 240.515 228.461 241.078 227.899C241.64 227.336 242.404 227.02 243.199 227.02Z" fill="white" stroke="#202020" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 6"/>
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M288.66 227.02H313.555C314.351 227.02 315.114 227.336 315.677 227.899C316.239 228.461 316.555 229.224 316.555 230.02V254.9C316.555 255.696 316.239 256.459 315.677 257.021C315.114 257.584 314.351 257.9 313.555 257.9H288.66C287.865 257.9 287.101 257.584 286.539 257.021C285.976 256.459 285.66 255.696 285.66 254.9V230.02C285.66 229.224 285.976 228.461 286.539 227.899C287.101 227.336 287.865 227.02 288.66 227.02Z" fill="white" stroke="#202020" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 6"/>
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M106.77 273H131.665C132.46 273 133.223 273.316 133.786 273.879C134.348 274.441 134.665 275.204 134.665 276V300.88C134.665 301.676 134.348 302.439 133.786 303.001C133.223 303.564 132.46 303.88 131.665 303.88H106.77C105.974 303.88 105.211 303.564 104.648 303.001C104.086 302.439 103.77 301.676 103.77 300.88V276C103.77 275.204 104.086 274.441 104.648 273.879C105.211 273.316 105.974 273 106.77 273Z" fill="white" stroke="#202020" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 6"/>
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M152.16 273H177.06C177.856 273 178.619 273.316 179.181 273.879C179.744 274.441 180.06 275.204 180.06 276V300.88C180.06 301.676 179.744 302.439 179.181 303.001C178.619 303.564 177.856 303.88 177.06 303.88H152.16C151.365 303.88 150.601 303.564 150.039 303.001C149.476 302.439 149.16 301.676 149.16 300.88V276C149.16 275.204 149.476 274.441 150.039 273.879C150.601 273.316 151.365 273 152.16 273Z" fill="white" stroke="#202020" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 6"/>
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M198.199 273H223.099C223.895 273 224.658 273.316 225.221 273.879C225.783 274.441 226.099 275.204 226.099 276V300.88C226.099 301.676 225.783 302.439 225.221 303.001C224.658 303.564 223.895 303.88 223.099 303.88H198.199C197.404 303.88 196.64 303.564 196.078 303.001C195.515 302.439 195.199 301.676 195.199 300.88V276C195.199 275.204 195.515 274.441 196.078 273.879C196.64 273.316 197.404 273 198.199 273Z" fill="white" stroke="#202020" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 6"/>
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M243.199 273H268.099C268.895 273 269.658 273.316 270.221 273.879C270.783 274.441 271.099 275.204 271.099 276V300.88C271.099 301.676 270.783 302.439 270.221 303.001C269.658 303.564 268.895 303.88 268.099 303.88H243.199C242.404 303.88 241.64 303.564 241.078 303.001C240.515 302.439 240.199 301.676 240.199 300.88V276C240.199 275.204 240.515 274.441 241.078 273.879C241.64 273.316 242.404 273 243.199 273Z" fill="white" stroke="#202020" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 6"/>
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M288.66 273H313.555C314.351 273 315.114 273.316 315.677 273.879C316.239 274.441 316.555 275.204 316.555 276V300.88C316.555 301.676 316.239 302.439 315.677 303.001C315.114 303.564 314.351 303.88 313.555 303.88H288.66C287.865 303.88 287.101 303.564 286.539 303.001C285.976 302.439 285.66 301.676 285.66 300.88V276C285.66 275.204 285.976 274.441 286.539 273.879C287.101 273.316 287.865 273 288.66 273Z" fill="white" stroke="#202020" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 6"/>
                        </g>
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M141.395 76.5659H144.795C147.049 76.5659 149.211 77.4615 150.805 79.0555C152.399 80.6496 153.295 82.8116 153.295 85.0659V114.84C153.295 117.094 152.399 119.256 150.805 120.85C149.211 122.444 147.049 123.34 144.795 123.34H141.395C139.14 123.34 136.978 122.444 135.384 120.85C133.79 119.256 132.895 117.094 132.895 114.84V85.0659C132.895 82.8116 133.79 80.6496 135.384 79.0555C136.978 77.4615 139.14 76.5659 141.395 76.5659Z" fill="white"/>
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M274.395 76.5659H277.795C280.049 76.5659 282.211 77.4615 283.805 79.0555C285.399 80.6496 286.295 82.8116 286.295 85.0659V114.84C286.295 117.094 285.399 119.256 283.805 120.85C282.211 122.444 280.049 123.34 277.795 123.34H274.395C272.14 123.34 269.978 122.444 268.384 120.85C266.79 119.256 265.895 117.094 265.895 114.84V85.0659C265.895 82.8116 266.79 80.6496 268.384 79.0555C269.978 77.4615 272.14 76.5659 274.395 76.5659Z" fill="white"/>
                        </g>
                        <defs>
                        <clipPath id="clip0_1711_161">
                        <rect width="417" height="417" fill="white"/>
                        </clipPath>
                        </defs>
                        </svg>

                        <h3 class="mt-3 text-xl font-medium text-gray-900"><strong>{{ $t('bookings.emptyUpcoming') }}</strong></h3>
                        <p class="mt-1 text-sm text-gray-500">
                            {{ $t('bookings.emptyUpcomingHint') }}
                        </p>
                    </div>
                    <div
                        v-for="b in upcomingBookings.filter((b) => ['pending', 'confirmed'].includes(b.status))"
                        :key="b.id"
                        class="rounded-xl border border-gray-200 bg-white p-4 transition-shadow hover:shadow-md md:p-5"
                    >
                        <Link :href="route('my-bookings.show', b.booking_reference || b.reference_number || b.id)">
                            <div class="flex gap-4">
                                <div
                                    class="hidden h-40 w-40 items-center justify-center rounded-xl bg-[var(--color-skyblue)]/10 font-bold text-[var(--color-skyblue)] sm:flex"
                                >
                                    {{ (b.booking_type?.display_name || b.booking_type?.name || 'B')[0] }}
                                </div>
                                <div class="min-w-0 flex-1">
                                    <div class="flex flex-wrap items-center gap-2">
                                        <h3 class="truncate text-base font-semibold text-[var(--color-skyblue)] md:text-lg">
                                            {{ b.booking_reference }}
                                        </h3>
                                        <span class="ml-auto rounded-full px-2 py-0.5 text-xs font-semibold ring-1" :class="badgeClass(b.status)">{{
                                            $status(b.status)
                                        }}</span>
                                    </div>
                                    <div>
                                        <h3 class="truncate text-base font-semibold text-gray-900 md:text-lg">
                                            {{ b.bookable?.title || $t('booking.booking') }}
                                        </h3>
                                    </div>
                                    <div class="text-sm text-gray-600">
                                        {{ b.booking_type?.display_name || (b.booking_type?.name || '').replace('_', ' ') || $t('booking.package') }}
                                    </div>
                                    <div class="my-1 text-sm text-gray-600">
                                        <span class="font-medium">{{ $t('booking.date') }}</span> {{ formatDate(b.travel_date || b.booking_date || b.created_at) }}
                                        <span v-if="b.travel_end_date"> → {{ formatDate(b.travel_end_date) }}</span>
                                    </div>
                                    <div class="mt-2 flex items-center border-t border-gray-300 pt-2">
                                        <div>
                                            <div class="mt-1 text-xs text-gray-500">{{ $t('booking.totalAmount') }}</div>
                                            <div class="text-base font-bold text-[var(--color-skyblue)] md:text-lg">
                                                PHP {{ Number(b.final_amount || b.total_amount || b.amount || 0).toLocaleString() }}.00
                                            </div>
                                        </div>
                                        <div class="ml-auto">
                                            <span
                                                class="rounded-full px-2 py-0.5 text-xs font-semibold ring-1"
                                                :class="badgeClass(b.payment_status)"
                                                >{{ $status(b.payment_status) }}</span
                                            >
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </div>
                    <div v-if="lastPage > 1" class="mt-4 flex items-center justify-between">
                        <button
                            class="rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50 disabled:opacity-50"
                            :disabled="currentPage === 1"
                            @click="goto(currentPage - 1)"
                        >
                            {{ $t('pagination.previous') }}
                        </button>
                        <div v-if="currentTabFilter === 'Upcoming'" class="text-sm text-gray-600">
                            Page {{ currentPage }} of {{ lastPage }}<span v-if="totalItems"> • {{ totalItems }} total</span>
                        </div>
                        <button
                            class="rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50 disabled:opacity-50"
                            :disabled="currentPage === lastPage"
                            @click="goto(currentPage + 1)"
                        >
                            {{ $t('pagination.next') }}
                        </button>
                    </div>
                </div>
            </div>
        </main>
        <AppFooter />
    </div>
</template>

<style scoped></style>
