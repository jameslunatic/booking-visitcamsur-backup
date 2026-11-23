<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue';
import AppFooter from '@/components/AppFooter.vue';
import { onMounted, ref } from 'vue';
import axios from 'axios';

onMounted(() => {
    fetchUser();
});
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

<template>
  <div class="bg-white">
  <AppHeader :user="user" :isLoading="isLoadingUser" overlay :on-light="false" />
  <div class="flex min-h-screen flex-col bg-white">
    <h1 class="text-2xl font-bold">Setting</h1>
    <p class="mt-4 text-gray-600">This is a temporary static page for Setting.</p>
  </div>
  <AppFooter />
  </div>
</template>
