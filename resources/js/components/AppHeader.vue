<script setup lang="ts">
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useCart } from '@/composables/useCart';
import { Link, usePage } from '@inertiajs/vue3';
import axios from 'axios';
import { ref, watch, onMounted, onUnmounted } from 'vue';

const page = usePage();
const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;
const searchQuery = ref('');
const isMobileMenuOpen = ref(false);
const suggestions = ref<{ title: string; id: string }[]>([]);

// Cart functionality
const { getCartItemCount, getCartItems, getCartTotal, removeFromCart } = useCart();
const cartItemCount = getCartItemCount;
const cartItems = getCartItems;
const cartTotal = getCartTotal;
const showCartPreview = ref(false);
const isScrolled = ref(false);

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

console.log(props.user);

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
function handleMouseLeave() {
    // Add a small delay to allow mouse to move to popup
    setTimeout(() => {
        if (!showCartPreview.value) {
            showCartPreview.value = false;
        }
    }, 100);
}

// Remove item from cart
function removeCartItem(itemId: string, date?: string, cartItemId?: string) {
    removeFromCart(itemId, date, cartItemId);
}

// Handle scroll for header transparency
function handleScroll() {
    isScrolled.value = window.scrollY > 50;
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
        <div class="container mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <!-- Logo and Search (Desktop) -->
            <div class="flex items-center gap-4">
                <Link :href="route('home')">
                    <img
                        :src="isScrolled ? '/images/logo_blue.png' : '/images/logo_white.png'"
                        alt="Visit CamSur Logo"
                        class="h-10 w-auto cursor-pointer md:h-14 transition-all duration-300 relative z-10"
                    />
                </Link>

                <!-- Search Bar (Responsive) -->
                <div class="relative ml-4 flex items-center">
                    <!-- Search Input (hidden on mobile, hidden on md, shown on lg+) -->
                    <div class="relative hidden lg:block w-60">
                        <input
                            v-model="searchQuery"
                            @keyup.enter="handleSearch"
                            @keydown="handleSearchKeydown"
                            type="text"
                            placeholder="Wakeboarding?"
                            class="rounded-full border border-gray-200 bg-gray-100 py-1.5 pr-4 pl-15
                                text-sm text-black placeholder-gray-400 focus:ring-2 focus:ring-blue-400
                                focus:outline-none w-full"
                        />
                        <button @click="handleSearch" class="absolute top-2.5 left-3 z-10">
                            <svg class="h-4 w-4 text-black" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
                                />
                            </svg>
                        </button>
                    </div>

                    <!-- Search Icon (hidden on mobile, shown on md, hidden on lg+) -->
                    <button
                        @click="handleSearch"
                        class="hidden md:flex lg:hidden items-center justify-center p-2.5 rounded-full border-gray-200 bg-gray-100 hover:bg-gray-200
                            focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    >
                        <svg class="h-5 w-5 text-black" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
                            />
                        </svg>
                    </button>

                    <!-- Suggestions Dropdown (Desktop only, lg+) -->
                    <div
                        v-if="suggestions.length && searchQuery"
                        class="absolute top-full left-0 z-20 mt-2 w-full rounded-lg border border-gray-200 bg-white shadow-lg hidden lg:block"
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
            </div>

            <!-- Desktop Navigation -->
            <nav class="hidden items-center gap-2 font-medium md:text-sm text-black md:flex md:gap-3 lg:gap-4">
                <a href="#" class="transition-colors hover:text-[#2eb9f2] text-black">Winter Packages</a>
                <a href="/tour-package" class="transition-colors hover:text-[#2eb9f2] text-black">Tour Packages</a>
                <a href="/accomodations" class="transition-colors hover:text-[#2eb9f2] text-black">Accommodation Packages</a>
                <!-- <a href="/experiences" class="transition-colors hover:text-blue-600">Experiences</a> -->

                <!-- Loading State -->
                <div v-if="props.isLoading" class="flex items-center gap-4">
                    <div class="h-8 w-8 animate-pulse rounded-full bg-gray-200"></div>
                    <div class="h-4 w-20 animate-pulse rounded bg-gray-200"></div>
                </div>

                <!-- Authenticated User -->
                <div v-if="props.user" class="flex items-center gap-4 space-x-4">
                    <DropdownMenu>
                        <DropdownMenuTrigger class="flex cursor-pointer items-center gap-2 transition-colors hover:text-[#2eb9f2]">
                            <div class="flex items-center gap-2">
                                <div class="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                                    <span class="text-sm font-medium text-[#2eb9f2]">{{ props.user.first_name?.charAt(0).toUpperCase() || 'U' }}</span>
                                </div>
                                <span class="text-sm">{{ props.user.first_name + ' ' + props.user.last_name || 'User' }}</span>
                                <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                                </svg>
                            </div>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent class="mt-2 w-56">
                            <div class="border-b border-gray-100 px-3 py-2">
                                <div class="text-sm font-medium">{{ props.user.first_name + ' ' + props.user.last_name || 'User' }}</div>
                                <div class="text-xs text-gray-500">{{ props.user.email || 'user@example.com' }}</div>
                            </div>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem as-child>
                                <Link :href="route('my-bookings')" class="flex cursor-pointer items-center gap-2 px-3 py-2 text-sm">
                                    <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M3 7h18M3 12h18M3 17h18" />
                                    </svg>
                                    My Bookings
                                </Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem as-child>
                                <Link :href="route('profile.edit')" class="flex cursor-pointer items-center gap-2 px-3 py-2 text-sm">
                                    <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                        <path
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                            d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                                        />
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    Profile
                                </Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem as-child>
                                <button
                                    @click="logout"
                                    class="flex w-full cursor-pointer items-center gap-2 px-3 py-2 text-left text-sm text-red-600"
                                >
                                    <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                        <path
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                                        />
                                    </svg>
                                    Logout
                                </button>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                <!-- Guest User Links -->
                <div v-else class="flex items-center gap-4">
                    <a href="/register" class="transition-colors hover:text-[#2eb9f2] text-black">Sign Up</a>
                    <a href="/login" class="transition-colors hover:text-blue-600 text-black">Login</a>
                </div>

                <!-- Cart Button - Visible for all users -->
                <div class="flex items-center gap-4 space-x-4">
                    <div
                        class="relative"
                        @mouseenter="showCartPreview = true"
                        @mouseleave="handleMouseLeave"
                    >
                        <a :href="route('trip-cart')" class="relative transition-colors hover:text-blue-600">
                            <img src="/images/Cart.svg" alt="Cart" class="h-7 w-7" />
                            <span
                                v-if="cartItemCount > 0"
                                class="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-medium text-white"
                            >
                                {{ cartItemCount > 99 ? '99+' : cartItemCount }}
                            </span>
                        </a>

                        <!-- Cart Preview Popup -->
                        <div
                            v-if="showCartPreview && cartItems.length > 0"
                            class="absolute right-0 top-full z-50 mt-2 w-96 rounded-lg border border-gray-200 bg-white shadow-lg"
                            @mouseenter="showCartPreview = true"
                            @mouseleave="showCartPreview = false"
                        >
                            <div class="p-4">
                                <div class="mb-3 flex items-center justify-between">
                                    <h3 class="text-sm font-semibold text-gray-900">Trip Cart</h3>
                                    <span class="text-xs text-gray-500">{{ cartItems.length }} item{{ cartItems.length !== 1 ? 's' : '' }}</span>
                                </div>

                                <!-- Cart Items -->
                                <div class="max-h-80 space-y-2 overflow-y-auto pr-2">
                                    <div
                                        v-for="item in cartItems"
                                        :key="item.cartItemId || `${item.id}-${item.date}`"
                                        class="flex items-center gap-3 rounded-lg border border-gray-100 p-3 hover:bg-gray-50 transition-colors"
                                    >
                                        <img
                                            :src="item.image"
                                            :alt="item.title"
                                            class="h-14 w-14 rounded-lg object-cover flex-shrink-0"
                                            @error="(e) => (e.target as HTMLImageElement).src = '/images/logo_blue.png'"
                                        />
                                        <div class="flex-1 min-w-0">
                                            <h4 class="text-sm font-medium text-gray-900 truncate">{{ item.title }}</h4>
                                            <p class="text-xs text-gray-500">
                                                {{ item.date ? new Date(item.date).toLocaleDateString() : 'No date' }}
                                            </p>
                                            <p class="text-xs text-gray-500">
                                                Min of {{ item.pax }} pax • Qty: {{ item.quantity }}
                                            </p>
                                            <p class="text-sm font-semibold text-blue-600">
                                                ₱{{ (item.price * item.quantity).toLocaleString() }}
                                            </p>
                                        </div>
                                        <button
                                            @click="removeCartItem(item.id, item.date, item.cartItemId)"
                                            class="flex-shrink-0 rounded-full p-1 text-gray-400 hover:bg-red-100 hover:text-red-600 transition-colors"
                                            title="Remove from cart"
                                        >
                                            <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>

                                <!-- Cart Total -->
                                <div class="mt-4 border-t border-gray-200 pt-3">
                                    <div class="flex items-center justify-between">
                                        <span class="text-sm font-semibold text-gray-900">Total:</span>
                                        <span class="text-lg font-bold text-blue-600">₱{{ cartTotal.toLocaleString() }}</span>
                                    </div>
                                </div>

                                <!-- Action Buttons -->
                                <div class="mt-3 flex gap-2">
                                    <a
                                        :href="route('trip-cart')"
                                        class="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-center text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                                    >
                                        View Cart
                                    </a>
                                </div>
                            </div>
                        </div>

                        <!-- Empty Cart Message -->
                        <div
                            v-if="showCartPreview && cartItems.length === 0"
                            class="absolute right-0 top-full z-50 mt-2 w-64 rounded-lg border border-gray-200 bg-white p-4 shadow-lg"
                            @mouseenter="showCartPreview = true"
                            @mouseleave="showCartPreview = false"
                        >
                            <div class="text-center">
                                <div class="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                                    <img src="/images/Cart.svg" alt="Empty Cart" class="h-6 w-6 text-gray-400" />
                                </div>
                                <p class="text-sm text-gray-500">Your cart is empty</p>
                                <p class="text-xs text-gray-400">Add some packages to get started!</p>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            <div class="flex items-center gap-1">
                <div class=" md:hidden lg:hidden">
                    <a :href="route('trip-cart')" class="flex items-center gap-2 py-2 text-gray-700 transition-colors hover:text-blue-600">
                        <img src="/images/Cart.svg" alt="Cart" class="h-6 w-6" />
                        <!-- <span>Cart</span> -->
                        <span
                            v-if="cartItemCount > 0"
                            class="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-medium text-white"
                        >
                            {{ cartItemCount > 99 ? '99+' : cartItemCount }}
                        </span>
                    </a>
                </div>

                <!-- Mobile Menu Button -->
                <button @click="toggleMobileMenu" class="rounded-lg p-2 transition-colors hover:bg-gray-100 md:hidden">
                    <svg class="h-6 w-6 text-black" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path v-if="!isMobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                        <path v-else stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
        </div>

        <!-- Mobile Menu -->
        <div v-if="isMobileMenuOpen" class="border-t border-gray-200 bg-white md:hidden">
            <!-- Mobile Search -->
            <div class="border-b border-gray-100 p-4">
                <div class="relative">
                    <input
                        v-model="searchQuery"
                        @keyup.enter="handleSearch"
                        @keydown="handleSearchKeydown"
                        type="text"
                        placeholder="Wakeboarding?"
                        class="rounded-full border border-gray-200 bg-gray-100 py-1.5 pr-4 pl-15
                            text-sm text-black placeholder-gray-400 placeholder:text-left focus:ring-2 focus:ring-blue-400
                            focus:outline-none w-full"
                    />
                    <button @click="handleSearch" class="absolute top-2.5 left-3 z-10">
                        <svg class="h-4 w-4 text-black" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
                            />
                        </svg>
                    </button>
                    <!-- TODO: modify mobile to have similar behaviour -->
                    <!-- Suggestions Dropdown (Mobile) -->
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
            </div>

            <!-- Mobile Navigation -->
            <nav class="p-4">
                <a href="#" class="block py-2 text-gray-700 transition-colors hover:text-blue-600">Winter Packages</a>
                <a href="#" class="block py-2 text-gray-700 transition-colors hover:text-blue-600">Tour Packages</a>
                <a href="#" class="block py-2 text-gray-700 transition-colors hover:text-blue-600">Accommodation Packages</a>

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
                            <div class="text-sm font-medium">{{ props.user.first_name || 'User' }}</div>
                            <div class="text-xs text-gray-500">{{ props.user.email || 'user@example.com' }}</div>
                        </div>
                    </div>
                    <Link :href="route('profile.edit')" class="flex items-center gap-2 py-2 text-gray-700 transition-colors hover:text-blue-600">
                        <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                            />
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Profile
                    </Link>
                    <button @click="logout" class="flex w-full items-center gap-2 py-2 text-left text-red-600 transition-colors hover:text-red-700">
                        <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                            />
                        </svg>
                        Logout
                    </button>
                </div>

                <!-- Mobile Guest User Links -->
                <div v-else class="space-y-0">
                    <a href="#" class="block py-2 text-gray-700 transition-colors hover:text-blue-600">Sign Up</a>
                    <a href="/login" class="block py-2 text-gray-700 transition-colors hover:text-blue-600">Login</a>
                </div>
            </nav>
        </div>
    </header>
</template>
