<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue';
import AppFooter from '@/components/AppFooter.vue';
import SeoHead from '@/components/SeoHead.vue';
import { absoluteAsset, namedUrl, webPage } from '@/utils/seo';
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
    <SeoHead
        :title="$t('meta.terms.title')"
        :description="$t('meta.terms.description')"
        :canonical="namedUrl('terms')"
        :image="absoluteAsset('/images/logo_blue.png')"
        :json-ld="webPage($t('meta.terms.title'), $t('meta.terms.description'), namedUrl('terms'))"
    />
    <div
        class="relative flex min-h-screen flex-col bg-gradient-to-b from-[var(--color-skyblue)] via-[var(--color-skyblue-light)] to-transparent"
        style="background: linear-gradient(to bottom, var(--color-skyblue) 0%, var(--color-skyblue-light) 30%, transparent 60%)"
    >
        <!-- Background Image Overlay -->
        <div
            class="pointer-events-none absolute top-0 left-0 h-96 w-full bg-cover bg-center bg-no-repeat opacity-30"
            style="background-image: url('/images/bgg.png')"
        ></div>

        <AppHeader :user="user" :isLoading="isLoadingUser"/>

        <div class="flex min-h-screen flex-col bg-white relative z-10">
            <div class="max-w-3xl mx-auto py-12 px-6">
                <h1 class="text-3xl font-bold text-gray-900 mb-6">Terms of Use</h1>
                <p class="text-gray-700 mb-6">
                    Welcome to Visit CamSur. By accessing or using our website, you agree to comply with and be bound by these Terms of Use. Please read them carefully.
                </p>
                <section class="mb-8">
                    <h2 class="text-xl font-semibold text-gray-900 mb-2">Use of Website</h2>
                    <ul class="list-disc ml-6 text-gray-700">
                        <li>You must use this website in accordance with all applicable laws and regulations.</li>
                        <li>You agree not to misuse the website or interfere with its proper functioning.</li>
                        <li>All information provided must be accurate and up-to-date.</li>
                    </ul>
                </section>
                <section class="mb-8">
                    <h2 class="text-xl font-semibold text-gray-900 mb-2">Bookings and Registration</h2>
                    <ul class="list-disc ml-6 text-gray-700">
                        <li>Bookings made through this website are subject to availability and confirmation.</li>
                        <li>You are responsible for maintaining the confidentiality of your account information.</li>
                        <li>We reserve the right to refuse or cancel bookings at our discretion.</li>
                    </ul>
                </section>
                <section class="mb-8">
                    <h2 class="text-xl font-semibold text-gray-900 mb-2">Intellectual Property</h2>
                    <p class="text-gray-700">
                        All content, trademarks, and materials on this website are owned by Visit CamSur or its licensors. You may not reproduce, distribute, or use any content without permission.
                    </p>
                </section>
                <section class="mb-8">
                    <h2 class="text-xl font-semibold text-gray-900 mb-2">Limitation of Liability</h2>
                    <p class="text-gray-700">
                        Visit CamSur is not liable for any damages arising from your use of the website or reliance on its content. The website is provided "as is" without warranties of any kind.
                    </p>
                </section>
                <section class="mb-8">
                    <h2 class="text-xl font-semibold text-gray-900 mb-2">Changes to Terms</h2>
                    <p class="text-gray-700">
                        We may update these Terms of Use at any time. Continued use of the website after changes constitutes your acceptance of the new terms.
                    </p>
                </section>
                <section class="mb-8">
                    <h2 class="text-xl font-semibold text-gray-900 mb-2">Contact Us</h2>
                    <p class="text-gray-700">
                        For questions or concerns about these Terms, please contact us at <a href="mailto:info@visitcamsur.com" class="text-gray-900 underline">info@visitcamsur.com</a>.
                    </p>
                </section>
                <p class="text-gray-500 text-sm mt-8">
                    Please review this page regularly for any changes.
                </p>
            </div>
        </div>
        <AppFooter />
    </div>
</template>
