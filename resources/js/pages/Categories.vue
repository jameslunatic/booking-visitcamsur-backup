<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import Breadcrumbs from '@/components/Breadcrumbs.vue';
import { Head } from '@inertiajs/vue3';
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

const SITE_URL = 'https://qa.book.visitcamsur.com';

type SeoEntry = {
    title: string;
    description: string;
    keywords: string;
    image: string;
};

const seoMap: Record<string, SeoEntry> = {
    cwc: {
        title: 'CamSur Watersports Complex (CWC) — World-Class Wakeboarding Cable Park | VisitCamSur',
        description: 'CamSur Watersports Complex (CWC) is the largest cable park in the country at 6 hectares. World-class wakeboarding, wakeskating, and the Zeach Bar in Camarines Sur.',
        keywords: 'CWC, CamSur Watersports Complex, wakeboarding Philippines, wakeskating, cable park, Zeach Bar, Camarines Sur watersports',
        image: '/images/CWC Assets/bgx.jpg',
    },
    'pili-grove': {
        title: 'Pili Grove Golf Club — Newest 9-Hole Course South of Luzon | VisitCamSur',
        description: 'Pili Grove Golf Club is the newest 9-hole executive golf course south of Luzon, overlooking Mt. Isarog. Premium facilities, easy rentals, perfect for beginners and seasoned players.',
        keywords: 'Pili Grove, Pili Grove Golf Club, golf Camarines Sur, 9-hole course, Mt. Isarog golf, executive golf, Bicol golf course',
        image: '/images/Pili Grove Assets/PILI BG.png',
    },
    'camsur-pickleball': {
        title: 'CamSur Pickleball Club — Premier Pickleball Facility in Camarines Sur | VisitCamSur',
        description: 'Play at the CamSur Pickleball Club, the premier pickleball destination in Camarines Sur. World-class courts, lessons, and tournaments for all skill levels.',
        keywords: 'CamSur Pickleball, pickleball Philippines, pickleball Camarines Sur, pickleball courts, pickleball lessons',
        image: '/images/Pickleball Assets/pickleball/bg.png',
    },
    gota: {
        title: 'Gota Village Resort — Home of Survivor, Home of Adventure | VisitCamSur',
        description: 'Gota Village Resort in Caramoan, Camarines Sur — Home of Survivor, Home of Adventure. Beachfront cabanas, island hopping, and pristine white-sand experiences.',
        keywords: 'Gota Village, Gota Village Resort, Caramoan resort, Survivor location Philippines, Camarines Sur beach resort, island hopping Caramoan',
        image: '/images/Gota Assets/bg-1.jpg',
    },
    'villa-del-rey': {
        title: 'Villa Del Rey — Villas, Cabins, Dwell & Cabanas in Camarines Sur | VisitCamSur',
        description: 'Villa Del Rey offers premium accommodations in Camarines Sur — Villas, Cabins, Dwell, and Cabanas. Book your perfect CamSur getaway in luxurious comfort.',
        keywords: 'Villa Del Rey, Villa Del Rey CamSur, Camarines Sur villas, CamSur cabins, CamSur accommodations, luxury resort Camarines Sur',
        image: '/images/logo_blue.png',
    },
    experiences: {
        title: 'CamSur Experiences — Adventures, Tours & Activities in Camarines Sur | VisitCamSur',
        description: 'Discover unforgettable experiences in Camarines Sur: mountain biking, ATV adventures, island hopping, waterfall trekking, wakeboarding, and more.',
        keywords: 'CamSur experiences, Camarines Sur activities, island hopping Caramoan, mountain biking CamSur, ATV adventures, waterfall trekking',
        image: '/images/logo_blue.png',
    },
    'tour-package': {
        title: 'CamSur Tour Packages — Curated Adventures Across Camarines Sur | VisitCamSur',
        description: 'Browse and book curated tour packages across Camarines Sur — Caramoan island hopping, Mt. Isarog hikes, waterfall tours, and more. Best prices guaranteed.',
        keywords: 'CamSur tour packages, Camarines Sur tours, Caramoan tour packages, Bicol travel packages, CamSur day tours',
        image: '/images/logo_blue.png',
    },
    destination: {
        title: 'CamSur Destinations — Top Places to Visit in Camarines Sur | VisitCamSur',
        description: 'Explore the best destinations in Camarines Sur: Caramoan, Tigaon, Libmanan, Pasacao, Siruma, Lagonoy. Beaches, waterfalls, mountains, and hot springs.',
        keywords: 'Camarines Sur destinations, Caramoan, Tigaon, Libmanan, Pasacao, Siruma, Lagonoy, CamSur places to visit',
        image: '/images/logo_blue.png',
    },
    'what-to-do': {
        title: 'What To Do in Camarines Sur — Top Activities & Experiences | VisitCamSur',
        description: 'Discover what to do in Camarines Sur — adventure activities, watersports, cultural tours, dining, and family-friendly experiences in CamSur.',
        keywords: 'what to do Camarines Sur, CamSur activities, things to do Bicol, CamSur adventures',
        image: '/images/logo_blue.png',
    },
    hotels: {
        title: 'CamSur Hotels & Accommodations — Book Your Stay in Camarines Sur | VisitCamSur',
        description: 'Find and book the best hotels and accommodations in Camarines Sur. From luxury resorts to budget-friendly stays across CamSur.',
        keywords: 'CamSur hotels, Camarines Sur hotels, Naga City hotels, Caramoan accommodations, CamSur resorts',
        image: '/images/logo_blue.png',
    },
    foods: {
        title: 'Iconic Foods of Camarines Sur — Bicolano Cuisine & Local Delicacies | VisitCamSur',
        description: 'Taste the iconic foods of Camarines Sur — pili nuts, Bicol Express, laing, and authentic Bicolano cuisine. Discover where to eat in CamSur.',
        keywords: 'Bicolano food, pili nuts, Bicol Express, laing, CamSur food, Camarines Sur cuisine',
        image: '/images/logo_blue.png',
    },
    islands: {
        title: 'Camarines Sur Islands — Caramoan Island Hopping & Beach Adventures | VisitCamSur',
        description: 'Explore the pristine islands of Camarines Sur, including the famous Caramoan group of islands. Island hopping tours, white-sand beaches, and crystal-clear waters.',
        keywords: 'Caramoan islands, CamSur islands, island hopping Philippines, Caramoan island hopping, Matukad Island, Lahos Island',
        image: '/images/logo_blue.png',
    },
    beaches: {
        title: 'Beaches of Camarines Sur — White Sand & Hidden Coves | VisitCamSur',
        description: 'Discover the best beaches in Camarines Sur — from Caramoan\'s white-sand shores to hidden coves and beachfront resorts. Plan your CamSur beach getaway.',
        keywords: 'CamSur beaches, Camarines Sur beaches, Caramoan beaches, white sand beaches Bicol, beach resorts CamSur',
        image: '/images/logo_blue.png',
    },
    waterfalls: {
        title: 'Waterfalls of Camarines Sur — Nalatala, Malabsay & Hidden Falls | VisitCamSur',
        description: 'Trek to the most stunning waterfalls in Camarines Sur — Nalatala Falls, Malabsay Falls, and other hidden gems. Best waterfall tours in CamSur.',
        keywords: 'CamSur waterfalls, Nalatala Falls, Malabsay Falls, Camarines Sur waterfalls, waterfall trekking Bicol',
        image: '/images/logo_blue.png',
    },
    mountains: {
        title: 'Mountains of Camarines Sur — Mt. Isarog Hiking & Adventures | VisitCamSur',
        description: 'Hike Mt. Isarog and other beautiful mountains in Camarines Sur. Trekking guides, day hikes, and mountain adventures.',
        keywords: 'Mt. Isarog, CamSur mountains, hiking Camarines Sur, Mt. Isarog hike, Bicol mountains',
        image: '/images/logo_blue.png',
    },
    lake: {
        title: 'Lakes of Camarines Sur — Lake Buhi, Bato Lake & More | VisitCamSur',
        description: 'Visit the scenic lakes of Camarines Sur — Lake Buhi (home of the sinarapan, world\'s smallest commercial fish), Bato Lake, and other natural wonders.',
        keywords: 'Lake Buhi, CamSur lakes, Bato Lake, sinarapan, Camarines Sur lakes',
        image: '/images/logo_blue.png',
    },
    hotspring: {
        title: 'Hot Springs of Camarines Sur — Natural Geothermal Baths | VisitCamSur',
        description: 'Relax in the natural hot springs of Camarines Sur. Discover therapeutic geothermal baths and wellness retreats in CamSur.',
        keywords: 'CamSur hot springs, Camarines Sur hot springs, geothermal Bicol, hot spring resorts',
        image: '/images/logo_blue.png',
    },
};

const seo = computed<SeoEntry>(() => {
    return seoMap[props.slug] ?? {
        title: `${props.label} — Discover Camarines Sur | VisitCamSur`,
        description: `Discover ${props.label} in Camarines Sur. Book tours, accommodations, and experiences with VisitCamSur — Home of Survivor, Home of Adventure.`,
        keywords: `${props.label}, Camarines Sur, VisitCamSur, CamSur tourism`,
        image: '/images/logo_blue.png',
    };
});

const canonicalUrl = computed(() => `${SITE_URL}/${props.slug}`);
const ogImageUrl = computed(() => `${SITE_URL}${seo.value.image}`);

type StructuredData = Record<string, any> | null;

const structuredDataMap: Record<string, StructuredData> = {
    cwc: {
        '@context': 'https://schema.org',
        '@type': 'TouristAttraction',
        name: 'CamSur Watersports Complex (CWC)',
        description: 'World-class cable park and largest in the Philippines at 6 hectares. Wakeboarding, wakeskating, and the Zeach Bar in Camarines Sur.',
        url: `${SITE_URL}/cwc`,
        image: `${SITE_URL}/images/CWC Assets/bgx.jpg`,
        address: {
            '@type': 'PostalAddress',
            addressRegion: 'Camarines Sur',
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
        description: 'Newest 9-hole executive golf course south of Luzon, overlooking Mt. Isarog. Premium facilities and easy rentals for beginners and seasoned players.',
        url: `${SITE_URL}/pili-grove`,
        image: `${SITE_URL}/images/Pili Grove Assets/PILI BG.png`,
        address: {
            '@type': 'PostalAddress',
            addressRegion: 'Camarines Sur',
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
        description: 'Premier pickleball facility in Camarines Sur. World-class courts, lessons, and tournaments for all skill levels.',
        url: `${SITE_URL}/camsur-pickleball`,
        image: `${SITE_URL}/images/Pickleball Assets/pickleball/bg.png`,
        sport: 'Pickleball',
        address: {
            '@type': 'PostalAddress',
            addressRegion: 'Camarines Sur',
            addressCountry: 'PH',
        },
    },
    gota: {
        '@context': 'https://schema.org',
        '@type': 'Resort',
        name: 'Gota Village Resort',
        description: 'Gota Village Resort in Caramoan, Camarines Sur — Home of Survivor, Home of Adventure. Beachfront cabanas, island hopping, and pristine white-sand experiences.',
        url: `${SITE_URL}/gota`,
        image: `${SITE_URL}/images/Gota Assets/bg-1.jpg`,
        address: {
            '@type': 'PostalAddress',
            addressLocality: 'Caramoan',
            addressRegion: 'Camarines Sur',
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
        description: 'Premium accommodations in Camarines Sur — Villas, Cabins, Dwell, and Cabanas. Luxurious comfort for your perfect CamSur getaway.',
        url: `${SITE_URL}/villa-del-rey`,
        image: `${SITE_URL}/images/logo_blue.png`,
        address: {
            '@type': 'PostalAddress',
            addressRegion: 'Camarines Sur',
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
