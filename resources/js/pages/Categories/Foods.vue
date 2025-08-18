<script setup lang="ts">
import { computed } from 'vue';

 
const props = defineProps<{
    categoryData: any
}>();
const foods = computed(() => {
  return props.categoryData?.filter((item: { category: { name: string; }; }) => item.category?.name === 'Iconic Food') || []
})
defineOptions({
  name: "Foods"
})
</script>
<template>
<div class="">
    <h1>FOOD COMPONENT</h1>
    <pre v-for="item in foods">{{ item.title }}</pre>
</div>

</template>