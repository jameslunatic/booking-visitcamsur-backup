<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
    categoryData: any
}>();
defineOptions({
  name: "Lake"
})
const lakes = computed(() => {
  return props.categoryData?.filter((item: { category: { name: string; }; }) => item.category?.name === 'Lakes') || []
})
</script>
<template>
<div class="">
    <h1>LAKE COMPONENT</h1>
    <pre v-for="item in lakes">{{ item.title }}</pre>
</div>

</template>