<template>
    <div class="flex min-h-screen flex-col bg-white">
        <AppHeader :user="user"/>
        <CategoryIcons />
        <h1>Hello Destination</h1>
        <AppFooter />
    </div>
</template>

<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import CategoryIcons from '@/components/CategoryIcons.vue';
import { Link } from '@inertiajs/vue3';
import { onMounted, onUnmounted, ref } from 'vue';
import axios from 'axios';

const packages = ref<any[]>([]);
const loadingPackages = ref(true);
const packagesError = ref('');

const currentPage = ref(1);
const lastPage = ref(1);

fetchPackages();

async function fetchPackages(page = 1, useCache = true) {
    loadingPackages.value = true;
    packagesError.value = '';
    // Try cache first
    // if (useCache) {
    //     const cache = localStorage.getItem('packageList');
    //     if (cache) {
    //         const parsed = JSON.parse(cache);
    //         if (parsed.timestamp && Date.now() - parsed.timestamp < 10 * 60 * 1000) {
    //             // 10 min
    //             packages.value = parsed.data;
    //             currentPage.value = parsed.currentPage;
    //             lastPage.value = parsed.lastPage;
    //             loadingPackages.value = false;
    //             // Fetch fresh in background
    //             fetchPackages(page, false);
    //             return;
    //         }
    //     }
    // }
    try {
        const res = await fetch(`https://admin.visitcamsur.com/api/destinations`, {
            headers: {
                Accept: 'application/json',
            },
        });
        if (!res.ok) throw new Error('Failed to fetch destinations');
        const data = await res.json();
        packages.value = Array.isArray(data.data) ? data.data : data;
        currentPage.value = data.current_page || 1;
        lastPage.value = data.last_page || 1;
        // // Save to cache
        // localStorage.setItem(
        //     'packageList',
        //     JSON.stringify({
        //         data: packages.value,
        //         currentPage: currentPage.value,
        //         lastPage: lastPage.value,
        //         timestamp: Date.now(),
        //     }),
        // );
    } catch (e: any) {
        packagesError.value = e.message || 'Error loading tour packages';
        // Try cache as fallback
        const cache = localStorage.getItem('packageList');
        if (cache) {
            const parsed = JSON.parse(cache);
            packages.value = parsed.data;
            currentPage.value = parsed.currentPage;
            lastPage.value = parsed.lastPage;
        }
    } finally {
        loadingPackages.value = false;
    }
}

onMounted(() => {
    fetchUser();
    // fetchPackages();
});
const user = ref(null);

const fetchUser = async () => {
    const token = localStorage.getItem('token');
    if (!token) return;

    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

    try {
        const res = await axios.get('https://www.visitcamsur.com/api/user');
        user.value = res.data;
        console.log(user.value)
    } catch (err) {
        console.error('Invalid token or expired', err);
        // logout();
    }
};
</script>