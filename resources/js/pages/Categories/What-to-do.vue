<script setup lang="ts">
const props = defineProps<{
    categoryData: any
}>();
defineOptions({
  name: "WhatToDo"
})
</script>
<template>
<div class="">
    <h1>WHAT TO DO COMPONENT</h1>
    <pre>{{ props.categoryData }}</pre>
</div>

</template>