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
    <div
        class="relative flex min-h-screen flex-col bg-gradient-to-b from-[var(--color-skyblue)] via-[var(--color-skyblue-light)] to-[var(--color-skyblue)]"
        style="background: linear-gradient(to bottom, var(--color-skyblue) 0%, var(--color-skyblue-light) 30%, var(--color-skyblue-light) 60%)"
    >
        <!-- Background Image Overlay -->
        <div
            class="pointer-events-none absolute top-0 left-0 h-96 w-full bg-cover bg-center bg-no-repeat opacity-30"
            style="background-image: url('/images/bgg.png')"
        ></div>

        <AppHeader :user="user" :isLoading="isLoadingUser"/>

        <div class="flex min-h-screen flex-col py-16 px-4 md:px-0 text-gray-900 relative z-10">
            <div class="max-w-3xl mx-auto">
                <h1 class="text-3xl font-bold mb-9 text-gray-900">Contact Us</h1>
                <div class="flex flex-row gap-32">
                    <section class="mb-12">
                        <h2 class="text-2xl font-semibold mb-5">Customer Support</h2>
                        <div class="mb-4">
                            <p class="font-medium mb-3 mt-3 text-lg">Phone:</p>
                            <ul class="ml-6 list-disc text-lg">
                                <!-- <li>(+63) 999 889 3697</li> -->
                                <!-- <li>(+63) 917 895 4156</li> -->
                                <li>(+63) 977 294 4189</li>
                            </ul>
                        </div>
                        <div>
                            <p class="font-medium mb-3 mt-3 text-lg">Email:</p>
                            <ul class="ml-6 list-disc text-lg">
                                <li>booking@visitcamsur.com</li>
                            </ul>
                        </div>
                    </section>
                    <section>
                        <h2 class="text-2xl font-semibold mb-7">Connect with us</h2>
                        <div class="grid grid-cols-2 gap-x-12 gap-y-10 mt-4">
                            <a href="https://www.facebook.com/VisitCamsur/" target="_blank" aria-label="Facebook" class="flex items-center space-x-4 hover:text-blue-600 transition-colors text-xl">
                                <img src="/images/fbNew.svg" alt="Facebook" class="h-8 w-8 md:h-10 md:w-10" />
                                <span class="hidden sm:inline">Facebook</span>
                            </a>
                            <a href="https://x.com/visitcamsur" target="_blank" aria-label="X" class="flex items-center space-x-4 hover:text-blue-600 transition-colors text-xl">
                                <img src="/images/XNew.svg" alt="X" class="h-8 w-8 md:h-10 md:w-10" />
                                <span class="hidden sm:inline">X</span>
                            </a>
                            <a href="https://www.instagram.com/visitcamsur/" target="_blank" aria-label="Instagram" class="flex items-center space-x-4 hover:text-blue-600 transition-colors text-xl">
                                <img src="/images/InstaNew.svg" alt="Instagram" class="h-8 w-8 md:h-10 md:w-10" />
                                <span class="hidden sm:inline">Instagram</span>
                            </a>
                            <a href="https://www.youtube.com/@VisitCamSurPH" target="_blank" aria-label="YouTube" class="flex items-center space-x-4 hover:text-blue-600 transition-colors text-xl">
                                <img src="/images/ytNew.svg" alt="YouTube" class="h-8 w-8 md:h-10 md:w-10" />
                                <span class="hidden sm:inline">YouTube</span>
                            </a>
                            <a href="https://www.tiktok.com/@visitcamsurph" target="_blank" aria-label="TikTok" class="flex items-center space-x-4 hover:text-blue-600 transition-colors text-xl">
                                <img src="/images/tiktokNew.svg" alt="Tiktok" class="h-8 w-8 md:h-10 md:w-10" />
                                <span class="hidden sm:inline">TikTok</span>
                            </a>
                        </div>
                    </section>
                </div>
            </div>
        </div>
        <AppFooter />
    </div>
</template>
