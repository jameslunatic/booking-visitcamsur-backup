<script setup lang="ts">
import { ref } from 'vue';
import { Link } from '@inertiajs/vue3';
import { route } from 'ziggy-js';
const categories = [
    // { label: 'Tour Package', icon: '/images/Tour Package.svg', bg: 'bg-blue-600', slug: 'tour-package'},
    // { label: 'What to do', icon: '/images/What to do.svg', bg: 'bg-green-500', slug: 'what-to-do'},
    // { label: 'Destination', icon: '/images/Destination.svg', bg: 'bg-yellow-400', slug: 'destination' },
    // { label: 'Hotels', icon: '/images/Hotel.svg', bg: 'bg-orange-400', slug: 'hotels' },
    // { label: 'Foods', icon: '/images/Food.svg', bg: 'bg-red-500', slug: 'foods' },
    // { label: 'Lake', icon: '/images/Lake.svg', bg: 'bg-purple-600', slug: 'lake' },
    // { label: 'Islands', icon: '/images/Islands.svg', bg: 'bg-blue-400', slug: 'islands' },
    // { label: 'Beaches', icon: '/images/Beches.svg', bg: 'bg-green-400', slug: 'beaches' }, // typo in file, use Beches.svg
    { label: 'Discover CamSur', icon: 'images/DiscoverCamSur.svg', bg: 'bg-[#FFDB58]', slug: 'waterfalls' },
    { label: 'Travel Guide', icon: 'images/Travel-Guide.svg', bg: 'bg-[#FFDB58]', slug: 'mountains' },
    { label: 'CWC', icon: '/images/CWC-White.svg', bg: 'bg-[#FFDB58]', slug: 'hotspring' },
    { label: 'Pili Grove', icon: '/images/pili-grove-white.svg', bg: 'bg-[#FFDB58]', slug: 'more' },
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
    <section class="py-3 md:py-2 z-10">
        <div class="container mx-auto max-w-6xl px-4">
            <div class="flex gap-3 justify-center md:gap-6 overflow-x-auto scrollbar-hide md:pb-0">
                <div v-for="cat in categories" :key="cat.label"  class="flex w-full max-w-[60px] md:min-w-[70px] md:max-w-[260px] flex-col items-center justify-center flex-shrink-0">
                    <div :class="['flex h-12 w-12 md:h-12 md:w-65 items-center justify-center md:justify-normal rounded-full md:rounded-2xl', cat.bg]">
                        <Link :href="route('categories.show', { slug: cat.slug })" preserve-scroll preserve-state>
                        <img
                            :src="getCategoryIcon(cat.icon)"
                            :alt="cat.label"
                            class="h-8 w-8 mx-auto items-center justify-center md:justify-normal md:mx-4 md:h-8 md:w-8"
                            style="filter: brightness(0) invert(1)"
                            @error="
                                (event) => {
                                    const t = event.target as HTMLImageElement;
                                    if (t) t.src = fallbackIcon;
                                }
                            "
                        />
                        
                        </Link>
                        <span class="hidden font-semibold md:inline md:text-center md:text-xs md:text-gray-700 whitespace-nowrap">
                            {{ cat.label }}
                        </span>
                    </div>
                        <span
                        class="md:hidden mt-1 text-center font-semibold text-xs text-gray-700 w-16 h-10 block leading-tight"
                        v-html="cat.label"
                        ></span>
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