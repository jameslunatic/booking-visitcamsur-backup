<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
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
        class="relative flex min-h-screen flex-col bg-gradient-to-b from-[var(--color-skyblue)] via-[var(--color-skyblue-light)] to-transparent"
        style="background: linear-gradient(to bottom, var(--color-skyblue) 0%, var(--color-skyblue-light) 30%, transparent 60%)"
    >
        <!-- Background Image Overlay -->
        <div
            class="pointer-events-none absolute top-0 left-0 h-96 w-full bg-cover bg-center bg-no-repeat opacity-30"
            style="background-image: url('/images/bgg.png')"
        ></div>

        <Head title="Help Center - Visit CamSur" />
        <AppHeader :user="user" :isLoading="isLoadingUser"/>

        <div class="flex min-h-screen flex-col bg-white px-4 py-8 md:px-16 relative z-10">
            <div class="max-w-3xl mx-auto py-12 px-6">
                <h1 class="text-3xl font-bold mb-4 text-gray-900">Help Center</h1>
                <section class="mb-8">
                    <h2 class="text-gray-900 text-xl font-semibold mb-2">Privacy Policy</h2>
                    <p class="text-gray-700 mb-4">
                        Your privacy is important to us. We are committed to safeguarding your personal information and ensuring transparency in how your data is collected, used, and protected.
                    </p>
                    <ul class="list-disc pl-6 text-gray-700">
                        <li>We only collect information necessary for booking and account management.</li>
                        <li>Your data is stored securely and never shared with third parties without your consent.</li>
                        <li>You can review, update, or delete your account information at any time.</li>
                        <li>For more details, please visit our full <a href="/privacy-policy" class="text-blue-600 underline">Privacy Policy</a> page.</li>
                    </ul>
                </section>
                <section class="mb-8">
                    <h2 class="text-gray-900 text-xl font-semibold mb-2">Frequently Asked Questions</h2>
                    <div class="mb-4">
                        <h3 class="text-gray-900 font-medium">How do I book a visit?</h3>
                        <p class="text-gray-700">Log in to your account, navigate to the booking page, and follow the instructions to reserve your visit.</p>
                    </div>
                    <div class="mb-4">
                        <h3 class="font-medium text-gray-900 ">How is my data protected?</h3>
                        <p class="text-gray-700">We use industry-standard security measures to protect your information. Only authorized personnel have access to your data.</p>
                    </div>
                    <div class="mb-4">
                        <h3 class="font-medium text-gray-900 ">Who can I contact for support?</h3>
                        <p class="text-gray-700">You can reach our support team at <a href="mailto:info@visitcamsur.com" class="text-blue-600 underline">info@visitcamsur.com</a>.</p>
                    </div>
                </section>
                <section>
                    <h2 class="text-gray-900 text-xl font-semibold mb-2">Contact Us</h2>
                    <p class="text-gray-700">
                        If you have any questions or concerns regarding your privacy or our services, please contact us at <a href="mailto:info@visitcamsur.com" class="text-blue-600 underline">info@visitcamsur.com</a>.
                    </p>
                </section>
            </div>
        </div>
        <AppFooter />
    </div>
</template>
