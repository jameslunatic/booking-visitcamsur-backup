<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
    categoryData: any
}>();
defineOptions({
  name: "Mountains"
})
const mountains = computed(() => {
  return props.categoryData?.filter((item: { category: { name: string; }; }) => item.category?.name === 'Mountains') || []
})
</script>
<template>
<div class="">
    <h1>MOUNTAINS COMPONENT</h1>
    <pre v-for="item in mountains">{{ item.title }}</pre>
</div>

</template>