<script setup lang="ts">
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import LanguageSelector from '@/components/LanguageSelector.vue';
import { useCart } from '@/composables/useCart';
import { Link, usePage } from '@inertiajs/vue3';
import axios from 'axios';
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';

const page = usePage();

const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;
const searchQuery = ref('');
const isMobileMenuOpen = ref(false);
const suggestions = ref<{ title: string; id: string }[]>([]);
const homeButtonIdentifier = ref(false);
// Cart functionality
const { getCartItemCount, getCartItems, getCartTotal, removeFromCart } = useCart();
const cartItemCount = getCartItemCount;
const cartItems = getCartItems;
const cartTotal = getCartTotal;
const showCartPreview = ref(false);
const scrolled = ref(false);
const isScrolled = computed(() => scrolled.value || page.component === 'FAQS');

// Track selected suggestion index for keyboard navigation
const selectedSuggestionIndex = ref(-1);

// TODO: could redirect to a new search page
function handleSearch() {
    if (!searchQuery.value.trim()) return;

    // If a suggestion is selected, go to its page
    if (suggestions.value.length && selectedSuggestionIndex.value >= 0) {
        const selected = suggestions.value[selectedSuggestionIndex.value];
        if (selected) {
            window.location.href = route('packages.show', selected.id);
            return;
        }
    }

    // Check current component/page
    switch (page.component) {
        case 'Home':
            // Home page search logic
            // e.g., emit event to parent or call API for packages
            homeButtonIdentifier.value = true;
            alert('Searching in Home: ' + searchQuery.value);
            break;
        case 'Destinations':
            // Destinations page search logic
            alert('Searching in Destinations: ' + searchQuery.value);
            break;
        case 'Articles':
            // Articles page search logic
            alert('Searching in Articles: ' + searchQuery.value);
            break;
        default:
            alert('Searching in Other: ' + searchQuery.value);
            break;
    }
}

// Keyboard navigation for suggestions
function handleSearchKeydown(e: KeyboardEvent) {
    if (!suggestions.value.length) return;

    if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedSuggestionIndex.value = (selectedSuggestionIndex.value + 1) % suggestions.value.length;
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedSuggestionIndex.value = (selectedSuggestionIndex.value - 1 + suggestions.value.length) % suggestions.value.length;
    } else if (e.key === 'Enter') {
        if (selectedSuggestionIndex.value >= 0 && suggestions.value[selectedSuggestionIndex.value]) {
            handleSearch();
        }
    } else if (e.key === 'Escape') {
        selectedSuggestionIndex.value = -1;
    }
}

// Reset selected index when suggestions change or searchQuery changes
watch([suggestions, searchQuery], () => {
    selectedSuggestionIndex.value = suggestions.value.length ? 0 : -1;
});

// Watch searchQuery and update suggestions (UI only, placeholder logic)
watch(searchQuery, async (val) => {
    let items = [];

    // fetch from api all objects to query
    try {
        const res = await fetch(`${API_BASE}/tour-packages`, {
            headers: {
                Accept: 'application/json',
            },
        });
        if (!res.ok) throw new Error('Failed to fetch tour packages');
        const data = await res.json();
        items = Array.isArray(data.data) ? data.data : data;
    } catch (error) {
        console.error('Error fetching tour packages:', error);
    }

    //filter by the search parameter
    const keywords = val.toLowerCase().split(' ').filter(Boolean);

    let packageSuggestions: { title: string; id: string }[] = [];
    if (Array.isArray(items) && keywords.length > 0) {
        packageSuggestions = items
            .filter((pkg) => {
                const haystack =
                    (pkg.title?.toLowerCase() || '') + ' ' + (pkg.description?.toLowerCase() || '') + ' ' + (pkg.activity?.toLowerCase() || '');
                return keywords.every((kw) => haystack.includes(kw));
            })
            .map((pkg) => ({ title: pkg.title, id: pkg.id }));
    }

    suggestions.value = packageSuggestions;
});

const props = defineProps<{
    user: any;
    packages?: any[];
    isLoading?: boolean;
}>();

// console.log(props.user);

const logout = async () => {
    try {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        delete axios.defaults.headers.common['Authorization'];

        console.log('Deleted token and user');
        console.log(localStorage.getItem('token'));
        console.log(localStorage.getItem('user'));
        console.log(axios.defaults.headers.common['Authorization']);
    } catch {
        console.log('Logout failed');
    }
    // window.location.href = '/login'; // OLD: redirecting to login
    window.location.href = '/'; // NEW: redirecting to home
};

function toggleMobileMenu() {
    isMobileMenuOpen.value = !isMobileMenuOpen.value;
}

// Handle mouse leave with delay to allow moving to popup
let mouseLeaveTimeout: ReturnType<typeof setTimeout> | null = null;

function handleMouseLeave() {
    // Clear any existing timeout
    if (mouseLeaveTimeout) {
        clearTimeout(mouseLeaveTimeout);
    }

    // Add a small delay to allow mouse to move to popup
    mouseLeaveTimeout = setTimeout(() => {
        showCartPreview.value = false;
    }, 150);
}

function handleMouseEnter() {
    // Clear any pending hide timeout when mouse enters
    if (mouseLeaveTimeout) {
        clearTimeout(mouseLeaveTimeout);
        mouseLeaveTimeout = null;
    }
    showCartPreview.value = true;
}

// Remove item from cart
function removeCartItem(itemId: string, date?: string, cartItemId?: string) {
    removeFromCart(itemId, date, cartItemId);
}

// Handle scroll for header transparency
function handleScroll() {
    scrolled.value = window.scrollY > 50;
}

onMounted(() => {
    window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
});
</script>

<template>
    <header
        class="sticky top-0 z-30 transition-all duration-300"
        :style="{ backgroundColor: isScrolled ? 'rgba(255, 255, 255, 1)' : 'rgba(255, 255, 255, 0)' }"
        :class="isScrolled ? 'shadow-sm' : ''"
    >
        <div class="container mx-auto flex max-w-6xl items-center px-2 py-4">
            <!-- Mobile Menu Button -->
            <button @click="toggleMobileMenu" :aria-label="isMobileMenuOpen ? $t('nav.closeMenu') : $t('nav.openMenu')" :aria-expanded="isMobileMenuOpen" class="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-gray-100 lg:hidden mr-3">
                <svg class="h-6 w-6 text-black" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path v-if="!isMobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                    <path v-else stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
            <!-- Logo + Search -->
            <div class="flex items-center gap-4">
                <a href="https://visitcamsur.com" class="flex-shrink-0 hidden md:block">
                    <img
                        :src="isScrolled ? '/images/logo_blue.png' : '/images/logo_white.png'"
                        alt="Visit CamSur Logo"
                        class="relative z-10 h-10 w-auto sm:h-10 md:h-18 lg:h-14 cursor-pointer transition-all duration-300"
                    />
                </a>

                <!-- Search -->
                <div class="relative -ml-2 md:ml-4 flex items-center">
                    <!-- Search Input (desktop only) -->
                    <!-- <div class="relative hidden w-60 lg:block md:flex">
                        <input
                            v-model="searchQuery"
                            @keyup.enter="handleSearch"
                            @keydown="handleSearchKeydown"
                            type="text"
                            placeholder="Nalalata Falls?"
                            class="w-full rounded-full border border-gray-200 bg-gray-100 py-1.5 pr-4 pl-10 text-sm text-black placeholder-gray-400 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                        />
                        <button @click="handleSearch" class="absolute top-1/2 left-3 flex h-6 w-6 -translate-y-1/2 items-center justify-center">
                            <svg class="h-4 w-4 text-black" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
                                />
                            </svg>
                        </button>
                    </div> -->

                    <!-- Search Icon (mobile / tablet) -->
                    <!-- <div class="relative flex w-44 sm:w-52 md:hidden rounded-full border-gray-200 bg-gray-100">
                        <button @click="handleSearch" class="absolute top-1/2 left-3 flex h-6 w-6 -translate-y-1/2 items-center justify-center">
                            <svg class="h-4 w-4 text-black" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
                                />
                            </svg>
                        </button>
                        <input
                            v-model="searchQuery"
                            @keyup.enter="handleSearch"
                            @keydown="handleSearchKeydown"
                            type="text"
                            placeholder="Nalalata Falls?"
                            class="w-full rounded-full border py-1.5 pr-4 pl-10 text-sm text-black placeholder-gray-400 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                        />
                    </div> -->
                    <!-- Suggestions Dropdown -->
                    <!-- <div
                        v-if="suggestions.length && searchQuery"
                        class="absolute top-full left-0 z-20 mt-2 hidden w-full rounded-lg border border-gray-200 bg-white shadow-lg lg:block"
                    >
                        <ul>
                            <li v-for="(suggestion, idx) in suggestions" :key="idx" class="px-0 py-0">
                                <Link
                                    :href="route('packages.show', suggestion.id)"
                                    class="block cursor-pointer px-4 py-2 text-sm text-black hover:bg-blue-50"
                                    :class="{ 'bg-blue-100': idx === selectedSuggestionIndex }"
                                    @mouseenter="selectedSuggestionIndex = idx"
                                    @mouseleave="selectedSuggestionIndex = -1"
                                >
                                    {{ suggestion.title }}
                                </Link>
                            </li>
                        </ul>
                    </div> -->
                </div>
            </div>

            <!-- Navigation + Cart (pushed to right) -->
            <nav class="flex w-full items-center justify-center gap-6 text-white">
                <!-- Menu Links -->
                <div class="hidden items-center gap-6 lg:flex">
                    <Link v-if="!route().current('home')" :href="route('home')" class="lg:text-md text-sm hover:text-slate-700 xl:text-base" :style="{ color: isScrolled ? '#000000' : '#FFFFFF' }">{{ $t('nav.home') }}</Link>
                    <Link
                        :href="route('tour-package')"
                        class="lg:text-md text-sm hover:text-slate-700 xl:text-base"
                        :style="{ color: isScrolled ? '#000000' : '#FFFFFF' }"
                    >
                        {{ $t('nav.tourPackages') }}
                    </Link>
                    <Link
                        :href="route('accommodations')"
                        class="lg:text-md text-sm hover:text-slate-700 xl:text-base"
                        :style="{ color: isScrolled ? '#000000' : '#FFFFFF' }"
                    >
                        {{ $t('nav.experiences') }}
                    </Link>
                    <Link
                        :href="route('experiences')"
                        class="lg:text-md text-sm hover:text-slate-700 xl:text-base"
                        :style="{ color: isScrolled ? '#000000' : '#FFFFFF' }"
                    >
                        {{ $t('nav.discoverCamSur') }}
                    </Link>
                </div>

                <!-- Authenticated User -->
                <div v-if="props.user" class="hidden items-center gap-4 lg:flex">
                    <!-- Avatar dropdown -->
                    <DropdownMenu>
                        <DropdownMenuTrigger class="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-blue-100">
                            <span class="text-sm font-medium text-[#2eb9f2]">
                                {{ props.user.first_name?.charAt(0).toUpperCase() || 'U' }}
                            </span>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent class="mt-2 w-56">
                            <div class="px-3 py-2">
                                <div class="text-sm font-medium">{{ props.user.first_name + ' ' + props.user.last_name || $t('common.user') }}</div>
                                <div class="text-xs text-slate-500">{{ props.user.email || 'user@example.com' }}</div>
                            </div>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem as-child>
                                <Link :href="route('home')" class="px-3 py-2 text-sm">{{ $t('nav.home') }}</Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem as-child>
                                <Link :href="route('profile.edit')" class="px-3 py-2 text-sm">{{ $t('account.profile') }}</Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem as-child>
                                <Link :href="route('my-bookings')" class="px-3 py-2 text-sm">{{ $t('account.myBookings') }}</Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem as-child>
                                <button @click="logout" class="w-full px-3 py-2 text-left text-sm text-red-600">{{ $t('account.logout') }}</button>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                <!-- Guest User -->
                <div v-else class="hidden items-center gap-4 lg:flex">
                    <a href="/register" class="hover:text-slate-700" :style="{ color: isScrolled ? '#000000' : '#FFFFFF' }">{{ $t('account.signUp') }}</a>
                    <a href="/login" class="hover:text-slate-700" :style="{ color: isScrolled ? '#000000' : '#FFFFFF' }">{{ $t('account.login') }}</a>
                </div>

                <!-- Language (desktop) -->
                <div class="hidden lg:block">
                    <LanguageSelector :light="!isScrolled" />
                </div>

                <!-- Cart (desktop only, stays in nav) -->
                <div
                    class="relative hidden h-10 w-10 items-center justify-center lg:flex"
                    @mouseenter="handleMouseEnter"
                    @mouseleave="handleMouseLeave"
                >
                    <a :href="route('trip-cart')" class="relative">
                        <svg v-if="!isScrolled" width="24" height="24" viewBox="0 0 145 131" fill="white" xmlns="http://www.w3.org/2000/svg">
                            <path
                                fill-rule="evenodd"
                                clip-rule="evenodd"
                                d="M144.33 30.792L131.842 83.975C131.677 84.6785 131.375 85.3425 130.954 85.9293C130.532 86.5161 129.999 87.0141 129.385 87.3948C128.771 87.7756 128.088 88.0316 127.375 88.1483C126.662 88.265 125.933 88.2401 125.23 88.075C125.115 88.048 125.014 87.996 124.903 87.962C124.768 87.972 124.638 88.003 124.503 88.003H42.503C41.8822 87.9965 41.2671 87.8842 40.684 87.671C39.4187 87.6899 38.1856 87.2719 37.1927 86.4875C36.1997 85.7031 35.5076 84.6003 35.233 83.365L19.131 11H5.5C4.04131 11 2.64237 10.4205 1.61092 9.38908C0.579466 8.35763 0 6.95869 0 5.5C0 4.04131 0.579466 2.64237 1.61092 1.61092C2.64237 0.579466 4.04131 0 5.5 0H22.5C23.9267 0.123663 25.2914 0.639655 26.443 1.49088C27.5946 2.3421 28.4882 3.49535 29.025 4.823L33.292 24H138.5C138.661 24 138.812 24.034 138.969 24.047C139.8 24.0377 140.623 24.2186 141.373 24.5757C142.124 24.9328 142.783 25.4567 143.3 26.1075C143.817 26.7582 144.179 27.5186 144.358 28.3305C144.536 29.1424 144.527 29.9843 144.33 30.792ZM35.739 35L45.084 77H122.184L132.047 35H35.747H35.739ZM49 95C52.5601 95 56.0402 96.0557 59.0003 98.0335C61.9603 100.011 64.2675 102.823 65.6298 106.112C66.9922 109.401 67.3487 113.02 66.6541 116.512C65.9596 120.003 64.2453 123.211 61.7279 125.728C59.2106 128.245 56.0033 129.96 52.5116 130.654C49.02 131.349 45.4008 130.992 42.1117 129.63C38.8226 128.267 36.0114 125.96 34.0336 123C32.0557 120.04 31 116.56 31 113C31 108.226 32.8964 103.648 36.2721 100.272C39.6477 96.8964 44.2261 95 49 95ZM49 120.02C50.3884 120.02 51.7457 119.608 52.9001 118.837C54.0545 118.066 54.9543 116.969 55.4856 115.686C56.017 114.404 56.156 112.992 55.8851 111.63C55.6143 110.269 54.9456 109.018 53.9639 108.036C52.9821 107.054 51.7313 106.386 50.3695 106.115C49.0078 105.844 47.5963 105.983 46.3136 106.514C45.0308 107.046 43.9345 107.945 43.1631 109.1C42.3917 110.254 41.98 111.612 41.98 113C41.98 114.862 42.7196 116.647 44.0361 117.964C45.3526 119.28 47.1382 120.02 49 120.02ZM114 95C117.56 95 121.04 96.0557 124 98.0335C126.96 100.011 129.267 102.823 130.63 106.112C131.992 109.401 132.349 113.02 131.654 116.512C130.96 120.003 129.245 123.211 126.728 125.728C124.211 128.245 121.003 129.96 117.512 130.654C114.02 131.349 110.401 130.992 107.112 129.63C103.823 128.267 101.011 125.96 99.0336 123C97.0557 120.04 96 116.56 96 113C96 108.226 97.8964 103.648 101.272 100.272C104.648 96.8964 109.226 95 114 95ZM114 120.02C115.388 120.02 116.746 119.608 117.9 118.837C119.055 118.066 119.954 116.969 120.486 115.686C121.017 114.404 121.156 112.992 120.885 111.63C120.614 110.269 119.946 109.018 118.964 108.036C117.982 107.054 116.731 106.386 115.37 106.115C114.008 105.844 112.596 105.983 111.314 106.514C110.031 107.046 108.934 107.945 108.163 109.1C107.392 110.254 106.98 111.612 106.98 113C106.98 114.862 107.72 116.647 109.036 117.964C110.353 119.28 112.138 120.02 114 120.02Z"
                                fill="#FFFFFF"
                            />
                        </svg>
                        <svg v-else width="24" height="24" viewBox="0 0 145 131" fill="white" xmlns="http://www.w3.org/2000/svg">
                            <path
                                fill-rule="evenodd"
                                clip-rule="evenodd"
                                d="M144.33 30.792L131.842 83.975C131.677 84.6785 131.375 85.3425 130.954 85.9293C130.532 86.5161 129.999 87.0141 129.385 87.3948C128.771 87.7756 128.088 88.0316 127.375 88.1483C126.662 88.265 125.933 88.2401 125.23 88.075C125.115 88.048 125.014 87.996 124.903 87.962C124.768 87.972 124.638 88.003 124.503 88.003H42.503C41.8822 87.9965 41.2671 87.8842 40.684 87.671C39.4187 87.6899 38.1856 87.2719 37.1927 86.4875C36.1997 85.7031 35.5076 84.6003 35.233 83.365L19.131 11H5.5C4.04131 11 2.64237 10.4205 1.61092 9.38908C0.579466 8.35763 0 6.95869 0 5.5C0 4.04131 0.579466 2.64237 1.61092 1.61092C2.64237 0.579466 4.04131 0 5.5 0H22.5C23.9267 0.123663 25.2914 0.639655 26.443 1.49088C27.5946 2.3421 28.4882 3.49535 29.025 4.823L33.292 24H138.5C138.661 24 138.812 24.034 138.969 24.047C139.8 24.0377 140.623 24.2186 141.373 24.5757C142.124 24.9328 142.783 25.4567 143.3 26.1075C143.817 26.7582 144.179 27.5186 144.358 28.3305C144.536 29.1424 144.527 29.9843 144.33 30.792ZM35.739 35L45.084 77H122.184L132.047 35H35.747H35.739ZM49 95C52.5601 95 56.0402 96.0557 59.0003 98.0335C61.9603 100.011 64.2675 102.823 65.6298 106.112C66.9922 109.401 67.3487 113.02 66.6541 116.512C65.9596 120.003 64.2453 123.211 61.7279 125.728C59.2106 128.245 56.0033 129.96 52.5116 130.654C49.02 131.349 45.4008 130.992 42.1117 129.63C38.8226 128.267 36.0114 125.96 34.0336 123C32.0557 120.04 31 116.56 31 113C31 108.226 32.8964 103.648 36.2721 100.272C39.6477 96.8964 44.2261 95 49 95ZM49 120.02C50.3884 120.02 51.7457 119.608 52.9001 118.837C54.0545 118.066 54.9543 116.969 55.4856 115.686C56.017 114.404 56.156 112.992 55.8851 111.63C55.6143 110.269 54.9456 109.018 53.9639 108.036C52.9821 107.054 51.7313 106.386 50.3695 106.115C49.0078 105.844 47.5963 105.983 46.3136 106.514C45.0308 107.046 43.9345 107.945 43.1631 109.1C42.3917 110.254 41.98 111.612 41.98 113C41.98 114.862 42.7196 116.647 44.0361 117.964C45.3526 119.28 47.1382 120.02 49 120.02ZM114 95C117.56 95 121.04 96.0557 124 98.0335C126.96 100.011 129.267 102.823 130.63 106.112C131.992 109.401 132.349 113.02 131.654 116.512C130.96 120.003 129.245 123.211 126.728 125.728C124.211 128.245 121.003 129.96 117.512 130.654C114.02 131.349 110.401 130.992 107.112 129.63C103.823 128.267 101.011 125.96 99.0336 123C97.0557 120.04 96 116.56 96 113C96 108.226 97.8964 103.648 101.272 100.272C104.648 96.8964 109.226 95 114 95ZM114 120.02C115.388 120.02 116.746 119.608 117.9 118.837C119.055 118.066 119.954 116.969 120.486 115.686C121.017 114.404 121.156 112.992 120.885 111.63C120.614 110.269 119.946 109.018 118.964 108.036C117.982 107.054 116.731 106.386 115.37 106.115C114.008 105.844 112.596 105.983 111.314 106.514C110.031 107.046 108.934 107.945 108.163 109.1C107.392 110.254 106.98 111.612 106.98 113C106.98 114.862 107.72 116.647 109.036 117.964C110.353 119.28 112.138 120.02 114 120.02Z"
                                fill="#000000"
                            />
                        </svg>
                        <span
                            v-if="cartItemCount > 0"
                            class="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-medium text-white"
                        >
                            {{ cartItemCount > 99 ? '99+' : cartItemCount }}
                        </span>
                    </a>

                    <!-- Cart Preview Popup -->
                    <div
                        v-if="showCartPreview"
                        @mouseenter="handleMouseEnter"
                        @mouseleave="handleMouseLeave"
                        class="absolute top-full right-0 z-40 mt-2 w-80 rounded-lg border border-gray-200 bg-white shadow-lg"
                    >
                        <div class="p-4">
                            <div class="mb-3 flex items-center justify-between">
                                <h3 class="text-lg font-semibold text-slate-900">{{ $t('cart.title') }}</h3>
                                <span class="text-sm text-slate-500">{{ $t('cart.itemCount', { count: cartItemCount }) }}</span>
                            </div>

                            <!-- Cart Items -->
                            <div v-if="cartItems.length > 0" class="max-h-64 space-y-3 overflow-y-auto">
                                <div
                                    v-for="item in cartItems"
                                    :key="`${item.id}-${item.date || 'default'}`"
                                    class="flex items-center gap-3 border-b border-gray-100 pb-3 last:border-b-0"
                                >
                                    <img :src="item.image || '/images/placeholder.jpg'" :alt="item.title" class="h-12 w-12 rounded-lg object-cover" />
                                    <div class="min-w-0 flex-1">
                                        <h4 class="truncate text-sm font-medium text-slate-900">{{ item.title }}</h4>
                                        <p v-if="item.date" class="text-xs text-slate-500">{{ item.date }}</p>
                                        <p class="text-sm font-semibold text-blue-600">₱{{ item.price?.toLocaleString() }}</p>
                                    </div>
                                    <button @click="removeCartItem(item.id, item.date, item.cartItemId)" :aria-label="$t('actions.removeFromCart')" class="text-red-500 hover:text-red-700">
                                        <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            <!-- Empty Cart -->
                            <div v-else class="py-8 text-center">
                                <img src="/images/Cart.svg" :alt="$t('cart.emptyAlt')" class="mx-auto h-12 w-12 text-slate-300" />
                                <p class="mt-2 text-sm text-slate-500">{{ $t('cart.empty') }}</p>
                            </div>

                            <!-- Cart Footer -->
                            <div v-if="cartItems.length > 0" class="mt-4 border-t border-gray-200 pt-4">
                                <div class="mb-3 flex items-center justify-between">
                                    <span class="text-lg font-semibold text-slate-900">{{ $t('common.total') }}</span>
                                    <span class="text-lg font-bold text-blue-600">₱{{ cartTotal.toLocaleString() }}</span>
                                </div>
                                <a
                                    :href="route('trip-cart')"
                                    class="block w-full rounded-lg bg-blue-600 px-4 py-2 text-center text-sm font-medium text-white transition-colors hover:bg-blue-700"
                                >
                                    {{ $t('actions.viewCart') }}
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
            <div class="flex items-center gap-2 md:gap-3 ml-auto">
                <!-- Cart (tablet only, left of BOOK NOW) -->
                <div
                    class="relative flex h-10 w-10 items-center justify-center md:flex lg:hidden"
                    @mouseenter="handleMouseEnter"
                    @mouseleave="handleMouseLeave"
                >
                    <a :href="route('trip-cart')" class="relative">
                        <svg v-if="!isScrolled" width="24" height="24" viewBox="0 0 145 131" fill="white" xmlns="http://www.w3.org/2000/svg">
                            <path
                                fill-rule="evenodd"
                                clip-rule="evenodd"
                                d="M144.33 30.792L131.842 83.975C131.677 84.6785 131.375 85.3425 130.954 85.9293C130.532 86.5161 129.999 87.0141 129.385 87.3948C128.771 87.7756 128.088 88.0316 127.375 88.1483C126.662 88.265 125.933 88.2401 125.23 88.075C125.115 88.048 125.014 87.996 124.903 87.962C124.768 87.972 124.638 88.003 124.503 88.003H42.503C41.8822 87.9965 41.2671 87.8842 40.684 87.671C39.4187 87.6899 38.1856 87.2719 37.1927 86.4875C36.1997 85.7031 35.5076 84.6003 35.233 83.365L19.131 11H5.5C4.04131 11 2.64237 10.4205 1.61092 9.38908C0.579466 8.35763 0 6.95869 0 5.5C0 4.04131 0.579466 2.64237 1.61092 1.61092C2.64237 0.579466 4.04131 0 5.5 0H22.5C23.9267 0.123663 25.2914 0.639655 26.443 1.49088C27.5946 2.3421 28.4882 3.49535 29.025 4.823L33.292 24H138.5C138.661 24 138.812 24.034 138.969 24.047C139.8 24.0377 140.623 24.2186 141.373 24.5757C142.124 24.9328 142.783 25.4567 143.3 26.1075C143.817 26.7582 144.179 27.5186 144.358 28.3305C144.536 29.1424 144.527 29.9843 144.33 30.792ZM35.739 35L45.084 77H122.184L132.047 35H35.747H35.739ZM49 95C52.5601 95 56.0402 96.0557 59.0003 98.0335C61.9603 100.011 64.2675 102.823 65.6298 106.112C66.9922 109.401 67.3487 113.02 66.6541 116.512C65.9596 120.003 64.2453 123.211 61.7279 125.728C59.2106 128.245 56.0033 129.96 52.5116 130.654C49.02 131.349 45.4008 130.992 42.1117 129.63C38.8226 128.267 36.0114 125.96 34.0336 123C32.0557 120.04 31 116.56 31 113C31 108.226 32.8964 103.648 36.2721 100.272C39.6477 96.8964 44.2261 95 49 95ZM49 120.02C50.3884 120.02 51.7457 119.608 52.9001 118.837C54.0545 118.066 54.9543 116.969 55.4856 115.686C56.017 114.404 56.156 112.992 55.8851 111.63C55.6143 110.269 54.9456 109.018 53.9639 108.036C52.9821 107.054 51.7313 106.386 50.3695 106.115C49.0078 105.844 47.5963 105.983 46.3136 106.514C45.0308 107.046 43.9345 107.945 43.1631 109.1C42.3917 110.254 41.98 111.612 41.98 113C41.98 114.862 42.7196 116.647 44.0361 117.964C45.3526 119.28 47.1382 120.02 49 120.02ZM114 95C117.56 95 121.04 96.0557 124 98.0335C126.96 100.011 129.267 102.823 130.63 106.112C131.992 109.401 132.349 113.02 131.654 116.512C130.96 120.003 129.245 123.211 126.728 125.728C124.211 128.245 121.003 129.96 117.512 130.654C114.02 131.349 110.401 130.992 107.112 129.63C103.823 128.267 101.011 125.96 99.0336 123C97.0557 120.04 96 116.56 96 113C96 108.226 97.8964 103.648 101.272 100.272C104.648 96.8964 109.226 95 114 95ZM114 120.02C115.388 120.02 116.746 119.608 117.9 118.837C119.055 118.066 119.954 116.969 120.486 115.686C121.017 114.404 121.156 112.992 120.885 111.63C120.614 110.269 119.946 109.018 118.964 108.036C117.982 107.054 116.731 106.386 115.37 106.115C114.008 105.844 112.596 105.983 111.314 106.514C110.031 107.046 108.934 107.945 108.163 109.1C107.392 110.254 106.98 111.612 106.98 113C106.98 114.862 107.72 116.647 109.036 117.964C110.353 119.28 112.138 120.02 114 120.02Z"
                                fill="#FFFFFF"
                            />
                        </svg>
                        <svg v-else width="24" height="24" viewBox="0 0 145 131" fill="white" xmlns="http://www.w3.org/2000/svg">
                            <path
                                fill-rule="evenodd"
                                clip-rule="evenodd"
                                d="M144.33 30.792L131.842 83.975C131.677 84.6785 131.375 85.3425 130.954 85.9293C130.532 86.5161 129.999 87.0141 129.385 87.3948C128.771 87.7756 128.088 88.0316 127.375 88.1483C126.662 88.265 125.933 88.2401 125.23 88.075C125.115 88.048 125.014 87.996 124.903 87.962C124.768 87.972 124.638 88.003 124.503 88.003H42.503C41.8822 87.9965 41.2671 87.8842 40.684 87.671C39.4187 87.6899 38.1856 87.2719 37.1927 86.4875C36.1997 85.7031 35.5076 84.6003 35.233 83.365L19.131 11H5.5C4.04131 11 2.64237 10.4205 1.61092 9.38908C0.579466 8.35763 0 6.95869 0 5.5C0 4.04131 0.579466 2.64237 1.61092 1.61092C2.64237 0.579466 4.04131 0 5.5 0H22.5C23.9267 0.123663 25.2914 0.639655 26.443 1.49088C27.5946 2.3421 28.4882 3.49535 29.025 4.823L33.292 24H138.5C138.661 24 138.812 24.034 138.969 24.047C139.8 24.0377 140.623 24.2186 141.373 24.5757C142.124 24.9328 142.783 25.4567 143.3 26.1075C143.817 26.7582 144.179 27.5186 144.358 28.3305C144.536 29.1424 144.527 29.9843 144.33 30.792ZM35.739 35L45.084 77H122.184L132.047 35H35.747H35.739ZM49 95C52.5601 95 56.0402 96.0557 59.0003 98.0335C61.9603 100.011 64.2675 102.823 65.6298 106.112C66.9922 109.401 67.3487 113.02 66.6541 116.512C65.9596 120.003 64.2453 123.211 61.7279 125.728C59.2106 128.245 56.0033 129.96 52.5116 130.654C49.02 131.349 45.4008 130.992 42.1117 129.63C38.8226 128.267 36.0114 125.96 34.0336 123C32.0557 120.04 31 116.56 31 113C31 108.226 32.8964 103.648 36.2721 100.272C39.6477 96.8964 44.2261 95 49 95ZM49 120.02C50.3884 120.02 51.7457 119.608 52.9001 118.837C54.0545 118.066 54.9543 116.969 55.4856 115.686C56.017 114.404 56.156 112.992 55.8851 111.63C55.6143 110.269 54.9456 109.018 53.9639 108.036C52.9821 107.054 51.7313 106.386 50.3695 106.115C49.0078 105.844 47.5963 105.983 46.3136 106.514C45.0308 107.046 43.9345 107.945 43.1631 109.1C42.3917 110.254 41.98 111.612 41.98 113C41.98 114.862 42.7196 116.647 44.0361 117.964C45.3526 119.28 47.1382 120.02 49 120.02ZM114 95C117.56 95 121.04 96.0557 124 98.0335C126.96 100.011 129.267 102.823 130.63 106.112C131.992 109.401 132.349 113.02 131.654 116.512C130.96 120.003 129.245 123.211 126.728 125.728C124.211 128.245 121.003 129.96 117.512 130.654C114.02 131.349 110.401 130.992 107.112 129.63C103.823 128.267 101.011 125.96 99.0336 123C97.0557 120.04 96 116.56 96 113C96 108.226 97.8964 103.648 101.272 100.272C104.648 96.8964 109.226 95 114 95ZM114 120.02C115.388 120.02 116.746 119.608 117.9 118.837C119.055 118.066 119.954 116.969 120.486 115.686C121.017 114.404 121.156 112.992 120.885 111.63C120.614 110.269 119.946 109.018 118.964 108.036C117.982 107.054 116.731 106.386 115.37 106.115C114.008 105.844 112.596 105.983 111.314 106.514C110.031 107.046 108.934 107.945 108.163 109.1C107.392 110.254 106.98 111.612 106.98 113C106.98 114.862 107.72 116.647 109.036 117.964C110.353 119.28 112.138 120.02 114 120.02Z"
                                fill="#000000"
                            />
                        </svg>
                        <span
                            v-if="cartItemCount > 0"
                            class="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-medium text-white"
                        >
                            {{ cartItemCount > 99 ? '99+' : cartItemCount }}
                        </span>
                    </a>

                    <!-- Cart Preview Popup -->
                    <div
                        v-if="showCartPreview"
                        @mouseenter="handleMouseEnter"
                        @mouseleave="handleMouseLeave"
                        class="absolute top-full right-0 z-40 mt-2 w-80 rounded-lg border border-gray-200 bg-white shadow-lg"
                    >
                        <div class="p-4">
                            <div class="mb-3 flex items-center justify-between">
                                <h3 class="text-lg font-semibold text-slate-900">{{ $t('cart.title') }}</h3>
                                <span class="text-sm text-slate-500">{{ $t('cart.itemCount', { count: cartItemCount }) }}</span>
                            </div>

                            <!-- Cart Items -->
                            <div v-if="cartItems.length > 0" class="max-h-64 space-y-3 overflow-y-auto">
                                <div
                                    v-for="item in cartItems"
                                    :key="`${item.id}-${item.date || 'default'}`"
                                    class="flex items-center gap-3 border-b border-gray-100 pb-3 last:border-b-0"
                                >
                                    <img :src="item.image || '/images/placeholder.jpg'" :alt="item.title" class="h-12 w-12 rounded-lg object-cover" />
                                    <div class="min-w-0 flex-1">
                                        <h4 class="truncate text-sm font-medium text-slate-900">{{ item.title }}</h4>
                                        <p v-if="item.date" class="text-xs text-slate-500">{{ item.date }}</p>
                                        <p class="text-sm font-semibold text-blue-600">₱{{ item.price?.toLocaleString() }}</p>
                                    </div>
                                    <button @click="removeCartItem(item.id, item.date, item.cartItemId)" :aria-label="$t('actions.removeFromCart')" class="text-red-500 hover:text-red-700">
                                        <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            <!-- Empty Cart -->
                            <div v-else class="py-8 text-center">
                                <img src="/images/Cart.svg" :alt="$t('cart.emptyAlt')" class="mx-auto h-12 w-12 text-slate-300" />
                                <p class="mt-2 text-sm text-slate-500">{{ $t('cart.empty') }}</p>
                            </div>

                            <!-- Cart Footer -->
                            <div v-if="cartItems.length > 0" class="mt-4 border-t border-gray-200 pt-4">
                                <div class="mb-3 flex items-center justify-between">
                                    <span class="text-lg font-semibold text-slate-900">{{ $t('common.total') }}</span>
                                    <span class="text-lg font-bold text-blue-600">₱{{ cartTotal.toLocaleString() }}</span>
                                </div>
                                <a
                                    :href="route('trip-cart')"
                                    class="block w-full rounded-lg bg-blue-600 px-4 py-2 text-center text-sm font-medium text-white transition-colors hover:bg-blue-700"
                                >
                                    {{ $t('actions.viewCart') }}
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
                <Link :href="props.user === null ? route('tour-package') : route('login')">
                <div class="bg-[#3d7ad1] font-semibold text-[#fadc3f] px-2 md:px-4 py-2 rounded-lg hover:bg-[#255bb5] whitespace-nowrap">
                    {{ $t('actions.bookNow') }}
                </div>
                </Link>
            </div>
        </div>

        <!-- Mobile Menu -->
        <div v-if="isMobileMenuOpen" class="border-t border-gray-200 bg-white lg:hidden">
            <!-- Mobile Search -->
            <!-- <div class="border-b border-gray-100 p-4 md:hidden">
                <div class="relative">
                    <input
                        v-model="searchQuery"
                        @keyup.enter="handleSearch"
                        @keydown="handleSearchKeydown"
                        type="text"
                        placeholder="Wakeboarding?"
                        class="w-full rounded-full border border-gray-200 bg-gray-100 py-1.5 pr-4 pl-15 text-sm text-black placeholder-gray-400 placeholder:text-left focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    />
                    <button @click="handleSearch" aria-label="Search destinations" class="absolute top-2.5 left-3 z-10">
                        <svg class="h-4 w-4 text-black" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
                            />
                        </svg>
                    </button>

                    <div
                        v-if="suggestions.length && searchQuery"
                        class="absolute top-full left-0 z-20 mt-2 w-full rounded-lg border border-gray-200 bg-white shadow-lg"
                    >
                        <ul>
                            <li v-for="(suggestion, idx) in suggestions" :key="idx" class="px-0 py-0">
                                <Link
                                    :href="route('packages.show', suggestion.id)"
                                    class="block cursor-pointer px-4 py-2 text-sm text-black hover:bg-blue-50"
                                    :class="{ 'bg-blue-100': idx === selectedSuggestionIndex }"
                                    @mouseenter="selectedSuggestionIndex = idx"
                                    @mouseleave="selectedSuggestionIndex = -1"
                                >
                                    {{ suggestion.title }}
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </div> -->

            <!-- Mobile Navigation -->
            <nav class="p-4">
                <Link :href="route('home')" class="block py-2 text-slate-700 transition-colors hover:text-blue-600">{{ $t('nav.home') }}</Link>
                <!-- <Link :href="route('winter-packages')" class="block py-2 text-slate-700 transition-colors hover:text-blue-600">Winter Packages</Link> -->
                <Link :href="route('tour-package')" class="block py-2 text-slate-700 transition-colors hover:text-slate-700">{{ $t('nav.tourPackages') }}</Link>
                <Link :href="route('accommodations')" class="block py-2 text-slate-700 transition-colors hover:text-slate-700"
                    >{{ $t('nav.experiences') }}</Link
                >
                <Link :href="route('experiences')" class="block py-2 text-slate-700 transition-colors hover:text-slate-700">
                        {{ $t('nav.discoverCamSur') }}
                </Link>

                <!-- <a :href="route('trip-cart')" class="flex items-center gap-2 py-2 text-gray-700 transition-colors hover:text-blue-600">
                    <img src="/images/Cart.svg" alt="Cart" class="h-6 w-6" />
                    <span>Cart</span>
                    <span
                        v-if="cartItemCount > 0"
                        class="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-medium text-white"
                    >
                        {{ cartItemCount > 99 ? '99+' : cartItemCount }}
                    </span>
                </a> -->

                <div class="my-2 border-t border-gray-100 pt-2">
                    <LanguageSelector block />
                </div>

                <!-- Mobile Loading State -->
                <div v-if="props.isLoading" class="space-y-2">
                    <div class="flex items-center gap-3 border-b border-gray-100 py-2">
                        <div class="h-8 w-8 animate-pulse rounded-full bg-gray-200"></div>
                        <div class="flex-1">
                            <div class="mb-1 h-4 w-20 animate-pulse rounded bg-gray-200"></div>
                            <div class="h-3 w-32 animate-pulse rounded bg-gray-200"></div>
                        </div>
                    </div>
                </div>

                <!-- Mobile Authenticated User Menu -->
                <div v-else-if="props.user" class="space-y-2">
                    <div class="flex items-center gap-3 border-b border-gray-100 py-2">
                        <div class="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                            <span class="text-sm font-medium text-blue-600">{{ props.user.first_name?.charAt(0).toUpperCase() || 'U' }}</span>
                        </div>
                        <div>
                            <div class="text-sm font-medium">{{ props.user.first_name || $t('common.user') }}</div>
                            <div class="text-xs text-gray-500">{{ props.user.email || 'user@example.com' }}</div>
                        </div>
                    </div>
                    <Link :href="route('profile.edit')" class="flex items-center gap-2 py-2 text-slate-700 transition-colors hover:text-blue-600">
                        <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                            />
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {{ $t('account.profile') }}
                    </Link>
                    <button @click="logout" class="flex w-full items-center gap-2 py-2 text-left text-red-600 transition-colors hover:text-red-700">
                        <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                            />
                        </svg>
                        {{ $t('account.logout') }}
                    </button>
                </div>

                <!-- Mobile Guest User Links -->
                <div v-else class="space-y-0">
                    <!-- <a href="#" class="block py-2 text-gray-700 transition-colors hover:text-blue-600">{{ $t('account.signUp') }}</a> -->
                    <!-- <a href="/login" class="block py-2 text-gray-700 transition-colors hover:text-blue-600">{{ $t('account.login') }}</a> -->
                    <Link :href="route('register')" class="block py-2 text-slate-700 transition-colors hover:text-slate-700">{{ $t('account.signUp') }}</Link>
                    <Link :href="route('login')" class="block py-2 text-slate-700 transition-colors hover:text-slate-700">{{ $t('account.login') }}</Link>
                </div>
            </nav>
        </div>
    </header>
</template>
