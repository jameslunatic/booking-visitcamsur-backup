<script setup lang="ts">
const props = defineProps<{
    categoryData: any
}>();
defineOptions({
  name: "Hotels"
})
</script>
<template>
<div class="">
    <h1>HOTEL COMPONENT</h1>
    <pre>{{ props.categoryData }}</pre>
</div>

</template>