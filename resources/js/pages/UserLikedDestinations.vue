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

        <div class="flex min-h-screen flex-col bg-white py-16 px-4 md:px-0 text-gray-900 relative z-10">
            <div class="max-w-3xl mx-auto">
                <h1 class="text-3xl font-bold mb-9 text-gray-900">User Liked Packages</h1>
                <p>This is the User Liked Packages page.</p>
            </div>
        </div>
    </div>
</template>
<script setup>
import axios from 'axios';
import { ref, onMounted } from 'vue';
import AppHeader from '@/components/AppHeader.vue';
const user = ref(null);
const isLoadingUser = ref(true);
onMounted(() => {
    fetchUser();
});

const fetchUser = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
        isLoadingUser.value = false;
        return;
    }

    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

    try {
        const res = await axios.get('https://www.visitcamsur.com/api/user');
        user.value = res.data;
        console.log(user.value)
    } catch (err) {
        console.error('Invalid token or expired', err);
        // logout();
    } finally {
        isLoadingUser.value = false;
    }
};
</script>