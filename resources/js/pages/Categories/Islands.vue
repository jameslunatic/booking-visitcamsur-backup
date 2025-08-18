<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
    categoryData: any
}>();
defineOptions({
  name: "Islands"
})
const islands = computed(() => {
  return props.categoryData?.filter((item: { category: { name: string; }; }) => item.category?.name === 'Islands') || []
})
</script>
<template>
<div class="">
    <h1>ISLANDS COMPONENT</h1>
    <h1 v-for="item in islands">
      {{ item.title }}
    </h1>
</div>

</template>