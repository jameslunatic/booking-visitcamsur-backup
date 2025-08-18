<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
    categoryData: any
}>();
defineOptions({
  name: "Waterfalls"
})
const waterfalls = computed(() => {
  return props.categoryData?.filter((item: { category: { name: string; }; }) => item.category?.name === 'Waterfalls') || []
})
</script>
<template>
<div class="">
    <h1>WATERFALLS COMPONENT</h1>
    <pre v-for="item in waterfalls">{{ item.title }}</pre>
</div>

</template>