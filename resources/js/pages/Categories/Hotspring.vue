<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
    categoryData: any
}>();
defineOptions({
  name: "Hotspring"
})
const hotspring = computed(() => {
  return props.categoryData?.filter((item: { category: { name: string; }; }) => item.category?.name === 'Hotsprings') || []
})
</script>
<template>
<div class="">
    <h1>HOTSPRING COMPONENT</h1>
    <pre v-for="item in hotspring">{{ item.title }}</pre>
</div>

</template>