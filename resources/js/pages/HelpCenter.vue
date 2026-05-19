<script setup lang="ts">
import { Head, Link } from '@inertiajs/vue3';
import AppHeader from '@/components/AppHeader.vue';
import AppFooter from '@/components/AppFooter.vue';
import { onMounted, ref } from 'vue';
import axios from 'axios';

const faqs = [
    {
        question: 'What is VisitCamSur?',
        answer: 'VisitCamSur is the official tourism and booking platform for Camarines Sur, Philippines. It offers curated tour packages, accommodation bookings, event listings, and discovery content across the province under the tagline "Home of Survivor, Home of Adventure."',
    },
    {
        question: 'What is Camarines Sur famous for?',
        answer: 'Camarines Sur is known as the "Home of Survivor, Home of Adventure." It is famous for the Caramoan group of islands (a filming location for the international Survivor TV series), CamSur Watersports Complex (CWC) — the largest cable park in the country — Mt. Isarog, pristine beaches, waterfalls, and the Bicolano cuisine.',
    },
    {
        question: 'What activities can I do in Camarines Sur?',
        answer: 'Popular activities in Camarines Sur include wakeboarding and wakeskating at CWC, golf at Pili Grove Golf Club, pickleball at CamSur Pickleball Club, island hopping in Caramoan, mountain biking, ATV adventures, waterfall trekking, and Mt. Isarog hiking.',
    },
    {
        question: 'What are the main destinations in Camarines Sur?',
        answer: 'The main destinations covered by VisitCamSur include Caramoan, Tigaon, Libmanan, Pasacao, Siruma, and Lagonoy. Each offers unique experiences — from island hopping and beaches to mountains, hot springs, lakes, and waterfalls.',
    },
    {
        question: 'What is CamSur Watersports Complex (CWC)?',
        answer: 'CamSur Watersports Complex (CWC) is the largest cable park in the Philippines, sprawling over 6 hectares. It is a world-class wakeboarding and wakeskating facility located in Camarines Sur, favored by international athletes and home to the Zeach Bar.',
    },
    {
        question: 'Where is Pili Grove Golf Club located?',
        answer: 'Pili Grove Golf Club is the newest 9-hole executive golf course south of Luzon, located in Camarines Sur overlooking Mt. Isarog. It offers premium facilities and easy gear rentals, making it suitable for both beginners and seasoned golfers.',
    },
    {
        question: 'Where is Gota Village Resort?',
        answer: 'Gota Village Resort is located in Caramoan, Camarines Sur. It is a beachfront resort with cabana accommodations, known as the filming home of the international Survivor TV series. Island hopping tours are available directly from the resort.',
    },
    {
        question: 'What accommodations does Villa Del Rey offer?',
        answer: 'Villa Del Rey in Camarines Sur offers four main accommodation types: Villas (premium spacious units), Cabins (cozy retreats), Dwell rooms (modern compact stays), and Cabanas (beach-style suites). All are bookable through VisitCamSur.',
    },
];

const faqStructuredData = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
        },
    })),
});

onMounted(() => {
    fetchUser();
});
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
        const res = await axios.get('https://www.visitcamsur.com/api/user');
        user.value = res.data;
        console.log(user.value)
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
        class="relative flex min-h-screen flex-col bg-gradient-to-b from-[var(--color-skyblue)] via-[var(--color-skyblue-light)] to-transparen"
        style="background: linear-gradient(to bottom, var(--color-skyblue) 0%, var(--color-skyblue-light) 30%, transparent 60%)"
    >
        <!-- Background Image Overlay -->
        <div
            class="pointer-events-none absolute top-0 left-0 h-96 w-full bg-cover bg-center bg-no-repeat opacity-30"
            style="background-image: url('/images/bgg.png')"
        ></div>

        <Head>
            <title>Help Center & FAQ — VisitCamSur | Camarines Sur Tourism Questions Answered</title>
            <meta name="description" content="Frequently asked questions about VisitCamSur and Camarines Sur tourism — CWC, Pili Grove, Gota, Villa Del Rey, Caramoan island hopping, and more. Get the answers you need before you book." />
            <meta name="keywords" content="VisitCamSur FAQ, Camarines Sur FAQ, CamSur help, CWC FAQ, Pili Grove FAQ, Caramoan questions, CamSur tourism information" />
            <link rel="canonical" href="https://qa.book.visitcamsur.com/help-center" />

            <meta property="og:type" content="website" />
            <meta property="og:url" content="https://qa.book.visitcamsur.com/help-center" />
            <meta property="og:title" content="Help Center & FAQ — VisitCamSur" />
            <meta property="og:description" content="Frequently asked questions about VisitCamSur and Camarines Sur tourism." />
            <meta property="og:image" content="https://qa.book.visitcamsur.com/images/logo_blue.png" />

            <component :is="'script'" type="application/ld+json" v-html="faqStructuredData"></component>
        </Head>

        <AppHeader :user="user" :isLoading="isLoadingUser"/>

        <section class="container font-sans mx-auto mt-4 md:mt-6">
        <div class="flex min-h-screen flex-col py-8  relative z-10 ">
            
            <div class="relative flex h-100 items-center overflow-hidden rounded-xl bg-gray-200 md:rounded-2xl">
                <img
                    src="../../img/new-cover.jpg"
                    alt="Camsur Landscape"
                    class="absolute inset-0 h-800 w-800 object-cover object-[60%_calc(60%-1000px)]"
                    @error="
                        (event) => {
                            const target = event.target as HTMLImageElement;
                            if (target) target.src = '/images/logo_blue.png';
                        }
                    "
                />
                <div class="relative z-10 flex h-full w-full items-center justify-center px-4 md:px-8">
                    <div class="flex flex-col items-center text-center">
                        <div>
                            <img
                                src="/images/logo_white.png"
                                alt="Visit CamSur Logo"
                                class="h-50 w-auto drop-shadow-lg"
                                @error="
                                    (event) => {
                                        const target = event.target as HTMLImageElement;
                                        if (target) target.src = '/images/logo_blue.png';
                                    }
                                "
                            />
                        </div>
                    </div>
                </div>
            </div>
            <div class=" rounded-xl bg-white w-full py-8 px-6 shadow-lg mt-12">
                <div class="">
                <h1 class="text-3xl font-bold text-gray-900">CamSur Awaits,</h1>
                <h1 class="text-3xl font-bold mb-8 text-gray-900">Adventure in Every Tap</h1>
                <section class="mb-8 text-xl">
                    <p class="text-gray-700 mb-4">
                        Ready to experience Camarines Sur like never before? The Visit CamSur App is your ultimate travel buddy — brought to life by a fun, passionate team of foodies, shopaholics, thrill-seekers, travel junkies, and aviation geeks who love CamSur as much as you will!
                    </p>
                    <p class="text-gray-700 mb-4">
                        We're always on the move, uncovering the best eats, coolest shops, epic adventures, and hidden gems — just for you. Whether you're here for the food, the thrill, the views, or the vibe, this app is packed with everything you need to make every visit unforgettable.
                    </p>
                    <p class="text-gray-700 mb-4">
                        We're constantly cooking up new ideas to make your CamSur experience even better — so keep checking in, stay inspired, and let's explore together.
                    </p>
                    <p class="text-gray-700 mb-4">
                        Adventure starts here. Vibe with us — only on Visit CamSur!
                    </p>
                </section>

                <section class="mb-8">
                    <h2 class="text-2xl font-bold mb-6 text-gray-900">Frequently Asked Questions</h2>
                    <div class="flex flex-col gap-4">
                        <details
                            v-for="(faq, index) in faqs"
                            :key="index"
                            class="border border-gray-200 rounded-xl px-5 py-4 hover:bg-gray-50 transition group"
                        >
                            <summary class="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center gap-4">
                                <span>{{ faq.question }}</span>
                                <span class="text-blue-600 text-xl transition-transform group-open:rotate-45">+</span>
                            </summary>
                            <p class="mt-3 text-gray-700 leading-relaxed">{{ faq.answer }}</p>
                        </details>
                    </div>
                </section>
                <div class="flex flex-col max-w-full gap-3">
                <Link :href="route('privacy')" class="flex items-center border rounded-2xl px-5 py-3 w-full hover:bg-gray-100 transition">
                        <div class="flex items-center gap-6 rounded-lg w-full px-5 py-3">
                            <div>
                                <svg width="40" height="40" viewBox="0 0 62 69" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clip-path="url(#clip0_663_276)">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M30.594 65.6201C30.594 65.6201 24.713 64.9901 13.594 55.6201C3.13403 46.8101 2.37503 36.2301 2.59403 35.6201C2.68503 34.3701 3.59403 18.6201 3.59403 18.6201C3.52645 16.4213 4.17153 14.2597 5.43305 12.4575C6.69457 10.6553 8.50492 9.30922 10.594 8.62012C18.125 5.90012 30.594 2.62012 30.594 2.62012L53.594 10.6201C53.594 10.6201 57.256 11.6401 57.594 16.6201C57.932 21.6001 58.594 34.6201 58.594 34.6201C58.4764 38.4722 57.4484 42.2417 55.594 45.6201C52.675 50.5801 46.922 58.8001 31.594 65.6201C31.518 66.1101 30.594 65.6201 30.594 65.6201Z" stroke="#0050FB" stroke-width="5"/>
                                <path d="M19.594 34.6201L26.594 41.6201L41.594 26.6201" stroke="#0050FB" stroke-width="5" stroke-linecap="round"/>
                                </g>
                                <defs>
                                <clipPath id="clip0_663_276">
                                <rect width="61.125" height="68.34" fill="white"/>
                                </clipPath>
                                </defs>
                                </svg>
                            </div>
                            <div>
                                Privacy Policy
                            </div>
                            <div class="ml-auto text-3xl">
                            <p > > </p>
                            </div>
                        </div>
                </Link>
                <Link :href="route('terms')" class="flex items-center border rounded-2xl px-5 py-3 w-full hover:bg-gray-100 transition">
                        <div class="flex items-center gap-6 rounded-lg w-full px-5 py-3">
                            <div>
                                <svg width="40" height="40" viewBox="0 0 69 69" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clip-path="url(#clip0_663_271)">
                                <path d="M34.188 65.878C51.6888 65.878 65.876 51.6908 65.876 34.19C65.876 16.6892 51.6888 2.50195 34.188 2.50195C16.6872 2.50195 2.5 16.6892 2.5 34.19C2.5 51.6908 16.6872 65.878 34.188 65.878Z" stroke="#FFA500" stroke-width="5" stroke-linecap="round"/>
                                <path d="M30.688 27.6899H35.688V48.6899" stroke="#FFA500" stroke-width="5" stroke-linecap="round"/>
                                <path d="M28.688 48.6899H42.688" stroke="#FFA500" stroke-width="5" stroke-linecap="round"/>
                                <path d="M35.688 17.6899H34.688" stroke="#FFA500" stroke-width="5" stroke-linecap="round"/>
                                </g>
                                <defs>
                                <clipPath id="clip0_663_271">
                                <rect width="68.376" height="68.38" fill="white"/>
                                </clipPath>
                                </defs>
                                </svg>
                            </div>
                            <div>
                                Terms of Use
                            </div>
                            <div class="ml-auto text-3xl">
                            <p > > </p>
                            </div>
                        </div>
                </Link>
                <Link :href="route('contact')" class="flex items-center border rounded-2xl px-5 py-3 w-full hover:bg-gray-100 transition">
                        <div class="flex items-center gap-6 rounded-lg w-full px-5 py-3">
                            <div>
                                <svg width="40" height="40" viewBox="0 0 147 147" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clip-path="url(#clip0_663_352)">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M73.1632 146.434C61.3894 146.437 49.7907 143.583 39.3631 138.116L12.4331 146.166C11.468 146.452 10.4432 146.469 9.46914 146.215C8.49513 145.961 7.60892 145.446 6.90615 144.725C6.00007 144.808 5.08725 144.673 4.24362 144.333C3.39998 143.992 2.64987 143.455 2.05557 142.766C1.46127 142.077 1.03999 141.256 0.826686 140.371C0.61338 139.487 0.614188 138.564 0.829127 137.68L8.62918 107.715C1.09804 93.5993 -1.59783 77.4037 0.954616 61.6094C3.50706 45.8151 11.1671 31.2931 22.7611 20.268C34.3552 9.24288 49.2439 2.32273 65.1466 0.567586C81.0492 -1.18755 97.0888 2.31913 110.808 10.5504C124.527 18.7817 135.17 31.2837 141.105 46.1412C147.041 60.9987 147.942 77.3924 143.67 92.8108C139.399 108.229 130.19 121.822 117.456 131.507C104.721 141.193 89.1624 146.436 73.1632 146.434ZM73.1632 10.9961C62.2206 10.9888 51.4701 13.8707 41.9985 19.3505C32.5269 24.8302 24.6699 32.7135 19.2218 42.2033C13.7738 51.6932 10.9277 62.4532 10.9715 73.3957C11.0153 84.3381 13.9473 95.0751 19.4712 104.521L13.4492 130.628L14.1491 131.328L13.3811 134.277L27.1981 130.146C27.0841 130.054 26.9831 129.946 26.8701 129.854L39.6521 125.59C47.7899 130.797 57.0287 134.036 66.636 135.051C76.2434 136.067 85.9552 134.831 95.0017 131.44C104.048 128.05 112.18 122.599 118.754 115.52C125.328 108.44 130.162 99.9267 132.874 90.6542C135.585 81.3817 136.1 71.605 134.376 62.0991C132.652 52.5932 128.738 43.6195 122.944 35.8893C117.149 28.1591 109.634 21.8849 100.993 17.564C92.3524 13.2431 82.824 10.9944 73.1632 10.9961ZM102.016 86.1641C100.38 86.1054 98.7974 85.5666 97.4654 84.6148C96.1333 83.663 95.1108 82.3403 94.5252 80.8115C93.9395 79.2827 93.8166 77.6153 94.1719 76.0172C94.5272 74.4191 95.3449 72.9608 96.523 71.8241C97.7012 70.6874 99.1878 69.9224 100.798 69.6246C102.407 69.3268 104.069 69.5092 105.576 70.1492C107.083 70.7892 108.368 71.8585 109.272 73.2237C110.175 74.589 110.657 76.1899 110.657 77.8271C110.616 80.0783 109.683 82.2211 108.063 83.7844C106.442 85.3478 104.267 86.2037 102.016 86.1641ZM74.5512 86.1641C72.9151 86.1054 71.3324 85.5666 70.0003 84.6148C68.6683 83.663 67.6458 82.3403 67.0601 80.8115C66.4745 79.2827 66.3517 77.6153 66.7069 76.0172C67.0622 74.4191 67.8798 72.9608 69.058 71.8241C70.2362 70.6874 71.7228 69.9224 73.3326 69.6246C74.9424 69.3268 76.6043 69.5092 78.1112 70.1492C79.618 70.7892 80.9033 71.8585 81.8068 73.2237C82.7103 74.589 83.1921 76.1899 83.1922 77.8271C83.1512 80.0783 82.2179 82.2211 80.5976 83.7844C78.9772 85.3478 76.8024 86.2037 74.5512 86.1641ZM47.0861 86.1641C45.4501 86.1054 43.8674 85.5666 42.5354 84.6148C41.2033 83.663 40.1808 82.3403 39.5951 80.8115C39.0095 79.2827 38.8867 77.6153 39.2419 76.0172C39.5972 74.4191 40.4149 72.9608 41.593 71.8241C42.7712 70.6874 44.2578 69.9224 45.8676 69.6246C47.4775 69.3268 49.1393 69.5092 50.6462 70.1492C52.1531 70.7892 53.4383 71.8585 54.3418 73.2237C55.2453 74.589 55.7271 76.1899 55.7271 77.8271C55.6861 80.0783 54.7529 82.2211 53.1325 83.7844C51.5122 85.3478 49.3374 86.2037 47.0861 86.1641Z" fill="#008000"/>
                                </g>
                                <defs>
                                <clipPath id="clip0_663_352">
                                <rect width="146.344" height="146.437" fill="white"/>
                                </clipPath>
                                </defs>
                                </svg>
                            </div>
                            <div>
                                Contact Us
                            </div>
                            <div class="ml-auto text-3xl">
                            <p > > </p>
                            </div>
                        </div>
                </Link>
                </div>
                </div>
            </div>
        </div>
        </section>
        <AppFooter />
    </div>
    
</template>
