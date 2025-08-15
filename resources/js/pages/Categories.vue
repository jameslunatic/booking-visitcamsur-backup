<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import CategoryIcons from '@/components/CategoryIcons.vue';
import { Link } from '@inertiajs/vue3';
import { onMounted, onUnmounted, ref, watch } from 'vue';
import axios from 'axios';
import Destinations from './Destinations.vue';
import Experiences from './Experiences.vue';
import Welcome from './Welcome.vue';
const props = defineProps<{
  slug: string;
  label: string;
}>();

const categoryData = ref<any>(null);

const loadCategory = async () => {
    const res = await fetch(`https://admin.visitcamsur.com/api/articles`);
    categoryData.value = await res.json();
}

onMounted(() => {
    loadCategory(); 
    fetchUser();
}
);

watch(() => props.slug, loadCategory);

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
  <div class="flex min-h-screen flex-col bg-white">
    <AppHeader :user="user"/>
    <CategoryIcons />
    <component :is="props.slug === 'what-to-do' ? Experiences
               : props.slug === 'destination' ? Destinations
               : props.slug === 'hotels' ? Welcome
               : props.slug === 'foods' ? Welcome 
               : props.slug === 'lake' ? Welcome 
               : props.slug === 'islands' ? Welcome
               : props.slug === 'beaches' ? Welcome
               : props.slug === 'waterfalls' ? Welcome
               : props.slug === 'mountains' ? Welcome
               : props.slug === 'spring' ? Welcome
               : props.slug === 'more' ? Welcome
               : null" />
      <!-- Display your category-specific content here -->

    <AppFooter />
  </div>
</template>