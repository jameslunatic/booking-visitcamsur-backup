<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import CategoryIcons from '@/components/CategoryIcons.vue';
import { Link } from '@inertiajs/vue3';
import { onMounted, onUnmounted, ref, watch } from 'vue';
import axios from 'axios';

const props = defineProps<{
  slug: string;
  label: string;
}>();

const categoryData = ref<any>(null);

const loadCategory = async () => {
    const res = await fetch(`/categories/${props.slug}`);
    categoryData.value = await res.json();
}

onMounted(loadCategory);
watch(() => props.slug, );
</script>

<template>
  <div class="flex min-h-screen flex-col bg-white">
    <AppHeader :user="user"/>
    <CategoryIcons />
    <h1 class="text-2xl font-bold">{{ label }}</h1>

    <div v-if="categoryData">
      <p class="text-gray-600">Loaded category: {{ props.slug }}</p>
      <!-- Display your category-specific content here -->
    </div>

    <div v-else>
      <p>Loading category data...</p>
    </div>
    <AppFooter />
  </div>
</template>