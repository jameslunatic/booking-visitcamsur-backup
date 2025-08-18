<script setup lang="ts">
const props = defineProps<{
    categoryData: any
}>();
defineOptions({
  name: "Islands"
})
</script>
<template>
<div class="">
    <h1>ISLANDS COMPONENT</h1>
    <pre>{{ props.categoryData }}</pre>
</div>

</template>