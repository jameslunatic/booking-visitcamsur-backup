<script setup lang="ts">
const props = defineProps<{
    categoryData: any
}>();
defineOptions({
  name: "Mountains"
})
</script>
<template>
<div class="">
    <h1>MOUNTAINS COMPONENT</h1>
    <pre>{{ props.categoryData }}</pre>
</div>

</template>