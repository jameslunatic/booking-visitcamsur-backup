<script setup lang="ts">
const props = defineProps<{
    categoryData: any
}>();
defineOptions({
  name: "Beaches"
})
</script>
<template>
<h1>BEACH COMPONENT</h1>
<pre>{{ props.categoryData }}</pre>
</template>