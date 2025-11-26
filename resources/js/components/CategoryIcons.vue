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
    { label: 'Pili Grove', icon: '/images/Home Assets/Pili Groove Logo.png', bg: 'bg-[#226951]', slug: 'more' },
    { label: 'CWC', icon: '/images/Home Assets/CWC SVG.svg', bg: 'bg-[#fadc3f]', slug: 'hotspring' },
    { label: 'Villa Del Rey', icon: 'images/Home Assets/Villa Del Rey.png', bg: 'bg-[#205096]', slug: 'mountains' },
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
    <section class="z-10">
        <div class="container mx-auto px-4">
            <div class="flex gap-3 justify-center md:gap-6 overflow-hidden scrollbar-hide">
                <div v-for="cat in categories" :key="cat.label"  class="flex w-full max-w-[60px] md:min-w-[70px] md:max-w-[260px] flex-col items-center justify-center flex-shrink-0">
                    <div :class="['flex h-12 w-12 md:h-28 md:w-28 items-center justify-center md:justify-center rounded-full', cat.bg]">
                        <Link :href="route('categories.show', {slug: cat.slug })" preserve-scroll preserve-state>
                        <img
                            :src="getCategoryIcon(cat.icon)"
                            :alt="cat.label"
                            class="h-10 w-auto items-center justify-center md:h-14"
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
                        <span
                        class="mt-1 text-center text-lg text-gray-700 w-30 h-10 block leading-tight"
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