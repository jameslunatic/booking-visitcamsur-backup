<template>
    <div>
        <component :is="page.component" v-bind="page.props" />
        <ToastContainer />
    </div>
</template>

<script setup lang="ts">
import { usePage } from '@inertiajs/vue3';
import ToastContainer from './components/ToastContainer.vue';

const page = usePage();
</script>
