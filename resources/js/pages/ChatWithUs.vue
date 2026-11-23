<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import { Head } from '@inertiajs/vue3';
import axios from 'axios';
import { onMounted, ref } from 'vue';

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
        console.log(user.value);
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
        <Head>
            <title>{{ $t('meta.chat.title') }}</title>
            <meta name="description" :content="$t('meta.chat.description')" />
            <link rel="canonical" href="https://qa.book.visitcamsur.com/chat-with-us" />
            <meta property="og:type" content="website" />
            <meta property="og:url" content="https://qa.book.visitcamsur.com/chat-with-us" />
            <meta property="og:title" :content="$t('meta.chat.title')" />
            <meta property="og:description" :content="$t('meta.chat.description')" />
            <meta property="og:image" content="https://qa.book.visitcamsur.com/images/Visit%20CamSur%20Blue.png" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" :content="$t('meta.chat.title')" />
            <meta name="twitter:description" :content="$t('meta.chat.description')" />
            <meta name="twitter:image" content="https://qa.book.visitcamsur.com/images/Visit%20CamSur%20Blue.png" />
        </Head>
        <AppHeader :user="user" :isLoading="isLoadingUser" overlay :on-light="false" />
        <div class="flex min-h-screen flex-col bg-white">
            <h1 class="text-2xl font-bold">{{ $t('chatPage.title') }}</h1>
            <p class="mt-4 text-gray-600">{{ $t('chatPage.description') }}</p>
        </div>
        <AppFooter />
    </div>
</template>
