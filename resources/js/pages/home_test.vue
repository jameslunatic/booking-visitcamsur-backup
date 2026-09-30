<template>
    <Head>
        <title>Visit CamSur — Adventure Begins Here</title>
        <meta
            name="description"
            content="Discover Camarines Sur—from Caramoan and CWC to Mount Isarog, Lake Buhi, local festivals, resorts, and travel essentials."
        />
        <meta name="theme-color" content="#035095" />
    </Head>

    <div class="vc-home">
        <a class="skip-link" href="#main">Skip to content</a>

        <div class="hero" id="top">
            <img class="hero-poster" :src="heroPoster" alt="Adventure in Camarines Sur" />
            <video :key="heroVideo" class="hero-video" autoplay muted loop playsinline preload="metadata" :poster="heroPoster" aria-hidden="true">
                <source :src="heroVideo" type="video/mp4" />
            </video>

            <!-- Same site header as the home page (links, login/sign-up or account menu, cart, Book Now, mobile menu). -->
            <div class="site-header">
                <AppHeader :user="user" :is-loading="isLoadingUser" />
            </div>

            <div class="shell hero-content">
                <div class="hero-copy">
                    <p class="eyebrow">Camarines Sur, Philippines</p>
                    <h1>Adventure<br />begins here.</h1>
                    <p class="hero-lead">
                        From Caramoan’s turquoise coves to world-class wakeboarding, mountain trails and living Bicolano traditions—find your own
                        rhythm in CamSur.
                    </p>
                    <div class="hero-actions">
                        <a class="button" href="#discover">Explore CamSur <span class="arrow">↓</span></a>
                        <a class="button secondary" href="https://visitcamsur.com/" target="_blank" rel="noopener">Official visitor information</a>
                    </div>
                </div>
                <div class="hero-note">
                    <span>{{ COORDINATES }}</span>
                    <button type="button" class="copy-coords" :aria-label="coordsCopied ? 'Coordinates copied' : 'Copy coordinates'" @click="copyCoordinates">
                        <Check v-if="coordsCopied" :size="14" :stroke-width="2.5" />
                        <Copy v-else :size="14" :stroke-width="2.2" />
                    </button>
                    <span class="sr-only" aria-live="polite">{{ coordsCopied ? 'Copied' : '' }}</span>
                </div>
            </div>

            <!-- Jump links to this page's sections (moved here from the old top bar). -->
            <nav class="hero-dock" aria-label="On this page">
                <div class="dock-intro"><strong>Choose your CamSur</strong><span>Coast, mountain, culture or adrenaline</span></div>
                <a v-for="item in dockLinks" :key="item.href" class="dock-item" :href="item.href">
                    <strong>{{ item.label }}</strong><span>{{ item.hint }}</span>
                </a>
                <a class="button dock-cta" :href="BOOKING_URL" target="_blank" rel="noopener">Book your stay <span class="arrow">↗</span></a>
            </nav>
        </div>

        <main id="main">
            <section id="discover">
                <div class="shell">
                    <div class="intro-grid reveal">
                        <div>
                            <p class="eyebrow">Discover CamSur</p>
                            <h2>Wild by nature.<br />Warm by heart.</h2>
                        </div>
                        <p class="intro-copy">
                            Camarines Sur brings the Bicol landscape into one remarkable journey: island limestone, volcanic forests, quiet lakes, river
                            valleys and lively communities. Start with these signature places, then follow the road wherever it feels most alive.
                        </p>
                    </div>

                    <div class="mosaic">
                        <a v-for="place in places" :key="place.title" class="place-card reveal" :id="place.id" :href="place.url">
                            <img :src="media[place.media]" :alt="place.alt" loading="lazy" />
                            <span class="place-arrow" aria-hidden="true">↗</span>
                            <div class="card-copy">
                                <small>{{ place.kicker }}</small>
                                <h3>{{ place.title }}</h3>
                            </div>
                        </a>
                    </div>
                </div>
            </section>

            <section class="adventure" id="adventure">
                <div class="shell">
                    <div class="adventure-head reveal">
                        <div>
                            <p class="eyebrow">See &amp; do</p>
                            <h2>Make the landscape your playground.</h2>
                        </div>
                        <div v-if="experiences.length" class="activity-list" role="group" aria-label="CamSur experiences">
                            <button
                                v-for="(experience, index) in experiences"
                                :key="experience.id"
                                type="button"
                                class="activity-pill"
                                :class="{ active: activeExperience === index }"
                                :aria-pressed="activeExperience === index"
                                @click="activeExperience = index"
                            >
                                {{ experience.title }}
                            </button>
                        </div>
                        <div v-else class="activity-list" aria-label="Popular CamSur activities">
                            <span v-for="activity in activities" :key="activity" class="activity-pill">{{ activity }}</span>
                        </div>
                    </div>

                    <div
                        class="experience-carousel reveal"
                        role="region"
                        aria-roledescription="carousel"
                        :aria-label="currentExperience ? `${currentExperience.title}: places and activities` : 'Featured activities'"
                        tabindex="0"
                        @keydown.left.prevent="prevSlide"
                        @keydown.right.prevent="nextSlide"
                        @pointerdown="onPointerDown"
                        @pointerup="onPointerUp"
                        @click.capture="onCarouselClick"
                    >
                        <div class="carousel-viewport">
                            <div class="carousel-track" :style="{ transform: `translateX(-${slideIndex * 100}%)` }">
                                <div
                                    v-for="(slide, s) in slides"
                                    :key="`${currentExperience?.id ?? 'static'}-${s}`"
                                    class="carousel-slide adventure-grid"
                                    role="group"
                                    aria-roledescription="slide"
                                    :aria-label="`${s + 1} of ${slideCount}`"
                                    :aria-hidden="s !== slideIndex"
                                >
                                    <a
                                        v-if="slide[0]"
                                        class="feature-card"
                                        :href="slide[0].url"
                                        :aria-label="slide[0].linkLabel"
                                        :tabindex="s === slideIndex ? undefined : -1"
                                        draggable="false"
                                    >
                                        <img
                                            v-if="isNearSlide(s) && cardImage(slide[0])"
                                            :src="cardImage(slide[0])"
                                            :alt="slide[0].alt"
                                            draggable="false"
                                            @error="markImageFailed(slide[0])"
                                        />
                                        <div class="feature-info">
                                            <h3>{{ slide[0].title }}</h3>
                                            <p>{{ slide[0].description }}</p>
                                        </div>
                                    </a>
                                    <div class="feature-stack">
                                        <a
                                            v-for="feature in slide.slice(1, 3)"
                                            :key="feature.url"
                                            class="feature-card small"
                                            :href="feature.url"
                                            :aria-label="feature.linkLabel"
                                            :tabindex="s === slideIndex ? undefined : -1"
                                            draggable="false"
                                        >
                                            <img
                                                v-if="isNearSlide(s) && cardImage(feature)"
                                                :src="cardImage(feature)"
                                                :alt="feature.alt"
                                                draggable="false"
                                                @error="markImageFailed(feature)"
                                            />
                                            <div class="feature-info">
                                                <h3>{{ feature.title }}</h3>
                                                <p>{{ feature.description }}</p>
                                            </div>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div v-if="currentExperience" class="carousel-controls">
                            <p class="carousel-status" aria-live="polite">
                                <strong>{{ pad(slideIndex + 1) }}</strong> / {{ pad(slideCount) }}
                                <span>{{ currentExperience.title }}</span>
                            </p>
                            <div class="carousel-buttons">
                                <button type="button" class="carousel-arrow" :aria-label="prevLabel" @click="prevSlide">←</button>
                                <button type="button" class="carousel-arrow" :aria-label="nextLabel" :disabled="feedLoading" @click="nextSlide">→</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section class="packages" id="packages">
                <div class="shell">
                    <div class="packages-head reveal">
                        <div>
                            <p class="eyebrow">Stay &amp; experience</p>
                            <h2>Packages made for the way you travel.</h2>
                        </div>
                        <p>
                            Pair a comfortable CamSur stay with wakeboarding, golf, island time or an inland adventure. Browse featured official listings,
                            then complete availability and booking through Visit CamSur.
                        </p>
                    </div>

                    <div class="package-tabs reveal" role="tablist" aria-label="CamSur package types">
                        <button
                            class="package-tab"
                            id="stay-tab"
                            type="button"
                            role="tab"
                            :aria-selected="activeTab === 'stay'"
                            aria-controls="stay-packages"
                            @click="activeTab = 'stay'"
                        >
                            Accommodation packages
                        </button>
                        <button
                            class="package-tab"
                            id="activity-tab"
                            type="button"
                            role="tab"
                            :aria-selected="activeTab === 'activity'"
                            aria-controls="activity-packages"
                            @click="activeTab = 'activity'"
                        >
                            Activity packages
                        </button>
                    </div>

                    <div class="package-panel" id="stay-packages" role="tabpanel" aria-labelledby="stay-tab" v-show="activeTab === 'stay'">
                        <div class="package-grid">
                            <article v-for="pkg in stayPackages" :key="pkg.title" class="package-card reveal">
                                <div class="package-image">
                                    <img :src="pkg.image" :alt="pkg.alt" loading="lazy" /><span class="package-badge">{{ pkg.badge }}</span>
                                </div>
                                <div class="package-body">
                                    <span class="package-kicker">{{ pkg.kicker }}</span>
                                    <h3>{{ pkg.title }}</h3>
                                    <p class="package-description">{{ pkg.description }}</p>
                                    <div class="package-meta">
                                        <span v-for="meta in pkg.meta" :key="meta">{{ meta }}</span>
                                    </div>
                                    <div class="package-footer">
                                        <div class="package-price">
                                            <small>Listed package price</small><strong>{{ pkg.price }}</strong>
                                        </div>
                                        <a class="book-link" v-bind="linkAttrs(pkg.url)">View package <span>↗</span></a>
                                    </div>
                                </div>
                            </article>
                        </div>
                    </div>

                    <div class="package-panel" id="activity-packages" role="tabpanel" aria-labelledby="activity-tab" v-show="activeTab === 'activity'">
                        <div class="package-grid activities-grid">
                            <article v-for="pkg in activityPackages" :key="pkg.title" class="package-card">
                                <div class="package-image">
                                    <img :src="pkg.image" :alt="pkg.alt" loading="lazy" /><span class="package-badge">{{ pkg.badge }}</span>
                                </div>
                                <div class="package-body">
                                    <span class="package-kicker">{{ pkg.kicker }}</span>
                                    <h3>{{ pkg.title }}</h3>
                                    <p class="package-description">{{ pkg.description }}</p>
                                    <div class="package-meta">
                                        <span v-for="meta in pkg.meta" :key="meta">{{ meta }}</span>
                                    </div>
                                    <div class="package-footer">
                                        <div class="package-price">
                                            <small>From, per person</small><strong>{{ pkg.price }}</strong>
                                        </div>
                                        <a class="book-link" v-bind="linkAttrs(pkg.url)">View package <span>↗</span></a>
                                    </div>
                                </div>
                            </article>
                        </div>
                    </div>

                    <p class="package-note">
                        Package details, rates and availability were listed by Visit CamSur when this page was updated. Confirm current inclusions and final
                        pricing on the official booking page.
                    </p>
                </div>
            </section>

            <section class="culture" id="culture">
                <div class="shell">
                    <div class="culture-head reveal">
                        <div>
                            <p class="eyebrow">Culture &amp; community</p>
                            <h2>Meet CamSur in celebration.</h2>
                        </div>
                        <p>
                            Travel beyond scenery. CamSur’s festivals, faith and community traditions carry the energy of the province from the streets of
                            Pili to the riverbanks and churches of Naga.
                        </p>
                    </div>
                    <div class="culture-grid">
                        <article v-for="item in culture" :key="item.key" class="culture-card reveal">
                            <img :src="item.image" :alt="item.alt" loading="lazy" />
                            <div class="culture-copy">
                                <span>{{ item.when }}</span>
                                <h3>{{ item.title }}</h3>
                                <p>{{ item.description }}</p>
                                <a v-if="item.url" class="book-link culture-link" :href="item.url">{{ item.linkLabel }} <span>→</span></a>
                            </div>
                        </article>
                    </div>
                </div>
            </section>

            <section class="journey" id="guide">
                <div class="shell journey-grid">
                    <div class="reveal">
                        <p class="eyebrow">How to get there</p>
                        <h2>Getting here is part of the story.</h2>
                        <!-- Each step opens its "How to get here" page; hovering or focusing it previews its photo. -->
                        <nav class="guide-list" aria-label="Ways to get to CamSur">
                            <Link
                                v-for="(step, index) in guide"
                                :key="step.title"
                                :href="step.href"
                                class="guide-item"
                                :class="{ active: activeGuide === index }"
                                @mouseenter="activeGuide = index"
                                @focus="activeGuide = index"
                            >
                                <span class="guide-number">{{ String(index + 1).padStart(2, '0') }}</span>
                                <span class="guide-copy">
                                    <h3>{{ step.title }} <span class="guide-go" aria-hidden="true">→</span></h3>
                                    <p>{{ step.description }}</p>
                                </span>
                            </Link>
                        </nav>
                    </div>
                    <div class="journey-image reveal">
                        <img
                            v-for="(step, index) in guide"
                            :key="step.title"
                            :src="media[step.media]"
                            :alt="step.alt"
                            :class="{ active: activeGuide === index }"
                            :aria-hidden="activeGuide !== index"
                            loading="lazy"
                        />
                        <div class="journey-badge" aria-hidden="true">Nature, culture<br />&amp; adventure<br />in one province</div>
                        <!-- Quick facts for the selected mode, same content as the home page's travel strip. -->
                        <Link :key="guide[activeGuide].href" :href="guide[activeGuide].href" class="journey-detail">
                            <span class="journey-detail-icon" aria-hidden="true">
                                <component :is="guide[activeGuide].icon" :size="26" :stroke-width="2.2" />
                            </span>
                            <span class="journey-detail-copy">
                                <strong>{{ guide[activeGuide].label }}</strong>
                                <span>{{ guide[activeGuide].detail }}</span>
                            </span>
                            <span class="journey-detail-go" aria-hidden="true">→</span>
                        </Link>
                    </div>
                </div>
            </section>

            <section class="cta-band">
                <div class="shell">
                    <div class="cta-panel reveal">
                        <img :src="media.cta" alt="" loading="lazy" />
                        <div class="cta-content">
                            <p class="eyebrow" style="justify-content: center; color: var(--sun)">Your CamSur story</p>
                            <h2>Ready to go beyond the ordinary?</h2>
                            <p>Find official accommodation packages, destination experiences and current booking information.</p>
                            <a class="button" :href="BOOKING_URL" target="_blank" rel="noopener">Explore official bookings <span class="arrow">↗</span></a>
                        </div>
                    </div>
                </div>
            </section>
        </main>

        <footer>
            <div class="shell">
                <div class="footer-grid">
                    <div class="footer-brand">
                        <a class="brand" href="#top"><img class="brand-logo footer-logo" src="/images/logo_yellow.png" alt="Visit CamSur Logo" /></a>
                        <p>Beaches, mountains, lakes, festivals and world-class adventure in Camarines Sur, at the heart of the Bicol Region.</p>
                    </div>
                    <div class="footer-col">
                        <h3>Explore</h3>
                        <div class="footer-links">
                            <a href="#discover">Places to go</a><a href="#adventure">Activities</a><a href="#packages">Packages</a><a href="#culture">Culture</a
                            ><a href="#guide">Travel guide</a>
                        </div>
                    </div>
                    <div class="footer-col">
                        <h3>Visitor information</h3>
                        <div class="footer-links">
                            <a href="https://visitcamsur.com/" target="_blank" rel="noopener">Official Visit CamSur site</a
                            ><a :href="BOOKING_URL" target="_blank" rel="noopener">Bookings</a><span>Capitol Complex, Cadlan, Pili, CamSur 4418</span
                            ><a href="tel:+639772944189">+63 977 294 4189</a>
                        </div>
                    </div>
                </div>
                <div class="footer-bottom">
                    <span>Tourism concept site for Camarines Sur.</span><span>Travel responsibly · Respect local communities and natural places.</span>
                </div>
            </div>
        </footer>
    </div>
</template>

<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue';
import { Head, Link } from '@inertiajs/vue3';
import axios from 'axios';
import { Bus, Car, Check, Copy, PlaneTakeoff } from 'lucide-vue-next';
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue';

const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;
const BOOKING_URL = 'https://book.visitcamsur.com/';
const asset = (file: string) => `/images/home_test/${file}`;

// Hero background video from the official visitcamsur.com home page: landscape cut above 600px, portrait cut below
// (the same breakpoint that site uses). Both are ~20 MB and stream progressively.
const HERO_VIDEOS = {
    landscape: 'https://camsur-public.s3.ap-east-1.amazonaws.com/camsur+LS_2.mp4',
    portrait: 'https://camsur-public.s3.ap-east-1.amazonaws.com/camsur+POR_2.mp4',
};
const PORTRAIT_QUERY = '(max-width: 600px)';
// Accommodation package group shown under "Accommodation packages".
const STAY_GROUP = 'The Ultimate Three-Day Escape';

// Page images, keyed by slot. Local copies are the fallback until (or if) the API responds.
const media = reactive<Record<string, string>>({
    caramoan: asset('caramoan.jpg'),
    cwc: asset('cwc.jpg'),
    isarog: asset('mt-isarog.jpg'),
    buhi: asset('lake-buhi.jpg'),
    golf: asset('pili-grove.jpg'),
    villa: asset('villa-del-rey.jpg'),
    cta: asset('caramoan.jpg'),
    // Travel guide: the API has no transport photos, so these are free Unsplash photos (Unsplash License, no attribution
    // required): plane window over farmland (unsplash.com/photos/1dCiPJpAWEE), long-distance coach by Jalal Kelink
    // (jMvF2FQcihM), and a Philippine highway into the mountains by Mary Rose Relente (_lAUv9U473k).
    // A "How to Get Here" article in the admin still overrides them (see loadTravelGuideMedia).
    air: asset('travel-air.jpg'),
    bus: asset('travel-bus.jpg'),
    road: asset('travel-road.jpg'),
});

// Article id and which of its images to use for each slot.
const ARTICLE_MEDIA: Record<string, [id: number, imageIndex: number]> = {
    caramoan: [77, 1],
    cwc: [232, 0],
    isarog: [141, 0],
    buhi: [148, 0],
    golf: [194, 0],
    cta: [77, 0],
};

// Travel guide photos come from an admin article titled "How to Get Here" with one image per mode. Each image is matched
// by its name/alt text (e.g. "by-air.jpg", "bus terminal"), otherwise by upload order: 1st = air, 2nd = bus, 3rd = road.
const TRAVEL_GUIDE_ARTICLE_TITLE = 'How to Get Here';
const TRAVEL_GUIDE_MATCHERS: Record<string, RegExp> = {
    air: /\b(air|plane|airplane|flight|airport|fly)/i,
    bus: /\b(bus|terminal|coach)/i,
    road: /\b(road|car|drive|driving|highway|vehicle)/i,
};

// Experiences shown after the featured event in "Culture & community": Religious & Spiritual Journeys, Cultural Heritage Tours.
const CULTURE_EXPERIENCE_IDS = [5, 2];

const heroPoster = ref(asset('caramoan.jpg'));
const heroVideo = ref(HERO_VIDEOS.landscape);

let portraitQuery: MediaQueryList | null = null;
const pickHeroVideo = () => {
    heroVideo.value = portraitQuery?.matches ? HERO_VIDEOS.portrait : HERO_VIDEOS.landscape;
};

type ApiImage = { url?: string; full_url?: string };

type PackageCard = {
    image: string;
    alt: string;
    badge: string;
    kicker: string;
    title: string;
    description: string;
    meta: string[];
    price: string;
    url: string;
};
const imageUrl = (image?: ApiImage | null) => {
    const url = image?.full_url || image?.url;
    return url ? encodeURI(decodeURI(url)) : undefined;
};

const peso = (amount: number) => `₱${Math.round(amount).toLocaleString('en-PH')}`;
const stripHtml = (html: string) => html.replace(/<[^>]+>/g, ' ');
const truncate = (text: string, max = 150) => {
    const clean = text.replace(/\s+/g, ' ').trim();
    return clean.length > max ? `${clean.slice(0, max).replace(/\s+\S*$/, '')}…` : clean;
};

const linkAttrs = (url: string) => (url.startsWith('http') ? { href: url, target: '_blank', rel: 'noopener' } : { href: url });

const getJson = async (path: string) => {
    const res = await fetch(`${API_BASE}${path}`, { headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(`${path} → ${res.status}`);
    return res.json();
};

const activeTab = ref<'stay' | 'activity'>('stay');

// Hero coordinates, with a copy-to-clipboard button.
const COORDINATES = '13.5915° N, 123.25325° E';
const coordsCopied = ref(false);
let coordsCopiedTimer: ReturnType<typeof setTimeout> | undefined;
const copyCoordinates = async () => {
    try {
        await navigator.clipboard.writeText(COORDINATES);
    } catch {
        // Clipboard API unavailable (e.g. plain http on a LAN IP): fall back to a temporary textarea.
        const field = document.createElement('textarea');
        field.value = COORDINATES;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        document.execCommand('copy');
        field.remove();
    }
    coordsCopied.value = true;
    clearTimeout(coordsCopiedTimer);
    coordsCopiedTimer = setTimeout(() => (coordsCopied.value = false), 2000);
};

// Signed-in user for AppHeader (avatar menu vs. Sign Up / Login), loaded the same way as on the home page.
const user = ref<unknown>(null);
const isLoadingUser = ref(true);
const fetchUser = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
        isLoadingUser.value = false;
        return;
    }
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    try {
        user.value = (await axios.get(`${API_BASE}/user`)).data;
    } catch {
        // Invalid or expired token: show the signed-out header.
    } finally {
        isLoadingUser.value = false;
    }
};

// Jump links in the hero's bottom strip.
const dockLinks = [
    { href: '#discover', label: 'Discover', hint: 'Signature places' },
    { href: '#adventure', label: 'See & do', hint: 'Things to experience' },
    { href: '#packages', label: 'Packages', hint: 'Stays & tours' },
    { href: '#culture', label: 'Culture', hint: 'Festivals & faith' },
    { href: '#guide', label: 'Travel guide', hint: 'How to get there' },
];

// Each card opens the article its photo comes from (see ARTICLE_MEDIA); CWC opens this site's own CWC page instead.
const articlePage = (slot: string) => `/articles/${ARTICLE_MEDIA[slot][0]}`;
const places = [
    {
        id: 'caramoan',
        media: 'caramoan',
        url: articlePage('caramoan'),
        alt: 'Turquoise water and limestone islands in Caramoan',
        kicker: 'Islands & beaches',
        title: 'Caramoan Islands',
    },
    { id: 'cwc', media: 'cwc', url: '/cwc', alt: 'Wakeboarder riding across the CamSur Watersports Complex', kicker: 'Action', title: 'CamSur Watersports Complex' },
    { id: undefined, media: 'isarog', url: articlePage('isarog'), alt: 'The lush slopes of Mount Isarog', kicker: 'Mountain', title: 'Mount Isarog' },
    { id: undefined, media: 'buhi', url: articlePage('buhi'), alt: 'Calm waters of Lake Buhi', kicker: 'Lake', title: 'Lake Buhi' },
];

// Static pills and cards, shown only if /experiences fails.
const activities = ['Wakeboarding', 'Island hopping', 'Trekking', 'Golf', 'ATV'];

type FeatureCard = {
    image: string;
    // Alternatives tried in order when a photo fails to load (some admin photo paths are broken).
    images?: string[];
    alt: string;
    title: string;
    description: string;
    url: string;
    linkLabel: string;
};

type ExperienceArticle = {
    id: number;
    title: string;
    excerpt?: string | null;
    description?: string | null;
    location?: string | null;
    featured_image?: ApiImage | null;
    images?: ApiImage[];
};

type ApiExperience = {
    id: number;
    title: string;
    excerpt?: string | null;
    description?: string | null;
    sort_order?: number | null;
    is_active?: boolean;
    is_published?: boolean;
    articles?: ExperienceArticle[];
};

// Same source as the home page's "Discover CamSur" carousel; each pill switches the cards to that experience's articles.
const experiences = ref<ApiExperience[]>([]);
const activeExperience = ref(0);

const fallbackFeatures = computed<FeatureCard[]>(() => [
    {
        image: media.cwc,
        alt: 'A wakeboarder carving across the lake at CWC',
        title: 'Ride at CWC',
        description: 'Try wakeboarding and wakeskating at CamSur’s internationally known cable park, with beginner-friendly options and room to progress.',
        url: '/cwc',
        linkLabel: 'Explore CWC',
    },
    {
        image: media.golf,
        alt: 'Golfer on the fairway in Camarines Sur',
        title: 'Pili Grove Golf Club',
        description: 'Play a relaxed round with Mount Isarog on the horizon.',
        url: '/pili-grove',
        linkLabel: 'Explore Pili Grove bookings',
    },
    {
        image: media.villa,
        alt: 'Villa with a private pool at Villa del Rey',
        title: 'Stay at Villa del Rey',
        description: 'Villas, cabins, dwell rooms and cabanas close to the action.',
        url: '/villa-del-rey',
        linkLabel: 'Book Villa del Rey',
    },
]);

// ---- "See & do" carousel -------------------------------------------------------------------------------------------
// Pill order (experience ids): What to do?, Food And Dining, Nature & Wildlife Exploration, Celebrate With Us,
// Cultural Heritage Tours, Religious & Spiritual Journeys. Experiences not listed here follow in the admin's sort order.
const EXPERIENCE_ORDER = [1, 7, 4, 3, 2, 5];
const CARDS_PER_SLIDE = 3;

// Articles of one experience, loaded page by page from /experiences/{id}/articles (10 per page).
type ArticleFeed = { ids: number[]; cards: ExperienceArticle[]; page: number; lastPage: number; total: number; loading: boolean };
const feeds = reactive<Record<number, ArticleFeed>>({});
const slideIndex = ref(0);

const currentExperience = computed(() => experiences.value[activeExperience.value]);
const currentFeed = computed(() => (currentExperience.value ? feeds[currentExperience.value.id] : undefined));
const feedLoading = computed(() => currentFeed.value?.loading ?? false);

const hasImage = (article: ExperienceArticle) => Boolean(article.featured_image || article.images?.length);

// Photo URLs that failed to load; cards then try the article's next photo, or show the plain card background.
const failedImages = reactive(new Set<string>());
const cardImage = (card: FeatureCard) => (card.images?.length ? card.images : [card.image]).find((url) => !failedImages.has(url));
const markImageFailed = (card: FeatureCard) => {
    const url = cardImage(card);
    if (url) failedImages.add(url);
};

const toFeature = (experienceId: number, article: ExperienceArticle, position: number): FeatureCard => ({
    image: imageUrl(article.featured_image ?? article.images?.[0]) ?? media.cwc,
    images: [...new Set([article.featured_image, ...(article.images ?? [])].map((image) => imageUrl(image)).filter((url): url is string => Boolean(url)))],
    alt: tidyTitle(article.title),
    title: tidyTitle(article.title),
    description: truncate(stripHtml(article.excerpt || article.description || ''), position === 0 ? 170 : 90),
    url: `/experiences/${experienceId}/articles/${article.id}`,
    linkLabel: `Explore ${tidyTitle(article.title)}`,
});

const slides = computed<FeatureCard[][]>(() => {
    const experience = currentExperience.value;
    if (!experience) return [fallbackFeatures.value];
    // Until the feed arrives, show the articles /experiences already returned so the first slide is never empty.
    const articles = (currentFeed.value?.cards.length ? currentFeed.value.cards : (experience.articles ?? []).filter(hasImage)) ?? [];
    const result: FeatureCard[][] = [];
    for (let i = 0; i < articles.length; i += CARDS_PER_SLIDE) {
        result.push(articles.slice(i, i + CARDS_PER_SLIDE).map((article, position) => toFeature(experience.id, article, position)));
    }
    return result.length ? result : [fallbackFeatures.value];
});

// While more pages remain, estimate the total from the API's article count so the counter doesn't jump around.
const slideCount = computed(() => {
    const feed = currentFeed.value;
    if (feed && feed.page < feed.lastPage) return Math.max(slides.value.length, Math.ceil(feed.total / CARDS_PER_SLIDE));
    return slides.value.length;
});

const loadFeedPage = async (experience: ApiExperience) => {
    const feed = (feeds[experience.id] ??= { ids: [], cards: [], page: 0, lastPage: 1, total: experience.articles?.length ?? 0, loading: false });
    if (feed.loading || feed.page >= feed.lastPage) return;
    feed.loading = true;
    try {
        const response = await getJson(`/experiences/${experience.id}/articles?page=${feed.page + 1}`);
        for (const article of (response?.data ?? []) as ExperienceArticle[]) {
            if (hasImage(article) && !feed.ids.includes(article.id)) {
                feed.ids.push(article.id);
                feed.cards.push(article);
            }
        }
        feed.page = response?.current_page ?? feed.page + 1;
        feed.lastPage = response?.last_page ?? feed.page;
        feed.total = response?.total ?? feed.total;
    } catch {
        feed.lastPage = feed.page; // stop retrying; the loaded slides still work
    } finally {
        feed.loading = false;
    }
};

// Keep at least one slide of articles loaded ahead of the one on screen.
const ensureSlidesAhead = async () => {
    const experience = currentExperience.value;
    if (!experience) return;
    while (slideIndex.value >= slides.value.length - 2) {
        const before = feeds[experience.id]?.cards.length ?? -1;
        await loadFeedPage(experience);
        const feed = feeds[experience.id];
        if (!feed || feed.page >= feed.lastPage || feed.cards.length === before) break;
    }
};

const goToExperience = (index: number) => {
    const count = experiences.value.length;
    if (!count) return;
    activeExperience.value = (index + count) % count;
    slideIndex.value = 0;
};

const nextSlide = async () => {
    if (slideIndex.value + 1 >= slides.value.length) await ensureSlidesAhead();
    if (slideIndex.value + 1 < slides.value.length) slideIndex.value += 1;
    else goToExperience(activeExperience.value + 1); // past the last slide: continue with the next experience
};

const prevSlide = () => {
    if (slideIndex.value > 0) slideIndex.value -= 1;
    else goToExperience(activeExperience.value - 1);
};

const nextLabel = computed(() =>
    slideIndex.value + 1 < slideCount.value ? 'Next slide' : `Next: ${experiences.value[(activeExperience.value + 1) % Math.max(experiences.value.length, 1)]?.title ?? ''}`,
);
const prevLabel = computed(() =>
    slideIndex.value > 0
        ? 'Previous slide'
        : `Previous: ${experiences.value[(activeExperience.value - 1 + experiences.value.length) % Math.max(experiences.value.length, 1)]?.title ?? ''}`,
);

// Only the visible slide and its neighbours load images; the rest stay empty until the carousel gets close.
const isNearSlide = (index: number) => Math.abs(index - slideIndex.value) <= 1;
const pad = (value: number) => String(value).padStart(2, '0');

// Swipe on touch screens and with a mouse drag.
let pointerStartX: number | null = null;
let swiped = false;
const onPointerDown = (event: PointerEvent) => {
    pointerStartX = event.clientX;
    swiped = false;
};
const onPointerUp = (event: PointerEvent) => {
    if (pointerStartX === null) return;
    const distance = event.clientX - pointerStartX;
    pointerStartX = null;
    if (Math.abs(distance) < 50) return;
    swiped = true;
    if (distance < 0) nextSlide();
    else prevSlide();
};
// The cards are links, so a drag that ends on one must not also open it.
const onCarouselClick = (event: MouseEvent) => {
    if (!swiped) return;
    swiped = false;
    event.preventDefault();
    event.stopPropagation();
};

watch(activeExperience, () => {
    slideIndex.value = 0;
    ensureSlidesAhead().catch(() => {});
});
watch(slideIndex, () => ensureSlidesAhead().catch(() => {}));

const fallbackStay: PackageCard[] = [
    {
        image: asset('villa-del-rey.jpg'),
        url: BOOKING_URL,
        alt: 'Tropical cabana accommodation at Villa del Rey',
        badge: 'Cabana + CWC',
        kicker: 'Wakeboarding stay',
        title: 'Wakecation Getaway',
        description: 'A cabana stay with breakfast, unlimited CWC wakeboarding, airport pickup, Naga shuttle and recreation-facility access.',
        meta: ['3 days / 2 nights', '2 guests'],
        price: '₱13,000',
    },
    {
        image: asset('cwc.jpg'),
        url: BOOKING_URL,
        alt: 'Wakeboarding at CamSur Watersports Complex',
        badge: 'Dwell + CWC',
        kicker: 'Modern stay',
        title: 'The Luxe Wakecation',
        description: 'A Dwell stay with breakfast, unlimited wakeboarding, airport pickup, Naga transfers and access to sports and family facilities.',
        meta: ['3 days / 2 nights', '2 guests'],
        price: '₱15,000',
    },
    {
        image: asset('pili-grove.jpg'),
        url: BOOKING_URL,
        alt: 'Golfer at Pili Grove Golf Club',
        badge: 'Cabin + golf',
        kicker: 'Fairways escape',
        title: 'Cabin Fairways Escape',
        description: 'A cabin stay with breakfast, an 18-hole round or coaching session, airport pickup, Naga shuttle and recreation access.',
        meta: ['3 days / 2 nights', '2 guests'],
        price: '₱17,000',
    },
    {
        image: asset('villa-del-rey.jpg'),
        url: BOOKING_URL,
        alt: 'Villa accommodation surrounded by tropical landscaping',
        badge: 'Villa + full adventure',
        kicker: 'Premium group stay',
        title: 'The Signature Grove Escape',
        description: 'A villa package combining breakfast, wakeboarding, golf or coaching, airport pickup, Naga shuttle and recreation access.',
        meta: ['3 days / 2 nights', '4 guests'],
        price: '₱39,000',
    },
];

const fallbackActivity: PackageCard[] = [
    {
        image: asset('lake-buhi.jpg'),
        url: BOOKING_URL,
        alt: 'Golden-hour landscape in Camarines Sur',
        badge: 'Baao',
        kicker: 'Sunset escape',
        title: 'The Golden Hour Getaway',
        description: 'Take in the warm evening light at Tinawagan Hills—ideal for scenic views, photos and an unhurried picnic.',
        meta: ['Nature', 'Relaxed pace'],
        price: '₱1,556',
    },
    {
        image: asset('mt-isarog.jpg'),
        url: BOOKING_URL,
        alt: 'Forest trail and waterfall adventure in CamSur',
        badge: 'Libmanan',
        kicker: 'Waterfall trail',
        title: 'The Hidden Falls Adventure',
        description: 'Follow a quiet jungle route to Herodes Falls for a refreshing nature escape away from the busiest trails.',
        meta: ['Trekking', 'Waterfall'],
        price: '₱2,315',
    },
    {
        image: asset('ocampo-deer-farm.jpg'),
        url: BOOKING_URL,
        alt: 'Ocampo Deer Farm in the CamSur highlands',
        badge: 'Tigaon & Ocampo',
        kicker: 'Highland ride',
        title: 'Highland Haven · Mountain Bike',
        description: 'Combine Ocampo Deer Farm, Consocep Nature Park and the Bamboo Farm Trail on a refreshing mountain-bike outing.',
        meta: ['Cycling', 'Wildlife'],
        price: '₱2,576',
    },
    {
        image: asset('mt-isarog.jpg'),
        url: BOOKING_URL,
        alt: 'Panoramic trekking landscape in Camarines Sur',
        badge: 'Pasacao',
        kicker: 'Intermediate trek',
        title: 'Hill & Thrill Escape',
        description: 'Trek the rolling landscape around Macad for panoramic viewpoints and a more demanding day outdoors.',
        meta: ['Trekking', 'Difficulty 7–8/10'],
        price: '₱2,423',
    },
    {
        image: asset('cwc.jpg'),
        url: BOOKING_URL,
        alt: 'Wakeboarder gliding across the water at CWC',
        badge: 'Lagonoy + CWC',
        kicker: 'Falls & wake park',
        title: 'Cascade & Glide',
        description: 'Visit Bulan-Ogan Falls, then switch from nature to adrenaline with a wakeboarding session at CWC.',
        meta: ['Waterfall', 'Wakeboarding'],
        price: '₱2,823',
    },
    {
        image: asset('caramoan.jpg'),
        url: BOOKING_URL,
        alt: 'Turquoise coast and limestone islands in CamSur',
        badge: 'Siruma',
        kicker: 'Coast & ATV',
        title: 'The Ultimate Siruma Experience',
        description: 'Mix ATV riding with coastal scenery, white-sand beaches and the laid-back surf atmosphere of Siruma.',
        meta: ['ATV', 'Beach'],
        price: '₱4,173',
    },
    {
        image: asset('caramoan.jpg'),
        url: BOOKING_URL,
        alt: 'Banca traveling through the Caramoan Islands',
        badge: 'Caramoan',
        kicker: 'Island adventure',
        title: 'Caramoan Sun & Sea',
        description: 'A three-day island experience combining island hopping, caving, river tubing and scenic beach stops.',
        meta: ['3 days / 2 nights', 'Island hopping'],
        price: '₱8,655',
    },
];

type CultureCard = {
    key: string;
    image: string;
    alt: string;
    when: string;
    title: string;
    description: string;
    url?: string;
    linkLabel?: string;
};

// Shown until the API responds, and kept for any card the API can't fill.
const fallbackCulture: CultureCard[] = [
    {
        key: 'kaogma',
        image: asset('kaogma.jpg'),
        alt: 'Colorful street dancers celebrating the Kaogma Festival',
        when: 'May · Pili',
        title: 'Kaogma Festival',
        description: 'CamSur’s founding celebration fills the province with street dancing, music, sport and joyful community gatherings.',
    },
    {
        key: 'penafrancia',
        image: asset('penafrancia.jpg'),
        alt: 'Devotees taking part in the Peñafrancia celebration',
        when: 'September · Naga',
        title: 'Peñafrancia',
        description: 'A profound expression of Bicolano faith, devotion and hospitality centered on Our Lady of Peñafrancia.',
    },
    {
        key: 'heritage',
        image: asset('basilica.jpg'),
        alt: 'Peñafrancia Basilica Minore in Naga City',
        when: 'Heritage',
        title: 'Sacred landmarks',
        description: 'Visit basilicas, churches and pilgrimage sites that connect CamSur’s towns through living history and shared faith.',
    },
];

const culture = ref<CultureCard[]>(fallbackCulture);

// label/detail/href mirror the home page's travel strip (Home.vue) and its /how-to-get-here/* pages.
const guide = [
    {
        title: 'By air',
        media: 'air',
        alt: 'View of a plane wing and farmland from an airplane window',
        description: 'Fly from Manila to Bicol International Airport, then continue overland to Naga, Pili and other CamSur destinations.',
        icon: PlaneTakeoff,
        label: 'By Air',
        detail: '45 mins flight from Manila to Daraga Airport (DRP).',
        href: '/how-to-get-here/airplane',
    },
    {
        title: 'By bus',
        media: 'bus',
        alt: 'A long-distance coach bus on a provincial road',
        description: 'Several bus operators connect Metro Manila with Naga and key towns across the province; overnight services are widely used.',
        icon: Bus,
        label: 'By Bus',
        detail: '8-10 hours bus ride from Cubao or Pasay terminals.',
        href: '/how-to-get-here/bus',
    },
    {
        title: 'By road',
        media: 'road',
        alt: 'A Philippine highway leading into green mountains',
        description: 'Drive south via the Pan-Philippine Highway for a scenic route through Southern Luzon and the Bicol peninsula.',
        icon: Car,
        label: 'By Road',
        detail: 'Scenic drive via Pan-Philippine Highway.',
        href: '/how-to-get-here/private-vehicle',
    },
];

const activeGuide = ref(0);

const stayPackages = ref<PackageCard[]>(fallbackStay);
const activityPackages = ref<PackageCard[]>(fallbackActivity);

// "WAKECATION GETAWAY" → "Wakecation Getaway"; mixed-case titles are left alone.
const tidyTitle = (title: string) =>
    title === title.toUpperCase() ? title.toLowerCase().replace(/\b\p{L}/gu, (c) => c.toUpperCase()).trim() : title.trim();

// "Tinawagan Hills, Lourdes Old, Baao, CamSur" → "Baao"
const municipality = (location?: string | null) =>
    (location ?? '')
        .split(',')
        .map((part) => part.trim())
        .filter((part) => part && !/^(camsur|camarines sur)$/i.test(part))
        .pop() ?? '';

type AccommodationPackage = {
    id: number;
    title: string;
    description?: string | null;
    room_type?: string | null;
    package_group?: string | null;
    number_of_pax?: number | null;
    total_amount?: string | number | null;
    duration_text?: string | null;
    is_active?: boolean;
    featured_image?: ApiImage | null;
    images?: ApiImage[];
};

type TourPackage = {
    id: number;
    title: string;
    description?: string | null;
    activity?: string | null;
    location?: string | null;
    price_range?: string | null;
    price_per_person?: number | null;
    duration_text?: string | null;
    is_active?: boolean;
    video_enabled?: boolean;
    video_url?: string | null;
    featured_image?: ApiImage | null;
    images?: ApiImage[];
    tags?: { name: string; type?: string }[];
};

const toStayCard = (pkg: AccommodationPackage): PackageCard => ({
    image: imageUrl(pkg.featured_image ?? pkg.images?.[0]) ?? asset('villa-del-rey.jpg'),
    alt: `${tidyTitle(pkg.title)} at Villa del Rey`,
    badge: pkg.room_type ?? 'Stay',
    kicker: pkg.room_type ? `${pkg.room_type} stay` : 'Stay',
    title: tidyTitle(pkg.title),
    description: truncate(pkg.description ?? ''),
    meta: [pkg.duration_text, pkg.number_of_pax ? `${pkg.number_of_pax} guest${pkg.number_of_pax > 1 ? 's' : ''}` : null].filter(Boolean) as string[],
    price: peso(Number(pkg.total_amount ?? 0)),
    url: `/accommodations/${pkg.id}`,
});

const toActivityCard = (pkg: TourPackage): PackageCard => {
    // price_range is "₱1,556.67 - ₱2,870.00"; the low end is the "from" price.
    const from = Number((pkg.price_range ?? '').split('-')[0].replace(/[^\d.]/g, '')) || Number(pkg.price_per_person ?? 0);
    const tags = (pkg.tags ?? []).filter((tag) => tag.type !== 'feature').map((tag) => tag.name);
    return {
        image: imageUrl(pkg.featured_image ?? pkg.images?.[0]) ?? asset('caramoan.jpg'),
        alt: tidyTitle(pkg.title),
        badge: municipality(pkg.location) || 'CamSur',
        kicker: pkg.activity || tags[0] || 'Experience',
        title: tidyTitle(pkg.title),
        description: truncate(pkg.description ?? ''),
        meta: [pkg.duration_text, ...tags.slice(0, 1)].filter(Boolean) as string[],
        price: peso(from),
        url: `/packages/${pkg.id}`,
    };
};

const loadPackages = async () => {
    const [stay, tours] = await Promise.allSettled([getJson('/accommodation-packages'), getJson('/tour-packages')]);

    if (stay.status === 'fulfilled') {
        const cards = ((stay.value?.data ?? []) as AccommodationPackage[])
            .filter((pkg) => pkg.is_active !== false && pkg.package_group === STAY_GROUP)
            .sort((a, b) => Number(a.total_amount) - Number(b.total_amount))
            .map(toStayCard);
        if (cards.length) stayPackages.value = cards;
    }

    if (tours.status === 'fulfilled') {
        const list = ((tours.value?.data ?? []) as TourPackage[]).filter((pkg) => pkg.is_active !== false);
        if (list.length) activityPackages.value = list.map(toActivityCard);
    }
};

const loadArticleMedia = async () => {
    const ids = [...new Set(Object.values(ARTICLE_MEDIA).map(([id]) => id))];
    const results = await Promise.allSettled(ids.map((id) => getJson(`/articles/${id}`)));
    const imagesById = new Map<number, ApiImage[]>();
    results.forEach((result, i) => {
        if (result.status === 'fulfilled') imagesById.set(ids[i], result.value?.images ?? result.value?.data?.images ?? []);
    });

    for (const [slot, [id, index]] of Object.entries(ARTICLE_MEDIA)) {
        const images = imagesById.get(id) ?? [];
        const url = imageUrl(images[index] ?? images[0]);
        if (url) media[slot] = url;
    }
};

const loadTravelGuideMedia = async () => {
    // /articles/search needs a login, so find the article through the public site-wide search.
    const search = await getJson(`/search?q=${encodeURIComponent(TRAVEL_GUIDE_ARTICLE_TITLE)}`);
    const results = (search?.results ?? search?.data ?? []) as { id: number; type?: string; title?: string }[];
    const wanted = TRAVEL_GUIDE_ARTICLE_TITLE.toLowerCase();
    const hit = results.find((result) => result.type === 'article' && result.title?.trim().toLowerCase() === wanted);
    if (!hit) return;

    const article = await getJson(`/articles/${hit.id}`);
    const images = (article?.images ?? article?.data?.images ?? []) as (ApiImage & { alt_text?: string; original_name?: string; caption?: string })[];
    if (!images.length) return;

    const used = new Set<number>();
    Object.entries(TRAVEL_GUIDE_MATCHERS).forEach(([slot, matcher], order) => {
        let index = images.findIndex((image, i) => !used.has(i) && matcher.test(`${image.original_name ?? ''} ${image.alt_text ?? ''} ${image.caption ?? ''}`));
        if (index === -1 && images[order] && !used.has(order)) index = order;
        const url = index === -1 ? undefined : imageUrl(images[index]);
        if (url) {
            used.add(index);
            media[slot] = url;
        }
    });
};

type ApiEvent = {
    id: number;
    title: string;
    short_description?: string | null;
    description?: string | null;
    venue?: string | null;
    date_range_text?: string | null;
    start_date?: string | null;
    end_date?: string | null;
    is_active?: boolean;
    first_image_url?: string | null;
    images?: ApiImage[];
    featured_tags?: { slug: string }[];
};

const toEventCard = (event: ApiEvent): CultureCard => ({
    key: `event-${event.id}`,
    image: imageUrl(event.images?.[0]) ?? imageUrl({ url: event.first_image_url ?? undefined }) ?? asset('kaogma.jpg'),
    alt: event.title,
    when: [event.date_range_text, event.venue].filter(Boolean).join(' · ') || 'Upcoming event',
    title: event.title,
    description: truncate(stripHtml(event.short_description || event.description || '')),
    url: '/upcoming-events-packages',
    linkLabel: 'See upcoming events',
});

const toExperienceCard = (experience: ApiExperience): CultureCard | null => {
    const articles = experience.articles ?? [];
    const cover = articles.find((article) => article.featured_image || article.images?.length);
    const image = imageUrl(cover?.featured_image ?? cover?.images?.[0]);
    if (!image) return null;
    return {
        key: `experience-${experience.id}`,
        image,
        alt: cover?.title ?? experience.title,
        when: articles.length ? `${articles.length} places to visit` : 'Experience',
        title: experience.title,
        description: truncate(stripHtml(experience.excerpt || experience.description || '')),
        url: articles[0] ? `/experiences/${experience.id}/articles/${articles[0].id}` : '/experiences',
        linkLabel: 'Explore',
    };
};

const loadCulture = async () => {
    const [events, experienceList] = await Promise.allSettled([getJson('/events'), getJson('/experiences')]);
    const cards = [...fallbackCulture];

    if (events.status === 'fulfilled') {
        const now = Date.now();
        const upcoming = ((events.value?.data?.data ?? events.value?.data ?? []) as ApiEvent[])
            .filter((event) => event.is_active !== false && (!event.end_date || Date.parse(event.end_date) >= now))
            .sort((a, b) => Date.parse(a.start_date ?? '') - Date.parse(b.start_date ?? ''));
        const featured = upcoming.find((event) => event.featured_tags?.some((tag) => tag.slug === 'featured-event')) ?? upcoming[0];
        if (featured) cards[0] = toEventCard(featured);
    }

    if (experienceList.status === 'fulfilled') {
        const list = (experienceList.value?.data ?? experienceList.value ?? []) as ApiExperience[];

        // "See & do" pills: every live experience that has articles, in EXPERIENCE_ORDER, then the rest by the admin's sort order.
        const rank = (item: ApiExperience) => {
            const index = EXPERIENCE_ORDER.indexOf(item.id);
            return index === -1 ? EXPERIENCE_ORDER.length + (item.sort_order ?? 0) : index;
        };
        experiences.value = list
            .filter((item) => item.is_active !== false && item.is_published !== false && item.articles?.length)
            .sort((a, b) => rank(a) - rank(b));
        ensureSlidesAhead().catch(() => {});

        CULTURE_EXPERIENCE_IDS.forEach((id, i) => {
            const experience = list.find((item) => item.id === id);
            const card = experience && toExperienceCard(experience);
            if (card) cards[i + 1] = card;
        });
    }

    culture.value = cards;
};

let observer: IntersectionObserver | null = null;

// Also called after API data renders, so newly created cards get the fade-in too.
const observeReveals = () => document.querySelectorAll('.vc-home .reveal:not(.visible)').forEach((el) => observer?.observe(el));

onMounted(() => {
    observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer?.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 },
    );
    observeReveals();

    fetchUser();

    portraitQuery = window.matchMedia(PORTRAIT_QUERY);
    pickHeroVideo();
    portraitQuery.addEventListener('change', pickHeroVideo);

    if (!API_BASE) return;
    loadArticleMedia().catch(() => {});
    loadTravelGuideMedia().catch(() => {});
    for (const load of [loadPackages, loadCulture]) {
        load()
            .catch(() => {})
            .finally(() => nextTick(observeReveals));
    }
});

onBeforeUnmount(() => {
    observer?.disconnect();
    portraitQuery?.removeEventListener('change', pickHeroVideo);
});
</script>

<style scoped>
.vc-home {
    --ink: #0b2540;
    --deep: #035095;
    --teal: #398cd2;
    --aqua: #2eb9f2;
    --sun: #fadc3f;
    --coral: #f26b52;
    --mist: #eff4f8;
    --paper: #fbfdff;
    --white: #ffffff;
    --line: rgba(11, 37, 64, 0.14);
    --shadow: 0 24px 70px rgba(3, 50, 100, 0.16);
    --radius: 28px;

    color: var(--ink);
    background: var(--paper);
    font-family: 'Avenir Next', Avenir, Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    line-height: 1.6;
    overflow-x: hidden;
}

.vc-home * {
    box-sizing: border-box;
}
.vc-home img,
.vc-home video {
    display: block;
    max-width: 100%;
}
.vc-home a {
    color: inherit;
    text-decoration: none;
}
.vc-home button {
    font: inherit;
}

.skip-link {
    position: fixed;
    left: 1rem;
    top: -4rem;
    z-index: 200;
    padding: 0.75rem 1rem;
    background: var(--white);
    color: var(--deep);
    border-radius: 999px;
}
.skip-link:focus {
    top: 1rem;
}

.shell {
    width: min(1180px, calc(100% - 40px));
    margin: 0 auto;
}
.eyebrow {
    display: flex;
    align-items: center;
    gap: 0.7rem;
    margin: 0 0 0.8rem;
    color: var(--teal);
    font-size: 0.78rem;
    font-weight: 800;
    letter-spacing: 0.16em;
    text-transform: uppercase;
}
.eyebrow::before {
    content: '';
    width: 34px;
    height: 2px;
    background: currentColor;
}
h1,
h2,
h3 {
    margin: 0;
    line-height: 1.03;
}
h1,
h2 {
    font-family: Georgia, 'Times New Roman', serif;
    font-weight: 500;
}
h2 {
    font-size: clamp(2.3rem, 5vw, 4.8rem);
    letter-spacing: -0.045em;
}
h3 {
    font-size: 1.3rem;
    font-weight: 700;
}
p {
    margin: 0;
}

.button {
    min-height: 52px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.65rem;
    padding: 0.8rem 1.25rem;
    border: 1px solid transparent;
    border-radius: 999px;
    background: var(--sun);
    color: #0b2540;
    font-weight: 800;
    transition:
        transform 0.2s ease,
        background 0.2s ease,
        color 0.2s ease;
}
.vc-home a.button {
    color: #0b2540;
}
.button:hover {
    transform: translateY(-2px);
    background: #ffe46b;
}
.vc-home a.button.secondary {
    background: transparent;
    border-color: rgba(255, 255, 255, 0.5);
    color: var(--white);
}
.button.secondary:hover {
    background: rgba(255, 255, 255, 0.12);
}
.arrow {
    font-size: 1.15rem;
    transition: transform 0.2s ease;
}
.button:hover .arrow {
    transform: translateX(4px);
}

/* Hero */
.hero {
    min-height: 100svh;
    position: relative;
    display: grid;
    overflow: hidden;
    color: var(--white);
    background: #035095;
}
.hero-video,
.hero-poster {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
}
.vc-home .hero-video,
.vc-home .hero-poster {
    max-width: none;
}
.hero-poster {
    z-index: 0;
}
.hero-video {
    z-index: 1;
}
.hero::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 2;
    background:
        linear-gradient(90deg, rgba(2, 30, 60, 0.76) 0%, rgba(2, 30, 60, 0.32) 55%, rgba(2, 30, 60, 0.12) 100%),
        linear-gradient(0deg, rgba(2, 30, 60, 0.72) 0%, transparent 44%);
}
/* The shared AppHeader, floated above the hero video; uses the site font (Poppins) like on the home page. */
.site-header {
    position: relative;
    z-index: 10;
    font-family: var(--font-sans, Poppins, ui-sans-serif, system-ui, sans-serif);
    line-height: 1.5;
}
.brand {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-weight: 900;
    letter-spacing: -0.03em;
    font-size: 1.25rem;
}
.brand-logo {
    width: auto;
}
.footer-logo {
    height: 120px;
    margin-left: -12px;
}
.hero-content {
    position: relative;
    z-index: 4;
    align-self: end;
    padding: 9rem 0 10.5rem;
}
.hero-copy {
    width: min(760px, 100%);
}
.hero-copy .eyebrow {
    color: var(--sun);
}
h1 {
    font-size: clamp(4rem, 9vw, 8.6rem);
    letter-spacing: -0.068em;
}
.hero-lead {
    width: min(600px, 100%);
    margin: 1.3rem 0 2rem;
    font-size: clamp(1.05rem, 2vw, 1.3rem);
    color: rgba(255, 255, 255, 0.9);
}
.hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.8rem;
}
.hero-note {
    position: absolute;
    right: 0;
    top: 48%;
    z-index: 4;
    writing-mode: vertical-rl;
    transform: rotate(180deg);
    padding: 1rem 0;
    color: rgba(255, 255, 255, 0.75);
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    display: flex;
    align-items: center;
    gap: 0.7rem;
}
.copy-coords {
    width: 30px;
    height: 30px;
    display: grid;
    place-items: center;
    border: 1px solid rgba(255, 255, 255, 0.45);
    border-radius: 50%;
    background: rgba(2, 24, 50, 0.25);
    color: white;
    cursor: pointer;
    transition:
        background 0.2s ease,
        color 0.2s ease,
        border-color 0.2s ease;
}
/* The note is rotated 180°; turn the icon back upright. */
.copy-coords svg {
    transform: rotate(180deg);
}
.copy-coords:hover {
    background: var(--sun);
    border-color: var(--sun);
    color: var(--deep);
}
.copy-coords:focus-visible {
    outline: 2px solid var(--sun);
    outline-offset: 2px;
}
.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
}
.hero-dock {
    position: absolute;
    z-index: 5;
    bottom: 0;
    left: 50%;
    width: min(1180px, calc(100% - 40px));
    transform: translateX(-50%);
    display: grid;
    grid-template-columns: 1.15fr repeat(5, 0.75fr) auto;
    background: rgba(251, 253, 255, 0.95);
    color: var(--ink);
    border-radius: 24px 24px 0 0;
    box-shadow: var(--shadow);
    backdrop-filter: blur(18px);
}
.dock-intro,
.dock-item {
    padding: 1.25rem 1.35rem;
    border-right: 1px solid var(--line);
}
.dock-intro strong,
.dock-item strong {
    display: block;
    font-size: 0.98rem;
}
.dock-intro span,
.dock-item span {
    display: block;
    margin-top: 0.16rem;
    color: #5a6b7d;
    font-size: 0.78rem;
}
.dock-item strong {
    font-size: 0.88rem;
}
.dock-cta {
    border-radius: 0;
    padding-inline: 1.5rem;
}

/* Sections */
section {
    padding: 7.5rem 0;
}
.intro-grid {
    display: grid;
    grid-template-columns: 0.9fr 1.1fr;
    gap: 5rem;
    align-items: end;
    margin-bottom: 3.5rem;
}
.intro-copy {
    font-size: 1.16rem;
    color: #5a6b7d;
    max-width: 620px;
}
.mosaic {
    display: grid;
    grid-template-columns: 1.25fr 0.75fr 0.75fr;
    grid-template-rows: 280px 280px;
    gap: 1rem;
}
.place-card {
    position: relative;
    border-radius: var(--radius);
    overflow: hidden;
    min-height: 240px;
    isolation: isolate;
    display: block;
    cursor: pointer;
    transition:
        transform 0.3s ease,
        box-shadow 0.3s ease;
}
.place-card:hover,
.place-card:focus-visible {
    transform: translateY(-4px);
    box-shadow: 0 22px 46px rgba(3, 80, 149, 0.18);
}
.place-card:focus-visible {
    outline: 3px solid var(--teal);
    outline-offset: 3px;
}
.place-arrow {
    position: absolute;
    z-index: 2;
    top: 1.1rem;
    right: 1.1rem;
    width: 44px;
    height: 44px;
    display: grid;
    place-items: center;
    border: 1px solid rgba(255, 255, 255, 0.6);
    border-radius: 50%;
    background: rgba(2, 24, 50, 0.25);
    color: white;
    font-size: 1.1rem;
    backdrop-filter: blur(6px);
    opacity: 0;
    transform: translateY(-4px);
    transition:
        opacity 0.25s ease,
        transform 0.25s ease,
        background 0.25s ease,
        color 0.25s ease;
}
.place-card:hover .place-arrow,
.place-card:focus-visible .place-arrow {
    opacity: 1;
    transform: translateY(0);
    background: var(--sun);
    border-color: var(--sun);
    color: var(--deep);
}
@media (hover: none) {
    /* Touch screens have no hover, so keep the arrow visible as the "tap me" cue. */
    .place-arrow {
        opacity: 1;
        transform: none;
    }
}
.place-card:first-child {
    grid-row: 1 / 3;
}
.place-card:last-child {
    grid-column: 2 / 4;
}
.place-card img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.7s cubic-bezier(0.2, 0.65, 0.2, 1);
}
.place-card:hover img {
    transform: scale(1.045);
}
.place-card::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    background: linear-gradient(0deg, rgba(2, 24, 50, 0.76), transparent 62%);
}
.card-copy {
    position: absolute;
    z-index: 2;
    left: 1.4rem;
    right: 1.4rem;
    bottom: 1.35rem;
    color: white;
}
.card-copy small {
    color: var(--sun);
    text-transform: uppercase;
    letter-spacing: 0.13em;
    font-weight: 800;
}
.card-copy h3 {
    margin-top: 0.25rem;
    font-size: clamp(1.25rem, 2vw, 2rem);
}

.adventure {
    background: var(--deep);
    color: white;
    position: relative;
    overflow: hidden;
}
.adventure::before {
    content: '';
    position: absolute;
    width: 560px;
    height: 560px;
    border: 1px solid rgba(46, 185, 242, 0.2);
    border-radius: 50%;
    right: -190px;
    top: -250px;
    box-shadow:
        0 0 0 80px rgba(46, 185, 242, 0.035),
        0 0 0 160px rgba(46, 185, 242, 0.025);
}
.adventure-head {
    display: flex;
    align-items: end;
    justify-content: space-between;
    gap: 2rem;
    margin-bottom: 3rem;
    position: relative;
}
.adventure .eyebrow {
    color: var(--aqua);
}
.adventure h2 {
    max-width: 760px;
}
.activity-list {
    display: flex;
    flex-wrap: wrap;
    gap: 0.65rem;
}
.activity-pill {
    padding: 0.72rem 1rem;
    border: 1px solid rgba(255, 255, 255, 0.24);
    border-radius: 999px;
    color: rgba(255, 255, 255, 0.82);
    font-weight: 700;
}
button.activity-pill {
    background: transparent;
    cursor: pointer;
    transition:
        background 0.2s ease,
        border-color 0.2s ease,
        color 0.2s ease;
}
.activity-pill:hover {
    border-color: var(--sun);
    color: var(--sun);
}
.activity-pill.active {
    background: var(--sun);
    border-color: var(--sun);
    color: var(--deep);
}
.activity-pill:focus-visible {
    outline: 2px solid var(--sun);
    outline-offset: 2px;
}
.adventure-grid {
    position: relative;
    display: grid;
    grid-template-columns: 1.12fr 0.88fr;
    gap: 1.2rem;
}
.feature-card {
    position: relative;
    display: block;
    min-height: 540px;
    border-radius: 32px;
    overflow: hidden;
    /* Shown behind the photo, and on its own if a photo can't be loaded. */
    background: linear-gradient(135deg, var(--teal), var(--deep));
    color: white;
    cursor: pointer;
    isolation: isolate;
}
.feature-card:focus-visible {
    outline: 2px solid var(--sun);
    outline-offset: -2px;
}
.feature-card.small {
    min-height: 260px;
}
.feature-stack {
    display: grid;
    gap: 1.2rem;
}
.feature-card img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s cubic-bezier(0.2, 0.65, 0.2, 1);
}
.feature-card:hover img {
    transform: scale(1.06);
}
.feature-card::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(0deg, rgba(1, 20, 45, 0.84), rgba(1, 20, 45, 0.05) 68%);
    transition: opacity 0.35s ease;
}
.feature-card:hover::after {
    opacity: 0.85;
}
.feature-info {
    position: absolute;
    z-index: 2;
    left: 1.6rem;
    right: 1.6rem;
    bottom: 1.6rem;
}
.feature-info h3 {
    transition: color 0.25s ease;
}
.feature-card:hover .feature-info h3 {
    color: var(--sun);
}
.feature-info p {
    color: rgba(255, 255, 255, 0.75);
    font-size: 0.93rem;
    margin-top: 0.45rem;
    max-width: 540px;
}
/* "See & do" carousel: each slide is one big card + two small cards (the .adventure-grid layout). */
.experience-carousel {
    position: relative;
    border-radius: 32px;
    touch-action: pan-y;
}
.experience-carousel:focus-visible {
    outline: 2px solid var(--sun);
    outline-offset: 8px;
}
.carousel-viewport {
    overflow: hidden;
    border-radius: 32px;
}
.carousel-track {
    display: flex;
    transition: transform 0.65s cubic-bezier(0.2, 0.65, 0.2, 1);
}
.carousel-slide {
    flex: 0 0 100%;
    min-width: 0;
    user-select: none;
}
.carousel-controls {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin-top: 1.6rem;
}
.carousel-status {
    display: flex;
    align-items: baseline;
    gap: 0.35rem;
    color: rgba(255, 255, 255, 0.6);
    font-weight: 700;
    letter-spacing: 0.08em;
}
.carousel-status strong {
    color: white;
    font-size: 1.15rem;
}
.carousel-status span {
    margin-left: 0.9rem;
    color: var(--aqua);
    font-size: 0.78rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
}
.carousel-buttons {
    display: flex;
    gap: 0.6rem;
}
.carousel-arrow {
    width: 52px;
    height: 52px;
    display: grid;
    place-items: center;
    border: 1px solid rgba(255, 255, 255, 0.5);
    border-radius: 50%;
    background: transparent;
    color: white;
    font-size: 1.25rem;
    cursor: pointer;
    transition:
        background 0.2s ease,
        color 0.2s ease,
        border-color 0.2s ease;
}
.carousel-arrow:hover:not(:disabled) {
    background: var(--sun);
    border-color: var(--sun);
    color: var(--deep);
}
.carousel-arrow:disabled {
    opacity: 0.45;
    cursor: progress;
}
.carousel-arrow:focus-visible {
    outline: 2px solid var(--sun);
    outline-offset: 2px;
}

.packages {
    background: var(--paper);
}
.packages-head {
    display: grid;
    grid-template-columns: 1fr 0.9fr;
    gap: 4rem;
    align-items: end;
    margin-bottom: 2.4rem;
}
.packages-head p:last-child {
    color: #5a6b7d;
    font-size: 1.08rem;
    max-width: 580px;
}
.package-tabs {
    display: inline-flex;
    gap: 0.35rem;
    padding: 0.35rem;
    margin-bottom: 2rem;
    border: 1px solid var(--line);
    border-radius: 999px;
    background: #eaf2f9;
}
.package-tab {
    min-height: 46px;
    padding: 0.65rem 1.1rem;
    border: 0;
    border-radius: 999px;
    background: transparent;
    color: #5a6b7d;
    font-weight: 800;
    cursor: pointer;
}
.package-tab[aria-selected='true'] {
    background: var(--deep);
    color: white;
    box-shadow: 0 6px 18px rgba(3, 80, 149, 0.16);
}
.package-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1rem;
}
.package-grid.activities-grid {
    grid-template-columns: repeat(3, 1fr);
}
.package-card {
    display: flex;
    flex-direction: column;
    min-width: 0;
    overflow: hidden;
    border: 1px solid var(--line);
    border-radius: 26px;
    background: white;
    box-shadow: 0 12px 34px rgba(3, 80, 149, 0.07);
    transition:
        transform 0.25s ease,
        box-shadow 0.25s ease;
}
.package-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 22px 46px rgba(3, 80, 149, 0.13);
}
.package-image {
    position: relative;
    aspect-ratio: 16/10;
    overflow: hidden;
    background: var(--deep);
}
.package-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s ease;
}
.package-card:hover .package-image img {
    transform: scale(1.04);
}
.package-badge {
    position: absolute;
    left: 1rem;
    top: 1rem;
    padding: 0.45rem 0.7rem;
    border-radius: 999px;
    background: rgba(251, 253, 255, 0.94);
    color: var(--deep);
    font-size: 0.72rem;
    font-weight: 900;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    backdrop-filter: blur(10px);
}
.package-body {
    display: flex;
    flex: 1;
    flex-direction: column;
    padding: 1.35rem;
}
.package-kicker {
    color: var(--coral);
    font-size: 0.73rem;
    font-weight: 900;
    letter-spacing: 0.1em;
    text-transform: uppercase;
}
.package-body h3 {
    margin: 0.35rem 0 0.7rem;
    font-size: 1.28rem;
    line-height: 1.15;
}
.package-description {
    color: #5a6b7d;
    font-size: 0.9rem;
    line-height: 1.55;
}
.package-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
    margin: 1rem 0;
}
.package-meta span {
    padding: 0.4rem 0.62rem;
    border-radius: 999px;
    background: var(--mist);
    color: #3f5a78;
    font-size: 0.76rem;
    font-weight: 800;
}
.package-footer {
    display: flex;
    justify-content: space-between;
    align-items: end;
    gap: 0.75rem;
    margin-top: auto;
    padding-top: 1rem;
    border-top: 1px solid var(--line);
}
.package-price small {
    display: block;
    color: #5a6b7d;
    font-size: 0.72rem;
}
.package-price strong {
    display: block;
    color: var(--deep);
    font-size: 1.28rem;
    line-height: 1.2;
}
.vc-home .book-link {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    color: var(--teal);
    font-size: 0.86rem;
    font-weight: 900;
    white-space: nowrap;
}
.vc-home .book-link:hover {
    color: var(--coral);
}
.package-note {
    margin-top: 1.3rem;
    color: #5a6b7d;
    font-size: 0.82rem;
}

.culture {
    background: var(--mist);
}
.culture-head {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: end;
    margin-bottom: 3rem;
}
.culture-head p {
    color: #5a6b7d;
    font-size: 1.08rem;
}
.culture-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
}
.culture-card {
    background: white;
    border-radius: 26px;
    overflow: hidden;
    box-shadow: 0 10px 35px rgba(3, 80, 149, 0.08);
}
.culture-card img {
    width: 100%;
    aspect-ratio: 4/3;
    object-fit: cover;
}
.culture-copy {
    padding: 1.5rem;
}
.culture-copy span {
    color: var(--coral);
    font-size: 0.76rem;
    text-transform: uppercase;
    font-weight: 900;
    letter-spacing: 0.13em;
}
.culture-copy h3 {
    margin: 0.4rem 0 0.6rem;
    font-size: 1.5rem;
}
.culture-copy p {
    color: #5a6b7d;
    font-size: 0.94rem;
}

.journey {
    position: relative;
}
.journey-grid {
    display: grid;
    grid-template-columns: 0.9fr 1.1fr;
    gap: 5rem;
    align-items: center;
}
.guide-list {
    margin-top: 2.1rem;
    display: grid;
    gap: 0.75rem;
}
.guide-item {
    display: grid;
    grid-template-columns: 48px 1fr;
    gap: 1rem;
    width: 100%;
    padding: 1.1rem 1rem 1.1rem 0;
    border: 0;
    border-top: 1px solid var(--line);
    border-radius: 0;
    background: transparent;
    color: inherit;
    text-align: left;
    cursor: pointer;
    position: relative;
    transition:
        background 0.25s ease,
        padding 0.25s ease;
}
.guide-item:last-child {
    border-bottom: 1px solid var(--line);
}
.guide-item::before {
    content: '';
    position: absolute;
    left: 0;
    top: -1px;
    width: 0;
    height: 2px;
    background: var(--teal);
    transition: width 0.35s ease;
}
.guide-item:hover {
    background: rgba(57, 140, 210, 0.04);
}
.guide-item.active {
    padding-left: 1rem;
    background: var(--mist);
}
.guide-item.active::before {
    width: 100%;
}
.guide-item:focus-visible {
    outline: 2px solid var(--teal);
    outline-offset: 2px;
}
.guide-number {
    color: var(--teal);
    font-weight: 900;
}
.guide-copy {
    display: block;
}
.guide-item p {
    color: #5a6b7d;
    margin-top: 0.2rem;
    font-size: 0.93rem;
}
.guide-item:not(.active) h3 {
    color: #33506e;
}
.journey-image {
    position: relative;
    /* Fixed frame so tall photos (e.g. the 1400x2489 road shot) crop instead of stretching the section. */
    height: 590px;
}
.journey-image img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 36px;
    opacity: 0;
    transform: scale(1.02);
    transition:
        opacity 0.6s ease,
        transform 0.9s ease;
}
.journey-image img.active {
    opacity: 1;
    transform: scale(1);
}
.culture-copy {
    display: flex;
    flex-direction: column;
}
.vc-home .culture-link {
    margin-top: 1rem;
    align-self: flex-start;
}
/* Straddles the photo's left edge, filling the gap beside the heading. */
.journey-badge {
    position: absolute;
    z-index: 3;
    left: -75px;
    top: 90px;
    width: 150px;
    height: 150px;
    border-radius: 50%;
    background: var(--sun);
    color: var(--deep);
    display: grid;
    place-items: center;
    text-align: center;
    font-weight: 900;
    line-height: 1.15;
    transform: rotate(-7deg);
    box-shadow: var(--shadow);
    pointer-events: none;
}

/* Quick-facts card on the photo (styled after the home page's travel strip); links to the mode's guide page. */
.journey-detail {
    position: absolute;
    z-index: 2;
    left: 1.25rem;
    right: 1.25rem;
    bottom: 1.25rem;
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1rem 1.15rem;
    border-radius: 22px;
    background: rgba(255, 255, 255, 0.96);
    box-shadow: 0 18px 40px rgba(2, 24, 50, 0.22);
    backdrop-filter: blur(10px);
    animation: journey-detail-in 0.45s ease;
    transition:
        transform 0.25s ease,
        box-shadow 0.25s ease;
}
.journey-detail:hover {
    transform: translateY(-3px);
    box-shadow: 0 24px 48px rgba(2, 24, 50, 0.28);
}
.journey-detail:focus-visible {
    outline: 3px solid var(--sun);
    outline-offset: 3px;
}
.journey-detail-icon {
    width: 56px;
    height: 56px;
    flex: 0 0 56px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: #dbeafe;
    color: var(--teal);
}
.journey-detail-copy {
    display: grid;
    gap: 0.1rem;
    min-width: 0;
}
.journey-detail-copy strong {
    color: var(--ink);
    font-size: 1.02rem;
}
.journey-detail-copy span {
    color: #5a6b7d;
    font-size: 0.88rem;
    line-height: 1.4;
}
.journey-detail-go {
    margin-left: auto;
    color: var(--teal);
    font-size: 1.2rem;
    font-weight: 800;
    transition: transform 0.2s ease;
}
.journey-detail:hover .journey-detail-go {
    transform: translateX(4px);
}
@keyframes journey-detail-in {
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
.guide-go {
    display: inline-block;
    margin-left: 0.35rem;
    color: var(--teal);
    opacity: 0;
    transform: translateX(-4px);
    transition:
        opacity 0.2s ease,
        transform 0.2s ease;
}
.guide-item.active .guide-go,
.guide-item:hover .guide-go {
    opacity: 1;
    transform: translateX(0);
}
@media (hover: none) {
    /* No hover on touch screens: show the arrow so each step reads as a link. */
    .guide-go {
        opacity: 1;
        transform: none;
    }
}

.cta-band {
    padding-top: 2rem;
}
.cta-panel {
    position: relative;
    overflow: hidden;
    min-height: 390px;
    border-radius: 38px;
    display: grid;
    place-items: center;
    text-align: center;
    color: white;
    background: var(--deep);
}
.cta-panel img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.43;
}
.cta-panel::after {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 50% 50%, rgba(3, 80, 149, 0.2), rgba(3, 80, 149, 0.85));
}
.cta-content {
    position: relative;
    z-index: 2;
    width: min(760px, calc(100% - 40px));
}
.cta-content h2 {
    margin-bottom: 1.1rem;
}
.cta-content p {
    color: rgba(255, 255, 255, 0.8);
    margin: 0 auto 1.7rem;
    max-width: 600px;
}

footer {
    background: #02315e;
    color: white;
    padding: 4.5rem 0 2rem;
    margin-top: 7.5rem;
}
.footer-grid {
    display: grid;
    grid-template-columns: 1.25fr 0.75fr 0.75fr;
    gap: 4rem;
}
.footer-brand p {
    margin-top: 1rem;
    color: rgba(255, 255, 255, 0.65);
    max-width: 400px;
}
.footer-col h3 {
    font-size: 0.84rem;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    color: var(--aqua);
    margin-bottom: 1rem;
}
.footer-links {
    display: grid;
    gap: 0.55rem;
    color: rgba(255, 255, 255, 0.76);
}
.vc-home .footer-links a:hover {
    color: var(--sun);
}
.footer-bottom {
    margin-top: 3.5rem;
    padding-top: 1.5rem;
    border-top: 1px solid rgba(255, 255, 255, 0.14);
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    color: rgba(255, 255, 255, 0.55);
    font-size: 0.82rem;
}

.reveal {
    opacity: 0;
    transform: translateY(22px);
    transition:
        opacity 0.7s ease,
        transform 0.7s ease;
}
.reveal.visible {
    opacity: 1;
    transform: translateY(0);
}

@media (prefers-reduced-motion: reduce) {
    .vc-home *,
    .vc-home *::before,
    .vc-home *::after {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
    }
    .hero-video {
        display: none;
    }
    .reveal {
        opacity: 1;
        transform: none;
    }
}

@media (max-width: 900px) {
    .intro-grid,
    .culture-head,
    .journey-grid {
        grid-template-columns: 1fr;
        gap: 1.6rem;
    }
    .mosaic {
        grid-template-columns: 1fr 1fr;
        grid-template-rows: 380px 260px 260px;
    }
    .place-card:first-child {
        grid-column: 1 / 3;
        grid-row: auto;
    }
    .place-card:last-child {
        grid-column: 1 / 3;
    }
    .adventure-head {
        align-items: start;
        flex-direction: column;
    }
    .adventure-grid {
        grid-template-columns: 1fr;
    }
    .feature-card {
        min-height: 470px;
    }
    .feature-card.small {
        min-height: 310px;
    }
    .packages-head {
        grid-template-columns: 1fr;
        gap: 1.5rem;
    }
    .package-grid,
    .package-grid.activities-grid {
        grid-template-columns: 1fr 1fr;
    }
    .culture-grid {
        grid-template-columns: 1fr 1fr;
    }
    .culture-card:last-child {
        grid-column: 1 / 3;
    }
    .journey-image {
        order: -1;
    }
    .journey-image {
        height: 460px;
    }
    /* Photo sits above the text here, so keep the badge inside it instead of off the screen edge. */
    .journey-badge {
        left: 20px;
        top: 20px;
        width: 118px;
        height: 118px;
        font-size: 0.85rem;
    }
    .hero-dock {
        grid-template-columns: repeat(3, 1fr);
    }
    .dock-intro {
        grid-column: 1 / 4;
        border-bottom: 1px solid var(--line);
    }
    /* 5 links: 3 on the first row, 2 plus the CTA on the second. */
    .dock-cta {
        min-height: 54px;
    }
    .hero-content {
        padding-bottom: 14rem;
    }
    .footer-grid {
        grid-template-columns: 1fr 1fr;
    }
    .footer-brand {
        grid-column: 1 / 3;
    }
}

@media (max-width: 620px) {
    .shell {
        width: min(100% - 28px, 1180px);
    }
    section {
        padding: 5.3rem 0;
    }
    .hero-content {
        padding: 7rem 0 13.8rem;
    }
    h1 {
        font-size: clamp(3.55rem, 19vw, 5.5rem);
    }
    .hero-note {
        display: none;
    }
    .hero-dock {
        width: calc(100% - 28px);
        grid-template-columns: 1fr 1fr;
    }
    /* 2 columns: the 5 links and the CTA fill 3 rows; the intro is dropped to save height. */
    .dock-intro {
        display: none;
    }
    .dock-item {
        padding: 0.9rem 1rem;
    }
    .mosaic {
        display: grid;
        grid-template-columns: 1fr;
        grid-template-rows: repeat(4, 300px);
    }
    .place-card:first-child,
    .place-card:last-child {
        grid-column: auto;
    }
    .package-tabs {
        display: grid;
        grid-template-columns: 1fr 1fr;
        width: 100%;
    }
    .package-grid,
    .package-grid.activities-grid {
        grid-template-columns: 1fr;
    }
    .culture-grid {
        grid-template-columns: 1fr;
    }
    .culture-card:last-child {
        grid-column: auto;
    }
    .footer-grid {
        grid-template-columns: 1fr;
        gap: 2.5rem;
    }
    .footer-brand {
        grid-column: auto;
    }
    .footer-bottom {
        flex-direction: column;
    }
}
</style>
