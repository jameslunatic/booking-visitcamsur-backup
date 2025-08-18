<script setup lang="ts">
const props = defineProps<{
    categoryData: any
}>();
defineOptions({
  name: "Foods"
})
</script>
<template>
<div class="">
    <h1>FOOD COMPONENT</h1>
    <pre>{{ props.categoryData }}</pre>
</div>

</template>