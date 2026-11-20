<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue';
import { router } from '@inertiajs/vue3';

import { Autoplay, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { computed, onMounted, onUnmounted, reactive, ref } from 'vue';
// import { useI18n } from 'vue-i18n';

const props = defineProps<{ user?: unknown }>();
// const { t } = useI18n();

const gotaMapUrl = 'https://maps.app.goo.gl/WgKHXRh6MVZAr9Gd6';
const gotaMapEmbed = 'https://maps.google.com/maps?q=13.8023919,123.8829009&z=17&output=embed';
const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

const isShrunk = ref(false);
const accomodation = ref<any[]>([]);
const dateRange = ref('Nov 1 - Nov 3, 26');
const blockedAccommodationDates = ref<string[]>([]);
const packageData = ref<any>(null);
const isAccommodation = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('type') === 'accommodation';

const guests = reactive({ adult: 1, child: 1, senior: 1 });
const guestTypes = ['adult', 'child', 'senior'] as const;
const testimonials = [
    {
        quote: 'Experience unparalleled luxury and personalized service at Villa del Rey, where every stay is a journey into sophistication, comfort, and unforgettable memories.',
        author: 'A memorable escape',
    },
    {
        quote: 'A beautiful place to slow down, explore the coast, and enjoy the warmth of a truly relaxing island getaway.',
        author: 'A guest experience',
    },
    {
        quote: 'From the welcoming service to the breathtaking surroundings, every moment feels special.',
        author: 'A stay to remember',
    },
];

const tours = [
    {
        title: 'Caramoan Islands: Sun & Sea Adventure',
        description:
            'Unwind in our island destinations, from pristine beaches to dramatic limestone formations. Discover the best of Caramoan with an unforgettable day on the water.',
    },
];

const filteredAccommodations = computed(() =>
    accomodation.value.filter((item) => ['Small Cabana', 'Medium Cabana'].includes(item.room_type || item.title)),
);

const mediumCabana = computed(() => filteredAccommodations.value.find((item) => (item.room_type || item.title) === 'Medium Cabana'));
const smallCabana = computed(() => filteredAccommodations.value.find((item) => (item.room_type || item.title) === 'Small Cabana'));

async function fetchAccomodationPackages() {
    try {
        const response = await fetch(`${API_BASE}/accommodation-packages`, {
            headers: { Accept: 'application/json' },
        });
        if (!response.ok) throw new Error('Failed to fetch accommodation packages');
        const data = await response.json();
        accomodation.value = Array.isArray(data.data) ? data.data : Array.isArray(data) ? data : [];
    } catch (error) {
        console.error('Failed to fetch accommodation packages:', error);
    }
}

function bookNow(id?: number) {
    if (id) router.visit(`/packages/${id}/book?type=accommodation`);
}

function increment(type: 'adult' | 'child' | 'senior') {
    guests[type]++;
}
function decrement(type: 'adult' | 'child' | 'senior') {
    const minimum = type === 'adult' ? 1 : 0;
    if (guests[type] > minimum) guests[type]--;
}

function getAccommodationAvailabilityRange() {
    return { from: '2026-11-01', to: '2026-12-31' };
}

async function fetchBlockedAccommodationDates() {
    if (!isAccommodation || !packageData.value?.id) {
        blockedAccommodationDates.value = [];
        return;
    }
    const { from, to } = getAccommodationAvailabilityRange();
    try {
        const response = await fetch(
            `${API_BASE}/accommodation-packages/${packageData.value.id}/availability/unavailable-dates?from=${from}&to=${to}`,
            { headers: { Accept: 'application/json' } },
        );
        if (!response.ok) throw new Error(`Availability request failed: HTTP ${response.status}`);
        const json = await response.json();
        blockedAccommodationDates.value = Array.isArray(json?.data?.unavailable_dates)
            ? json.data.unavailable_dates.map((item: { date?: string }) => item?.date).filter((date: unknown): date is string => Boolean(date))
            : [];
    } catch (error) {
        console.error('Failed to fetch blocked accommodation dates:', error);
        blockedAccommodationDates.value = [];
    }
}

async function checkAvailability() {
    await fetchBlockedAccommodationDates();
    console.log('Checking availability:', {
        dateRange: dateRange.value,
        guests: { ...guests },
        blockedDates: blockedAccommodationDates.value,
    });
}

function handleScroll() {
    isShrunk.value = window.scrollY > 50;
}

onMounted(() => {
    fetchAccomodationPackages();
    window.addEventListener('scroll', handleScroll, { passive: true });
    if (isAccommodation) fetchBlockedAccommodationDates();
});
onUnmounted(() => window.removeEventListener('scroll', handleScroll));
</script>

<template>
    <main class="gota-page">
        <header class="site-header">
            <AppHeader :user="props.user" is-static />
        </header>

        <!-- Hero -->
        <section id="home" class="hero-section">
            <div class="hero-image"></div>
            <div class="hero-shade"></div>
            <div class="hero-content">
                <div class="relative z-10 flex flex-col items-center justify-center px-4 text-center">
                    <img
                        src="/images/Gota Assets/GOTA-White.png"
                        class="z-10 h-70 object-contain"
                        loading="eager"
                        fetchpriority="high"
                        decoding="async"
                    />
                </div>
                <h1>Experience a stay worth remembering.</h1>
                <p class="hero-description">
                    Unwind by the water, embrace the moment, and discover a getaway filled with comfort, leisure, and unforgettable experiences.
                </p>
            </div>

            <!-- Reservation glass panel -->
            <div class="reservation-wrap">
                <div class="reservation-glass">
                    <div class="reservation-heading">Reservation</div>
                    <div class="reservation-date">
                        <span class="control-label">Choose date</span>
                        <input v-model="dateRange" aria-label="Choose date range" class="date-value" />
                    </div>
                    <div v-for="type in guestTypes" :key="type" class="guest-control">
                        <span class="control-label">{{ type.charAt(0).toUpperCase() + type.slice(1) }}</span>
                        <div class="counter">
                            <button
                                type="button"
                                :aria-label="`Decrease ${type}`"
                                :disabled="guests[type] <= (type === 'adult' ? 1 : 0)"
                                @click="decrement(type)"
                            >
                                −
                            </button>
                            <span>{{ guests[type] }}</span>
                            <button type="button" :aria-label="`Increase ${type}`" @click="increment(type)">+</button>
                        </div>
                    </div>
                    <button type="button" class="availability-button" @click="checkAvailability">Check Availability</button>
                </div>
            </div>
        </section>

        <!-- Guest reviews -->
        <section class="testimonial-section">
            <div class="testimonial-photo image-placeholder"><span>REVIEW IMAGE PLACEHOLDER</span></div>
            <div class="testimonial-overlay"></div>
            <Swiper
                :modules="[Autoplay, Pagination]"
                :slides-per-view="1"
                :loop="true"
                :autoplay="{ delay: 5500, disableOnInteraction: false }"
                :pagination="{ clickable: true }"
                class="testimonial-swiper"
            >
                <SwiperSlide v-for="(review, index) in testimonials" :key="index">
                    <div class="testimonial-content">
                        <div class="stars" aria-label="5 out of 5 stars">★ ★ ★ ★ ★</div>
                        <blockquote>{{ review.quote }}</blockquote>
                        <p>{{ review.author }}</p>
                    </div>
                </SwiperSlide>
            </Swiper>
        </section>

        <!-- Accommodation -->
        <section id="accommodation" class="content-section accommodation-section">
            <div class="section-heading">
                <h2>Accommodation</h2>
                <p>
                    Make every getaway extraordinary. Explore Gota Village Resort's exclusive accommodation packages, combining relaxing stays,
                    exciting activities, and unforgettable experiences.
                </p>
            </div>

            <div class="stay-list">
                <article class="stay-row">
                    <div class="stay-image">
                        <img v-if="mediumCabana?.featured_image?.url" :src="mediumCabana.featured_image.url" alt="Medium Cabana" loading="lazy" />

                        <div v-else class="image-placeholder">
                            <span>MEDIUM CABANA IMAGE</span>
                        </div>

                        <b>Medium Cabana</b>
                    </div>
                    <div class="stay-details">
                        <div class="mini-rating">★★★★★ <small>Reviews</small></div>
                        <h3>Medium Cabana</h3>
                        <p class="stay-description">
                            Unwind in our stylish Cabana, the perfect home base for your Caramoan adventure. This air-conditioned stay offers a
                            relaxing retreat after a day of island exploration, with comfortable amenities and thoughtful service.
                        </p>
                        <div class="stay-meta">
                            <p>
                                <b>Starts from</b
                                ><strong
                                    >{{ mediumCabana ? `₱${Number(mediumCabana.total_amount || 0).toLocaleString()}` : '$103' }}
                                    <small>/night</small></strong
                                >
                            </p>
                            <p><b>Status</b><span>Available</span></p>
                            <p>
                                <b>Guest</b><span>{{ mediumCabana?.max_guest || 4 }}</span>
                            </p>
                            <p>
                                <b>Beds</b><span>{{ mediumCabana?.bed_count || '2 Queen beds' }}</span>
                            </p>
                        </div>
                        <div class="stay-actions">
                            <button @click="bookNow(mediumCabana?.id)" class="book-button">Book Now</button>
                            <a href="#contact">More Details</a>
                        </div>
                    </div>
                </article>

                <article class="stay-row stay-row-reverse">
                    <div class="stay-image">
                        <img v-if="smallCabana?.featured_image?.url" :src="smallCabana.featured_image.url" alt="Small Cabana" loading="lazy" />

                        <div v-else class="image-placeholder">
                            <span>SMALL CABANA IMAGE</span>
                        </div>

                        <b>Small Cabana</b>
                    </div>
                    <div class="stay-details">
                        <div class="mini-rating">★★★★★ <small>Reviews</small></div>
                        <h3>Small Cabana</h3>
                        <p class="stay-description">
                            Unwind in our stylish Cabana, the perfect home base for your Caramoan adventure. This air-conditioned stay includes
                            comfortable amenities and thoughtful service, ideal for a relaxing island escape.
                        </p>
                        <div class="stay-meta">
                            <p>
                                <b>Starts from</b
                                ><strong
                                    >{{ smallCabana ? `₱${Number(smallCabana.total_amount || 0).toLocaleString()}` : '$103' }}
                                    <small>/night</small></strong
                                >
                            </p>
                            <p><b>Status</b><span>Available</span></p>
                            <p>
                                <b>Guest</b><span>{{ smallCabana?.max_guest || 2 }}</span>
                            </p>
                            <p>
                                <b>Beds</b><span>{{ smallCabana?.bed_count || '1 Queen bed' }}</span>
                            </p>
                        </div>
                        <div class="stay-actions">
                            <button @click="bookNow(smallCabana?.id)" class="book-button">Book Now</button>
                            <a href="#contact">More Details</a>
                        </div>
                    </div>
                </article>
            </div>
        </section>

        <!-- Tours -->
        <section id="tours" class="content-section tours-section">
            <div class="section-heading">
                <h2>Caramoan Tours</h2>
                <p>
                    Trade the winter chill for tropical thrills. Discover extended stays at Gota Village Resort paired with unforgettable wakeboarding
                    adventures at CWC.
                </p>
            </div>
            <div class="tour-row">
                <div class="tour-gallery">
                    <div class="image-placeholder"><span>TOUR IMAGE 01</span></div>
                    <div class="image-placeholder"><span>TOUR IMAGE 02</span></div>
                    <div class="image-placeholder"><span>TOUR IMAGE 03</span></div>
                </div>
                <div class="tour-details">
                    <div class="mini-rating">★★★★★ <small>Reviews</small></div>
                    <h3>{{ tours[0].title }}</h3>
                    <p>
                        {{ tours[0].description }} Explore secluded shores, swim in crystal-clear waters, and take in the natural beauty of the
                        islands.
                    </p>
                    <div class="stay-meta">
                        <p>
                            <b>Starts from</b><strong>$103 <small>/person</small></strong>
                        </p>
                        <p><b>Status</b><span>Available</span></p>
                        <p><b>Guest</b><span>4</span></p>
                        <p><b>Duration</b><span>1 day</span></p>
                    </div>
                    <div class="stay-actions">
                        <a class="book-button" href="#contact">Book Now</a>
                        <a href="#archipelago">More Details</a>
                    </div>
                </div>
            </div>
        </section>

        <!-- Archipelago feature -->
        <section id="archipelago" class="archipelago-section">
            <div class="section-heading">
                <h2>THE CARAMOAN ARCHIPELAGO</h2>
                <p>Explore secluded shores, limestone formations, and extraordinary island escapes.</p>
            </div>
            <div class="archipelago-image"></div>
        </section>

        <!-- Getting here -->
        <section id="getting-here" class="getting-here-section">
            <div class="section-heading">
                <h2>Getting Here</h2>
                <p>
                    Your journey to GOTA Village is an experience in itself, taking you through the breathtaking landscapes of Camarines Sur before
                    reaching the pristine shores of Caramoan.
                </p>
            </div>
            <div class="directions-copy">
                <h4>By Private Vehicle</h4>
                <p>
                    Enjoy a scenic drive through the natural beauty of Camarines Sur, passing lush green mountains, rolling hills, charming
                    countryside villages, and picturesque coastal landscapes along the way.
                </p>
                <h4>By GOTA Village Shuttle</h4>
                <p>
                    For a seamless and comfortable journey, guests may take advantage of the shuttle service provided by GOTA Village. Transfer
                    details can be arranged with the resort.
                </p>
            </div>
            <div class="villa-del-rey-location-map mx-auto mt-8 w-[77%] overflow-hidden rounded-2xl">
                <iframe
                    class="aspect-video w-full border-0"
                    :src="gotaMapEmbed"
                    title="Gota Village Resort"
                    loading="lazy"
                    referrerpolicy="no-referrer-when-downgrade"
                    allowfullscreen
                />
            </div>
            <!-- <a
                class="open-in-google-maps mt-4 inline-block font-semibold text-[#035095] underline underline-offset-4"
                :href="gotaMapUrl"
                target="_blank"
                rel="noopener noreferrer"
            >
                Open Map
            </a> -->
        </section>

        <!-- Social gallery -->
        <section id="contact" class="social-section">
            <p>OUR SOCIAL</p>
            <h2>@GotaVillageResort</h2>
            <div class="social-gallery">
                <div v-for="n in 8" :key="n" class="image-placeholder">
                    <span>PHOTO {{ n }}</span>
                </div>
            </div>
        </section>
    </main>
</template>

<style scoped>
:global(html) {
    scroll-behavior: smooth;
}
.gota-page {
    color: #182f40;
    background: #f8f8f2;
    overflow: hidden;
}
.site-header {
    position: absolute;
    z-index: 50;
    inset: 0 0 auto;
}
.hero-section {
    min-height: 100vh;
    height: h-screen;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
}
.image-placeholder {
    position: relative;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    color: rgba(255, 255, 255, 0.82);
    background: linear-gradient(135deg, #7898a0, #294c48 48%, #b7a77b);
}
.image-placeholder::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(11, 43, 54, 0.12), rgba(4, 28, 38, 0.28));
}
.image-placeholder > span {
    z-index: 1;
    font-size: 10px;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    text-shadow: 0 1px 5px #1c343b;
}
.hero-image {
    background-image: url('/images/Gota Assets/bg-4.jpg');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    position: absolute;
    inset: 0;
}
.archipelago-image {
    background-image: url('/images/Gota Assets/archipelago.png');
    background-size: cover;
    background-position: center;
    width: 100%;
    height: clamp(320px, 48vw, 560px);
    border-radius: 4px;
}
.hero-landscape {
    background: linear-gradient(140deg, #8bb9d2 0%, #c5d6d0 28%, #547e48 29%, #1e533b 55%, #a7a26e 56%, #365d40 100%);
}
.hero-shade {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(0, 0, 0, 0.12), rgba(0, 0, 0, 0.12) 45%, rgba(0, 0, 0, 0.38));
}
.hero-content {
    position: relative;
    z-index: 2;
    max-width: 760px;
    padding: 90px 24px 130px;
    text-align: center;
}
.gota-wordmark {
    font-family: Georgia, serif;
    font-size: clamp(48px, 7vw, 82px);
    line-height: 0.9;
    font-weight: 300;
    letter-spacing: -0.06em;
    color: white;
    text-shadow: 0 2px 12px #49616b55;
}
.gota-wordmark span {
    display: block;
    margin-top: 8px;
    font:
        9px Arial,
        sans-serif;
    letter-spacing: 0.3em;
}
.hero-eyebrow {
    margin: 42px 0 8px;
    font-size: 11px;
    letter-spacing: 0.28em;
    font-weight: 600;
}
.hero-content h1 {
    font:
        500 clamp(27px, 4vw, 43px) / 1.15 Georgia,
        serif;
    margin: 0 auto 12px;
}
.hero-description {
    max-width: 580px;
    margin: auto;
    font-size: 14px;
    line-height: 1.7;
}
.reservation-wrap {
    position: absolute;
    z-index: 5;
    left: 0;
    right: 0;
    bottom: 22px;
    width: min(1160px, calc(100% - 40px));
    margin: auto;
}
.reservation-glass {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    min-height: 76px;
    padding: 14px 22px;
    color: white;
    background: rgba(20, 35, 45, 0.54);
    border: 1px solid rgba(255, 255, 255, 0.48);
    border-radius: 3px;
    -webkit-backdrop-filter: blur(18px) saturate(150%);
    backdrop-filter: blur(18px) saturate(150%);
    box-shadow:
        0 10px 35px rgba(0, 0, 0, 0.18),
        inset 0 1px rgba(255, 255, 255, 0.22);
}
.reservation-heading {
    font-size: 18px;
    font-weight: 700;
    white-space: nowrap;
}
.reservation-date,
.guest-control {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;
}
.control-label {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.04em;
}
.date-value {
    width: 125px;
    color: white;
    background: transparent;
    text-align: center;
    border: 0;
    outline: none;
    font-size: 12px;
}
.counter {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 13px;
}
.counter button {
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    color: white;
    background: #063965;
    font-size: 17px;
    line-height: 1;
    transition: background 0.2s;
}
.counter button:hover {
    background: #17639a;
}
.counter button:disabled {
    opacity: 0.35;
    cursor: not-allowed;
}
.availability-button,
.book-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: #063965;
    color: white;
    border: 0;
    padding: 12px 22px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.03em;
    text-decoration: none;
    transition:
        background 0.2s,
        transform 0.2s;
    cursor: pointer;
}
.availability-button:hover,
.book-button:hover {
    background: #0d5689;
    transform: translateY(-1px);
}
.testimonial-section {
    min-height: 400px;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
}
.testimonial-photo,
.testimonial-overlay {
    position: absolute;
    inset: 0;
}
.testimonial-photo {
    background: linear-gradient(100deg, #7b806e, #394b4d 48%, #243c4b);
}
.testimonial-overlay {
    background: rgba(8, 20, 29, 0.48);
}
.testimonial-swiper {
    position: relative;
    z-index: 2;
    width: w-screen;
    padding: 28px 20px 38px;
    text-align: center;
}
.testimonial-content .stars {
    color: #f5c72e;
    font-size: 19px;
    letter-spacing: 0.12em;
    margin-bottom: 8px;
}
.testimonial-content blockquote {
    margin: 0 auto;
    max-width: w-screen;
    font-size: clamp(14px, 2vw, 19px);
    font-weight: 600;
    line-height: 1.45;
}
.testimonial-content p {
    margin: 9px 0 0;
    font-size: 11px;
    opacity: 0.85;
}
:deep(.swiper-pagination-bullet) {
    background: white;
    opacity: 0.55;
}
:deep(.swiper-pagination-bullet-active) {
    opacity: 1;
    background: #f5c72e;
}
.hero-image {
    position: absolute;
    inset: 0;
}
.hero-landscape {
    background: linear-gradient(140deg, #8bb9d2 0%, #c5d6d0 28%, #547e48 29%, #1e533b 55%, #a7a26e 56%, #365d40 100%);
}
.hero-shade {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(0, 0, 0, 0.12), rgba(0, 0, 0, 0.12) 45%, rgba(0, 0, 0, 0.38));
}
.hero-content {
    position: relative;
    z-index: 2;
    max-width: 760px;
    padding: 90px 24px 130px;
    text-align: center;
}
.gota-wordmark {
    font-family: Georgia, serif;
    font-size: clamp(48px, 7vw, 82px);
    line-height: 0.9;
    font-weight: 300;
    letter-spacing: -0.06em;
    color: white;
    text-shadow: 0 2px 12px #49616b55;
}
.gota-wordmark span {
    display: block;
    margin-top: 8px;
    font:
        9px Arial,
        sans-serif;
    letter-spacing: 0.3em;
}
.hero-eyebrow {
    margin: 42px 0 8px;
    font-size: 11px;
    letter-spacing: 0.28em;
    font-weight: 600;
}
.hero-content h1 {
    font:
        500 clamp(27px, 4vw, 43px) / 1.15 Georgia,
        serif;
    margin: 0 auto 12px;
}
.hero-description {
    max-width: 580px;
    margin: auto;
    font-size: 14px;
    line-height: 1.7;
}
.reservation-wrap {
    position: absolute;
    z-index: 5;
    left: 0;
    right: 0;
    bottom: 22px;
    width: min(1160px, calc(100% - 40px));
    margin: auto;
}
.reservation-glass {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    min-height: 76px;
    padding: 14px 22px;
    color: white;
    background: rgba(20, 35, 45, 0.54);
    border: 1px solid rgba(255, 255, 255, 0.48);
    border-radius: 3px;
    -webkit-backdrop-filter: blur(18px) saturate(150%);
    backdrop-filter: blur(18px) saturate(150%);
    box-shadow:
        0 10px 35px rgba(0, 0, 0, 0.18),
        inset 0 1px rgba(255, 255, 255, 0.22);
}
.reservation-heading {
    font-size: 18px;
    font-weight: 700;
    white-space: nowrap;
}
.reservation-date,
.guest-control {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;
}
.control-label {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.04em;
}
.date-value {
    width: 125px;
    color: white;
    background: transparent;
    text-align: center;
    border: 0;
    outline: none;
    font-size: 12px;
}
.counter {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 13px;
}
.counter button {
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    color: white;
    background: #063965;
    font-size: 17px;
    line-height: 1;
    transition: background 0.2s;
}
.counter button:hover {
    background: #17639a;
}
.counter button:disabled {
    opacity: 0.35;
    cursor: not-allowed;
}
.availability-button,
.book-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: #063965;
    color: white;
    border: 0;
    padding: 12px 22px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.03em;
    text-decoration: none;
    transition:
        background 0.2s,
        transform 0.2s;
    cursor: pointer;
}
.availability-button:hover,
.book-button:hover {
    background: #0d5689;
    transform: translateY(-1px);
}
.testimonial-section {
    min-height: 190px;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
}
.testimonial-photo,
.testimonial-overlay {
    position: absolute;
    inset: 0;
}
.testimonial-photo {
    background: linear-gradient(100deg, #7b806e, #394b4d 48%, #243c4b);
}
.testimonial-overlay {
    background: rgba(8, 20, 29, 0.48);
}
.testimonial-swiper {
    position: relative;
    z-index: 2;
    width: min(760px, 90%);
    padding: 28px 20px 38px;
    text-align: center;
}
.testimonial-content .stars {
    color: #f5c72e;
    font-size: 19px;
    letter-spacing: 0.12em;
    margin-bottom: 8px;
}
.testimonial-content blockquote {
    margin: 0 auto;
    max-width: 690px;
    font-size: clamp(14px, 2vw, 19px);
    font-weight: 600;
    line-height: 1.45;
}
.testimonial-content p {
    margin: 9px 0 0;
    font-size: 11px;
    opacity: 0.85;
}
:deep(.swiper-pagination-bullet) {
    background: white;
    opacity: 0.55;
}
:deep(.swiper-pagination-bullet-active) {
    opacity: 1;
    background: #f5c72e;
}
.content-section {
    max-width: 1580px;
    margin: auto;
    padding: 50px 24px 24px;
}
.section-heading {
    text-align: center;
    max-width: 850px;
    margin: 0 auto 26px;
}
.section-heading h2 {
    margin: 0 0 6px;
    color: #07395e;
    font:
        500 clamp(30px, 4vw, 43px) / 1.12 Georgia,
        serif;
}
.section-heading p {
    margin: 0;
    color: #555b5d;
    font-size: 11px;
    line-height: 1.6;
}
.stay-list {
    display: flex;
    flex-direction: column;
    gap: 42px;
}
.stay-row {
    display: grid;
    grid-template-columns: 1.05fr 0.95fr;
    min-height: 260px;
    align-items: stretch;
}
.stay-row-reverse .stay-image {
    order: 2;
}
.stay-row-reverse .stay-details {
    order: 1;
}
.stay-image {
    min-height: 250px;
}
.stay-image b {
    position: absolute;
    right: 18px;
    bottom: 18px;
    z-index: 2;
    color: white;
    font:
        17px Georgia,
        serif;
    text-shadow: 0 2px 6px #000;
}
.stay-details {
    padding: 4px 30px;
    display: flex;
    flex-direction: column;
    justify-content: center;
}
.mini-rating {
    color: #e8b914;
    font-size: 12px;
    letter-spacing: 0.05em;
}
.mini-rating small {
    color: #777;
    font-size: 8px;
    letter-spacing: 0;
}
.stay-details h3,
.tour-details h3 {
    margin: 3px 0 8px;
    color: #0a3858;
    font:
        500 25px/1.1 Georgia,
        serif;
    text-transform: uppercase;
}
.stay-description,
.tour-details > p {
    margin: 0 0 10px;
    color: #4f5557;
    font-size: 10px;
    line-height: 1.55;
}
.stay-meta {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 5px 15px;
    font-size: 9px;
}
.stay-meta p {
    display: flex;
    gap: 5px;
    align-items: baseline;
    margin: 0;
}
.stay-meta b {
    font-weight: 700;
}
.stay-meta strong {
    color: #153e5c;
    font-size: 12px;
}
.stay-meta small {
    font-size: 8px;
    font-weight: 400;
}
.stay-actions {
    display: flex;
    align-items: center;
    gap: 18px;
    margin-top: 12px;
}
.stay-actions .book-button {
    padding: 8px 17px;
    font-size: 9px;
}
.stay-actions > a:not(.book-button) {
    color: #18394d;
    font-size: 9px;
    text-decoration: underline;
}
.tours-section {
    padding-top: 48px;
}
.tour-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 22px;
    align-items: center;
}
.tour-gallery {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 145px 145px;
    gap: 5px;
}
.tour-gallery > div:first-child {
    grid-row: span 2;
}
.tour-details {
    padding: 12px 22px;
}
.archipelago-section {
    padding: 36px 0 0;
}
.archipelago-section .section-heading {
    padding: 0 20px;
}
.getting-here-section {
    padding: 48px 24px 25px;
}
.getting-here-section .section-heading h2 {
    color: #4d83d2;
}
.directions-copy {
    max-width: 950px;
    margin: 0 auto 22px;
    text-align: center;
    color: #50575a;
    font-size: 9px;
    line-height: 1.55;
}
.directions-copy h4 {
    margin: 12px 0 3px;
    color: #1c3444;
    font-size: 10px;
}
.directions-copy p {
    margin: 0;
}
.map-placeholder {
    width: min(760px, 95%);
    height: 310px;
    margin: auto;
    background: linear-gradient(135deg, #1c293e, #283d58 55%, #17253b);
}
.social-section {
    padding: 20px 24px 0;
    text-align: center;
}
.social-section > p {
    margin: 0;
    font-size: 9px;
    font-weight: 700;
}
.social-section h2 {
    margin: 0 0 12px;
    color: #0a3858;
    font:
        24px Georgia,
        serif;
}
.social-gallery {
    display: grid;
    grid-template-columns: repeat(8, 1fr);
    gap: 4px;
}
.social-gallery > div {
    aspect-ratio: 1;
    background: linear-gradient(135deg, #b9aa8c, #52645d);
}

@media (max-width: 760px) {
    .hero-section {
        min-height: 700px;
        height: 90vh;
    }
    .hero-content {
        padding-bottom: 260px;
    }
    .hero-eyebrow {
        margin-top: 30px;
    }
    .reservation-wrap {
        bottom: 18px;
        width: calc(100% - 28px);
    }
    .reservation-glass {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 15px 10px;
        padding: 17px;
    }
    .reservation-heading {
        grid-column: 1/-1;
        text-align: center;
        font-size: 17px;
    }
    .availability-button {
        grid-column: 1/-1;
        width: 100%;
    }
    .stay-row,
    .tour-row {
        grid-template-columns: 1fr;
    }
    .stay-row-reverse .stay-image,
    .stay-row-reverse .stay-details {
        order: initial;
    }
    .stay-image {
        min-height: 230px;
    }
    .stay-details {
        padding: 18px 4px 0;
    }
    .tour-gallery {
        grid-template-rows: 125px 125px;
    }
    .tour-details {
        padding: 12px 0;
    }
    .content-section {
        padding-top: 38px;
    }
    .site-footer {
        grid-template-columns: 1fr 1fr;
    }
    .footer-brand {
        grid-column: 1/-1;
        text-align: center;
    }
    .social-gallery {
        grid-template-columns: repeat(4, 1fr);
    }
    .map-placeholder {
        height: 230px;
    }
}
@media (max-width: 390px) {
    .hero-content h1 {
        font-size: 27px;
    }
    .reservation-glass {
        gap: 12px 5px;
        padding: 13px;
    }
    .stay-meta {
        grid-template-columns: 1fr;
    }
}

/* Larger, edge-to-edge content below the hero/testimonial area */
.accommodation-section {
    width: 100%;
    max-width: none;
    margin: 0;
    padding: 58px 0 28px;
}
.accommodation-section > .section-heading,
.tours-section > .section-heading {
    width: min(100%, 1320px);
    max-width: none;
    margin: 0 auto 42px;
    padding: 0 34px;
}
.accommodation-section .section-heading h2,
.tours-section .section-heading h2,
.archipelago-section .section-heading h2,
.getting-here-section .section-heading h2 {
    font-size: clamp(42px, 5.2vw, 60px);
    line-height: 1.08;
    margin-bottom: 12px;
}
.accommodation-section .section-heading p,
.tours-section .section-heading p,
.archipelago-section .section-heading p,
.getting-here-section .section-heading p {
    font-size: clamp(14px, 1.55vw, 17px);
    line-height: 1.45;
}
.accommodation-section .stay-list {
    gap: clamp(58px, 7.5vw, 92px);
}
.accommodation-section .stay-row {
    width: 100%;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    min-height: clamp(320px, 33.2vw, 460px);
    align-items: stretch;
}
.accommodation-section .stay-row-reverse .stay-image {
    order: 2;
}
.accommodation-section .stay-row-reverse .stay-details {
    order: 1;
}
.accommodation-section .stay-image {
    position: relative;
    overflow: hidden;
}

.accommodation-section .stay-image > img {
    position: absolute;
    inset: 0;
    display: block;
    width: 100%;
    height: 100%;
    max-width: none;
    object-fit: cover;
    object-position: center;
}

.accommodation-section .stay-image > span {
    font-size: 12px;
}
.accommodation-section .stay-image b {
    right: 22px;
    bottom: 24px;
    font:
        600 clamp(18px, 1.8vw, 23px) Georgia,
        serif;
}
.accommodation-section .stay-details {
    padding: 24px clamp(30px, 4vw, 64px);
    justify-content: center;
}
.accommodation-section .mini-rating,
.tours-section .mini-rating {
    font-size: 16px;
}
.accommodation-section .mini-rating small,
.tours-section .mini-rating small {
    font-size: 9px;
}
.accommodation-section .stay-details h3,
.tours-section .tour-details h3 {
    margin: 5px 0 10px;
    font-size: clamp(28px, 3vw, 36px);
    line-height: 1.12;
}
.accommodation-section .stay-description,
.tours-section .tour-details > p {
    margin-bottom: 14px;
    font-size: clamp(12px, 1.28vw, 14px);
    line-height: 1.48;
}
.accommodation-section .stay-meta,
.tours-section .stay-meta {
    gap: 8px 18px;
    font-size: 11px;
}
.accommodation-section .stay-meta strong,
.tours-section .stay-meta strong {
    font-size: 16px;
}
.accommodation-section .stay-meta small,
.tours-section .stay-meta small {
    font-size: 9px;
}
.accommodation-section .stay-actions,
.tours-section .stay-actions {
    gap: 20px;
    margin-top: 16px;
}
.accommodation-section .stay-actions .book-button,
.tours-section .stay-actions .book-button {
    min-width: 112px;
    padding: 10px 20px;
    font-size: 12px;
}
.accommodation-section .stay-actions > a:not(.book-button),
.tours-section .stay-actions > a:not(.book-button) {
    font-size: 12px;
}
.tours-section {
    width: 100%;
    max-width: none;
    margin: 0;
    padding: 62px 0 34px;
}
.tours-section .section-heading {
    margin-bottom: 54px;
}
.tours-section .tour-row {
    width: 100%;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 0;
    align-items: stretch;
}
.tours-section .tour-gallery {
    min-height: clamp(320px, 33.2vw, 460px);
    grid-template-rows: repeat(2, minmax(0, 1fr));
    gap: 4px;
}
.tours-section .tour-gallery > div {
    min-height: 0;
}
.tours-section .tour-gallery > div:first-child {
    grid-row: span 2;
}
.tours-section .tour-gallery > div > span {
    font-size: 11px;
}
.tours-section .tour-details {
    align-self: center;
    padding: 28px clamp(30px, 4vw, 64px);
}
.archipelago-section {
    padding: 58px 0 0;
}
.archipelago-section .section-heading {
    width: min(100%, 1320px);
    max-width: none;
    margin: 0 auto 54px;
    padding: 0 34px;
}
.getting-here-section {
    padding: 66px 34px 34px;
}
.getting-here-section .section-heading {
    max-width: 1120px;
    margin-bottom: 30px;
}
.directions-copy {
    max-width: 1120px;
    margin-bottom: 30px;
    font-size: 12px;
    line-height: 1.65;
}
.directions-copy h4 {
    margin: 16px 0 5px;
    font-size: 13px;
}
.map-placeholder {
    width: min(900px, 95%);
    height: clamp(300px, 38vw, 430px);
}
.villa-del-rey-location-map {
    width: min(77%, 900px);
    margin: 2rem auto 0;
    overflow: hidden;
    border-radius: 1rem;
    box-shadow: 0 8px 26px rgba(15, 40, 60, 0.12);
}
.villa-del-rey-location-map iframe {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    border: 0;
}
.open-in-google-maps {
    display: inline-block;
    margin-top: 1rem;
    color: #035095;
    font-size: 13px;
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 4px;
}

.social-section {
    padding: 34px 24px 0;
}
.social-section > p {
    font-size: 11px;
}
.social-section h2 {
    margin-bottom: 18px;
    font-size: 30px;
}
.social-gallery {
    gap: 6px;
}
.site-footer {
    gap: 30px;
    padding-top: 34px;
    padding-bottom: 24px;
    font-size: 11px;
}
.footer-brand {
    font-size: 30px;
}

@media (max-width: 760px) {
    .accommodation-section,
    .tours-section {
        padding-top: 42px;
    }
    .accommodation-section > .section-heading,
    .tours-section > .section-heading,
    .archipelago-section .section-heading {
        margin-bottom: 28px;
        padding-right: 20px;
        padding-left: 20px;
    }
    .accommodation-section .section-heading h2,
    .tours-section .section-heading h2,
    .archipelago-section .section-heading h2,
    .getting-here-section .section-heading h2 {
        font-size: clamp(36px, 8vw, 46px);
    }
    .accommodation-section .section-heading p,
    .tours-section .section-heading p,
    .archipelago-section .section-heading p,
    .getting-here-section .section-heading p {
        font-size: 13px;
    }
    .accommodation-section .stay-list {
        gap: 44px;
    }
    .accommodation-section .stay-row,
    .tours-section .tour-row {
        grid-template-columns: minmax(0, 1fr);
        min-height: 0;
    }
    .accommodation-section .stay-row-reverse .stay-image,
    .accommodation-section .stay-row-reverse .stay-details {
        order: initial;
    }
    .accommodation-section .stay-image {
        min-height: 0;
        height: auto;
        aspect-ratio: 1.5 / 1;
    }
    .accommodation-section .stay-details {
        padding: 22px 22px 0;
    }
    .accommodation-section .stay-details h3,
    .tours-section .tour-details h3 {
        font-size: 29px;
    }
    .accommodation-section .stay-description,
    .tours-section .tour-details > p {
        font-size: 13px;
    }
    .accommodation-section .stay-meta,
    .tours-section .stay-meta {
        font-size: 11px;
    }
    .tours-section .tour-gallery {
        min-height: 0;
        height: auto;
        grid-template-rows: repeat(2, minmax(110px, 28vw));
    }
    .tours-section .tour-details {
        padding: 22px;
    }
    .archipelago-section {
        padding-top: 46px;
    }
    .archipelago-section .section-heading {
        margin-bottom: 30px;
    }
    .archipelago-image {
        height: 300px;
    }
    .getting-here-section {
        padding: 46px 20px 28px;
    }
    .directions-copy {
        font-size: 11px;
    }
    .map-placeholder {
        height: 260px;
    }
    .villa-del-rey-location-map {
        width: 95%;
        margin-top: 1.5rem;
    }
    .open-in-google-maps {
        font-size: 12px;
    }

    .social-section h2 {
        font-size: 27px;
    }
    .site-footer {
        font-size: 10px;
    }
}
@media (max-width: 420px) {
    .accommodation-section .stay-details {
        padding-right: 16px;
        padding-left: 16px;
    }
    .accommodation-section .stay-meta,
    .tours-section .stay-meta {
        grid-template-columns: 1fr 1fr;
    }
    .tours-section .tour-gallery {
        grid-template-rows: repeat(2, 120px);
    }

    .stay-row {
        grid-template-columns: 1fr;
    }

    .stay-row-reverse .stay-image,
    .stay-row-reverse .stay-details {
        order: initial;
    }

    .stay-image {
        height: 260px;
    }

    .stay-details {
        padding: 20px 4px;
    }
}
</style>
