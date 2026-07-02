<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
import { route } from 'ziggy-js';

type Category = {
    label: string;
    icon: string;
    bg: string;
    slug?: string;
    url?: string;
};

const categories: Category[] = [
    // { label: 'Tour Package', icon: '/images/Tour Package.svg', bg: 'bg-blue-600', slug: 'tour-package'},
    // { label: 'What to do', icon: '/images/What to do.svg', bg: 'bg-green-500', slug: 'what-to-do'},
    // { label: 'Destination', icon: '/images/Destination.svg', bg: 'bg-yellow-400', slug: 'destination' },
    // { label: 'Hotels', icon: '/images/Hotel.svg', bg: 'bg-orange-400', slug: 'hotels' },
    // { label: 'Foods', icon: '/images/Food.svg', bg: 'bg-red-500', slug: 'foods' },
    // { label: 'Lake', icon: '/images/Lake.svg', bg: 'bg-purple-600', slug: 'lake' },
    { label: 'CWC', icon: '/images/Home Assets/CWC-Black.png', bg: 'bg-[#fadc3f]', slug: 'cwc' },
    { label: 'Pili Grove Golf Club', icon: '/images/Home Assets/Pili Groove Logo.png', bg: 'bg-[#226951]', slug: 'pili-grove' },
    { label: 'CamSur Pickleball Club', icon: '/images/Home Assets/Pickleball.png', bg: 'bg-[#4baccf]', url: 'https://pickleball.camsur.com/' },
    { label: 'Villa del Rey Accommodation', icon: '/images/Home Assets/Villa Del Rey.png', bg: 'bg-[#205096]', slug: 'villa-del-rey' },
    { label: 'Gota Village Resort', icon: '/images/Home Assets/GOTA-White.png', bg: 'bg-[#5e99e1]', slug: 'gota' },
];

categories.forEach((cat: Category) => {
    if (cat.slug) {
        import(`../Pages/${cat.label.replace(/\s+/g, '')}.vue`).catch(() => {});
    }
});

const fallbackIcon = '/images/More.svg';

function getCategoryIcon(icon: string) {
    return icon || fallbackIcon;
}

function getCategoryHref(cat: Category): string {
    if (cat.url) {
        return cat.url;
    }

    return route('categories.show', { slug: cat.slug! });
}

function isExternalCategory(cat: Category): boolean {
    return Boolean(cat.url);
}

function navigateToExternalUrl(event: MouseEvent, url: string) {
    event.preventDefault();
    window.location.assign(url);
}
</script>

<template>
    <section class="z-10">
        <div class="container mx-auto px-4 my-10">
            <div class="flex flex-wrap justify-center gap-3 sm:gap-6">
                <div
                    v-for="cat in categories"
                    :key="cat.label"
                    class="flex w-full max-w-[105px] md:max-w-[200px] flex-col items-center"
                >
                    <a
                        v-if="isExternalCategory(cat)"
                        :href="cat.url"
                        class="block w-full cursor-pointer"
                        @click="navigateToExternalUrl($event, cat.url!)"
                    >
                        <div
                            :class="[
                                'mx-auto flex h-20 w-20 items-center justify-center rounded-full sm:h-24 sm:w-24 md:h-36 md:w-36',
                                cat.bg,
                            ]"
                        >
                            <img
                                :src="getCategoryIcon(cat.icon)"
                                :alt="cat.label"
                                class="h-14 w-14 object-contain sm:h-16 sm:w-16 md:h-24 md:w-24"
                            />
                        </div>
                        <strong>
                            <span
                                class="mt-3 block w-full text-center text-xs leading-tight text-gray-700 sm:text-base md:text-lg break-words"
                                v-html="cat.label"
                            ></span>
                        </strong>
                    </a>
                    <Link
                        v-else
                        :href="getCategoryHref(cat)"
                        preserve-scroll
                        preserve-state
                        class="block w-full"
                    >
                        <div
                            :class="[
                                'mx-auto flex h-20 w-20 items-center justify-center rounded-full sm:h-24 sm:w-24 md:h-36 md:w-36',
                                cat.bg,
                            ]"
                        >
                            <img
                                :src="getCategoryIcon(cat.icon)"
                                :alt="cat.label"
                                class="h-14 w-14 object-contain sm:h-16 sm:w-16 md:h-24 md:w-24"
                            />
                        </div>
                        <strong>
                            <span
                                class="mt-3 block w-full text-center text-xs leading-tight text-gray-700 sm:text-base md:text-lg break-words"
                                v-html="cat.label"
                            ></span>
                        </strong>
                    </Link>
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
