<script setup lang="ts">
const props = defineProps<{
    categoryData: any
}>();
defineOptions({
  name: "Waterfalls"
})
</script>
<template>
<div class="">
    <h1>WATERFALLS COMPONENT</h1>
    <pre>{{ props.categoryData }}</pre>
</div>

</template>