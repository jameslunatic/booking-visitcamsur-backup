<script setup lang="ts">
import { computed } from 'vue';

// "★ 4.5 · 12 reviews" for the top of a details page. Renders nothing without reviews.
const props = defineProps<{
    average?: number | string | null;
    total?: number | string | null;
}>();

const avg = computed(() => Number(props.average) || 0);
const count = computed(() => Number(props.total) || 0);
const visible = computed(() => avg.value > 0 && count.value > 0);
const rounded = computed(() => avg.value.toFixed(1));
</script>

<template>
    <a
        v-if="visible"
        href="#reviews"
        class="flex items-center gap-1 text-slate-700 hover:text-slate-900"
        :aria-label="`${$t('reviews.starsLabel', { rating: rounded })}, ${count === 1 ? $t('reviews.countOne') : $t('reviews.countOther', { count })}`"
        data-testid="rating-summary"
    >
        <svg class="h-4 w-4 text-yellow-400 md:h-5 md:w-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
            <path
                d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z"
            />
        </svg>
        <span class="text-sm font-semibold md:text-base" aria-hidden="true">{{ rounded }}</span>
        <span class="text-xs text-slate-500 underline-offset-2 hover:underline md:text-sm" aria-hidden="true">
            · {{ count === 1 ? $t('reviews.countOne') : $t('reviews.countOther', { count }) }}
        </span>
    </a>
</template>
