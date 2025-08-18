<script setup lang="ts">
const props = defineProps<{
    categoryData: any
}>();
defineOptions({
  name: "Lake"
})
</script>
<template>
<div class="">
    <h1>LAKE COMPONENT</h1>
    <pre>{{ props.categoryData }}</pre>
</div>

</template>