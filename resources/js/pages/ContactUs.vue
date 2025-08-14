<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue';
import AppFooter from '@/components/AppFooter.vue';
import { onMounted, onUnmounted, ref } from 'vue';
import axios from 'axios';

onMounted(() => {
    fetchUser();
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

<template>
  <AppHeader :user="user"/>
  <div class="flex min-h-screen flex-col bg-white py-10 px-4 md:px-0 text-gray-900">
    <div class="max-w-2xl mx-auto">
      <h1 class="text-3xl font-bold mb-6 text-gray-900">Contact Us</h1>
      <section class="mb-8">
        <h2 class="text-xl font-semibold mb-2">Customer Support</h2>
        <div class="mb-2">
          <span class="font-medium">Phone:</span>
          <ul class="ml-4 list-disc">
            <li>(+63) 912-345-6789</li>
            <li>(+63) 987-654-3210</li>
          </ul>
        </div>
        <div>
          <span class="font-medium">Email:</span>
          <ul class="ml-4 list-disc">
            <li>support@visitcamsur.com</li>
            <li>info@visitcamsur.com</li>
          </ul>
        </div>
      </section>
      <section>
        <h2 class="text-xl font-semibold mb-2">Connect with us</h2>
        <div class="flex flex-col gap-4 mt-2">
          <a href="https://facebook.com/visitcamsur" target="_blank" aria-label="Facebook" class="flex items-center space-x-2 hover:text-blue-600 transition-colors">
            <img src="/images/FB.svg" alt="Facebook" class="h-6 w-6 md:h-7 md:w-7" />
            <span class="hidden sm:inline">Facebook</span>
          </a>
          <a href="https://x.com/visitcamsur" target="_blank" aria-label="X" class="flex items-center space-x-2 hover:text-gray-800 transition-colors">
            <img src="/images/X Twitter.svg" alt="X" class="h-6 w-6 md:h-7 md:w-7" />
            <span class="hidden sm:inline">X</span>
          </a>
          <a href="https://instagram.com/visitcamsur" target="_blank" aria-label="Instagram" class="flex items-center space-x-2 hover:text-pink-500 transition-colors">
            <img src="/images/Insta.svg" alt="Instagram" class="h-6 w-6 md:h-7 md:w-7" />
            <span class="hidden sm:inline">Instagram</span>
          </a>
          <a href="https://youtube.com/@visitcamsur" target="_blank" aria-label="YouTube" class="flex items-center space-x-2 hover:text-red-600 transition-colors">
            <img src="/images/play youtube.svg" alt="YouTube" class="h-6 w-6 md:h-7 md:w-7" />
            <span class="hidden sm:inline">YouTube</span>
          </a>
          <a href="https://tiktok.com/@visitcamsur" target="_blank" aria-label="TikTok" class="flex items-center space-x-2 hover:text-black transition-colors">
            <img src="/images/Tiktok.svg" alt="Tiktok" class="h-6 w-6 md:h-7 md:w-7" />
            <span class="hidden sm:inline">TikTok</span>
          </a>
        </div>
      </section>
    </div>
  </div>
  <AppFooter />
</template>