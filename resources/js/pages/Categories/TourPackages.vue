<script setup lang="ts">
const props = defineProps<{
    categoryData: any
}>();
defineOptions({
  name: "TourPackages"
})
</script>
<template>
<h1>TOUR PACKAGES COMPONENT</h1>
<pre>{{ props.categoryData }}</pre>
</template>