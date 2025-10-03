<script setup lang="ts">
import { Link } from '@inertiajs/vue3';

interface Props {
    title: string;
    linkText?: string;
    linkHref?: string;
    subtitle?: string;
}

withDefaults(defineProps<Props>(), {
    linkText: 'See All',
    linkHref: '#',
    subtitle: '',
});
</script>

<template>
    <div class="overflow-hidden rounded-xl border-gray-100 bg-white shadow-sm">
        <!-- Header -->
        <div class="flex items-center justify-between bg-[var(--color-skyblue)] px-6 py-4">
            <div>
                <h2 class="text-lg font-bold text-white md:text-xl">{{ title }}</h2>
                <p v-if="subtitle" class="mt-1 text-sm text-white/90">{{ subtitle }}</p>
            </div>
            <!-- <Link v-if="linkText && linkHref" :href="linkHref" class="text-sm font-medium text-white transition-colors hover:text-white/80">
                {{ linkText }}
            </Link> -->
        </div>

        <!-- Content Slot -->
        <div class="p-6">
            <slot />
        </div>
    </div>
</template>
