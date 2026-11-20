<script setup lang="ts">
import { computed, ref, watch } from 'vue';

const props = withDefaults(
    defineProps<{
        name: string;
        src?: string | null;
        ratio?: string;
        alt?: string;
        dark?: boolean;
        fill?: boolean;
        position?: string;
        fit?: 'cover' | 'contain';
        tone?: 'default' | 'brown';
        detail?: string;
    }>(),
    {
        src: '',
        ratio: '3/2',
        alt: '',
        dark: false,
        fill: false,
        position: 'center',
        fit: 'cover',
        tone: 'default',
        detail: '',
    },
);

const failed = ref(false);

watch(
    () => props.src,
    () => {
        failed.value = false;
    },
);

const showImage = computed(() => Boolean(props.src) && !failed.value);
</script>

<template>
    <div
        class="relative overflow-hidden"
        :class="fill ? 'h-full w-full' : 'w-full'"
        :style="fill ? undefined : { aspectRatio: ratio }"
    >
        <img
            v-if="showImage"
            :src="src || undefined"
            :alt="alt"
            draggable="false"
            class="h-full w-full"
            :class="fit === 'contain' ? 'object-contain' : 'object-cover'"
            :style="{ objectPosition: position }"
            @dragstart.prevent
            @error="failed = true"
        />
        <div
            v-else
            class="absolute inset-0 flex items-start p-3"
            :class="tone === 'brown' ? 'bg-[#7a5a3c] text-[#f3e6d8]' : dark ? 'bg-[#1a3148] text-white/85' : 'bg-[#d9d3c8] text-[#3d3832]'"
        >
            <span class="text-xs font-medium tracking-wide">
                {{ name }}
                <span v-if="detail" class="mt-1 block font-normal">{{ detail }}</span>
            </span>
        </div>
    </div>
</template>
