<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import Breadcrumbs from '@/components/Breadcrumbs.vue';
import axios from 'axios';
import { computed, onMounted, ref, watch } from 'vue';
import Pickleball from './Categories/PickleBall.vue';
import Gota from './Categories/Gota.vue';
import Foods from './Categories/Foods.vue';
import Hotels from './Categories/Hotels.vue';
import Hotspring from './Categories/Hotspring.vue';
import Islands from './Categories/Islands.vue';
import Lake from './Categories/Lake.vue';
import PiliGrove from './Categories/PiliGrove.vue';
import Mountains from './Categories/Mountains.vue';
import TourPackages from './Categories/TourPackages_old.vue';
import Waterfalls from './Categories/Waterfalls.vue';
import WhatToDo from './Categories/What-to-do.vue';
import Destinations from './Destinations.vue';
import Experiences from './Experiences.vue';
import CWC from './CWC.vue';
import VillaDelRey from './Villas/Villas.vue'

const props = defineProps<{
    slug: string;
    label: string;
}>();

const categoryData = ref<any>(null);
const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

const loadCategory = async () => {
    const res = await fetch(`${API_BASE}/articles`);
    categoryData.value = await res.json();
};

const slugMap: Record<string, string> = {
    experiences: 'Experiences',
    'tour-package': 'Tour Packages',
    'what-to-do': 'What to do',
    destination: 'Destinations',
    hotels: 'Hotels',
    foods: 'Iconic Foods',
    lake: 'Lake',
    islands: 'Islands',
    beaches: 'Beaches',
    waterfalls: 'Waterfalls',
    mountains: 'Mountains',
    hotspring: 'Hot Spring',
    'pili-grove': 'Pili Grove',
    cwc: 'CWC',
    'villa-del-rey': 'Villa Del Rey',
    pickleball : 'Pickleball',
    gota: 'Gota'
};

const wtdBreadcrumbs = [
    { title: 'Experiences', href: '/experiences' },
    { title: 'What to do', href: '/what-to-do' },
];

const breadcrumbItems = computed(() => [
    { title: 'Experiences', href: '/experiences' },
    { title: slugMap[props.slug] || 'Details', href: '#' },
]);

onMounted(() => {
    loadCategory();
    fetchUser();
});

watch(() => props.slug, loadCategory);

const user = ref(null);
const isLoadingUser = ref(true);
const fetchUser = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
        isLoadingUser.value = false;
        return;
    }

    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

    try {
        const res = await axios.get(`${API_BASE}/user`);
        user.value = res.data;
        console.log(user.value);
    } catch (err) {
        console.error('Invalid token or expired', err);
        // logout();
    } finally {
        isLoadingUser.value = false;
    }
};
</script>

<template>
    <div
        class="relative flex min-h-screen flex-col"
        :class="props.slug !== 'tour-package' ? 'bg-white' : ''"
        :style="
            props.slug === 'tour-package'
                ? 'background: linear-gradient(to bottom, var(--color-skyblue) 0%, var(--color-skyblue-light) 30%, white 60%)'
                : ''
        "
    >
        <!-- <AppHeader :user="user" :isLoading="isLoadingUser" /> -->

        <!-- Background Image Overlay for Tour Packages (to show under transparent header) -->
        <div
            v-if="props.slug === 'tour-package'"
            class="pointer-events-none absolute top-0 left-0 h-96 w-full bg-cover bg-center bg-no-repeat opacity-30"
            style="background-image: url('/images/bgg.png')"
        ></div>

        <!-- <CategoryIcons /> -->
        <!-- <div
            v-if="
                props.slug === 'foods' ||
                props.slug === 'lake' ||
                props.slug === 'islands' ||
                props.slug === 'beaches' ||
                props.slug === 'waterfalls' ||
                props.slug === 'mountains' ||
                props.slug === 'hotspring'
            "
            class="container mx-auto max-w-6xl"
        >
            <Breadcrumbs :breadcrumbs="breadcrumbItems" class="mt-5 ml-4 flex min-w-screen" />
        </div> -->
        <div v-else-if="props.slug === 'what-to-do'" class="container mx-auto max-w-6xl">
            <Breadcrumbs :breadcrumbs="wtdBreadcrumbs" class="mt-5 ml-4 flex min-w-screen" />
        </div>
        <component
            :is="
                props.slug === 'experiences'
                    ? Experiences
                    : props.slug === 'what-to-do'
                      ? WhatToDo
                      : props.slug === 'tour-package'
                        ? TourPackages
                        : props.slug === 'destination'
                          ? Destinations
                          : props.slug === 'hotels'
                            ? Hotels
                            : props.slug === 'foods'
                              ? Foods
                              : props.slug === 'lake'
                                ? Lake
                                : props.slug === 'islands'
                                  ? Islands
                                    : props.slug === 'waterfalls'
                                      ? Waterfalls
                                      : props.slug === 'mountains'
                                        ? Mountains
                                        : props.slug === 'hotspring'
                                          ? Hotspring
                                          : props.slug === 'pili-grove'
                                            ? PiliGrove
                                            : props.slug === 'cwc'
                                            ? CWC
                                            : props.slug === 'villa-del-rey'
                                            ? VillaDelRey
                                            : props.slug === 'camsur-pickleball'
                                            ? Pickleball
                                            : props.slug === 'gota'
                                            ? Gota
                                            : null
            "
            :category-data="categoryData"
        />
        <!-- Display your category-specific content here -->

        <AppFooter />
    </div>
</template>
