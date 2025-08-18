<script setup lang="ts">
const props = defineProps<{
    categoryData: any
}>();
defineOptions({
  name: "Hotspring"
})
</script>
<template>
<div class="">
    <h1>HOTSPRING COMPONENT</h1>
    <pre>{{ props.categoryData }}</pre>
</div>

</template>