<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue';
import AppFooter from '@/components/AppFooter.vue';
import { onMounted, ref } from 'vue';
import axios from 'axios';
import SeoHead from '@/components/SeoHead.vue';
import { absoluteAsset, namedUrl, webPage } from '@/utils/seo';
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
    <div
        class="relative flex min-h-screen flex-col bg-gradient-to-b from-[var(--color-skyblue)] via-[var(--color-skyblue-light)] to-transparent"
        style="background: linear-gradient(to bottom, var(--color-skyblue) 0%, var(--color-skyblue-light) 30%, transparent 60%)"
    >
        <!-- Background Image Overlay -->
        <div
            class="pointer-events-none absolute top-0 left-0 h-96 w-full bg-cover bg-center bg-no-repeat opacity-30"
            style="background-image: url('/images/bgg.png')"
        ></div>

        <SeoHead
            :title="$t('meta.privacy.title')"
            :description="$t('meta.privacy.description')"
            :canonical="namedUrl('privacy')"
            :image="absoluteAsset('/images/logo_blue.png')"
            :json-ld="webPage($t('meta.privacy.title'), $t('meta.privacy.description'), namedUrl('privacy'))"
        />
        <AppHeader :user="user" :isLoading="isLoadingUser"/>

        <div class="flex min-h-screen flex-col bg-white relative z-10">
            <div class="max-w-3xl mx-auto py-12 px-6">
                <h1 class="text-3xl font-bold text-gray-900 mb-6">Privacy Policy</h1>
                <p class="text-gray-700 mb-6">
                    Your privacy is important to us. This Privacy Policy explains how we collect, use, and protect your personal information when you use our website.
                </p>
                <section class="mb-8">
                    <h2 class="text-xl font-semibold text-gray-900 mb-2">Information We Collect</h2>
                    <ul class="list-disc ml-6 text-gray-700">
                        <li>Personal information you provide when registering or booking a visit (such as name, email, contact number).</li>
                        <li>Usage data, including pages visited and actions taken on our site.</li>
                        <li>Technical data such as IP address, browser type, and device information.</li>
                    </ul>
                </section>
                <section class="mb-8">
                    <h2 class="text-xl font-semibold text-gray-900 mb-2">How We Use Your Information</h2>
                    <ul class="list-disc ml-6 text-gray-700">
                        <li>To process bookings and provide requested services.</li>
                        <li>To improve our website and user experience.</li>
                        <li>To communicate updates, offers, or important notices.</li>
                    </ul>
                </section>
                <section class="mb-8">
                    <h2 class="text-xl font-semibold text-gray-900 mb-2">Data Protection</h2>
                    <p class="text-gray-700">
                        We implement security measures to safeguard your information. Your data is not shared with third parties except as required by law or to fulfill your requests.
                    </p>
                </section>
                <section class="mb-8">
                    <h2 class="text-xl font-semibold text-gray-900 mb-2">Your Rights</h2>
                    <ul class="list-disc ml-6 text-gray-700">
                        <li>You may request access, correction, or deletion of your personal data.</li>
                        <li>Contact us at <a href="mailto:info@visitcamsur.com" class="text-gray-900 underline">info@visitcamsur.com</a> for any privacy concerns.</li>
                    </ul>
                </section>
                <p class="text-gray-500 text-sm mt-8">
                    This policy may be updated from time to time. Please check this page for the latest information.
                </p>
            </div>
        </div>
        <AppFooter />
    </div>
</template>
