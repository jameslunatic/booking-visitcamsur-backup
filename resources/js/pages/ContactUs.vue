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
        class="relative flex min-h-screen flex-col bg-gradient-to-b from-[var(--color-skyblue)] via-[var(--color-skyblue-light)] to-[var(--color-skyblue)]"
        style="background: linear-gradient(to bottom, var(--color-skyblue) 0%, var(--color-skyblue-light) 30%, var(--color-skyblue-light) 60%)"
    >
        <Head>
            <title>{{ $t('meta.contact.title') }}</title>
            <meta name="description" :content="$t('meta.contact.description')" />
            <link rel="canonical" href="https://qa.book.visitcamsur.com/contact-us" />
            <meta property="og:type" content="website" />
            <meta property="og:url" content="https://qa.book.visitcamsur.com/contact-us" />
            <meta property="og:title" :content="$t('meta.contact.title')" />
            <meta property="og:description" :content="$t('meta.contact.description')" />
            <meta property="og:image" content="https://qa.book.visitcamsur.com/images/Home%20Assets/bg3.jpg" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" :content="$t('meta.contact.title')" />
            <meta name="twitter:description" :content="$t('meta.contact.description')" />
            <meta name="twitter:image" content="https://qa.book.visitcamsur.com/images/Home%20Assets/bg3.jpg" />
        </Head>
        <!-- Background Image Overlay -->
        <div
            class="pointer-events-none absolute top-0 left-0 h-60 w-full bg-cover bg-center bg-no-repeat opacity-30 md:h-96"
            style="background-image: url('/images/bgg.png')"
        ></div>

        <AppHeader :user="user" :isLoading="isLoadingUser" overlay :on-light="false" />

        <div class="relative z-10 flex min-h-screen flex-col px-4 py-16 text-gray-900 md:px-0">
            <div class="mx-auto max-w-3xl px-2 sm:px-4">
                <h1 class="mb-12 text-2xl font-bold text-gray-900 sm:text-3xl md:text-4xl">{{ $t('contactPage.title') }}</h1>
                <div class="flex w-full flex-col items-start gap-8 md:flex-row md:items-stretch md:gap-32">
                    <section class="mb-2 w-full md:w-1/2">
                        <h2 class="mb-5 text-xl font-semibold sm:text-2xl">{{ $t('contactPage.customerSupport') }}</h2>
                        <div class="mb-4">
                            <p class="mt-3 mb-3 text-base font-medium sm:text-lg">{{ $t('contactPage.phone') }}</p>
                            <ul class="ml-6 list-disc text-base sm:text-lg">
                                <!-- <li>(+63) 999 889 3697</li> -->
                                <!-- <li>(+63) 917 895 4156</li> -->
                                <!-- <li>(+63) 977 294 4189</li> -->
                                <li>(+63) 969 591 8533</li>
                            </ul>
                        </div>
                        <div>
                            <p class="mt-3 mb-3 text-base font-medium sm:text-lg">{{ $t('contactPage.email') }}</p>
                            <ul class="ml-6 list-disc text-base sm:text-lg">
                                <li>booking@visitcamsur.com</li>
                            </ul>
                        </div>
                    </section>
                    <section class="mr-auto flex w-full flex-col border-2 md:w-1/2">
                        <h2 class="mb-3 text-xl font-semibold sm:text-2xl">{{ $t('contactPage.connect') }}</h2>
                        <div class="mr-auto flex flex-col">
                            <a
                                href="https://www.facebook.com/VisitCamsur/"
                                target="_blank"
                                aria-label="Facebook"
                                class="flex w-full justify-start space-x-4 rounded-lg p-3 text-lg transition-colors hover:bg-white/5 hover:text-blue-600 sm:text-xl md:w-auto"
                            >
                                <img src="/images/fbNew.svg" alt="Facebook" class="h-8 w-8 sm:h-10 sm:w-10" />
                                <span class="sm:inline">Facebook</span>
                            </a>
                            <a
                                href="https://x.com/visitcamsur"
                                target="_blank"
                                aria-label="X"
                                class="flex w-full justify-start space-x-4 rounded-lg p-3 text-lg transition-colors hover:bg-white/5 hover:text-blue-600 sm:text-xl md:w-auto"
                            >
                                <img src="/images/XNew.svg" alt="X" class="h-8 w-8 sm:h-10 sm:w-10" />
                                <span class="sm:inline">X</span>
                            </a>
                            <a
                                href="https://www.instagram.com/visitcamsur/"
                                target="_blank"
                                aria-label="Instagram"
                                class="flex w-full space-x-4 rounded-lg p-3 text-lg transition-colors hover:bg-white/5 hover:text-blue-600 sm:text-xl md:w-auto md:justify-start"
                            >
                                <img src="/images/instaNew.svg" alt="Instagram" class="h-8 w-8 sm:h-10 sm:w-10" />
                                <span class="sm:inline">Instagram</span>
                            </a>
                            <a
                                href="https://www.youtube.com/@VisitCamSurPH"
                                target="_blank"
                                aria-label="YouTube"
                                class="flex w-full justify-start space-x-4 rounded-lg p-3 text-lg transition-colors hover:bg-white/5 hover:text-blue-600 sm:text-xl md:w-auto"
                            >
                                <img src="/images/ytNew.svg" alt="YouTube" class="h-8 w-8 sm:h-10 sm:w-10" />
                                <span class="sm:inline">YouTube</span>
                            </a>
                            <a
                                href="https://www.tiktok.com/@visitcamsurph"
                                target="_blank"
                                aria-label="TikTok"
                                class="flex w-full justify-start space-x-4 rounded-lg p-3 text-lg transition-colors hover:bg-white/5 hover:text-blue-600 sm:text-xl md:w-auto"
                            >
                                <img src="/images/tiktokNew.svg" alt="Tiktok" class="h-8 w-8 sm:h-10 sm:w-10" />
                                <span class="sm:inline">TikTok</span>
                            </a>
                        </div>
                    </section>
                </div>
            </div>
        </div>
        <AppFooter />
    </div>
</template>
