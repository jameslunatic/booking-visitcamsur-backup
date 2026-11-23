<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import Breadcrumbs from '@/components/Breadcrumbs.vue';
import { t } from '@/utils/i18n';
import { Head } from '@inertiajs/vue3';
import axios from 'axios';
import { computed, onMounted, ref, watch } from 'vue';
import Foods from './Categories/Foods.vue';
import Gota from './Categories/Gota.vue';
import Hotels from './Categories/Hotels.vue';
import Hotspring from './Categories/Hotspring.vue';
import Islands from './Categories/Islands.vue';
import Lake from './Categories/Lake.vue';
import Mountains from './Categories/Mountains.vue';
import Pickleball from './Categories/PickleBall.vue';
import PiliGrove from './Categories/PiliGrove.vue';
import TourPackages from './Categories/TourPackages_old.vue';
import Waterfalls from './Categories/Waterfalls.vue';
import WhatToDo from './Categories/What-to-do.vue';
import CWC from './CWC.vue';
import Destinations from './Destinations.vue';
import Experiences from './Experiences.vue';
import VillaDelRey from './Villas/VillaDelRey.vue';

const props = defineProps<{
    slug: string;
    label: string;
}>();

const headerlessSlugs = ['what-to-do', 'hotels', 'foods', 'lake', 'islands', 'waterfalls', 'hotspring'];
const showSharedHeader = computed(() => headerlessSlugs.includes(props.slug));

const SITE_URL = 'https://qa.book.visitcamsur.com';

type SeoEntry = {
    title: string;
    description: string;
    keywords: string;
    image: string;
};

const seoMap: Record<string, SeoEntry> = {
    cwc: {
        title: 'CamSur Watersports Complex | VisitCamSur',
        description: 'Ride the cable park at CamSur Watersports Complex, with wakeboarding, wakeskating, and Zeach Bar beside the lake.',
        keywords: 'CWC, CamSur Watersports Complex, wakeboarding Philippines, wakeskating, cable park, Zeach Bar, CamSur watersports',
        image: '/images/CWC Assets/bgx.jpg',
    },
    'pili-grove': {
        title: 'Pili Grove Golf Club | VisitCamSur',
        description: 'Play nine scenic holes at Pili Grove Golf Club, with Mt. Isarog views, equipment rentals, and options for every skill level.',
        keywords: 'Pili Grove, Pili Grove Golf Club, golf CamSur, 9-hole course, Mt. Isarog golf, executive golf, Bicol golf course',
        image: '/images/Pili Grove Assets/PILI BG.png',
    },
    'camsur-pickleball': {
        title: 'CamSur Pickleball Club | VisitCamSur',
        description: 'Find courts, coaching, and pickleball activities for all skill levels at the CamSur Pickleball Club.',
        keywords: 'CamSur Pickleball, pickleball Philippines, pickleball CamSur, pickleball courts, pickleball lessons',
        image: '/images/Pickleball Assets/pickleball/bg.png',
    },
    gota: {
        title: 'Gota Village Resort | VisitCamSur',
        description: 'Stay by the beach at Gota Village Resort in Caramoan, and explore island-hopping trips and the coastline of CamSur.',
        keywords: 'Gota Village, Gota Village Resort, Caramoan resort, Survivor location Philippines, CamSur beach resort, island hopping Caramoan',
        image: '/images/Gota Assets/bg-1.jpg',
    },
    'villa-del-rey': {
        title: 'Villa Del Rey Stays | VisitCamSur',
        description: 'Choose villas, cabins, Dwell rooms, and cabanas at Villa Del Rey in CamSur, then book your preferred stay.',
        keywords: 'Villa Del Rey, Villa Del Rey CamSur, CamSur villas, CamSur cabins, CamSur accommodations, luxury resort CamSur',
        image: '/images/Villas/Villa BG.png',
    },
    experiences: {
        title: 'Discover CamSur | VisitCamSur',
        description: 'Explore CamSur through wakeboarding, ATV rides, island hopping, mountain biking, waterfall treks, and local tours.',
        keywords: 'CamSur experiences, CamSur activities, island hopping Caramoan, mountain biking CamSur, ATV adventures, waterfall trekking',
        image: '/images/Home Assets/bg2.jpg',
    },
    'tour-package': {
        title: 'Tours & Activities | VisitCamSur',
        description: 'Browse CamSur tours for Caramoan island hopping, Mt. Isarog hikes, waterfall trips, and more.',
        keywords: 'CamSur tour packages, CamSur tours, Caramoan tour packages, Bicol travel packages, CamSur day tours',
        image: '/images/Website Home copy.jpg',
    },
    destination: {
        title: 'CamSur Destinations | VisitCamSur',
        description: 'Plan a visit to CamSur destinations including Caramoan, Tigaon, Libmanan, Pasacao, Siruma, and Lagonoy.',
        keywords: 'CamSur destinations, Caramoan, Tigaon, Libmanan, Pasacao, Siruma, Lagonoy, CamSur places to visit',
        image: '/images/Home Assets/bg3.jpg',
    },
    'what-to-do': {
        title: 'Things to Do in CamSur | VisitCamSur',
        description: 'Find things to do in CamSur, from watersports and outdoor adventures to cultural tours and local dining.',
        keywords: 'what to do CamSur, CamSur activities, things to do Bicol, CamSur adventures',
        image: '/images/Home Assets/bg4.jpg',
    },
    hotels: {
        title: 'CamSur Hotels & Stays | VisitCamSur',
        description: 'Compare hotels, resorts, and other places to stay across CamSur, from Naga City to Caramoan.',
        keywords: 'CamSur hotels, CamSur hotels, Naga City hotels, Caramoan accommodations, CamSur resorts',
        image: '/images/Home Assets/Villas.png',
    },
    foods: {
        title: 'CamSur Food & Bicolano Cuisine | VisitCamSur',
        description: 'Discover Bicolano cuisine in CamSur, including local favorites, pili products, Bicol Express, and laing.',
        keywords: 'Bicolano food, pili nuts, Bicol Express, laing, CamSur food, CamSur cuisine',
        image: '/images/Food.svg',
    },
    islands: {
        title: 'CamSur Islands & Island Hopping | VisitCamSur',
        description: 'Explore the Caramoan islands with white-sand beaches, coastal scenery, and island-hopping opportunities.',
        keywords: 'Caramoan islands, CamSur islands, island hopping Philippines, Caramoan island hopping, Matukad Island, Lahos Island',
        image: '/images/Islands.svg',
    },
    beaches: {
        title: 'CamSur Beaches & Coastal Getaways | VisitCamSur',
        description: 'Find CamSur beaches, quiet coves, and beachfront stays, including the shores around Caramoan.',
        keywords: 'CamSur beaches, CamSur beaches, Caramoan beaches, white sand beaches Bicol, beach resorts CamSur',
        image: '/images/Beches.svg',
    },
    waterfalls: {
        title: 'CamSur Waterfalls & Nature Trips | VisitCamSur',
        description: 'Plan nature trips to CamSur waterfalls, including Nalatala Falls, Malabsay Falls, and nearby trails.',
        keywords: 'CamSur waterfalls, Nalatala Falls, Malabsay Falls, CamSur waterfalls, waterfall trekking Bicol',
        image: '/images/Falls.svg',
    },
    mountains: {
        title: 'CamSur Mountains & Mt. Isarog Hikes | VisitCamSur',
        description: 'Discover Mt. Isarog and other CamSur mountain trails, with options for hikes and outdoor adventures.',
        keywords: 'Mt. Isarog, CamSur mountains, hiking CamSur, Mt. Isarog hike, Bicol mountains',
        image: '/images/Mountains.svg',
    },
    lake: {
        title: 'CamSur Lakes: Buhi, Bato & More | VisitCamSur',
        description: 'Visit Lake Buhi, Bato Lake, and other scenic lakes in CamSur for quiet waterside escapes and nature trips.',
        keywords: 'Lake Buhi, CamSur lakes, Bato Lake, sinarapan, CamSur lakes',
        image: '/images/Lake.svg',
    },
    hotspring: {
        title: 'CamSur Hot Springs & Wellness | VisitCamSur',
        description: 'Find natural hot springs in CamSur and plan a relaxing geothermal bath or wellness getaway.',
        keywords: 'CamSur hot springs, CamSur hot springs, geothermal Bicol, hot spring resorts',
        image: '/images/Hotsprings.svg',
    },
};

const seo = computed<SeoEntry>(() => {
    return (
        seoMap[props.slug] ?? {
            title: `${props.label} — Discover CamSur | VisitCamSur`,
            description: `Discover ${props.label} in CamSur. Book tours, accommodations, and experiences with VisitCamSur — Home of Survivor, Home of Adventure.`,
            keywords: `${props.label}, CamSur, VisitCamSur, CamSur tourism`,
            image: '/images/logo_blue.png',
        }
    );
});

const canonicalUrl = computed(() => `${SITE_URL}/${props.slug}`);
const ogImageUrl = computed(() => `${SITE_URL}${encodeURI(seo.value.image)}`);

type StructuredData = Record<string, any> | null;

const structuredDataMap: Record<string, StructuredData> = {
    cwc: {
        '@context': 'https://schema.org',
        '@type': 'TouristAttraction',
        name: 'CamSur Watersports Complex (CWC)',
        description: 'World-class cable park and largest in the Philippines at 6 hectares. Wakeboarding, wakeskating, and the Zeach Bar in CamSur.',
        url: `${SITE_URL}/cwc`,
        image: `${SITE_URL}/images/CWC Assets/bgx.jpg`,
        address: {
            '@type': 'PostalAddress',
            addressRegion: 'CamSur',
            addressCountry: 'PH',
        },
        touristType: ['Adventure travelers', 'Watersports enthusiasts', 'Wakeboarders'],
        publicAccess: true,
        isAccessibleForFree: false,
    },
    'pili-grove': {
        '@context': 'https://schema.org',
        '@type': 'TouristAttraction',
        name: 'Pili Grove Golf Club',
        description:
            'Newest 9-hole executive golf course south of Luzon, overlooking Mt. Isarog. Premium facilities and easy rentals for beginners and seasoned players.',
        url: `${SITE_URL}/pili-grove`,
        image: `${SITE_URL}/images/Pili Grove Assets/PILI BG.png`,
        address: {
            '@type': 'PostalAddress',
            addressRegion: 'CamSur',
            addressCountry: 'PH',
        },
        amenityFeature: [
            { '@type': 'LocationFeatureSpecification', name: 'Mt. Isarog view', value: true },
            { '@type': 'LocationFeatureSpecification', name: 'Gear rentals', value: true },
            { '@type': 'LocationFeatureSpecification', name: '9-hole executive course', value: true },
        ],
    },
    'camsur-pickleball': {
        '@context': 'https://schema.org',
        '@type': 'SportsActivityLocation',
        name: 'CamSur Pickleball Club',
        description: 'Premier pickleball facility in CamSur. World-class courts, lessons, and tournaments for all skill levels.',
        url: `${SITE_URL}/camsur-pickleball`,
        image: `${SITE_URL}/images/Pickleball Assets/pickleball/bg.png`,
        sport: 'Pickleball',
        address: {
            '@type': 'PostalAddress',
            addressRegion: 'CamSur',
            addressCountry: 'PH',
        },
    },
    gota: {
        '@context': 'https://schema.org',
        '@type': 'Resort',
        name: 'Gota Village Resort',
        description:
            'Gota Village Resort in Caramoan, CamSur — Home of Survivor, Home of Adventure. Beachfront cabanas, island hopping, and pristine white-sand experiences.',
        url: `${SITE_URL}/gota`,
        image: `${SITE_URL}/images/Gota Assets/bg-1.jpg`,
        address: {
            '@type': 'PostalAddress',
            addressLocality: 'Caramoan',
            addressRegion: 'CamSur',
            addressCountry: 'PH',
        },
        amenityFeature: [
            { '@type': 'LocationFeatureSpecification', name: 'Beachfront', value: true },
            { '@type': 'LocationFeatureSpecification', name: 'Island hopping', value: true },
            { '@type': 'LocationFeatureSpecification', name: 'Small Cabana', value: true },
        ],
    },
    'villa-del-rey': {
        '@context': 'https://schema.org',
        '@type': 'LodgingBusiness',
        name: 'Villa Del Rey',
        description: 'Premium accommodations in CamSur — Villas, Cabins, Dwell, and Cabanas. Luxurious comfort for your perfect CamSur getaway.',
        url: `${SITE_URL}/villa-del-rey`,
        image: `${SITE_URL}/images/Villas/Villa%20BG.png`,
        address: {
            '@type': 'PostalAddress',
            addressRegion: 'CamSur',
            addressCountry: 'PH',
        },
        amenityFeature: [
            { '@type': 'LocationFeatureSpecification', name: 'Villas', value: true },
            { '@type': 'LocationFeatureSpecification', name: 'Cabins', value: true },
            { '@type': 'LocationFeatureSpecification', name: 'Dwell rooms', value: true },
            { '@type': 'LocationFeatureSpecification', name: 'Cabanas', value: true },
        ],
    },
};

const structuredDataJson = computed(() => {
    const data = structuredDataMap[props.slug];
    return data ? JSON.stringify(data) : '';
});

const categoryData = ref<any>(null);
const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

const loadCategory = async () => {
    const res = await fetch(`${API_BASE}/articles`);
    categoryData.value = await res.json();
};

const slugMap: Record<string, string> = {
    experiences: t('nav.experiences'),
    'tour-package': t('nav.tourPackages'),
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
    pickleball: 'Pickleball',
    gota: 'Gota',
};

const wtdBreadcrumbs = [
    { title: t('nav.experiences'), href: '/experiences' },
    { title: 'What to do', href: '/what-to-do' },
];

const breadcrumbItems = computed(() => [
    { title: t('nav.experiences'), href: '/experiences' },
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
    <Head>
        <title>{{ seo.title }}</title>
        <meta name="description" :content="seo.description" />
        <meta name="keywords" :content="seo.keywords" />
        <link rel="canonical" :href="canonicalUrl" />

        <meta property="og:type" content="website" />
        <meta property="og:url" :content="canonicalUrl" />
        <meta property="og:title" :content="seo.title" />
        <meta property="og:description" :content="seo.description" />
        <meta property="og:image" :content="ogImageUrl" />
        <meta property="og:image:alt" :content="seo.title" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" :content="seo.title" />
        <meta name="twitter:description" :content="seo.description" />
        <meta name="twitter:image" :content="ogImageUrl" />

        <component v-if="structuredDataJson" :is="'script'" type="application/ld+json" v-html="structuredDataJson"></component>
    </Head>

    <div
        class="relative flex min-h-screen flex-col"
        :class="props.slug !== 'tour-package' ? 'bg-white' : ''"
        :style="
            props.slug === 'tour-package'
                ? 'background: linear-gradient(to bottom, var(--color-skyblue) 0%, var(--color-skyblue-light) 30%, white 60%)'
                : ''
        "
    >
        <AppHeader v-if="showSharedHeader" :user="user" :isLoading="isLoadingUser" overlay :on-light="false" />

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
