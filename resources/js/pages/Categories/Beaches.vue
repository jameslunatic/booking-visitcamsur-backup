<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
    categoryData: any
}>();
const foods = computed(() => {
  return props.categoryData?.filter((item: { category: { name: string; }; }) => item.category?.name === 'Beaches') || []
})
defineOptions({
  name: "Beaches"
})
</script>
<template>
<h1>BEACH COMPONENT</h1>
<p v-for="item in foods">{{ item.title }}</p>
</template>