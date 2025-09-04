<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import Card from '@/components/ui/card/Card.vue';
import CardDescription from '@/components/ui/card/CardDescription.vue';
import CardTitle from '@/components/ui/card/CardTitle.vue';
import { Head, Link } from '@inertiajs/vue3';
// import { get } from '@vueuse/core';
import axios from 'axios';
import { onMounted, onUnmounted, ref } from 'vue';
defineOptions({
  name: "AccomodationPackages"
})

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
const isSortOpen = ref(false);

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

</script>
<template>
  <AppHeader :user="user" />
    <section class="container mx-auto mt-8 max-w-6xl flex-1 px-4 md:mt-10">
        <h2 class="text-lg font-bold text-black md:text-xl">Accomodation Packages</h2>
        <p class="text-xs text-gray-500 md:text-sm">Comfortable stays for your CamSur Adventure</p>
        <div class="mt-4 grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link v-for="item in accomodation" :href="route('accomodations.show', item.id)" class="w-full flex-shrink-0">
            <Card class="h-full hover:shadow-lg transition-shadow">
              <!-- Image/Placeholder -->
              <div class="bg-gray-500 w-full h-45 rounded-t-xl"></div>
              
              <!-- Description and Title -->
              <div class="px-3">
                <CardTitle class="ml-auto">
                  {{ item.description }}
                </CardTitle>
                <CardDescription>
                  {{ item.title }}
                </CardDescription>
              </div>

              <!-- Days, Nights, and Pax Information -->
              <div class="px-3 mb-3">
                <CardDescription>
                  {{ item.number_of_days }} Days and {{ item.number_of_nights }} Nights
                </CardDescription>
                <CardDescription>
                  Good for {{ item.number_of_pax }} Pax
                </CardDescription>
              </div>

              <!-- Price Section -->
              <div class="px-3 inline-flex gap-1">
                <p class="text-[#2eb9f2] font-semibold">{{ item.price_display }}</p> per person 
              </div>

              <!-- Action Buttons (Add to Cart & Book Now) -->
              <div class="my-2 mx-2 ">
                    <div class="flex flex-col gap-2 sm:flex-row">
                        <button
                            @click="addToTripCart"
                            :disabled="isInCart"
                            :class="[
                                'flex-1 rounded-lg text-sm font-semibold transition-colors',
                                isInCart
                                    ? 'border border-green-300 bg-green-50 text-green-700 cursor-not-allowed'
                                    : 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                            ]"
                        >
                            <span v-if="isInCart" class="flex items-center justify-center gap-2">
                                <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                                Added to Cart
                            </span>
                            <span v-else>Add to Trip Cart</span>
                        </button>
                        <button
                            @click="navigateToBooking"
                            class="flex-1 rounded-lg bg-[var(--color-skyblue)] py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-skyblue-dark)]"
                        >
                            Book Now
                        </button>
                    </div>
                </div>
            </Card>
          </Link>
        </div>
   </section>
   <AppFooter />
</template>