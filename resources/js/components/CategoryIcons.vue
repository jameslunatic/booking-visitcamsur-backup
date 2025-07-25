<script setup lang="ts">
import { ref } from 'vue';

const categories = [
    { label: 'Tour Package', icon: '/images/Tour Package.svg', bg: 'bg-blue-600' },
    { label: 'What to do', icon: '/images/What to do.svg', bg: 'bg-green-500' },
    { label: 'Destination', icon: '/images/Destination.svg', bg: 'bg-yellow-400' },
    { label: 'Hotels', icon: '/images/Hotel.svg', bg: 'bg-orange-400' },
    { label: 'Foods', icon: '/images/Food.svg', bg: 'bg-red-500' },
    { label: 'Lake', icon: '/images/Lake.svg', bg: 'bg-purple-600' },
    { label: 'Islands', icon: '/images/Islands.svg', bg: 'bg-blue-400' },
    { label: 'Beaches', icon: '/images/Beches.svg', bg: 'bg-green-400' }, // typo in file, use Beches.svg
    { label: 'Waterfalls', icon: '/images/Falls.svg', bg: 'bg-yellow-300' },
    { label: 'Mountains', icon: '/images/Mountains.svg', bg: 'bg-orange-500' },
    { label: 'Hotspring', icon: '/images/Hotsprings.svg', bg: 'bg-red-400' },
    { label: 'More', icon: '/images/More.svg', bg: 'bg-purple-400' },
];

const fallbackIcon = '/images/More.svg';

function getCategoryIcon(icon: string) {
    return icon || fallbackIcon;
}
</script>

<template>
    <section class="bg-white py-4">
        <div class="container mx-auto flex max-w-6xl gap-6 overflow-x-auto px-4">
            <div v-for="cat in categories" :key="cat.label" class="flex min-w-[70px] flex-col items-center">
                <div :class="['mb-1 flex items-center justify-center rounded-full', cat.bg]" style="width: 48px; height: 48px">
                    <img
                        :src="getCategoryIcon(cat.icon)"
                        :alt="cat.label"
                        class="h-6 w-6"
                        style="filter: brightness(0) invert(1)"
                        @error="
                            (event) => {
                                const t = event.target as HTMLImageElement;
                                if (t) t.src = fallbackIcon;
                            }
                        "
                    />
                </div>
                <span class="text-center text-xs text-gray-700">{{ cat.label }}</span>
            </div>
        </div>
    </section>
</template> 