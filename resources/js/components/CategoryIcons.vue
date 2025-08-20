<script setup lang="ts">
import { ref } from 'vue';
import { Link } from '@inertiajs/vue3';
import { route } from 'ziggy-js';
const categories = [
    { label: 'Tour Package', icon: '/images/Tour Package.svg', bg: 'bg-blue-600', slug: 'tour-package'},
    { label: 'What to do', icon: '/images/What to do.svg', bg: 'bg-green-500', slug: 'experiences'},
    { label: 'Destination', icon: '/images/Destination.svg', bg: 'bg-yellow-400', slug: 'destination' },
    { label: 'Hotels', icon: '/images/Hotel.svg', bg: 'bg-orange-400', slug: 'hotels' },
    { label: 'Foods', icon: '/images/Food.svg', bg: 'bg-red-500', slug: 'foods' },
    { label: 'Lake', icon: '/images/Lake.svg', bg: 'bg-purple-600', slug: 'lake' },
    { label: 'Islands', icon: '/images/Islands.svg', bg: 'bg-blue-400', slug: 'islands' },
    { label: 'Beaches', icon: '/images/Beches.svg', bg: 'bg-green-400', slug: 'beaches' }, // typo in file, use Beches.svg
    { label: 'Waterfalls', icon: '/images/Falls.svg', bg: 'bg-yellow-300', slug: 'waterfalls' },
    { label: 'Mountains', icon: '/images/Mountains.svg', bg: 'bg-orange-500', slug: 'mountains' },
    { label: 'Hotspring', icon: '/images/Hotsprings.svg', bg: 'bg-red-400', slug: 'hotspring' },
    { label: 'More', icon: '/images/More.svg', bg: 'bg-purple-400', slug: 'more' },
];

categories.forEach(cat => {
  import(`../Pages/${cat.label.replace(/\s+/g, '')}.vue`).catch(() => {});
});

const fallbackIcon = '/images/More.svg';

function getCategoryIcon(icon: string) {
    return icon || fallbackIcon;
}
</script>

<template>
    <section class="bg-white py-3 md:py-4">
        <div class="container mx-auto max-w-6xl px-4">
            <div class="flex gap-3 md:gap-6 overflow-x-auto scrollbar-hide pb-2 md:pb-0">
                <div v-for="cat in categories" :key="cat.label"  class="flex min-w-[60px] md:min-w-[70px] flex-col items-center flex-shrink-0">
                    <div :class="['mb-1 flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full', cat.bg]">
                        <Link :href="route('categories.show', { slug: cat.slug })" preserve-scroll preserve-state>
                        <img
                            :src="getCategoryIcon(cat.icon)"
                            :alt="cat.label"
                            class="h-5 w-5 md:h-6 md:w-6"
                            style="filter: brightness(0) invert(1)"
                            @error="
                                (event) => {
                                    const t = event.target as HTMLImageElement;
                                    if (t) t.src = fallbackIcon;
                                }
                            "
                        />
                        </Link>
                    </div>
                    <span class="text-center text-xs text-gray-700 whitespace-nowrap">{{ cat.label }}</span>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
.scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
}
.scrollbar-hide::-webkit-scrollbar {
    display: none;
}
</style> 