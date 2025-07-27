<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
import { ref } from 'vue';

const searchQuery = ref('');
const isMobileMenuOpen = ref(false);

function handleSearch() {
    if (searchQuery.value.trim()) {
        alert('Searching for: ' + searchQuery.value);
    }
}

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
                </div>
            </div>

            <!-- Desktop Navigation -->
            <nav class="hidden md:flex items-center gap-6 lg:gap-8 font-medium text-gray-700">
                <a href="#" class="hover:text-blue-600 transition-colors">Packages</a>
                <a href="#" class="hover:text-blue-600 transition-colors">Activities</a>
                <a href="#" class="hover:text-blue-600 transition-colors">Sign Up</a>
                <a href="#" class="hover:text-blue-600 transition-colors">Login</a>
                <button class="ml-2">
                    <img src="/images/Cart.svg" alt="Cart" class="h-7 w-7" />
                </button>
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
                </div>
            </div>
            
            <!-- Mobile Navigation -->
            <nav class="p-4 space-y-4">
                <a href="#" class="block py-2 text-gray-700 hover:text-blue-600 transition-colors">Packages</a>
                <a href="#" class="block py-2 text-gray-700 hover:text-blue-600 transition-colors">Activities</a>
                <a href="#" class="block py-2 text-gray-700 hover:text-blue-600 transition-colors">Sign Up</a>
                <a href="#" class="block py-2 text-gray-700 hover:text-blue-600 transition-colors">Login</a>
                <div class="flex items-center gap-2 py-2">
                    <img src="/images/Cart.svg" alt="Cart" class="h-6 w-6" />
                    <span class="text-gray-700">Cart</span>
                </div>
            </nav>
        </div>
    </header>
</template>
