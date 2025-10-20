<script setup lang="ts">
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
        error.value = e.message || 'Error loading bookings';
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
        <AppHeader :user="user" :isLoading="isLoadingUser" />
        <main class="container mx-auto max-w-6xl px-4 py-6">
            <div class="mb-5 flex items-center justify-between">
                <div>
                    <h1 class="text-2xl font-bold text-gray-900">My Bookings</h1>
                    <p class="text-sm text-gray-500">Track your tours and accommodation reservations</p>
                </div>
                <div v-if="totalItems" class="rounded-full bg-[var(--color-skyblue)]/10 px-3 py-1 text-xs font-semibold text-[var(--color-skyblue)]">
                    {{ totalItems }} total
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
                            {{ tab.name }}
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
                    <div v-if="totalAllItems === 0" class="rounded-xl border border-gray-200 bg-white p-4 transition-shadow hover:shadow-md md:p-5 flex flex-col items-center">
                        <svg class="mx-auto h-12 w-12 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                        </svg>
                        <h3 class="mt-2 text-sm font-medium text-gray-900">No Bookings Found</h3>
                        <p class="mt-1 text-sm text-gray-500">
                            You currently don't have any tour or accommodation reservations.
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
                                            b.status || '—'
                                        }}</span>
                                    </div>
                                    <div>
                                        <h3 class="truncate text-base font-semibold text-gray-900 md:text-lg">
                                            {{ b.bookable?.title || 'Booking' }}
                                        </h3>
                                    </div>
                                    <div class="text-sm text-gray-600">
                                        {{ b.booking_type?.display_name || (b.booking_type?.name || '').replace('_', ' ') || 'Package' }}
                                    </div>
                                    <div class="my-1 text-sm text-gray-600">
                                        <span class="font-medium">Date:</span> {{ formatDate(b.travel_date || b.booking_date || b.created_at) }}
                                        <span v-if="b.travel_end_date"> → {{ formatDate(b.travel_end_date) }}</span>
                                    </div>
                                    <div class="mt-2 flex items-center border-t border-gray-300 pt-2">
                                        <div>
                                            <div class="mt-1 text-xs text-gray-500">Total Amount</div>
                                            <div class="text-base font-bold text-[var(--color-skyblue)] md:text-lg">
                                                PHP {{ Number(b.final_amount || b.total_amount || b.amount || 0).toLocaleString() }}.00
                                            </div>
                                        </div>
                                        <div class="ml-auto">
                                            <span
                                                class="rounded-full px-2 py-0.5 text-xs font-semibold ring-1"
                                                :class="badgeClass(b.payment_status)"
                                                >{{ b.payment_status || '—' }}</span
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
                            Prev
                        </button>
                        <div class="text-sm text-gray-600">
                            Page {{ currentPage }} of {{ lastPage }}<span v-if="totalItems"> • {{ totalItems }} total</span>
                        </div>
                        <button
                            class="rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50 disabled:opacity-50"
                            :disabled="currentPage === lastPage"
                            @click="goto(currentPage + 1)"
                        >
                            Next
                        </button>
                    </div>
                </div>

                <div v-else-if="currentTabFilter === 'Previous'" class="grid grid-cols-1 gap-4">
                    <div v-if="totalCancelledCount === 0" class="rounded-xl border border-gray-200 bg-white p-4 transition-shadow hover:shadow-md md:p-5 flex flex-col items-center">
                        <svg class="mx-auto h-12 w-12 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                        </svg>
                        <h3 class="mt-2 text-sm font-medium text-gray-900">No Bookings Found</h3>
                        <p class="mt-1 text-sm text-gray-500">
                            You currently don't have any tour or accommodation reservations.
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
                                            b.status || '—'
                                        }}</span>
                                    </div>
                                    <div>
                                        <h3 class="truncate text-base font-semibold text-gray-900 md:text-lg">
                                            {{ b.bookable?.title || 'Booking' }}
                                        </h3>
                                    </div>
                                    <div class="text-sm text-gray-600">
                                        {{ b.booking_type?.display_name || (b.booking_type?.name || '').replace('_', ' ') || 'Package' }}
                                    </div>
                                    <div class="my-1 text-sm text-gray-600">
                                        <span class="font-medium">Date:</span> {{ formatDate(b.travel_date || b.booking_date || b.created_at) }}
                                        <span v-if="b.travel_end_date"> → {{ formatDate(b.travel_end_date) }}</span>
                                    </div>
                                    <div class="mt-2 flex items-center border-t border-gray-300 pt-2">
                                        <div>
                                            <div class="mt-1 text-xs text-gray-500">Total Amount</div>
                                            <div class="text-base font-bold text-[var(--color-skyblue)] md:text-lg">
                                                PHP {{ Number(b.final_amount || b.total_amount || b.amount || 0).toLocaleString() }}.00
                                            </div>
                                        </div>
                                        <div class="ml-auto">
                                            <span
                                                class="rounded-full px-2 py-0.5 text-xs font-semibold ring-1"
                                                :class="badgeClass(b.payment_status)"
                                                >{{ b.payment_status || '—' }}</span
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
                            Prev
                        </button>
                        <div class="text-sm text-gray-600">
                            Page {{ currentPage }} of {{ lastPage }}<span v-if="totalItems"> • {{ totalItems }} total</span>
                        </div>
                        <button
                            class="rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50 disabled:opacity-50"
                            :disabled="currentPage === lastPage"
                            @click="goto(currentPage + 1)"
                        >
                            Next
                        </button>
                    </div>
                </div>

                <div v-else-if="currentTabFilter === 'Upcoming'" class="grid grid-cols-1 gap-4">
                    <div v-if="totalConfirmedCount === 0" class="rounded-xl border border-gray-200 bg-white p-4 transition-shadow hover:shadow-md md:p-5 flex flex-col items-center">
                        <svg class="mx-auto h-12 w-12 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                        </svg>
                        <h3 class="mt-2 text-sm font-medium text-gray-900">No Bookings Found</h3>
                        <p class="mt-1 text-sm text-gray-500">
                            You currently don't have upcoming tour or accommodation reservations.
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
                                            b.status || '—'
                                        }}</span>
                                    </div>
                                    <div>
                                        <h3 class="truncate text-base font-semibold text-gray-900 md:text-lg">
                                            {{ b.bookable?.title || 'Booking' }}
                                        </h3>
                                    </div>
                                    <div class="text-sm text-gray-600">
                                        {{ b.booking_type?.display_name || (b.booking_type?.name || '').replace('_', ' ') || 'Package' }}
                                    </div>
                                    <div class="my-1 text-sm text-gray-600">
                                        <span class="font-medium">Date:</span> {{ formatDate(b.travel_date || b.booking_date || b.created_at) }}
                                        <span v-if="b.travel_end_date"> → {{ formatDate(b.travel_end_date) }}</span>
                                    </div>
                                    <div class="mt-2 flex items-center border-t border-gray-300 pt-2">
                                        <div>
                                            <div class="mt-1 text-xs text-gray-500">Total Amount</div>
                                            <div class="text-base font-bold text-[var(--color-skyblue)] md:text-lg">
                                                PHP {{ Number(b.final_amount || b.total_amount || b.amount || 0).toLocaleString() }}.00
                                            </div>
                                        </div>
                                        <div class="ml-auto">
                                            <span
                                                class="rounded-full px-2 py-0.5 text-xs font-semibold ring-1"
                                                :class="badgeClass(b.payment_status)"
                                                >{{ b.payment_status || '—' }}</span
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
                            Prev
                        </button>
                        <div v-if="currentTabFilter === 'Upcoming'" class="text-sm text-gray-600">
                            Page {{ currentPage }} of {{ lastPage }}<span v-if="totalItems"> • {{ totalItems }} total</span>
                        </div>
                        <button
                            class="rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50 disabled:opacity-50"
                            :disabled="currentPage === lastPage"
                            @click="goto(currentPage + 1)"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>
        </main>
        <AppFooter />
    </div>
</template>

<style scoped></style>
