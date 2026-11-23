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
    <div
        class="relative flex min-h-screen flex-col bg-gradient-to-b from-[var(--color-skyblue)] via-[var(--color-skyblue-light)] to-transparent"
        style="background: linear-gradient(to bottom, var(--color-skyblue) 0%, var(--color-skyblue-light) 30%, transparent 60%)"
    >
        <!-- Background Image Overlay -->
        <div
            class="pointer-events-none absolute top-0 left-0 h-96 w-full bg-cover bg-center bg-no-repeat opacity-30"
            style="background-image: url('/images/bgg.png')"
        ></div>

        <Head>
            <title>{{ $t('meta.terms.title') }}</title>
            <meta name="description" :content="$t('meta.terms.description')" />
            <link rel="canonical" href="https://qa.book.visitcamsur.com/terms-of-use" />
            <meta property="og:type" content="website" />
            <meta property="og:url" content="https://qa.book.visitcamsur.com/terms-of-use" />
            <meta property="og:title" :content="$t('meta.terms.title')" />
            <meta property="og:description" :content="$t('meta.terms.description')" />
            <meta property="og:image" content="https://qa.book.visitcamsur.com/images/Visit%20CamSur%20Colored.png" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" :content="$t('meta.terms.title')" />
            <meta name="twitter:description" :content="$t('meta.terms.description')" />
            <meta name="twitter:image" content="https://qa.book.visitcamsur.com/images/Visit%20CamSur%20Colored.png" />
        </Head>

        <AppHeader :user="user" :isLoading="isLoadingUser" overlay :on-light="false" />

        <div class="relative z-10 flex min-h-screen flex-col bg-white">
            <div class="mx-auto max-w-3xl px-6 py-12">
                <h1 class="mb-6 text-3xl font-bold text-gray-900">{{ $t('termsPage.title') }}</h1>
                <p class="mb-6 text-gray-700">
                    {{ $t('termsPage.intro') }}
                </p>
                <section class="mb-8">
                    <h2 class="mb-2 text-xl font-semibold text-gray-900">{{ $t('termsPage.websiteTitle') }}</h2>
                    <ul class="ml-6 list-disc text-gray-700">
                        <li>{{ $t('termsPage.websiteLaw') }}</li>
                        <li>{{ $t('termsPage.websiteMisuse') }}</li>
                        <li>{{ $t('termsPage.websiteAccuracy') }}</li>
                    </ul>
                </section>
                <section class="mb-8">
                    <h2 class="mb-2 text-xl font-semibold text-gray-900">{{ $t('termsPage.bookingTitle') }}</h2>
                    <ul class="ml-6 list-disc text-gray-700">
                        <li>{{ $t('termsPage.bookingAvailability') }}</li>
                        <li>{{ $t('termsPage.bookingAccount') }}</li>
                        <li>{{ $t('termsPage.bookingCancel') }}</li>
                    </ul>
                </section>
                <section class="mb-8">
                    <h2 class="mb-2 text-xl font-semibold text-gray-900">{{ $t('termsPage.intellectualTitle') }}</h2>
                    <p class="text-gray-700">
                        {{ $t('termsPage.intellectualText') }}
                    </p>
                </section>
                <section class="mb-8">
                    <h2 class="mb-2 text-xl font-semibold text-gray-900">{{ $t('termsPage.liabilityTitle') }}</h2>
                    <p class="text-gray-700">
                        {{ $t('termsPage.liabilityText') }}
                    </p>
                </section>
                <section class="mb-8">
                    <h2 class="mb-2 text-xl font-semibold text-gray-900">{{ $t('termsPage.changesTitle') }}</h2>
                    <p class="text-gray-700">
                        {{ $t('termsPage.changesText') }}
                    </p>
                </section>
                <section class="mb-8">
                    <h2 class="mb-2 text-xl font-semibold text-gray-900">{{ $t('termsPage.contactTitle') }}</h2>
                    <p class="text-gray-700">
                        {{ $t('termsPage.contactText') }}
                    </p>
                </section>
                <p class="mt-8 text-sm text-gray-500">
                    {{ $t('termsPage.updated') }}
                </p>
            </div>
        </div>
        <AppFooter />
    </div>
</template>
