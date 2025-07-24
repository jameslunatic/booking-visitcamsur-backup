<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
import { ref } from 'vue';

const searchQuery = ref('');
function handleSearch() {
    if (searchQuery.value.trim()) {
        alert('Searching for: ' + searchQuery.value);
    }
}
</script>

<template>
    <header class="sticky top-0 z-30 bg-white shadow-sm">
        <div class="container mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <div class="flex items-center gap-4">
                <Link :href="route('home')">
                    <img src="/images/logo_blue.png" alt="Visit CamSur Logo" class="h-14 w-auto cursor-pointer" />
                </Link>
                <div class="relative ml-4 flex items-center">
                    <input
                        v-model="searchQuery"
                        @keyup.enter="handleSearch"
                        type="text"
                        placeholder="Search for activities and destinations"
                        class="w-96 rounded-full border border-gray-200 bg-gray-100 py-1.5 pr-4 pl-10 text-sm text-black placeholder-gray-400 focus:ring-2 focus:ring-blue-400 focus:outline-none"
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
            <nav class="flex items-center gap-8 font-medium text-gray-700">
                <a href="#" class="hover:text-blue-600">Packages</a>
                <a href="#" class="hover:text-blue-600">Activities</a>
                <a href="#" class="hover:text-blue-600">Sign Up</a>
                <a href="#" class="hover:text-blue-600">Login</a>
                <button class="ml-2">
                    <img src="/images/Cart.svg" alt="Cart" class="h-7 w-7" />
                </button>
            </nav>
        </div>
    </header>
</template>
