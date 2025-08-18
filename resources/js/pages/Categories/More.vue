<script setup lang="ts">
const props = defineProps<{
    categoryData: any
}>();
defineOptions({
  name: "More"
})
</script>
<template>
<div class="">
    <h1>MORE COMPONENT</h1>
    <pre>{{ props.categoryData }}</pre>
</div>

</template>