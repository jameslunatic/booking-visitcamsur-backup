<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import CategoryIcons from '@/components/CategoryIcons.vue';
import { Link } from '@inertiajs/vue3';
import { onMounted, onUnmounted, ref, watch } from 'vue';
import axios from 'axios';
import Destinations from './Destinations.vue';
import Experiences from './Experiences.vue';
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
    <div v-if="categoryData">
        <div v-if="props.slug === 'what-to-do'">
            <Experiences />
        </div>
        <div v-if="props.slug === 'destination'">
            <Destinations />
        </div>
      <!-- Display your category-specific content here -->
    </div>

    <div v-else>
      <p>Loading category data...</p>
    </div>
    <AppFooter />
  </div>
</template>