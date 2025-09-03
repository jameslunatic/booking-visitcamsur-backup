<script setup lang="ts">
import { Link, usePage } from '@inertiajs/vue3';
import { ref } from 'vue';
import axios from 'axios';
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger, DropdownMenuItem, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { watch } from 'vue';

const page = usePage()
const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;
const searchQuery = ref('');
const isMobileMenuOpen = ref(false);
const suggestions = ref<{ title: string, id: string }[]>([]);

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

    let packageSuggestions: { title: string, id: string }[] = [];
    if (Array.isArray(items) && keywords.length > 0) {
        packageSuggestions = items
            .filter(pkg => {
                const haystack = (pkg.title?.toLowerCase() || '') + ' ' + (pkg.description?.toLowerCase() || '' )  + ' ' + (pkg.activity?.toLowerCase() || '' );
                return keywords.every(kw => haystack.includes(kw));
            })
            .map(pkg => ({ title: pkg.title, id: pkg.id }));

    }

    suggestions.value = packageSuggestions;
});

const props = defineProps<{
    user: any;
    packages?: any[];
    isLoading?: boolean;
}>();

console.log(props.user)

const logout = async () => {
    try{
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
    window.location.href = '/login';
};

function toggleMobileMenu() {
    isMobileMenuOpen.value = !isMobileMenuOpen.value;
}
</script>

<template>
    <header class="sticky top-0 z-30 bg-white shadow-sm">
        <div class="container mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <!-- Logo and Search (Desktop) -->
            <div class="flex items-center gap-4">
                <Link :href="route('home')">
                    <img src="/images/logo_blue.png" alt="Visit CamSur Logo" class="h-10 w-auto cursor-pointer md:h-14" />
                </Link>
                <!-- Search Bar - Hidden on mobile -->
                <div class="relative ml-4 hidden md:flex items-center">
                    <input
                        v-model="searchQuery"
                        @keyup.enter="handleSearch"
                        @keydown="handleSearchKeydown"
                        type="text"
                        placeholder="Search for activities and destinations"
                        class="w-80 lg:w-96 rounded-full border border-gray-200 bg-gray-100 py-1.5 pr-4 pl-10 text-sm text-black placeholder-gray-400 focus:ring-2 focus:ring-blue-400 focus:outline-none"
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
                    <!-- Suggestions Dropdown (Desktop) -->
                    <div
                        v-if="suggestions.length && searchQuery"
                        class="absolute left-0 top-full mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-20"
                    >
                        <ul>
                            <li
                                v-for="(suggestion, idx) in suggestions"
                                :key="idx"
                                class="px-0 py-0"
                            >
                                <Link
                                    :href="route('packages.show', suggestion.id)"
                                    class="block px-4 py-2 hover:bg-blue-50 cursor-pointer text-sm text-black"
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
            <nav class="hidden md:flex items-center gap-6 lg:gap-8 font-medium text-gray-700">
                <a href="/tour-package" class="hover:text-blue-600 transition-colors">Packages</a>
                <a href="/experiences" class="hover:text-blue-600 transition-colors">Experiences</a>

                <!-- Loading State -->
                <div v-if="props.isLoading" class="flex items-center gap-4">
                    <div class="w-8 h-8 rounded-full bg-gray-200 animate-pulse"></div>
                    <div class="w-20 h-4 bg-gray-200 rounded animate-pulse"></div>
                </div>

                <!-- Authenticated User -->
                <div v-else-if="props.user" class="flex items-center gap-4 space-x-4">
                    <a href="#" class="hover:text-blue-600 transition-colors">
                        <img src="/images/Cart.svg" alt="Cart" class="h-7 w-7" />
                    </a>
                    <DropdownMenu>
                        <DropdownMenuTrigger class="flex items-center gap-2 hover:text-blue-600 transition-colors cursor-pointer">
                            <div class="flex items-center gap-2">
                                <div class="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                                    <span class="text-sm font-medium text-blue-600">{{ props.user.first_name?.charAt(0).toUpperCase() || 'U' }}</span>
                                </div>
                                <span class="text-sm">{{ props.user.first_name + ' ' + props.user.last_name || 'User' }}</span>
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                                </svg>
                            </div>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent class="w-56 mt-2">
                            <div class="px-3 py-2 border-b border-gray-100">
                                <div class="text-sm font-medium">{{ props.user.first_name + ' ' + props.user.last_name || 'User' }}</div>
                                <div class="text-xs text-gray-500">{{ props.user.email || 'user@example.com' }}</div>
                            </div>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem as-child>
                                <Link :href="route('profile.edit')" class="flex items-center gap-2 px-3 py-2 text-sm cursor-pointer">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    Profile
                                </Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem as-child>
                                <button @click="logout" class="flex items-center gap-2 px-3 py-2 text-sm text-red-600 w-full text-left cursor-pointer">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                    </svg>
                                    Logout
                                </button>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                <!-- Guest User Links -->
                <div v-else class="flex items-center gap-4">
                    <a href="/register" class="hover:text-blue-600 transition-colors">Sign Up</a>
                    <a href="/login" class="hover:text-blue-600 transition-colors">Login</a>
                </div>
            </nav>

            <!-- Mobile Menu Button -->
            <button
                @click="toggleMobileMenu"
                class="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
                <svg class="h-6 w-6 text-gray-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path v-if="!isMobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                    <path v-else stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>

        <!-- Mobile Menu -->
        <div v-if="isMobileMenuOpen" class="md:hidden border-t border-gray-200 bg-white">
            <!-- Mobile Search -->
            <div class="p-4 border-b border-gray-100">
                <div class="relative">
                    <input
                        v-model="searchQuery"
                        @keyup.enter="handleSearch"
                        @keydown="handleSearchKeydown"
                        type="text"
                        placeholder="Search for activities and destinations"
                        class="w-full rounded-full border border-gray-200 bg-gray-100 py-2 pr-4 pl-10 text-sm text-black placeholder-gray-400 focus:ring-2 focus:ring-blue-400 focus:outline-none"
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
                        class="absolute left-0 top-full mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-20"
                    >
                        <ul>
                            <li
                                v-for="(suggestion, idx) in suggestions"
                                :key="idx"
                                class="px-0 py-0"
                            >
                                <Link
                                    :href="route('packages.show', suggestion.id)"
                                    class="block px-4 py-2 hover:bg-blue-50 cursor-pointer text-sm text-black"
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
            <nav class="p-4 space-y-4">
                <a href="#" class="block py-2 text-gray-700 hover:text-blue-600 transition-colors">Packages</a>
                <a href="#" class="block py-2 text-gray-700 hover:text-blue-600 transition-colors">Activities</a>
                <div class="flex items-center gap-2 py-2">
                    <img src="/images/Cart.svg" alt="Cart" class="h-6 w-6" />
                    <span class="text-gray-700">Cart</span>
                </div>
                <!-- Mobile Loading State -->
                <div v-if="props.isLoading" class="space-y-2">
                    <div class="flex items-center gap-3 py-2 border-b border-gray-100">
                        <div class="w-8 h-8 rounded-full bg-gray-200 animate-pulse"></div>
                        <div class="flex-1">
                            <div class="w-20 h-4 bg-gray-200 rounded animate-pulse mb-1"></div>
                            <div class="w-32 h-3 bg-gray-200 rounded animate-pulse"></div>
                        </div>
                    </div>
                </div>

                <!-- Mobile Authenticated User Menu -->
                <div v-else-if="props.user" class="space-y-2">
                    <div class="flex items-center gap-3 py-2 border-b border-gray-100">
                        <div class="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                            <span class="text-sm font-medium text-blue-600">{{ props.user.first_name?.charAt(0).toUpperCase() || 'U' }}</span>
                        </div>
                        <div>
                            <div class="text-sm font-medium">{{ props.user.first_name || 'User' }}</div>
                            <div class="text-xs text-gray-500">{{ props.user.email || 'user@example.com' }}</div>
                        </div>
                    </div>
                    <Link :href="route('profile.edit')" class="flex items-center gap-2 py-2 text-gray-700 hover:text-blue-600 transition-colors">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Profile
                    </Link>
                    <button @click="logout" class="flex items-center gap-2 py-2 text-red-600 hover:text-red-700 transition-colors w-full text-left">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Logout
                    </button>
                </div>

                <!-- Mobile Guest User Links -->
                <div v-else class="space-y-2">
                    <a href="#" class="block py-2 text-gray-700 hover:text-blue-600 transition-colors">Sign Up</a>
                    <a href="/login" class="block py-2 text-gray-700 hover:text-blue-600 transition-colors">Login</a>
                </div>
            </nav>
        </div>
    </header>
</template>
