
<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue';
import AppFooter from '@/components/AppFooter.vue';
import { Link } from '@inertiajs/vue3';
import Card from '@/components/ui/card/Card.vue';
import { onMounted, onUnmounted, ref } from 'vue';
import axios from 'axios';

interface User {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    created_at: string;
}

const user = ref<User | null>(null);
const isLoadingUser = ref(true);
const showLoadingState = ref(false);
const isTakingLong = ref(false);

const packages = ref<any[]>([]);
const loadingPackages = ref(true);
const packagesError = ref('');

const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

const currentPage = ref(1);
const lastPage = ref(1);

let loadingTimer: ReturnType<typeof setTimeout> | undefined;
let slowLoadingTimer: ReturnType<typeof setTimeout> | undefined;

async function fetchPackages(page = 1) {
    loadingPackages.value = true;
    packagesError.value = '';

    try {
        const res = await fetch(`${API_BASE}/tour-packages?page=${page}`, {
            headers: {
                Accept: 'application/json',
            },
        });

        if (!res.ok) {
            throw new Error('Failed to fetch tour packages');
        }

        const data = await res.json();
        packages.value = Array.isArray(data.data) ? data.data : data;
    } catch (error) {
        console.error('Failed to fetch tour packages:', error);
        packagesError.value = 'Unable to load tour packages.';
    } finally {
        loadingPackages.value = false;
    }
}

function isZeroRating(value: number | null | undefined) {
    const n = Number(value);
    if (!Number.isFinite(n)) return true;
    return Number(n.toFixed(1)) === 0;
}

async function fetchUser() {
    const token = localStorage.getItem('token');

    if (!token) {
        isLoadingUser.value = false;
        return;
    }

    // Show the loading indicator only when the request takes longer than 300ms.
    loadingTimer = setTimeout(() => {
        showLoadingState.value = true;
    }, 300);

    // Update the loading message if the request takes longer than 1.5 seconds.
    slowLoadingTimer = setTimeout(() => {
        isTakingLong.value = true;
    }, 1500);

    try {
        const res = await axios.get('https://www.visitcamsur.com/api/user', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        user.value = res.data;
    } catch (err) {
        console.error('Invalid token or expired', err);
    } finally {
        isLoadingUser.value = false;

        clearTimeout(loadingTimer);
        clearTimeout(slowLoadingTimer);

        showLoadingState.value = false;
        isTakingLong.value = false;
    }
}

onMounted(() => {
    fetchUser();
    fetchPackages();
});

onUnmounted(() => {
    clearTimeout(loadingTimer);
    clearTimeout(slowLoadingTimer);
});
</script>



<template>
    <div
        class="relative flex min-h-screen flex-col bg-gradient-to-b from-[var(--color-skyblue)] via-[var(--color-skyblue-light)] to-transparent"
        style="background: linear-gradient(to bottom, var(--color-skyblue) 0%, var(--color-skyblue-light) 30%, transparent 60%)"
    >
        <!-- Background -->
        <div
            class="pointer-events-none absolute top-0 left-0 h-96 w-full sm:max-w-fit bg-cover bg-center bg-no-repeat opacity-30"
            style="background-image: url('/images/bgg.png')"
        ></div>

        <AppHeader :user="user" :isLoading="isLoadingUser" />

        <div
            class="container relative z-10 mx-auto my-16 flex min-h-screen w-full flex-col items-center text-gray-900"
        >
            <div class="w-full">
                <Transition name="fade" mode="out-in">
                    <!-- Loading State -->
                    <div
                        v-if="isLoadingUser"
                        key="loading"
                        class="flex min-h-[500px] flex-col items-center justify-center px-6"
                    >
                        <div
                            v-if="showLoadingState"
                            class="flex flex-col items-center text-center"
                        >
                            <div
                                class="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-md"
                            >
                                <svg
                                    class="h-10 w-10 animate-spin text-[#2eb9f2]"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                >
                                    <circle
                                        class="opacity-20"
                                        cx="12"
                                        cy="12"
                                        r="10"
                                        stroke="currentColor"
                                        stroke-width="3"
                                    />
                                    <path
                                        class="opacity-90"
                                        fill="currentColor"
                                        d="M12 2a10 10 0 0 0-10 10h3a7 7 0 0 1 7-7V2z"
                                    />
                                </svg>
                            </div>

                            <h2 class="text-xl font-semibold text-gray-800">
                                Getting your profile ready
                            </h2>

                            <p class="mt-2 text-sm text-gray-500 transition-all duration-300">
                                {{
                                    isTakingLong
                                        ? 'This is taking a little longer than expected. Please wait...'
                                        : 'Loading your account information...'
                                }}
                            </p>

                            <div
                                class="mt-6 h-1.5 w-48 overflow-hidden rounded-full bg-gray-200"
                            >
                                <div
                                    class="h-full w-1/2 animate-pulse rounded-full bg-[#2eb9f2]"
                                ></div>
                            </div>
                        </div>
                    </div>

                    <!-- Profile Content -->
                    <div v-else-if="user" key="profile">
                        <div class="flex w-full max-w-6xl flex-col mx-auto">
                            <!-- User Information -->
                            <div class="flex flex-col gap-6 md:flex-row">
                                <div class="flex items-center gap-6">
                                    <div
                                        class="mb-4 flex h-32 w-32 items-center justify-center rounded-2xl bg-gray-200"
                                    >
                                        <div class="text-4xl font-medium text-[#2eb9f2]">
                                            {{ user.first_name?.charAt(0).toUpperCase() || 'U' }}
                                        </div>
                                    </div>

                                    <div>
                                        <p class="text-3xl">
                                            <strong>
                                                {{ user.first_name + ' ' + user.last_name }}
                                            </strong>
                                        </p>

                                        <p class="text-lg">
                                            {{ user.email }}
                                        </p>

                                        <p class="text-lg">
                                            Joined on:
                                            {{ new Date(user.created_at).toLocaleDateString() }}
                                        </p>
                                    </div>
                                </div>

                                <div class="ml-auto w-full md:w-auto">
                                    <button
                                        class="rounded-lg bg-[#2eb9f2] justify-center px-5 py-3 text-xl text-white transition hover:bg-[#28a9e0] md:px-8 md:py-4"
                                    >
                                        <div class="flex items-center gap-3">
                                            <div>
                                                <svg width="30" height="30" viewBox="0 0 58 59" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M55.7786 20.662L21.1057 54.3994L0 58.9999C0.200443 58.2383 3.01512 39.0638 3.01512 39.0638L39.196 2.26022C39.196 2.26022 46.876 -3.73054 54.2715 3.79224C61.667 11.315 55.7786 20.662 55.7786 20.662ZM9.04538 49.7989L16.583 48.2647L41.2647 24.2994L33.9197 16.8276L10.5538 40.5981C10.5538 40.5981 9.30176 49.3827 9.04538 49.7989ZM49.7501 8.3927C45.7456 4.31915 42.2122 8.3927 42.2122 8.3927L39.1971 11.4611L46.6649 19.057L49.7501 16.0616C49.7501 16.0616 53.7528 12.4662 49.7501 8.3927Z" fill="white"/>
                                                </svg>
                                            </div>

                                            <div class="mt-2 text-white">
                                                Edit Profile
                                            </div>
                                        </div>
                                    </button>
                                </div>
                            </div>

                            <!-- Favorites -->
                            <div>
                                <div
                                    class="mt-3 rounded-2xl bg-white p-6 shadow-md lg:grid lg:grid-cols-3 md:flex md:gap-20"
                                >
                                    <Link
                                        :href="route('profile.liked-packages')"
                                        class="flex flex-col gap-2"
                                    >
                                        <div class="flex items-center gap-4">
                                            <!-- Favorite Packages Icon -->
                                            <svg width="40" height="40" viewBox="0 0 275 227" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M137 34.0895C137 34.0895 117.6 0.0894903 73 0.0894903C28.4 0.0894903 0 35.6545 0 79.0895C0 122.524 43.822 175.412 123 223.089C124.313 223.88 137.549 229.255 152 223.089C152.308 222.958 275.9 150.922 274 78.0895C273.9 74.3255 275.034 2.90449 200 0.0894903C197.02 -0.0225097 164.645 -2.83151 137 34.0895Z" fill="#F9595F"/>
                                            </svg>

                                            <p class="text-2xl">
                                                <strong>0</strong>
                                            </p>
                                        </div>
                                        Favorite Tour Packages
                                    </Link>

                                    <Link
                                        :href="route('profile.favorite-activities')"
                                        class="flex flex-col gap-2"
                                    >
                                        <div class="flex items-center gap-4">
                                            <!-- Favorite Activities Icon -->
                                            <svg width="40" height="40" viewBox="0 0 305 253" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M296.618 117.161L254 157H250L210 135L195 151L219 193C219.395 193.83 219.511 194.765 219.331 195.666C219.15 196.567 218.684 197.386 218 198C215.965 200.035 188.317 233.348 179.611 243.85C178.599 245.756 177.219 247.441 175.55 248.808C173.881 250.176 171.957 251.198 169.889 251.814C167.822 252.431 165.652 252.631 163.507 252.402C161.362 252.173 159.283 251.52 157.393 250.48C155.502 249.441 153.837 248.035 152.495 246.347C151.152 244.658 150.159 242.719 149.572 240.643C148.986 238.566 148.818 236.394 149.078 234.252C149.339 232.111 150.023 230.042 151.09 228.167L151 228L170 197L148 172L63.419 231.993C61.8798 233.738 59.984 235.133 57.8596 236.084C55.7352 237.034 53.4317 237.517 51.1046 237.501C48.7774 237.485 46.4808 236.97 44.3696 235.991C42.2585 235.012 40.382 233.591 38.8669 231.825C37.3517 230.058 36.2331 227.987 35.5866 225.752C34.9401 223.516 34.7807 221.168 35.1192 218.865C35.4577 216.563 36.2862 214.36 37.5487 212.405C38.8113 210.45 40.4786 208.789 42.438 207.533L158 91L145 75H138L124.848 86.508C123.359 88.3381 121.491 89.8227 119.372 90.859C117.253 91.8953 114.933 92.4586 112.575 92.5098C110.217 92.561 107.875 92.099 105.713 91.1556C103.551 90.2123 101.62 88.8102 100.053 87.0465C98.4863 85.2829 97.3218 83.1997 96.64 80.9414C95.9583 78.683 95.7756 76.3035 96.1046 73.9676C96.4336 71.6316 97.2665 69.3951 98.5455 67.4129C99.8246 65.4308 101.519 63.7504 103.512 62.488L149 17C149.406 16.6187 149.943 16.4064 150.5 16.4064C151.057 16.4064 151.594 16.6187 152 17C153.41 18.41 251 109 251 109H258L275.312 93.336C276.766 91.4326 278.623 89.8738 280.749 88.7709C282.875 87.668 285.219 87.0482 287.612 86.9557C290.006 86.8633 292.39 87.3004 294.595 88.236C296.8 89.1716 298.772 90.5825 300.368 92.368C301.965 94.1535 303.148 96.2695 303.832 98.565C304.517 100.86 304.686 103.279 304.327 105.647C303.969 108.015 303.092 110.275 301.76 112.266C300.427 114.256 298.671 115.928 296.618 117.161Z" fill="#2EB9F2"/>
                                            </svg>

                                            <p class="text-2xl">
                                                <strong>0</strong>
                                            </p>
                                        </div>
                                        Favorite Activities
                                    </Link>

                                    <Link
                                        :href="route('profile.liked-destinations')"
                                        class="flex flex-col gap-2"
                                    >
                                        <div class="flex items-center gap-4">
                                            <!-- Liked Destinations Icon -->
                                            <svg width="40" height="40" viewBox="0 0 261 261" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M261 157.4C261 172.625 247.95 181.051 247.95 181.051C250.585 185.198 251.998 190.003 252.028 194.915C252.028 212.739 236.939 219.494 237.347 220.197C239.77 224.731 241.163 229.743 241.425 234.877C239.35 259.344 216.956 260.975 216.956 260.975C216.956 260.975 149.482 261.032 148.444 260.975C100.159 258.336 70.1438 247.11 70.1438 247.11V106.836L70.9594 106.021C116.165 76.2364 127.564 27.2947 128.053 25.2819C134.155 0.384123 151.706 0 152.522 0C179.787 0.110099 176.225 37.0323 176.175 38.3307C175.393 56.4606 172.936 74.4794 168.834 92.1567H229.191C244.79 96.3437 252.028 106.154 252.028 117.439C252.028 128.723 247.95 133.749 247.95 133.749C247.95 133.749 261 142.176 261 157.4ZM0 235.693C0.137841 233.491 0 121.516 0 121.516C0 121.516 0.912684 116.736 4.89375 114.992C6.64245 114.979 53.8312 114.992 53.8312 114.992V243.033H4.89375C4.89375 243.033 0.674522 241.646 0 235.693Z" fill="#2EB9F2"/>
                                            </svg>

                                            <p class="text-2xl">
                                                <strong>0</strong>
                                            </p>
                                        </div>
                                        Liked Destinations
                                    </Link>
                                </div>

                                <!-- Account Info -->
                                <h1 class="mt-6 text-2xl">
                                    <strong>Account Info</strong>
                                </h1>

                                <div class="mt-3 flex flex-col rounded-2xl bg-white p-6 shadow-md">
                                    <Link
                                        :href="route('my-bookings')"
                                        class="mx-3 mb-6 flex items-center gap-4"
                                    >
                                        <svg width="30" height="30" viewBox="0 0 68 68" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <g clip-path="url(#clip0_663_239)">
                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M12.493 9.58301H55.5C56.8132 9.58301 58.1136 9.84163 59.3268 10.3442C60.5401 10.8467 61.6425 11.5833 62.5711 12.5119C63.4997 13.4405 64.2363 14.5429 64.7388 15.7562C65.2413 16.9694 65.5 18.2698 65.5 19.583V55.413C65.5 56.7262 65.2413 58.0266 64.7388 59.2399C64.2363 60.4531 63.4997 61.5554 62.5711 62.484C61.6425 63.4126 60.5401 64.1493 59.3268 64.6519C58.1136 65.1544 56.8132 65.413 55.5 65.413H12.5C9.84784 65.413 7.3043 64.3594 5.42893 62.484C3.55357 60.6086 2.5 58.0651 2.5 55.413V19.583C2.5 16.9321 3.55261 14.3896 5.42646 12.5144C7.30031 10.6392 9.84204 9.58486 12.493 9.58301Z" stroke="black" stroke-width="5"/>
                                                <path d="M15 27H20" stroke="black" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M48 27H53" stroke="black" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M32 27H37" stroke="black" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M15 51H20" stroke="black" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M48 51H53" stroke="black" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M32 51H37" stroke="black" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M15 39H20" stroke="black" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M48 39H53" stroke="black" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M32 39H37" stroke="black" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M19.5 2.5V15.5" stroke="black" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M47.5 2.5V15.5" stroke="black" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
                                            </g>
                                            <defs>
                                                <clipPath id="clip0_663_239">
                                                    <rect width="68" height="67.91" fill="white"/>
                                                </clipPath>
                                            </defs>
                                        </svg>

                                        <p class="font-medium">My Bookings</p>
                                    </Link>

                                    <div class="mx-3 flex items-center gap-4">
                                        <svg width="30" height="30" viewBox="0 0 148 148" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill-rule="evenodd" clip-rule="evenodd" d="M119.43 116.706H96.48L83.11 141.488C82.5897 142.426 81.8184 143.202 80.8822 143.726C79.946 144.251 78.8822 144.504 77.8101 144.458L74.99 147.275H69.4401L67.05 144.882C66.1139 144.811 65.2111 144.503 64.4272 143.986C63.6434 143.469 63.0042 142.761 62.5701 141.929L49.5701 117.04C49.5101 116.931 49.4901 116.816 49.4401 116.706H27.78C20.411 116.704 13.3444 113.775 8.13477 108.563C2.92509 103.352 -0.00106074 96.2839 2.88446e-07 88.9149V27.7749C2.88446e-07 12.4269 13.1001 -0.0151367 28.4401 -0.0151367H118.77C134.11 -0.0151367 147.2 12.4269 147.2 27.7749V88.9129C147.202 92.5613 146.485 96.1744 145.091 99.5458C143.696 102.917 141.651 105.981 139.072 108.562C136.493 111.143 133.431 113.19 130.061 114.588C126.691 115.985 123.078 116.705 119.43 116.706ZM136.09 24.9979C136.092 23.1736 135.734 21.3669 135.038 19.6809C134.341 17.9949 133.319 16.4626 132.03 15.1718C130.741 13.8809 129.211 12.8567 127.526 12.1577C125.841 11.4587 124.034 11.0985 122.21 11.0979H25C23.1752 11.0983 21.3684 11.4581 19.6827 12.1569C17.9971 12.8557 16.4655 13.8798 15.1757 15.1706C13.8858 16.4613 12.8629 17.9936 12.1653 19.6798C11.4677 21.366 11.1091 23.1731 11.11 24.9979V91.6979C11.1091 93.5227 11.4677 95.3298 12.1653 97.0159C12.8629 98.7021 13.8858 100.234 15.1757 101.525C16.4655 102.816 17.9971 103.84 19.6827 104.539C21.3684 105.238 23.1752 105.597 25 105.598H56.9401L62.49 116.714H61.9301L72.09 136.167H73L83.5 116.714H83.3201L85.05 113.835L86.37 111.387C86.5973 110.987 86.869 110.614 87.1801 110.276L89.99 105.598H122.21C124.034 105.597 125.841 105.237 127.526 104.538C129.211 103.839 130.741 102.815 132.03 101.524C133.319 100.233 134.341 98.7009 135.038 97.0149C135.734 95.3289 136.092 93.5221 136.09 91.6979V24.9979ZM71.79 21.1449C71.9516 20.8013 72.2076 20.5107 72.5281 20.3073C72.8486 20.1038 73.2203 19.9957 73.6 19.9957C73.9796 19.9957 74.3515 20.1038 74.672 20.3073C74.9925 20.5107 75.2485 20.8013 75.41 21.1449L86.14 43.9719L111.16 47.1179C111.537 47.1651 111.893 47.3186 112.185 47.5604C112.478 47.8023 112.696 48.1225 112.813 48.4837C112.931 48.8448 112.943 49.232 112.849 49.5998C112.754 49.9677 112.557 50.301 112.28 50.5609L93.88 67.8149L98.62 92.5859C98.6915 92.959 98.6553 93.3448 98.5156 93.698C98.3759 94.0513 98.1384 94.3575 97.8311 94.5807C97.5237 94.804 97.1591 94.9351 96.7799 94.9587C96.4007 94.9822 96.0227 94.8973 95.6901 94.7139L73.6 82.5499L51.51 94.7139C51.1773 94.8973 50.7992 94.9822 50.4202 94.9587C50.041 94.9351 49.6763 94.804 49.3689 94.5807C49.0615 94.3575 48.8242 94.0513 48.6844 93.698C48.5447 93.3448 48.5085 92.959 48.5801 92.5859L53.3201 67.8149L34.9301 50.5609C34.6531 50.301 34.4558 49.9677 34.3613 49.5998C34.2669 49.232 34.2791 48.8448 34.3966 48.4837C34.5141 48.1225 34.732 47.8023 35.0248 47.5604C35.3176 47.8023 35.6732 47.1651 36.05 47.1179L61.0701 43.9719L71.79 21.1449Z" fill="black"/>
                                        </svg>

                                        <p class="font-medium">Reviews</p>
                                    </div>
                                </div>

                                <!-- Support -->
                                <h1 class="mt-6 text-2xl">
                                    <strong>Support</strong>
                                </h1>

                                <div class="mt-3 flex flex-col rounded-2xl bg-white p-6 shadow-md">
                                    <div class="mx-3 mb-6 flex items-center gap-4">
                                        <svg width="30" height="30" viewBox="0 0 147 147" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill-rule="evenodd" clip-rule="evenodd" d="M73.1416 146.308C61.3678 146.312 49.769 143.457 39.3416 137.99L12.4106 146.04C11.4454 146.326 10.4205 146.343 9.44654 146.089C8.47252 145.835 7.58633 145.32 6.88356 144.599C5.97748 144.682 5.06469 144.547 4.22106 144.207C3.37742 143.866 2.62729 143.329 2.03299 142.64C1.43869 141.951 1.01739 141.13 0.80408 140.245C0.590774 139.361 0.591628 138.438 0.806567 137.554L8.61158 107.589C1.08036 93.4731 -1.61546 77.2774 0.937122 61.4829C3.48971 45.6885 11.1499 31.1664 22.7443 20.1413C34.3386 9.11629 49.2276 2.19628 65.1305 0.441445C81.0333 -1.31339 97.073 2.19371 110.792 10.4255C124.511 18.6573 135.154 31.1597 141.089 46.0176C147.024 60.8755 147.924 77.2694 143.652 92.6878C139.38 108.106 130.171 121.699 117.435 131.384C104.7 141.068 89.141 146.311 73.1416 146.308ZM73.1416 10.8701C62.1992 10.8632 51.4489 13.7453 41.9774 19.2251C32.506 24.7049 24.6491 32.5881 19.2011 42.0779C13.7531 51.5677 10.9071 62.3276 10.9507 73.2699C10.9943 84.2122 13.9261 94.9491 19.4496 104.395L13.4276 130.502L14.1276 131.202L13.3596 134.151L27.1766 130.02C27.0626 129.928 26.9616 129.82 26.8486 129.728L39.6306 125.464C47.7684 130.671 57.0071 133.91 66.6144 134.926C76.2218 135.941 85.9336 134.705 94.9801 131.314C104.027 127.924 112.159 122.473 118.733 115.394C125.306 108.314 130.14 99.8007 132.852 90.5282C135.564 81.2557 136.078 71.479 134.354 61.9732C132.631 52.4673 128.717 43.4936 122.922 35.7633C117.128 28.0331 109.612 21.7589 100.972 17.438C92.3309 13.1172 82.8024 10.8684 73.1416 10.8701ZM82.8616 74.9221C80.7401 76.4836 78.8675 78.3575 77.3076 80.4801V83.2491C77.3076 84.7224 76.7223 86.1353 75.6805 87.1771C74.6388 88.2188 73.2258 88.8041 71.7526 88.8041C70.2793 88.8041 68.8663 88.2188 67.8246 87.1771C66.7828 86.1353 66.1976 84.7224 66.1976 83.2491V80.4701C66.1976 80.4701 66.1976 80.4631 66.1976 80.4591C66.1796 75.2681 68.3916 74.2151 74.5286 69.3591C80.6656 64.5031 82.8606 61.0591 82.8606 55.4641C82.8606 49.8691 80.1266 44.4421 74.5286 44.3481C65.5506 44.1971 63.4196 55.4641 63.4196 55.4641C63.4196 55.4641 63.8196 60.7401 57.8646 61.0221C56.4169 60.9418 55.0497 60.3304 54.0247 59.3049C52.9998 58.2794 52.3891 56.9118 52.3096 55.4641C52.3096 41.8811 62.8366 32.9641 74.5286 33.2321C87.6226 33.5261 93.9706 43.2741 93.9706 55.4641C93.9715 65.3861 86.7036 71.9661 82.8616 74.9221ZM73.2356 99.8431C74.6278 99.8421 75.989 100.254 77.147 101.027C78.3051 101.8 79.2079 102.898 79.7414 104.184C80.2748 105.47 80.4149 106.886 80.144 108.251C79.873 109.617 79.203 110.871 78.219 111.856C77.2349 112.841 75.9808 113.512 74.6154 113.784C73.2501 114.055 71.8347 113.916 70.5484 113.384C69.2621 112.851 68.1626 111.949 67.389 110.792C66.6155 109.634 66.2026 108.273 66.2026 106.881C66.202 105.015 66.9427 103.226 68.2616 101.906C69.5805 100.586 71.3697 99.8439 73.2356 99.8431Z" fill="black"/>
                                        </svg>

                                        <Link :href="route('help')" class="font-medium">
                                            Help Center
                                        </Link>
                                    </div>

                                    <div class="mx-3 mb-6 flex items-center gap-4">
                                        <svg width="30" height="30" viewBox="0 0 146 154" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill-rule="evenodd" clip-rule="evenodd" d="M143.659 70.909C140.987 72.418 137.712 72.209 135.891 69.734C135.891 69.734 138.191 51.453 123.519 31.434C106.43 8.11798 92.5629 10.934 92.5629 10.934C92.1297 10.3465 91.8165 9.67949 91.6411 8.97097C91.4657 8.26245 91.4316 7.52632 91.5407 6.80462C91.6498 6.08292 91.9 5.38977 92.277 4.76476C92.654 4.13976 93.1504 3.59514 93.7378 3.16198C100.438 -1.76902 114.895 -0.720024 134.628 25.877C152.529 49.999 142.951 71.309 143.659 70.909ZM112.409 42.547C122.456 54.989 120.742 64.779 120.742 64.779C119.716 68.84 119.052 70.279 117.533 71.879C115.426 74.109 111.619 73.314 109.741 70.887C109.741 70.887 110.822 59.596 104.077 50.88C97.2199 42.018 82.5359 35.729 82.5359 35.729C81.6333 34.5631 81.2306 33.0865 81.4164 31.6238C81.6023 30.1611 82.3614 28.8321 83.5268 27.929C85.9528 26.05 91.0899 26.218 92.9679 28.645C92.9679 28.651 105 33.371 112.409 42.547ZM89.0658 90.438C92.8508 88.368 106.266 82.409 114.961 93.196L126.908 110.769C131.349 120.647 129.016 128.369 122.794 133.931L106.375 147.415C101.86 151.38 97.3968 154.147 90.1908 153.706C77.1278 152.906 44.7538 134.025 26.3108 103.683C23.8018 99.554 -14.7891 48.588 6.24086 21.166C6.58086 20.456 7.06997 19.8277 7.67485 19.324L24.0929 5.83797C37.5349 -5.20003 47.6708 1.80497 51.0818 7.04397L63.0289 24.617C68.7799 33.779 65.4389 41.402 59.6399 48.101L47.4109 57.966L77.7579 98.448L89.0658 90.438Z" fill="black"/>
                                        </svg>

                                        <Link :href="route('contact')" class="font-medium">
                                            Contact Us
                                        </Link>
                                    </div>

                                    <div class="mx-3 flex items-center gap-4">
                                        <svg width="30" height="30" viewBox="0 0 159 167" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <g clip-path="url(#clip0_663_316)">
                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M142.785 76.8908L138.685 79.2738C138.775 80.6298 138.885 81.9738 138.885 83.3578C138.885 84.2388 138.795 85.0958 138.755 85.9678L142.935 88.3678C145.142 89.6152 147.078 91.2894 148.631 93.2928C150.184 95.2961 151.323 97.5885 151.981 100.036C152.639 102.484 152.803 105.039 152.464 107.551C152.125 110.063 151.289 112.482 150.005 114.668L143.015 126.552C140.379 130.978 136.108 134.191 131.124 135.497C126.141 136.803 120.843 136.096 116.375 133.531L114.305 132.341C112.935 133.365 111.525 134.331 110.075 135.241L109.895 135.35C108.465 136.243 106.995 137.086 105.485 137.86V141.723C105.485 146.882 103.436 151.829 99.7889 155.478C96.1413 159.126 91.1941 161.176 86.0352 161.177H72.1552C69.6013 161.176 67.0725 160.672 64.7133 159.694C62.3541 158.716 60.2108 157.283 58.4056 155.477C56.6003 153.67 55.1687 151.526 54.1923 149.166C53.2159 146.806 52.7139 144.277 52.7151 141.723V139.199C49.6396 137.83 46.6828 136.208 43.8752 134.351L41.9052 135.496C39.6967 136.778 37.257 137.613 34.7257 137.953C32.1945 138.292 29.6212 138.13 27.1528 137.474C24.6843 136.819 22.3693 135.683 20.3399 134.133C18.3105 132.582 16.6064 130.647 15.3251 128.438L8.35515 116.421C5.76732 111.959 5.05622 106.653 6.37809 101.667C7.69997 96.6813 10.9468 92.4243 15.4052 89.8308L16.8151 89.0148C16.6451 87.1518 16.5252 85.2718 16.5252 83.3638C16.5252 81.5948 16.6352 79.8527 16.7952 78.1237C16.8352 77.5947 16.8751 77.0638 16.9351 76.5378L15.2552 75.5788C13.0492 74.3313 11.1135 72.6574 9.56096 70.6544C8.00838 68.6515 6.86997 66.3596 6.21196 63.9123C5.55394 61.465 5.38954 58.9112 5.72831 56.3997C6.06708 53.8882 6.90218 51.4693 8.1851 49.2838L15.1752 37.3998C17.8113 32.9731 22.082 29.7603 27.066 28.4546C32.0499 27.149 37.3472 27.8551 41.8151 30.4208L44.5252 31.9778C47.1378 30.2882 49.8757 28.8008 52.7151 27.5288V25.0038C52.7141 22.45 53.2161 19.921 54.1925 17.5612C55.169 15.2014 56.6007 13.0571 58.4059 11.2507C60.2111 9.44425 62.3544 8.01114 64.7135 7.03314C67.0727 6.05515 69.6014 5.55144 72.1552 5.55078H86.0352C91.1939 5.55158 96.1411 7.60142 99.7886 11.2495C103.436 14.8975 105.485 19.845 105.485 25.0038V28.8668C106.595 29.4358 107.675 30.0438 108.745 30.6778C109.115 30.8918 109.475 31.1148 109.835 31.3358C110.835 31.9578 111.835 32.5848 112.795 33.2628L116.295 31.2318C118.503 29.9496 120.942 29.115 123.472 28.7758C126.003 28.4365 128.575 28.5992 131.043 29.2545C133.51 29.9099 135.824 31.0451 137.853 32.5953C139.881 34.1454 141.585 36.0801 142.865 38.2888L149.835 50.3068C152.421 54.768 153.131 60.073 151.809 65.0571C150.487 70.0413 147.242 74.2973 142.785 76.8908Z" stroke="#202020" stroke-width="11.109"/>
                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M76.315 111.125C70.8205 111.127 65.4489 109.499 60.8795 106.448C56.3101 103.396 52.7482 99.0585 50.6443 93.9827C48.5403 88.9069 47.9889 83.3212 49.0598 77.932C50.1306 72.5428 52.7755 67.5922 56.6601 63.7064C60.5447 59.8205 65.4945 57.1739 70.8834 56.1013C76.2722 55.0287 81.8581 55.5783 86.9345 57.6806C92.011 59.7829 96.35 63.3434 99.4028 67.9118C102.456 72.4802 104.085 77.8514 104.085 83.3459C104.086 86.9935 103.369 90.6056 101.974 93.9758C100.579 97.3461 98.5334 100.408 95.9546 102.988C93.3758 105.568 90.3141 107.614 86.9443 109.01C83.5745 110.406 79.9626 111.125 76.315 111.125ZM76.315 66.1249C72.9085 66.1243 69.5784 67.1339 66.7457 69.026C63.913 70.9182 61.705 73.6078 60.401 76.7549C59.0969 79.9019 58.7554 83.365 59.4196 86.7061C60.0839 90.0472 61.724 93.1164 64.1325 95.5254C66.5411 97.9343 69.6099 99.575 72.9509 100.24C76.2919 100.905 79.755 100.564 82.9023 99.2602C86.0496 97.9567 88.7397 95.7492 90.6323 92.9168C92.5249 90.0844 93.5351 86.7545 93.5351 83.3479C93.5351 78.7809 91.7208 74.4009 88.4914 71.1715C85.262 67.9421 80.8821 66.1279 76.315 66.1279V66.1249Z" fill="#202020"/>
                                            </g>
                                            <defs>
                                                <clipPath id="clip0_663_316">
                                                    <rect width="158.169" height="166.734" fill="white"/>
                                                </clipPath>
                                            </defs>
                                        </svg>

                                        <p class="font-medium">Settings</p>
                                    </div>
                                </div>

                                <!-- Recommended Packages -->
                                <h1 class="mt-6 text-2xl">
                                    <strong>Your Next Adventure</strong>
                                </h1>

                                <div class="mt-4 flex justify-between space-x-4 overflow-x-auto scrollbar-hide">
                                    <!-- Package Loading -->
                                    <div
                                        v-if="loadingPackages"
                                        class="flex w-full gap-4"
                                    >
                                        <div
                                            v-for="n in 3"
                                            :key="n"
                                            class="h-64 w-[300px] flex-shrink-0 animate-pulse rounded-xl bg-white/70 p-3"
                                        >
                                            <div class="h-36 rounded-lg bg-gray-200"></div>
                                            <div class="mt-4 h-4 w-3/4 rounded bg-gray-200"></div>
                                            <div class="mt-3 h-3 w-1/2 rounded bg-gray-200"></div>
                                        </div>
                                    </div>

                                    <!-- Package Cards -->
                                    <template v-else-if="packages.length">
                                        <Link
                                            v-for="item in packages"
                                            :key="item.id"
                                            :href="route('packages.show', item.id)"
                                            class="w-[300px] flex-shrink-0 p-2"
                                        >
                                            <Card class="flex h-full w-full flex-col">
                                                <div class="h-45 w-full overflow-hidden rounded-t-xl bg-gray-500">
                                                    <img
                                                        :src="item.featured_image?.url || '/images/logo_blue.png'"
                                                        :alt="item.title"
                                                        class="h-full w-full rounded-t-xl object-cover transition-transform duration-[4500ms] ease-in-out hover:scale-110"
                                                        @error="(event) => {
                                                            const target = event.target as HTMLImageElement;
                                                            if (target) target.src = '/images/logo_blue.png';
                                                        }"
                                                    />
                                                </div>

                                                <div class="flex flex-1 flex-col py-2">
                                                    <div class="mx-3 flex-1 text-md">
                                                        <strong>{{ item.title }}</strong>
                                                    </div>

                                                    <div class="mx-3 flex items-center gap-2">
                                                        <span
                                                            :class="[
                                                                'flex items-center gap-0.5',
                                                                isZeroRating(item.rating) ? 'text-black' : 'text-yellow-500'
                                                            ]"
                                                        >
                                                            <svg width="20" height="30" viewBox="0 0 46 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M20.2424 1.72417C20.488 1.20172 20.8773 0.759966 21.3647 0.450538C21.852 0.141111 22.4175 -0.0231934 22.9948 -0.0231934C23.5722 -0.0231934 24.1376 0.141111 24.625 0.450538C25.1124 0.759966 25.5016 1.20172 25.7472 1.72417L31.0209 12.9488L43.3275 14.4953C43.9005 14.5672 44.4411 14.8008 44.8862 15.1687C45.3312 15.5366 45.6623 16.0235 45.8408 16.5726C46.0192 17.1217 46.0377 17.7103 45.8939 18.2695C45.7502 18.8287 45.4503 19.3354 45.0292 19.7305L35.9828 28.2151L38.3139 40.3962C38.4225 40.9633 38.3674 41.5496 38.155 42.0865C37.9426 42.6235 37.5817 43.0889 37.1145 43.4282C36.6473 43.7676 36.0931 43.967 35.5168 44.0031C34.9405 44.0392 34.3658 43.9104 33.86 43.6319L22.9948 37.6501L12.1297 43.6319C11.6238 43.9104 11.0492 44.0392 10.4729 44.0031C9.89652 43.967 9.34234 43.7676 8.87516 43.4282C8.40798 43.0889 8.04704 42.6235 7.83463 42.0865C7.62222 41.5496 7.56716 40.963 7.67573 40.3962L10.0068 28.2151L0.960467 19.7305C0.539352 19.3354 0.239435 18.8287 0.0957214 18.2695C-0.0479921 17.7103 -0.0295721 17.1217 0.148904 16.5726C0.32738 16.0235 0.65845 15.5366 1.10349 15.1687C1.54854 14.8008 2.0892 14.5672 2.66212 14.4953L14.9688 12.9488L20.2424 1.72417Z" fill="#FFD800"/>
                                                            </svg>

                                                            <p class="ml-2 text-gray-500">
                                                                {{ item.total_reviews > 0 ? Number(item.rating || 0).toFixed(1) : '0.0' }}
                                                            </p>
                                                        </span>

                                                        <span class="text-gray-400">|</span>

                                                        <span class="text-gray-500">
                                                            {{ item.total_bookings || 0 }} Booked
                                                        </span>
                                                    </div>

                                                    <div class="flex items-center gap-1 px-3">
                                                        From
                                                        <p class="font-bold">
                                                            ₱{{
                                                                item.pricing_tiers?.length
                                                                    ? Math.min(...item.pricing_tiers.map(tier => Number(tier.price) || 0)).toLocaleString()
                                                                    : 'N/A'
                                                            }}
                                                        </p>
                                                    </div>
                                                </div>
                                            </Card>
                                        </Link>
                                    </template>

                                    <!-- Empty / Error State -->
                                    <div
                                        v-else
                                        class="w-full rounded-xl bg-white p-8 text-center shadow-sm"
                                    >
                                        <p class="font-medium text-gray-700">
                                            {{ packagesError || 'No tour packages available at the moment.' }}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Profile Error State -->
                    <div
                        v-else
                        key="error"
                        class="flex min-h-[500px] flex-col items-center justify-center px-6 text-center"
                    >
                        <div
                            class="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-md"
                        >
                            <svg
                                class="h-10 w-10 text-gray-400"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                stroke-width="1.5"
                            >
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    d="M12 9v3.75m9.303 3.376c.866 1.5-.217 3.374-1.949 3.374H4.646c-1.732 0-2.815-1.874-1.949-3.374L10.051 3.75c.866-1.5 3.032-1.5 3.898 0l7.354 12.376ZM12 16.5h.008v.008H12V16.5Z"
                                />
                            </svg>
                        </div>

                        <h2 class="text-xl font-semibold text-gray-800">
                            Unable to load your profile
                        </h2>

                        <p class="mt-2 text-sm text-gray-500">
                            Please log in again to access your profile.
                        </p>
                    </div>
                </Transition>
            </div>
        </div>

        <AppFooter />
    </div>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>
