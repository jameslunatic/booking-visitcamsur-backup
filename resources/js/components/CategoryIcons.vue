<script setup lang="ts">
import { Link } from '@inertiajs/vue3';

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

const fallbackIcon = '/images/More.svg';

function getCategoryIcon(icon: string): string {
    return icon || fallbackIcon;
}

// Build the internal href directly from the slug instead of relying on
// Ziggy's route() helper. Ziggy validates the slug against the route's
// `wheres` constraint and THROWS if it doesn't match — a single bad slug
// would crash the whole component and hide every icon. A plain path avoids
// that failure mode entirely while still working with Inertia's <Link>.
function getInternalHref(cat: Category): string {
    return cat.slug ? `/${cat.slug}` : '#';
}

function isExternalCategory(cat: Category): boolean {
    return Boolean(cat.url);
}
</script>

<template>
    <section class="z-10">
        <div class="container mx-auto my-10 px-4">
            <div class="flex flex-wrap justify-center gap-3 sm:gap-6">
                <div
                    v-for="cat in categories"
                    :key="cat.label"
                    class="flex w-full max-w-[105px] flex-col items-center md:max-w-[200px]"
                >
                    <!-- External destination (e.g. CamSur Pickleball) -->
                    <a
                        v-if="isExternalCategory(cat)"
                        :href="cat.url"
                        class="block w-full cursor-pointer"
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
                                class="mt-3 block w-full break-words text-center text-xs leading-tight text-gray-700 sm:text-base md:text-lg"
                                v-html="cat.label"
                            ></span>
                        </strong>
                    </a>

                    <!-- Internal Inertia page -->
                    <Link
                        v-else
                        :href="getInternalHref(cat)"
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
                                class="mt-3 block w-full break-words text-center text-xs leading-tight text-gray-700 sm:text-base md:text-lg"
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
