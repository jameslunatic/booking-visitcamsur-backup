<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue';
import { Head, Link, router, usePage } from '@inertiajs/vue3'
import { ref, onMounted, onUnmounted, computed } from 'vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
// import { Swiper } from 'swiper/types';
const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

// Villas.vue is rendered both as its own page (/villas) and embedded inside
// Categories.vue for /villa-del-rey. Only emit the page <Head> when it is the
// actual page — otherwise Categories.vue's <Head> would be duplicated.
const isVillasPage = usePage().component === 'Villas/Villas';

const isShrunk = ref(false);
const activeCard = ref(0); // 0 = none, 1 = Small, 2 = Medium
const selected = ref('3');
const selectedDays = computed(() => parseInt(selected.value));

const handleScroll = () => {
    const y = window.scrollY;
    isShrunk.value = y > 50;

    // Logic to switch cards based on scroll depth
    if (y > 50) {
        activeCard.value = 1;
    }
    else {
        activeCard.value = 0;
    }
};

const accomodation = ref<any[]>([]);

async function fetchAccomodationPackages() {
    try {
        const res = await fetch(`${API_BASE}/accommodation-packages`, {
            headers: {
                Accept: 'application/json',
            },
        });
        if (!res.ok) throw new Error('Failed to fetch accomodation packages');
        const data = await res.json();
        accomodation.value = Array.isArray(data.data) ? data.data : data;
        console.log(accomodation);
    }
    catch {

    }
}

const filteredAccommodations = computed(() => {
    return accomodation.value.filter(item => {
        // 1. Omit packages with 'n/a' or missing slugs
        const hasValidSlug = item.slug && item.slug !== 'n/a';

        // 2. Check if seasonal_tags is empty (length is 0) or null
        const hasNoSeasonalTags = !item.seasonal_tags || item.seasonal_tags.length === 0;

        // 3. Must match one of your allowed room types
        const isValidRoomType = ['Cabana', 'Dwell', 'Cabin', 'Villa'].includes(item.room_type);

        // Item passes only if all 3 conditions are met
        return hasValidSlug && hasNoSeasonalTags && isValidRoomType;
    });
});

function bookNow(id?: number) {
    if (!accomodation.value) return;
    // Navigate to booking page similar to tour packages
    router.visit(`/packages/${id}/book?type=accommodation`);
}


const categories = [
    { label: 'VILLAS', room: 'Villa' },
    { label: 'CABINS', room: 'Cabin' },
    { label: 'DWELL', room: 'Dwell' },
    { label: 'CABANA', room: 'Cabana' },
];

function getAllPackages() {
  console.log("Imported packages");
  return filteredAccommodations.value;

}

onMounted(() => {
    fetchAccomodationPackages();
    
    
})
onMounted(() => window.addEventListener('scroll', handleScroll));
onUnmounted(() => window.removeEventListener('scroll', handleScroll));
</script>

<template>
    <Head v-if="isVillasPage">
        <title>Villa Del Rey — Villas, Cabins, Dwell & Cabanas in Camarines Sur | VisitCamSur</title>
        <meta name="description" content="Stay at Villa Del Rey in Camarines Sur. Choose from premium Villas, Cabins, Dwell, and Cabana accommodations. Book your perfect CamSur getaway with VisitCamSur." />
        <meta name="keywords" content="Villa Del Rey, Villa Del Rey CamSur, Camarines Sur villas, CamSur cabins, Dwell rooms, cabana CamSur, luxury accommodation Camarines Sur" />
        <link rel="canonical" href="https://qa.book.visitcamsur.com/villas" />

        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://qa.book.visitcamsur.com/villas" />
        <meta property="og:title" content="Villa Del Rey — Villas, Cabins, Dwell & Cabanas in Camarines Sur" />
        <meta property="og:description" content="Premium Villas, Cabins, Dwell, and Cabana accommodations in Camarines Sur. Book your CamSur getaway." />
        <meta property="og:image" content="https://qa.book.visitcamsur.com/images/logo_blue.png" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Villa Del Rey — Villas, Cabins, Dwell & Cabanas" />
        <meta name="twitter:description" content="Premium accommodations in Camarines Sur." />
        <meta name="twitter:image" content="https://qa.book.visitcamsur.com/images/logo_blue.png" />
    </Head>

    <section>
        <AppHeader :user="user" is-static />
    </section>
    <div class="relative min-h-[300vh] bg-slate-900">
        <div class="fixed inset-0 z-0">
            <img src="/images/Villas/Villa BG.png" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-black/10"></div>
        </div>

        <div class="relative z-10">
            <div class="sticky top-0 h-screen overflow-hidden flex flex-col items-center justify-center">
                
                <img 
                    src="/images/Villas/logo.png" 
                    class="transition-all duration-1000 ease-in-out z-50 -mt-140"
                    :class="isShrunk ? 'h-30 translate-y-[-35vh] -mb-140' : 'h-45 translate-y-0'"
                />
                <div  
                    class="flex flex-col items-center justify-center transition-all duration-200 text-[#035095] ease-in-out"
                    :class="isShrunk && activeCard === 1 ? 'opacity-0 scale-50' : 'h-45 -mt-10'"
                >
                    <span class="text-4xl">Your Home for Rest and Adventure</span>
                    <span>"Relax by the water, live the moment."</span>
                </div>
                
                <div 
                    class="absolute transition-all duration-1000 px-4 w-full max-w-[1500px]"
                    :class="activeCard === 1 ? 'opacity-100 translate-y-10' : 'opacity-0 translate-y-100 pointer-events-none'"
                >
                    <Swiper
                            v-if="categories.length > 0"
                            :modules="[Autoplay, Navigation]"
                            :slides-per-view="1"
                            :loop="true"
                            :autoplay="{ delay: 10000000000, disableOnInteraction: false }"
                            :speed="500"
                            :navigation="true"
                            class="w-full h-full rounded-lg overflow-hidden"
                        >
                            
                            <SwiperSlide v-for="(item, index) in categories" :key="`banner-${index}`" class="bg-gray-100 rounded-3xl">
                                <div v-if="item.label === 'VILLAS'">
                                    <div v-for="value in getAllPackages()" :key="value.id">
                                        <div v-if="
                                        value.room_type === 'Villa' &&
                                        value.slug === 'THE SIGNATURE GROVE ESCAPE' &&
                                        value.number_of_days === selectedDays
                                        " class="flex flex-col items-center justify-center gap-6">
                                            <div class="flex w-full h-full justify-center gap-6">
                                                <div class="w-2/3 h-full flex flex-col">
                                                    <div class="flex flex-col h-full rounded-full gap-2 items-center justify-center overflow-hidden w-full py-2  mt-10">
                                                        <div class="text-5xl italic font-serif font-semibold items-center text-center">
                                                            {{ value.room_type }}
                                                        </div>
                                                        <div class="font-semibold italic tracking-wider text-xl text-center">
                                                            {{ value.title }}
                                                        </div>
                                                    </div>
                                                    <!-- <div class=" h-full rounded-lg text-ce overflow-hidden my-5 mx-10">
                                                        Inclusions
                                                    </div> -->
                                                    <div class="flex px-10 mt-5 gap-4 items-center justify-center text-center">
                                                        <div v-for="(item, index) in value.inclusion.slice(0, 5)" :key="item" class="flex flex-col w-full h-40 text-center items-center rounded-lg line-clamp-3 overflow-hidden">
                                                            <div v-if="index === 0" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 178 138" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <g clip-path="url(#clip0_663_290)">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M177.854 123.27H166.981V99.236C166.981 99.236 166.784 95.3596 159.991 95.3596H15.5331C15.5331 95.3596 11.6498 95.7906 11.6498 100.787V123.27H0V95.3596C0 95.3596 8.58048 70.2358 15.5331 62.0225C16.4581 60.9301 30.0317 48.0674 90.092 48.0674C150.152 48.0674 163.874 62.7978 163.874 62.7978C163.874 62.7978 173.721 79.6213 177.854 92.2584C178.2 93.3175 177.854 123.27 177.854 123.27ZM149.894 40.3146C149.817 37.8337 149.894 27.9101 149.894 27.9101C149.894 27.9101 151.549 18.6067 123.488 18.6067C92.0802 18.6067 93.9753 27.1348 93.9753 27.1348V33.3371H84.6554V27.1348C84.6554 27.1348 83.4306 18.6067 55.1425 18.6067C26.8544 18.6067 28.7362 27.1348 28.7362 27.1348V40.3146L16.3098 46.5169V8.52809C16.3098 8.52809 15.9253 0 24.0763 0H155.331C155.331 0 162.321 1.50482 162.321 7.75281V46.5169C158.674 43.5816 154.435 41.466 149.894 40.3146ZM34.9495 108.539H143.681C144.711 108.539 145.699 108.948 146.427 109.675C147.155 110.402 147.564 111.388 147.564 112.416V132.99C147.564 134.018 147.155 135.004 146.427 135.731C145.699 136.458 144.711 136.867 143.681 136.867H136.691C135.661 136.867 134.674 136.458 133.945 135.731C133.217 135.004 132.808 134.018 132.808 132.99V123.27H45.8226V134.124C45.8226 135.152 45.4135 136.138 44.6853 136.865C43.957 137.592 42.9693 138 41.9394 138H34.9495C33.9196 138 32.9318 137.592 32.2036 136.865C31.4753 136.138 31.0662 135.152 31.0662 134.124V112.416C31.0662 111.388 31.4753 110.402 32.2036 109.675C32.9318 108.948 33.9196 108.539 34.9495 108.539Z" fill="black"/>
                                                                </g>
                                                                <defs>
                                                                <clipPath id="clip0_663_290">
                                                                <rect width="178" height="138" fill="white"/>
                                                                </clipPath>
                                                                </defs>
                                                                </svg>

                                                            </div>
                                                            <div v-if="index === 1" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 241 321" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M204.387 119.12C203.587 119.45 220.687 292.16 220.687 292.16C220.687 292.16 218.466 321 191.847 321C165.228 321 160.499 298.08 160.499 289.65C160.499 281.22 179.308 119.12 179.308 119.12C179.308 119.12 140.436 109.99 140.436 71.48V7.53003C140.436 7.53003 141.845 0 151.722 0C161.599 0 160.499 10.03 160.499 10.03V61.4399C160.499 61.4399 159.844 70.22 170.53 70.22C179.353 70.22 180.562 62.7 180.562 62.7V7.53003C180.562 7.53003 181.52 0 190.593 0C199.106 0 200.624 8.78003 200.624 8.78003V62.7C200.624 62.7 201.705 70.22 210.655 70.22C219.605 70.22 220.687 62.7 220.687 62.7V8.78003C220.687 8.78003 221.941 0 230.718 0C239.495 0 240.749 10.03 240.749 10.03V73.98C240.749 73.98 241.4 104.09 204.387 119.12ZM63.949 117.87L80.249 290.91C80.249 290.91 80.202 321 50.155 321C20.108 321 20.061 290.91 20.061 290.91L38.87 117.87C38.87 117.87 0 107.49 0 61.4399C0 15.3899 32.9 0 50.156 0C67.412 0 100.312 14.5199 100.312 61.4399C100.312 108.36 63.949 117.87 63.949 117.87Z" fill="black"/>
                                                                </svg>

                                                            </div>
                                                            <div v-if="index === 2" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M12.6445 25L27.6445 25L28.0291 22.5L13.0291 22.5L12.6445 25Z" fill="black"/>
                                                                <path d="M36.4932 1.25L35.2102 10H32.9036L34.3345 1.25L31.8013 1.25L29.0418 18.125L12.1727 18.125C11.3 18.1258 10.4549 18.4305 9.78266 18.9868C9.11038 19.5431 8.65291 20.3163 8.4889 21.1734L7.75812 25.0098C6.49653 25.0772 5.27792 25.4909 4.23608 26.2056C3.19424 26.9202 2.36947 27.9082 1.85233 29.0609C1.33519 30.2136 1.14569 31.4865 1.30462 32.7398C1.46355 33.9932 1.96477 35.1785 2.75325 36.1656C3.54173 37.1528 4.58698 37.9036 5.77422 38.3356C6.96145 38.7676 8.24477 38.8641 9.48326 38.6145C10.7218 38.3649 11.8675 37.7788 12.7947 36.9207C13.722 36.0625 14.3948 34.9655 14.7394 33.75L24.5345 33.75C27.2459 33.75 29.8662 32.7707 31.913 30.9923C33.9599 29.2139 35.2955 26.7561 35.6742 24.0712L39.0199 1.25L36.4932 1.25ZM8.1243 36.25C7.259 36.25 6.41314 35.9934 5.69368 35.5127C4.97421 35.0319 4.41346 34.3487 4.08232 33.5492C3.75119 32.7498 3.66455 31.8701 3.83336 31.0215C4.00217 30.1728 4.41885 29.3933 5.0307 28.7814C5.64256 28.1696 6.42211 27.7529 7.27078 27.5841C8.11944 27.4153 8.99911 27.5019 9.79854 27.833C10.598 28.1642 11.2812 28.7249 11.762 29.4444C12.2427 30.1638 12.4993 31.0097 12.4993 31.875C12.498 33.0349 12.0366 34.147 11.2164 34.9672C10.3963 35.7873 9.28422 36.2487 8.1243 36.25ZM33.1995 23.7162C32.9722 25.3289 32.2965 26.8453 31.2493 28.0926C30.6174 28.8476 29.8644 29.4922 29.0209 30C27.6671 30.8172 26.1158 31.2494 24.5345 31.25H14.9706C14.9128 30.6072 14.764 29.9759 14.5287 29.375H26.9705L27.3551 26.875H12.8378C12.701 26.746 12.5591 26.6227 12.412 26.5051C11.765 25.9869 11.0297 25.5902 10.2414 25.334L10.9002 21.875L10.9448 21.6411C10.9995 21.3554 11.152 21.0977 11.376 20.9123C11.6001 20.7268 11.8818 20.6252 12.1727 20.625L31.1662 20.625L32.4948 12.5H34.8438L33.1995 23.7162Z" fill="black"/>
                                                                </svg>

                                                            </div>
                                                            <div v-if="index === 3" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 208 193" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M206.477 44.5757L160.177 53.7432C160.133 53.8348 160.082 53.9231 160.025 54.0073L141.159 80.1836C141.189 81.498 140.744 82.7791 139.906 83.7927C139.068 84.8063 137.893 85.4848 136.595 85.7039C135.159 85.9429 133.686 85.6024 132.501 84.7574C131.316 83.9123 130.515 82.6317 130.275 81.1971L127.462 64.3543C126.543 64.5626 125.594 64.6089 124.659 64.4911L78.7495 58.6283L74.1927 88.3602C74.5403 88.6014 74.8687 88.869 75.175 89.1608L98.5761 111.803C98.8199 112.042 99.0484 112.296 99.2602 112.564C100.719 113.193 101.961 114.235 102.834 115.561C103.707 116.888 104.172 118.44 104.171 120.028V146.494C104.171 148.65 103.314 150.718 101.788 152.243C100.261 153.768 98.1914 154.624 96.0329 154.624C93.8745 154.624 91.8044 153.768 90.2781 152.243C88.7518 150.718 87.8944 148.65 87.8944 146.494V124.056C87.6728 123.882 87.4604 123.696 87.2579 123.5L70.5706 107.357C69.7228 108.684 68.5072 109.737 67.0716 110.386C65.6361 111.036 64.0426 111.255 62.4849 111.016L61.9926 110.943L69.4639 125.651C70.2767 127.258 70.5332 129.088 70.1932 130.856C69.8532 132.623 68.936 134.228 67.5851 135.419C67.3705 135.876 67.1138 136.312 66.8182 136.722L51.2641 158.128C50.6365 158.992 49.8447 159.724 48.9338 160.282C48.023 160.839 47.011 161.213 45.9557 161.38C44.9004 161.547 43.8225 161.504 42.7836 161.255C41.7447 161.005 40.7653 160.554 39.9012 159.926H39.8968C38.1509 158.657 36.9806 156.747 36.6429 154.617C36.3051 152.487 36.8277 150.31 38.0957 148.564L52.6609 128.518L42.9681 109.43C42.072 107.666 41.8529 105.636 42.3521 103.722C41.8605 102.42 41.7135 101.014 41.925 99.6387L47.0524 66.1925L13.6427 96.8705C12.8562 97.5929 11.9348 98.1533 10.9313 98.5198C9.92778 98.8862 8.86181 99.0514 7.79433 99.0061C6.72686 98.9606 5.6788 98.7055 4.71009 98.2552C3.74138 97.8049 2.87102 97.1683 2.14875 96.3817L2.14289 96.3751C0.683576 94.7854 -0.0844905 92.682 0.00738836 90.527C0.0992672 88.372 1.04358 86.3415 2.63292 84.8815L46.8443 44.2823C48.2911 42.9523 50.1731 42.194 52.1387 42.1492C53.042 41.1692 54.1728 40.4262 55.4314 39.9857C56.6899 39.5452 58.0377 39.4207 59.3557 39.6232L66.2534 40.6806C66.5652 40.6834 66.8765 40.7039 67.1859 40.7421L124.744 48.0933L122.188 32.8091C121.948 31.3737 122.289 29.9019 123.135 28.7174C123.982 27.5328 125.264 26.7326 126.701 26.4926C128.137 26.2537 129.61 26.5941 130.795 27.4392C131.98 28.2843 132.781 29.5649 133.021 30.9995L133.32 32.7843L160.936 48.8302C161.24 49.0081 161.492 49.2618 161.668 49.5663L205.737 40.8401C206.232 40.7424 206.746 40.8451 207.165 41.1255C207.585 41.406 207.876 41.8413 207.974 42.3358C208.023 42.5811 208.023 42.8337 207.975 43.0791C207.926 43.3245 207.83 43.558 207.69 43.766C207.551 43.9741 207.373 44.1527 207.164 44.2916C206.956 44.4306 206.723 44.5271 206.477 44.5757ZM134.221 38.1692L140.27 74.3823L155.574 53.1482C155.515 53.0185 155.471 52.8825 155.442 52.7428C155.376 52.4029 155.404 52.0514 155.523 51.7263C155.643 51.4013 155.849 51.1151 156.12 50.8988L134.221 38.1692ZM72.6318 34.5836C69.2073 34.5868 65.8587 33.5752 63.0098 31.6769C60.1609 29.7785 57.9395 27.0786 56.6268 23.9188C55.3141 20.7589 54.9689 17.2811 55.6351 13.9253C56.3012 10.5695 57.9487 7.48645 60.3691 5.06619C62.7895 2.64594 65.874 0.997218 69.2325 0.328609C72.591 -0.34 76.0726 0.0015426 79.2367 1.31003C82.4009 2.61852 85.1055 4.83516 87.0084 7.67953C88.9113 10.5239 89.927 13.8682 89.927 17.2894C89.9281 19.5594 89.4816 21.8075 88.613 23.9051C87.7444 26.0028 86.4707 27.909 84.8647 29.5149C83.2587 31.1209 81.3518 32.395 79.2529 33.2647C77.154 34.1344 74.9041 34.5826 72.6318 34.5836ZM18.7627 176.828L137.314 155.879C138.366 155.693 139.445 155.716 140.488 155.947C141.532 156.178 142.519 156.611 143.395 157.223C144.271 157.835 145.017 158.614 145.591 159.514C146.166 160.414 146.557 161.419 146.743 162.47V162.485C147.118 164.609 146.633 166.795 145.396 168.562C144.158 170.329 142.269 171.532 140.143 171.908L21.593 192.857C20.5407 193.043 19.462 193.02 18.4186 192.789C17.3752 192.558 16.3874 192.125 15.5118 191.513C14.6362 190.901 13.8899 190.122 13.3154 189.222C12.741 188.322 12.3497 187.317 12.1639 186.266V186.251C11.7889 184.127 12.2733 181.941 13.5107 180.174C14.7481 178.407 16.6372 177.204 18.7627 176.828Z" fill="black"/>
                                                                </svg>


                                                            </div>
                                                            <div v-if="index === 4" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 88 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M23.8836 43.6196H60.0423C60.0423 43.6196 59.0891 31.7906 70.1071 31.7906C81.125 31.7906 79.7991 43.6196 79.7991 43.6196H85.3906C85.3906 43.6196 88 42.8116 88 40.6624V24.7671L85.0178 5.54487C85.0178 5.54487 84.0047 0 78.6808 0H3.00852C3.00852 0 0.0263668 0.503104 0.0263668 4.06624V39.1837C0.0263668 39.1837 -0.589076 43.6196 4.12683 43.6196C4.12683 42.2711 3.43535 31.7906 13.8188 31.7906C24.8569 31.7906 23.8836 43.6196 23.8836 43.6196ZM23.8836 4.06624H39.9127V19.9615H23.8836V4.06624ZM44.0132 4.06624H60.0423V19.9615H44.0132V4.06624ZM64.1427 4.06624H77.1897C77.1897 4.06624 80.3769 4.39893 80.9174 7.0235C81.4579 9.64807 83.8995 25.876 83.8995 25.876H69.7343L64.1427 19.9615M5.99068 4.06624H20.1559V19.9615H4.12683V5.91453C4.12683 5.42433 4.3232 4.95421 4.67274 4.60759C5.02228 4.26097 5.49636 4.06624 5.99068 4.06624ZM14.0052 34.9123C15.4101 34.9123 16.7834 35.3254 17.9515 36.0994C19.1196 36.8734 20.03 37.9735 20.5677 39.2606C21.1053 40.5477 21.2459 41.964 20.9719 43.3304C20.6978 44.6967 20.0213 45.9518 19.0279 46.9369C18.0345 47.922 16.7689 48.5929 15.391 48.8646C14.0131 49.1364 12.5849 48.9969 11.287 48.4638C9.98905 47.9307 8.8797 47.0279 8.0992 45.8695C7.3187 44.7112 6.9021 43.3493 6.9021 41.9562C6.9021 40.088 7.65047 38.2964 8.98256 36.9754C10.3147 35.6544 12.1214 34.9123 14.0052 34.9123ZM69.9975 34.9123C71.4023 34.9123 72.7756 35.3254 73.9437 36.0994C75.1119 36.8734 76.0223 37.9735 76.5599 39.2606C77.0975 40.5477 77.2382 41.964 76.9641 43.3304C76.69 44.6967 76.0135 45.9518 75.0201 46.9369C74.0267 47.922 72.7611 48.5929 71.3832 48.8646C70.0053 49.1364 68.5771 48.9969 67.2792 48.4638C65.9813 47.9307 64.8719 47.0279 64.0914 45.8695C63.3109 44.7112 62.8943 43.3493 62.8943 41.9562C62.8943 40.088 63.6427 38.2964 64.9748 36.9754C66.3069 35.6544 68.1136 34.9123 69.9975 34.9123Z" fill="black"/>
                                                                </svg>
                                                            </div>
                                                            <span class="line-clamp-1">{{ item.title }}</span>
                                                        </div>
                                                        
                                                    </div>
                                                    <div class="flex px-10 gap-4 items-center justify-center text-center">
                                                        <div v-for="(item, index) in value.inclusion.slice(5, 11)" :key="item" class="flex flex-col w-full h-50 text-center items-center rounded-lg line-clamp-3 overflow-hidden">
                                                            <div v-if="index === 0" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M21.57 12.6602C21.43 12.2602 21.05 12.0002 20.6 12.0002L13.41 12.0002C12.95 12.0002 12.58 12.2602 12.43 12.6602L11 16.7702L11 22.2802C11 22.6602 11.32 23.0002 11.7 23.0002L12.32 23.0002C12.7 23.0002 13 22.6202 13 22.2402V21.0002H21V22.2402C21 22.6202 21.31 23.0002 21.69 23.0002H22.3C22.68 23.0002 23 22.6602 23 22.2802V16.7702L21.57 12.6602ZM13.41 13.0002L20.6 13.0002L21.63 16.0002L12.38 16.0002L13.41 13.0002ZM13 19.0002C12.45 19.0002 12 18.5502 12 18.0002C12 17.4502 12.45 17.0002 13 17.0002C13.55 17.0002 14 17.4502 14 18.0002C14 18.5502 13.55 19.0002 13 19.0002ZM21 19.0002C20.45 19.0002 20 18.5502 20 18.0002C20 17.4502 20.45 17.0002 21 17.0002C21.55 17.0002 22 17.4502 22 18.0002C22 18.5502 21.55 19.0002 21 19.0002ZM6.66 14.5302L7 17.0002L5.95 18.0602L4.19 14.8802L1 13.1102L2.06 12.0302L4.56 12.4002L8.43 8.53021L1 4.62021L2.42 3.21021L11.61 5.33021L15.5 1.44021C16.06 0.855215 17.06 0.855215 17.62 1.44021C18.21 2.03021 18.21 3.00021 17.62 3.56021L13.73 7.45021L14.55 11.0002H13.41C12.54 11.0002 11.79 11.5002 11.5 12.3102L11.47 12.3702L10.56 10.6302L6.66 14.5302Z" fill="black"/>
                                                                </svg>
                                                            </div>
                                                            <div v-if="index === 1" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M13.001 3C13.001 1.9 13.901 1 15.001 1C16.101 1 17.001 1.9 17.001 3C17.001 4.1 16.101 5 15.001 5C13.901 5 13.001 4.1 13.001 3ZM7.25101 22.5C6.84101 22.5 6.50101 22.84 6.50101 23.25C6.50101 23.66 6.84101 24 7.25101 24C7.66101 24 8.00101 23.66 8.00101 23.25C8.00101 22.84 7.66101 22.5 7.25101 22.5ZM15.751 22.5C15.341 22.5 15.001 22.84 15.001 23.25C15.001 23.66 15.341 24 15.751 24C16.161 24 16.501 23.66 16.501 23.25C16.501 22.84 16.161 22.5 15.751 22.5ZM19.241 19C19.1258 18.9992 19.0122 19.026 18.9095 19.0782C18.8068 19.1304 18.7182 19.2065 18.651 19.3C18.101 20.03 17.231 20.5 16.251 20.5H16.001V14.5L11.681 11.83L13.481 8.94C14.0661 9.87629 14.8797 10.6484 15.8454 11.1837C16.811 11.719 17.8969 11.9999 19.001 12V10C17.151 10 15.561 8.88 14.871 7.28L14.351 6.07C14.161 5.64 13.611 5 12.701 5H7.00101L4.50101 9L6.20101 10.06L8.10101 7H10.451L8.05101 10.84C7.74101 11.34 7.66101 11.95 7.84101 12.51L9.18101 16.65L6.06101 20.41C5.36101 20.25 4.76101 19.84 4.35101 19.29C4.2796 19.1993 4.18845 19.126 4.08449 19.0757C3.98052 19.0255 3.86648 18.9996 3.75101 19C3.61157 18.9996 3.47479 19.0382 3.35608 19.1113C3.23737 19.1845 3.14143 19.2893 3.07907 19.414C3.01672 19.5388 2.99041 19.6784 3.00312 19.8173C3.01583 19.9561 3.06704 20.0887 3.15101 20.2C3.97101 21.3 5.28101 22 6.75101 22H16.251C17.721 22 19.031 21.3 19.851 20.2C19.951 20.06 20.001 19.9 20.001 19.75C20.001 19.36 19.681 19 19.241 19ZM14.001 20.5H8.60101L11.501 17L10.501 13.7L14.001 15.9V20.5Z" fill="black"/>
                                                                </svg>

                                                            </div>
                                                            <div v-if="index === 2" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 99 53" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M81.4942 53C77.9419 53.0007 74.4737 51.9209 71.5519 49.9044C68.6301 47.8879 66.3934 45.0306 65.1399 41.7132C63.8865 38.3957 63.6758 34.7758 64.5359 31.3359C65.3961 27.8959 67.2862 24.7993 69.9545 22.4587L65.1342 14.7697L51.5677 36.1005C51.4605 36.2676 51.333 36.4207 51.188 36.5564C50.9826 36.938 50.6774 37.257 50.3049 37.4793C49.9324 37.7016 49.5064 37.8191 49.0724 37.8191H34.7782C34.2998 41.4414 32.6929 44.8221 30.1847 47.4834C27.6765 50.1447 24.3939 51.9521 20.8006 52.6501C17.2073 53.3482 13.485 52.9016 10.1599 51.3735C6.8347 49.8453 4.07472 47.313 2.26994 44.1342C0.46516 40.9554 -0.293162 37.291 0.102133 33.6587C0.497428 30.0264 2.02635 26.6099 4.47285 23.892C6.91936 21.1741 10.1597 19.2922 13.7361 18.5123C17.3124 17.7323 21.0439 18.0938 24.4033 19.5456L29.9886 10.6C30.0997 10.4235 30.2336 10.2623 30.3868 10.1206L27.3901 5.20439C27.3109 5.07417 27.2442 4.93675 27.191 4.79397H24.2557C23.6187 4.79397 23.0079 4.54143 22.5575 4.09191C22.1071 3.64239 21.8541 3.03271 21.8541 2.39699C21.8541 1.76127 22.1071 1.15159 22.5575 0.702064C23.0079 0.252543 23.6187 3.7619e-06 24.2557 3.7619e-06H38.6654C39.3023 3.7619e-06 39.9132 0.252543 40.3636 0.702064C40.814 1.15159 41.067 1.76127 41.067 2.39699C41.067 3.03271 40.814 3.64239 40.3636 4.09191C39.9132 4.54143 39.3023 4.79397 38.6654 4.79397H32.7609L34.3844 7.45729H60.55L58.7429 4.57478C58.526 4.22958 58.4015 3.83464 58.3811 3.42769C58.2056 3.06262 58.1258 2.65908 58.1492 2.25485C58.1726 1.85062 58.2983 1.45892 58.5147 1.11642C58.7311 0.77393 59.0311 0.491849 59.3865 0.296591C59.7419 0.101333 60.1411 -0.000714153 60.5468 3.7619e-06H67.4848C68.1218 3.7619e-06 68.7326 0.252543 69.183 0.702064C69.6334 1.15159 69.8864 1.76127 69.8864 2.39699C69.8864 3.03271 69.6334 3.64239 69.183 4.09191C68.7326 4.54143 68.1218 4.79397 67.4848 4.79397H64.5463L73.9606 19.8111C76.3278 18.6837 78.9189 18.1025 81.5417 18.1106C84.1646 18.1187 86.752 18.7159 89.1122 19.8578C91.4724 20.9998 93.5448 22.6572 95.1758 24.7074C96.8068 26.7575 97.9546 29.1477 98.5342 31.7008C99.1137 34.2539 99.1101 36.9045 98.5236 39.456C97.9371 42.0075 96.7828 44.3946 95.1462 46.4403C93.5096 48.486 91.4327 50.1378 89.0694 51.2734C86.7061 52.4089 84.1171 52.999 81.4942 53ZM17.4511 22.9951C15.0591 22.9947 12.7165 23.6748 10.6979 24.9556C8.67927 26.2364 7.06818 28.0649 6.05341 30.2269C5.03865 32.3888 4.66224 34.7946 4.9683 37.1623C5.27435 39.5301 6.25019 41.7618 7.78148 43.5959C9.31276 45.43 11.3361 46.7905 13.6143 47.518C15.8925 48.2456 18.3313 48.31 20.6449 47.7038C22.9585 47.0975 25.0511 45.8458 26.6775 44.0951C28.3038 42.3444 29.3966 40.1674 29.8277 37.8191H17.5845C17.1636 37.8195 16.7499 37.7092 16.3852 37.4995C16.0204 37.2898 15.7173 36.988 15.5064 36.6244C15.2955 36.2608 15.1842 35.8482 15.1836 35.428C15.183 35.0079 15.2932 34.595 15.5031 34.2308C15.544 33.8823 15.6615 33.5471 15.8471 33.2491L21.774 23.7568C20.389 23.2516 18.9257 22.9937 17.4511 22.9951ZM21.6462 33.0251H29.7794C29.2402 30.405 27.8761 28.0254 25.8861 26.2337L21.6462 33.0251ZM28.5023 22.0451C31.8849 24.7977 34.1119 28.7151 34.7444 33.0251H44.3458L33.1331 14.6288L28.5023 22.0451ZM37.3064 12.2513L48.924 31.3123L61.0469 12.2513H37.3064ZM81.4942 22.9951C79.8058 22.993 78.1343 23.3312 76.58 23.9893L82.9264 34.1126C83.2643 34.6515 83.3738 35.3023 83.2309 35.9218C83.088 36.5413 82.7044 37.0788 82.1644 37.416C81.6245 37.7532 80.9724 37.8625 80.3517 37.7199C79.731 37.5773 79.1925 37.1944 78.8546 36.6555L72.5965 26.6731C70.5376 28.7277 69.2561 31.4313 68.9705 34.3232C68.6849 37.2151 69.4129 40.1164 71.0303 42.5327C72.6477 44.949 75.0545 46.7308 77.8406 47.5745C80.6268 48.4181 83.6198 48.2715 86.3097 47.1596C88.9997 46.0476 91.2201 44.0392 92.5927 41.4764C93.9652 38.9137 94.405 35.9552 93.837 33.1051C93.2691 30.255 91.7285 27.6897 89.4779 25.8462C87.2272 24.0026 84.4058 22.9951 81.4942 22.9951Z" fill="black"/>
                                                                </svg>
                                                            </div>
                                                            <div v-if="index === 3" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 77 62" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M76.9717 57.7864V62H0V57.7864V0H4.51006V11.7379H13.8309V0H18.3409V11.7379H27.0604C27.0604 11.7379 42.5527 12.236 50.212 27.6893C57.8713 43.1427 59.1504 57.4854 76.6711 57.4854H76.9717V57.5836C76.9888 57.6146 76.9977 57.6495 76.9977 57.685C76.9977 57.7204 76.9888 57.7553 76.9717 57.7864ZM13.8309 16.2524H4.51006V20.466H13.8309V16.2524ZM13.8309 24.9806H4.51006V29.4951H13.8309V24.9806ZM13.8309 34.0097H4.51006V38.8252H13.8309V34.0097ZM13.8309 43.3398H4.51006V48.1553H13.8309V43.3398ZM13.8309 52.6699H4.51006V57.4854H13.8309V52.6699ZM41.4926 41.835C36.2263 28.9149 32.1745 24.6796 22.851 24.6796H18.3409V57.4854H49.31C49.31 57.4854 46.9822 55.3031 41.4926 41.835Z" fill="black"/>
                                                                </svg>
                                                            </div>
                                                            <div v-if="index === 4" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 61 61" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M55.9122 47.3868C55.3475 45.2317 53.5332 39.484 49.2096 34.4021C45.7183 30.2983 43.6815 26.3065 42.6583 23.0507C48.9882 24.0921 55.1429 26.0096 60.9459 28.7483C60.9785 29.328 61 29.9109 61 30.4988C61.0078 36.5082 59.2373 42.385 55.9122 47.3868ZM51.494 8.34698C55.6741 12.3148 58.6463 17.388 60.0659 22.9787C57.8606 22.0497 51.2733 19.5475 41.8207 18.3139C41.8195 15.0468 43.7046 10.9979 51.494 8.34698ZM37.5352 17.8657C35.8549 17.7337 34.104 17.6468 32.2871 17.6177V0C37.5877 0.30273 42.7161 1.99422 47.1594 4.90531C43.9326 6.16631 37.5943 9.5958 37.5352 17.8657ZM16.5605 34.7952C16.5605 34.7952 20.9926 29.2459 22.6322 22.5743C24.5015 22.3669 26.4511 22.2163 28.4746 22.1482V60.983C20.8653 60.4828 13.7213 57.1369 8.45896 51.6085C8.47921 44.5118 16.5605 34.7952 16.5605 34.7952ZM13.791 4.94016C18.1776 2.05337 23.2371 0.35642 28.4746 0.0152759V17.6435C26.7735 17.6933 25.0221 17.8 23.2298 17.9652C23.2519 9.74904 17.0893 6.26489 13.791 4.94016ZM18.9433 18.3256C18.9433 18.3734 18.9407 18.4225 18.9398 18.4708C12.7723 19.365 6.72047 20.9301 0.891622 23.1383C2.29117 17.4977 5.26982 12.3748 9.47714 8.37228C17.1469 11.0389 18.971 15.0795 18.9433 18.3256ZM11.5566 34.3178C7.34571 39.2616 5.51595 44.8371 4.90237 47.1116C1.6944 42.1675 -0.00889937 36.3955 -2.6546e-05 30.4988C-2.6546e-05 29.8684 0.0257077 29.2445 0.0631178 28.6234C1.74729 27.8257 8.43346 24.8636 18.0312 23.2204C16.9859 26.4268 14.9621 30.3195 11.5566 34.3178ZM44.2038 34.8802C44.2038 34.8802 52.3852 44.728 52.3089 51.8455C47.0102 57.2939 39.8678 60.5587 32.2871 60.9976V22.116C34.1712 22.149 36.1089 22.2607 38.0861 22.4547C39.6876 29.2192 44.2038 34.8802 44.2038 34.8802Z" fill="black"/>
                                                                </svg>
                                                            </div>
                                                            {{ item.title }}
                                                        </div>
                                                    </div>
                                                    <div class="flex items-center -mt-3 justify-between mx-10">
                                                        <div class="flex gap-10 items-end">
                                                            <div class="flex flex-col gap-1 justify-center">
                                                                <div class="flex gap-1 text-3xl font-bold items-center">
                                                                    <span>₱ {{ value.amount_per_pax }}</span>
                                                                    <span class="text-lg font-normal text-gray-600 ">/per person</span>
                                                                </div>
                                                                <div class="flex gap-3 text-lg text-gray-600 items-end">
                                                                    <div class="flex rounded-full">
                                                                    <button
                                                                        @click="selected = '3'"
                                                                        class="px-3  rounded-l-full transition"
                                                                        :class="selected === '3' 
                                                                            ? 'bg-[#1E88E5] text-white' 
                                                                            : 'bg-white hover:bg-sky-200 text-[#1E88E5]'"
                                                                        >
                                                                        3 days
                                                                    </button>
                                                                    <!-- 1 Night -->
                                                                    <button
                                                                        @click="selected = '1'"
                                                                        class="px-3 rounded-r-full transition"
                                                                        :class="selected === '1' 
                                                                            ? 'bg-[#1E88E5] text-white' 
                                                                            : 'bg-white hover:bg-sky-200 text-[#1E88E5]'"
                                                                        >
                                                                        1 night
                                                                    </button>
                                                                </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        
                                                        <button @click="bookNow(value.id)" class="cursor-pointer">
                                                            <div class="text-2xl bg-[#1E88E5] hover:bg-[#1871be] text-white font-semibold px-6 py-3 rounded-full">Book Now</div>
                                                        </button>
                                                    </div>
                                                </div>
                                                <Swiper
                                                    :modules="[Autoplay]"
                                                    :slides-per-view="1"
                                                    :loop="true"
                                                    :pagination="{ clickable: true }"
                                                    :autoplay="{ delay: 3000, disableOnInteraction: false }"
                                                    :speed="500"
                                                    
                                                    class="w-2/3 h-full overflow-hidden"
                                                >
                                                    <SwiperSlide v-for="(image, imgIndex) in value.images.slice(1,4)" :key="`villa-${value.id}-img-${imgIndex}`">
                                                        <img
                                                            :src="image.url"
                                                            :alt="`Image ${imgIndex + 1} of ${value.title}`"
                                                            class="w-full h-150 object-cover rounded-r-3xl"
                                                            loading="lazy"
                                                        />
                                                        
                                                    </SwiperSlide>
                                                    
                                                </Swiper>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div v-else-if="item.label === 'CABINS'">
                                    <div v-for="value in getAllPackages()" :key="value.id">
                                        <div v-if="value.room_type === 'Cabin' && value.slug === 'CABIN FAIRWAYS ESCAPE' &&
                                            value.number_of_days === selectedDays" class="flex flex-col items-center justify-center gap-6">
                                            <div class="flex w-full h-full justify-center gap-6">
                                                <div class="w-2/3 h-full flex flex-col">
                                                    <div class="flex flex-col h-full rounded-full gap-2 items-center justify-center overflow-hidden w-full py-2  mt-10">
                                                        <div class="text-5xl italic font-serif font-semibold items-center text-center">
                                                            {{ value.room_type }}
                                                        </div>
                                                        <div class="font-semibold italic tracking-wider text-xl text-center">
                                                            {{ value.title }}
                                                        </div>
                                                    </div>
                                                    <!-- <div class=" h-full rounded-lg text-ce overflow-hidden my-5 mx-10">
                                                        Inclusions
                                                    </div> -->
                                                    <div class="flex px-10 mt-5 gap-4 items-center justify-center text-center">
                                                        <div v-for="(item, index) in value.inclusion.slice(0, 5)" :key="item" class="flex flex-col w-full h-40 text-center items-center rounded-lg line-clamp-3 overflow-hidden">
                                                            <div v-if="index === 0" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 178 138" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <g clip-path="url(#clip0_663_290)">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M177.854 123.27H166.981V99.236C166.981 99.236 166.784 95.3596 159.991 95.3596H15.5331C15.5331 95.3596 11.6498 95.7906 11.6498 100.787V123.27H0V95.3596C0 95.3596 8.58048 70.2358 15.5331 62.0225C16.4581 60.9301 30.0317 48.0674 90.092 48.0674C150.152 48.0674 163.874 62.7978 163.874 62.7978C163.874 62.7978 173.721 79.6213 177.854 92.2584C178.2 93.3175 177.854 123.27 177.854 123.27ZM149.894 40.3146C149.817 37.8337 149.894 27.9101 149.894 27.9101C149.894 27.9101 151.549 18.6067 123.488 18.6067C92.0802 18.6067 93.9753 27.1348 93.9753 27.1348V33.3371H84.6554V27.1348C84.6554 27.1348 83.4306 18.6067 55.1425 18.6067C26.8544 18.6067 28.7362 27.1348 28.7362 27.1348V40.3146L16.3098 46.5169V8.52809C16.3098 8.52809 15.9253 0 24.0763 0H155.331C155.331 0 162.321 1.50482 162.321 7.75281V46.5169C158.674 43.5816 154.435 41.466 149.894 40.3146ZM34.9495 108.539H143.681C144.711 108.539 145.699 108.948 146.427 109.675C147.155 110.402 147.564 111.388 147.564 112.416V132.99C147.564 134.018 147.155 135.004 146.427 135.731C145.699 136.458 144.711 136.867 143.681 136.867H136.691C135.661 136.867 134.674 136.458 133.945 135.731C133.217 135.004 132.808 134.018 132.808 132.99V123.27H45.8226V134.124C45.8226 135.152 45.4135 136.138 44.6853 136.865C43.957 137.592 42.9693 138 41.9394 138H34.9495C33.9196 138 32.9318 137.592 32.2036 136.865C31.4753 136.138 31.0662 135.152 31.0662 134.124V112.416C31.0662 111.388 31.4753 110.402 32.2036 109.675C32.9318 108.948 33.9196 108.539 34.9495 108.539Z" fill="black"/>
                                                                </g>
                                                                <defs>
                                                                <clipPath id="clip0_663_290">
                                                                <rect width="178" height="138" fill="white"/>
                                                                </clipPath>
                                                                </defs>
                                                                </svg>

                                                            </div>
                                                            <div v-if="index === 1" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 241 321" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M204.387 119.12C203.587 119.45 220.687 292.16 220.687 292.16C220.687 292.16 218.466 321 191.847 321C165.228 321 160.499 298.08 160.499 289.65C160.499 281.22 179.308 119.12 179.308 119.12C179.308 119.12 140.436 109.99 140.436 71.48V7.53003C140.436 7.53003 141.845 0 151.722 0C161.599 0 160.499 10.03 160.499 10.03V61.4399C160.499 61.4399 159.844 70.22 170.53 70.22C179.353 70.22 180.562 62.7 180.562 62.7V7.53003C180.562 7.53003 181.52 0 190.593 0C199.106 0 200.624 8.78003 200.624 8.78003V62.7C200.624 62.7 201.705 70.22 210.655 70.22C219.605 70.22 220.687 62.7 220.687 62.7V8.78003C220.687 8.78003 221.941 0 230.718 0C239.495 0 240.749 10.03 240.749 10.03V73.98C240.749 73.98 241.4 104.09 204.387 119.12ZM63.949 117.87L80.249 290.91C80.249 290.91 80.202 321 50.155 321C20.108 321 20.061 290.91 20.061 290.91L38.87 117.87C38.87 117.87 0 107.49 0 61.4399C0 15.3899 32.9 0 50.156 0C67.412 0 100.312 14.5199 100.312 61.4399C100.312 108.36 63.949 117.87 63.949 117.87Z" fill="black"/>
                                                                </svg>

                                                            </div>
                                                            <div v-if="index === 2" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M12.6445 25L27.6445 25L28.0291 22.5L13.0291 22.5L12.6445 25Z" fill="black"/>
                                                                <path d="M36.4932 1.25L35.2102 10H32.9036L34.3345 1.25L31.8013 1.25L29.0418 18.125L12.1727 18.125C11.3 18.1258 10.4549 18.4305 9.78266 18.9868C9.11038 19.5431 8.65291 20.3163 8.4889 21.1734L7.75812 25.0098C6.49653 25.0772 5.27792 25.4909 4.23608 26.2056C3.19424 26.9202 2.36947 27.9082 1.85233 29.0609C1.33519 30.2136 1.14569 31.4865 1.30462 32.7398C1.46355 33.9932 1.96477 35.1785 2.75325 36.1656C3.54173 37.1528 4.58698 37.9036 5.77422 38.3356C6.96145 38.7676 8.24477 38.8641 9.48326 38.6145C10.7218 38.3649 11.8675 37.7788 12.7947 36.9207C13.722 36.0625 14.3948 34.9655 14.7394 33.75L24.5345 33.75C27.2459 33.75 29.8662 32.7707 31.913 30.9923C33.9599 29.2139 35.2955 26.7561 35.6742 24.0712L39.0199 1.25L36.4932 1.25ZM8.1243 36.25C7.259 36.25 6.41314 35.9934 5.69368 35.5127C4.97421 35.0319 4.41346 34.3487 4.08232 33.5492C3.75119 32.7498 3.66455 31.8701 3.83336 31.0215C4.00217 30.1728 4.41885 29.3933 5.0307 28.7814C5.64256 28.1696 6.42211 27.7529 7.27078 27.5841C8.11944 27.4153 8.99911 27.5019 9.79854 27.833C10.598 28.1642 11.2812 28.7249 11.762 29.4444C12.2427 30.1638 12.4993 31.0097 12.4993 31.875C12.498 33.0349 12.0366 34.147 11.2164 34.9672C10.3963 35.7873 9.28422 36.2487 8.1243 36.25ZM33.1995 23.7162C32.9722 25.3289 32.2965 26.8453 31.2493 28.0926C30.6174 28.8476 29.8644 29.4922 29.0209 30C27.6671 30.8172 26.1158 31.2494 24.5345 31.25H14.9706C14.9128 30.6072 14.764 29.9759 14.5287 29.375H26.9705L27.3551 26.875H12.8378C12.701 26.746 12.5591 26.6227 12.412 26.5051C11.765 25.9869 11.0297 25.5902 10.2414 25.334L10.9002 21.875L10.9448 21.6411C10.9995 21.3554 11.152 21.0977 11.376 20.9123C11.6001 20.7268 11.8818 20.6252 12.1727 20.625L31.1662 20.625L32.4948 12.5H34.8438L33.1995 23.7162Z" fill="black"/>
                                                                </svg>

                                                            </div>
                                                            <div v-if="index === 3" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 208 193" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M206.477 44.5757L160.177 53.7432C160.133 53.8348 160.082 53.9231 160.025 54.0073L141.159 80.1836C141.189 81.498 140.744 82.7791 139.906 83.7927C139.068 84.8063 137.893 85.4848 136.595 85.7039C135.159 85.9429 133.686 85.6024 132.501 84.7574C131.316 83.9123 130.515 82.6317 130.275 81.1971L127.462 64.3543C126.543 64.5626 125.594 64.6089 124.659 64.4911L78.7495 58.6283L74.1927 88.3602C74.5403 88.6014 74.8687 88.869 75.175 89.1608L98.5761 111.803C98.8199 112.042 99.0484 112.296 99.2602 112.564C100.719 113.193 101.961 114.235 102.834 115.561C103.707 116.888 104.172 118.44 104.171 120.028V146.494C104.171 148.65 103.314 150.718 101.788 152.243C100.261 153.768 98.1914 154.624 96.0329 154.624C93.8745 154.624 91.8044 153.768 90.2781 152.243C88.7518 150.718 87.8944 148.65 87.8944 146.494V124.056C87.6728 123.882 87.4604 123.696 87.2579 123.5L70.5706 107.357C69.7228 108.684 68.5072 109.737 67.0716 110.386C65.6361 111.036 64.0426 111.255 62.4849 111.016L61.9926 110.943L69.4639 125.651C70.2767 127.258 70.5332 129.088 70.1932 130.856C69.8532 132.623 68.936 134.228 67.5851 135.419C67.3705 135.876 67.1138 136.312 66.8182 136.722L51.2641 158.128C50.6365 158.992 49.8447 159.724 48.9338 160.282C48.023 160.839 47.011 161.213 45.9557 161.38C44.9004 161.547 43.8225 161.504 42.7836 161.255C41.7447 161.005 40.7653 160.554 39.9012 159.926H39.8968C38.1509 158.657 36.9806 156.747 36.6429 154.617C36.3051 152.487 36.8277 150.31 38.0957 148.564L52.6609 128.518L42.9681 109.43C42.072 107.666 41.8529 105.636 42.3521 103.722C41.8605 102.42 41.7135 101.014 41.925 99.6387L47.0524 66.1925L13.6427 96.8705C12.8562 97.5929 11.9348 98.1533 10.9313 98.5198C9.92778 98.8862 8.86181 99.0514 7.79433 99.0061C6.72686 98.9606 5.6788 98.7055 4.71009 98.2552C3.74138 97.8049 2.87102 97.1683 2.14875 96.3817L2.14289 96.3751C0.683576 94.7854 -0.0844905 92.682 0.00738836 90.527C0.0992672 88.372 1.04358 86.3415 2.63292 84.8815L46.8443 44.2823C48.2911 42.9523 50.1731 42.194 52.1387 42.1492C53.042 41.1692 54.1728 40.4262 55.4314 39.9857C56.6899 39.5452 58.0377 39.4207 59.3557 39.6232L66.2534 40.6806C66.5652 40.6834 66.8765 40.7039 67.1859 40.7421L124.744 48.0933L122.188 32.8091C121.948 31.3737 122.289 29.9019 123.135 28.7174C123.982 27.5328 125.264 26.7326 126.701 26.4926C128.137 26.2537 129.61 26.5941 130.795 27.4392C131.98 28.2843 132.781 29.5649 133.021 30.9995L133.32 32.7843L160.936 48.8302C161.24 49.0081 161.492 49.2618 161.668 49.5663L205.737 40.8401C206.232 40.7424 206.746 40.8451 207.165 41.1255C207.585 41.406 207.876 41.8413 207.974 42.3358C208.023 42.5811 208.023 42.8337 207.975 43.0791C207.926 43.3245 207.83 43.558 207.69 43.766C207.551 43.9741 207.373 44.1527 207.164 44.2916C206.956 44.4306 206.723 44.5271 206.477 44.5757ZM134.221 38.1692L140.27 74.3823L155.574 53.1482C155.515 53.0185 155.471 52.8825 155.442 52.7428C155.376 52.4029 155.404 52.0514 155.523 51.7263C155.643 51.4013 155.849 51.1151 156.12 50.8988L134.221 38.1692ZM72.6318 34.5836C69.2073 34.5868 65.8587 33.5752 63.0098 31.6769C60.1609 29.7785 57.9395 27.0786 56.6268 23.9188C55.3141 20.7589 54.9689 17.2811 55.6351 13.9253C56.3012 10.5695 57.9487 7.48645 60.3691 5.06619C62.7895 2.64594 65.874 0.997218 69.2325 0.328609C72.591 -0.34 76.0726 0.0015426 79.2367 1.31003C82.4009 2.61852 85.1055 4.83516 87.0084 7.67953C88.9113 10.5239 89.927 13.8682 89.927 17.2894C89.9281 19.5594 89.4816 21.8075 88.613 23.9051C87.7444 26.0028 86.4707 27.909 84.8647 29.5149C83.2587 31.1209 81.3518 32.395 79.2529 33.2647C77.154 34.1344 74.9041 34.5826 72.6318 34.5836ZM18.7627 176.828L137.314 155.879C138.366 155.693 139.445 155.716 140.488 155.947C141.532 156.178 142.519 156.611 143.395 157.223C144.271 157.835 145.017 158.614 145.591 159.514C146.166 160.414 146.557 161.419 146.743 162.47V162.485C147.118 164.609 146.633 166.795 145.396 168.562C144.158 170.329 142.269 171.532 140.143 171.908L21.593 192.857C20.5407 193.043 19.462 193.02 18.4186 192.789C17.3752 192.558 16.3874 192.125 15.5118 191.513C14.6362 190.901 13.8899 190.122 13.3154 189.222C12.741 188.322 12.3497 187.317 12.1639 186.266V186.251C11.7889 184.127 12.2733 181.941 13.5107 180.174C14.7481 178.407 16.6372 177.204 18.7627 176.828Z" fill="black"/>
                                                                </svg>


                                                            </div>
                                                            <div v-if="index === 4" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 88 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M23.8836 43.6196H60.0423C60.0423 43.6196 59.0891 31.7906 70.1071 31.7906C81.125 31.7906 79.7991 43.6196 79.7991 43.6196H85.3906C85.3906 43.6196 88 42.8116 88 40.6624V24.7671L85.0178 5.54487C85.0178 5.54487 84.0047 0 78.6808 0H3.00852C3.00852 0 0.0263668 0.503104 0.0263668 4.06624V39.1837C0.0263668 39.1837 -0.589076 43.6196 4.12683 43.6196C4.12683 42.2711 3.43535 31.7906 13.8188 31.7906C24.8569 31.7906 23.8836 43.6196 23.8836 43.6196ZM23.8836 4.06624H39.9127V19.9615H23.8836V4.06624ZM44.0132 4.06624H60.0423V19.9615H44.0132V4.06624ZM64.1427 4.06624H77.1897C77.1897 4.06624 80.3769 4.39893 80.9174 7.0235C81.4579 9.64807 83.8995 25.876 83.8995 25.876H69.7343L64.1427 19.9615M5.99068 4.06624H20.1559V19.9615H4.12683V5.91453C4.12683 5.42433 4.3232 4.95421 4.67274 4.60759C5.02228 4.26097 5.49636 4.06624 5.99068 4.06624ZM14.0052 34.9123C15.4101 34.9123 16.7834 35.3254 17.9515 36.0994C19.1196 36.8734 20.03 37.9735 20.5677 39.2606C21.1053 40.5477 21.2459 41.964 20.9719 43.3304C20.6978 44.6967 20.0213 45.9518 19.0279 46.9369C18.0345 47.922 16.7689 48.5929 15.391 48.8646C14.0131 49.1364 12.5849 48.9969 11.287 48.4638C9.98905 47.9307 8.8797 47.0279 8.0992 45.8695C7.3187 44.7112 6.9021 43.3493 6.9021 41.9562C6.9021 40.088 7.65047 38.2964 8.98256 36.9754C10.3147 35.6544 12.1214 34.9123 14.0052 34.9123ZM69.9975 34.9123C71.4023 34.9123 72.7756 35.3254 73.9437 36.0994C75.1119 36.8734 76.0223 37.9735 76.5599 39.2606C77.0975 40.5477 77.2382 41.964 76.9641 43.3304C76.69 44.6967 76.0135 45.9518 75.0201 46.9369C74.0267 47.922 72.7611 48.5929 71.3832 48.8646C70.0053 49.1364 68.5771 48.9969 67.2792 48.4638C65.9813 47.9307 64.8719 47.0279 64.0914 45.8695C63.3109 44.7112 62.8943 43.3493 62.8943 41.9562C62.8943 40.088 63.6427 38.2964 64.9748 36.9754C66.3069 35.6544 68.1136 34.9123 69.9975 34.9123Z" fill="black"/>
                                                                </svg>
                                                            </div>
                                                            <span class="line-clamp-1">{{ item.title }}</span>
                                                        </div>
                                                        
                                                    </div>
                                                    <div class="flex px-10 gap-4 items-center justify-center text-center">
                                                        <div v-for="(item, index) in value.inclusion.slice(5, 11)" :key="item" class="flex flex-col w-full h-50 text-center items-center rounded-lg line-clamp-3 overflow-hidden">
                                                            <div v-if="index === 0" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M21.57 12.6602C21.43 12.2602 21.05 12.0002 20.6 12.0002L13.41 12.0002C12.95 12.0002 12.58 12.2602 12.43 12.6602L11 16.7702L11 22.2802C11 22.6602 11.32 23.0002 11.7 23.0002L12.32 23.0002C12.7 23.0002 13 22.6202 13 22.2402V21.0002H21V22.2402C21 22.6202 21.31 23.0002 21.69 23.0002H22.3C22.68 23.0002 23 22.6602 23 22.2802V16.7702L21.57 12.6602ZM13.41 13.0002L20.6 13.0002L21.63 16.0002L12.38 16.0002L13.41 13.0002ZM13 19.0002C12.45 19.0002 12 18.5502 12 18.0002C12 17.4502 12.45 17.0002 13 17.0002C13.55 17.0002 14 17.4502 14 18.0002C14 18.5502 13.55 19.0002 13 19.0002ZM21 19.0002C20.45 19.0002 20 18.5502 20 18.0002C20 17.4502 20.45 17.0002 21 17.0002C21.55 17.0002 22 17.4502 22 18.0002C22 18.5502 21.55 19.0002 21 19.0002ZM6.66 14.5302L7 17.0002L5.95 18.0602L4.19 14.8802L1 13.1102L2.06 12.0302L4.56 12.4002L8.43 8.53021L1 4.62021L2.42 3.21021L11.61 5.33021L15.5 1.44021C16.06 0.855215 17.06 0.855215 17.62 1.44021C18.21 2.03021 18.21 3.00021 17.62 3.56021L13.73 7.45021L14.55 11.0002H13.41C12.54 11.0002 11.79 11.5002 11.5 12.3102L11.47 12.3702L10.56 10.6302L6.66 14.5302Z" fill="black"/>
                                                                </svg>
                                                            </div>
                                                            <div v-if="index === 1" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M13.001 3C13.001 1.9 13.901 1 15.001 1C16.101 1 17.001 1.9 17.001 3C17.001 4.1 16.101 5 15.001 5C13.901 5 13.001 4.1 13.001 3ZM7.25101 22.5C6.84101 22.5 6.50101 22.84 6.50101 23.25C6.50101 23.66 6.84101 24 7.25101 24C7.66101 24 8.00101 23.66 8.00101 23.25C8.00101 22.84 7.66101 22.5 7.25101 22.5ZM15.751 22.5C15.341 22.5 15.001 22.84 15.001 23.25C15.001 23.66 15.341 24 15.751 24C16.161 24 16.501 23.66 16.501 23.25C16.501 22.84 16.161 22.5 15.751 22.5ZM19.241 19C19.1258 18.9992 19.0122 19.026 18.9095 19.0782C18.8068 19.1304 18.7182 19.2065 18.651 19.3C18.101 20.03 17.231 20.5 16.251 20.5H16.001V14.5L11.681 11.83L13.481 8.94C14.0661 9.87629 14.8797 10.6484 15.8454 11.1837C16.811 11.719 17.8969 11.9999 19.001 12V10C17.151 10 15.561 8.88 14.871 7.28L14.351 6.07C14.161 5.64 13.611 5 12.701 5H7.00101L4.50101 9L6.20101 10.06L8.10101 7H10.451L8.05101 10.84C7.74101 11.34 7.66101 11.95 7.84101 12.51L9.18101 16.65L6.06101 20.41C5.36101 20.25 4.76101 19.84 4.35101 19.29C4.2796 19.1993 4.18845 19.126 4.08449 19.0757C3.98052 19.0255 3.86648 18.9996 3.75101 19C3.61157 18.9996 3.47479 19.0382 3.35608 19.1113C3.23737 19.1845 3.14143 19.2893 3.07907 19.414C3.01672 19.5388 2.99041 19.6784 3.00312 19.8173C3.01583 19.9561 3.06704 20.0887 3.15101 20.2C3.97101 21.3 5.28101 22 6.75101 22H16.251C17.721 22 19.031 21.3 19.851 20.2C19.951 20.06 20.001 19.9 20.001 19.75C20.001 19.36 19.681 19 19.241 19ZM14.001 20.5H8.60101L11.501 17L10.501 13.7L14.001 15.9V20.5Z" fill="black"/>
                                                                </svg>

                                                            </div>
                                                            <div v-if="index === 2" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 99 53" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M81.4942 53C77.9419 53.0007 74.4737 51.9209 71.5519 49.9044C68.6301 47.8879 66.3934 45.0306 65.1399 41.7132C63.8865 38.3957 63.6758 34.7758 64.5359 31.3359C65.3961 27.8959 67.2862 24.7993 69.9545 22.4587L65.1342 14.7697L51.5677 36.1005C51.4605 36.2676 51.333 36.4207 51.188 36.5564C50.9826 36.938 50.6774 37.257 50.3049 37.4793C49.9324 37.7016 49.5064 37.8191 49.0724 37.8191H34.7782C34.2998 41.4414 32.6929 44.8221 30.1847 47.4834C27.6765 50.1447 24.3939 51.9521 20.8006 52.6501C17.2073 53.3482 13.485 52.9016 10.1599 51.3735C6.8347 49.8453 4.07472 47.313 2.26994 44.1342C0.46516 40.9554 -0.293162 37.291 0.102133 33.6587C0.497428 30.0264 2.02635 26.6099 4.47285 23.892C6.91936 21.1741 10.1597 19.2922 13.7361 18.5123C17.3124 17.7323 21.0439 18.0938 24.4033 19.5456L29.9886 10.6C30.0997 10.4235 30.2336 10.2623 30.3868 10.1206L27.3901 5.20439C27.3109 5.07417 27.2442 4.93675 27.191 4.79397H24.2557C23.6187 4.79397 23.0079 4.54143 22.5575 4.09191C22.1071 3.64239 21.8541 3.03271 21.8541 2.39699C21.8541 1.76127 22.1071 1.15159 22.5575 0.702064C23.0079 0.252543 23.6187 3.7619e-06 24.2557 3.7619e-06H38.6654C39.3023 3.7619e-06 39.9132 0.252543 40.3636 0.702064C40.814 1.15159 41.067 1.76127 41.067 2.39699C41.067 3.03271 40.814 3.64239 40.3636 4.09191C39.9132 4.54143 39.3023 4.79397 38.6654 4.79397H32.7609L34.3844 7.45729H60.55L58.7429 4.57478C58.526 4.22958 58.4015 3.83464 58.3811 3.42769C58.2056 3.06262 58.1258 2.65908 58.1492 2.25485C58.1726 1.85062 58.2983 1.45892 58.5147 1.11642C58.7311 0.77393 59.0311 0.491849 59.3865 0.296591C59.7419 0.101333 60.1411 -0.000714153 60.5468 3.7619e-06H67.4848C68.1218 3.7619e-06 68.7326 0.252543 69.183 0.702064C69.6334 1.15159 69.8864 1.76127 69.8864 2.39699C69.8864 3.03271 69.6334 3.64239 69.183 4.09191C68.7326 4.54143 68.1218 4.79397 67.4848 4.79397H64.5463L73.9606 19.8111C76.3278 18.6837 78.9189 18.1025 81.5417 18.1106C84.1646 18.1187 86.752 18.7159 89.1122 19.8578C91.4724 20.9998 93.5448 22.6572 95.1758 24.7074C96.8068 26.7575 97.9546 29.1477 98.5342 31.7008C99.1137 34.2539 99.1101 36.9045 98.5236 39.456C97.9371 42.0075 96.7828 44.3946 95.1462 46.4403C93.5096 48.486 91.4327 50.1378 89.0694 51.2734C86.7061 52.4089 84.1171 52.999 81.4942 53ZM17.4511 22.9951C15.0591 22.9947 12.7165 23.6748 10.6979 24.9556C8.67927 26.2364 7.06818 28.0649 6.05341 30.2269C5.03865 32.3888 4.66224 34.7946 4.9683 37.1623C5.27435 39.5301 6.25019 41.7618 7.78148 43.5959C9.31276 45.43 11.3361 46.7905 13.6143 47.518C15.8925 48.2456 18.3313 48.31 20.6449 47.7038C22.9585 47.0975 25.0511 45.8458 26.6775 44.0951C28.3038 42.3444 29.3966 40.1674 29.8277 37.8191H17.5845C17.1636 37.8195 16.7499 37.7092 16.3852 37.4995C16.0204 37.2898 15.7173 36.988 15.5064 36.6244C15.2955 36.2608 15.1842 35.8482 15.1836 35.428C15.183 35.0079 15.2932 34.595 15.5031 34.2308C15.544 33.8823 15.6615 33.5471 15.8471 33.2491L21.774 23.7568C20.389 23.2516 18.9257 22.9937 17.4511 22.9951ZM21.6462 33.0251H29.7794C29.2402 30.405 27.8761 28.0254 25.8861 26.2337L21.6462 33.0251ZM28.5023 22.0451C31.8849 24.7977 34.1119 28.7151 34.7444 33.0251H44.3458L33.1331 14.6288L28.5023 22.0451ZM37.3064 12.2513L48.924 31.3123L61.0469 12.2513H37.3064ZM81.4942 22.9951C79.8058 22.993 78.1343 23.3312 76.58 23.9893L82.9264 34.1126C83.2643 34.6515 83.3738 35.3023 83.2309 35.9218C83.088 36.5413 82.7044 37.0788 82.1644 37.416C81.6245 37.7532 80.9724 37.8625 80.3517 37.7199C79.731 37.5773 79.1925 37.1944 78.8546 36.6555L72.5965 26.6731C70.5376 28.7277 69.2561 31.4313 68.9705 34.3232C68.6849 37.2151 69.4129 40.1164 71.0303 42.5327C72.6477 44.949 75.0545 46.7308 77.8406 47.5745C80.6268 48.4181 83.6198 48.2715 86.3097 47.1596C88.9997 46.0476 91.2201 44.0392 92.5927 41.4764C93.9652 38.9137 94.405 35.9552 93.837 33.1051C93.2691 30.255 91.7285 27.6897 89.4779 25.8462C87.2272 24.0026 84.4058 22.9951 81.4942 22.9951Z" fill="black"/>
                                                                </svg>
                                                            </div>
                                                            <div v-if="index === 3" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 77 62" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M76.9717 57.7864V62H0V57.7864V0H4.51006V11.7379H13.8309V0H18.3409V11.7379H27.0604C27.0604 11.7379 42.5527 12.236 50.212 27.6893C57.8713 43.1427 59.1504 57.4854 76.6711 57.4854H76.9717V57.5836C76.9888 57.6146 76.9977 57.6495 76.9977 57.685C76.9977 57.7204 76.9888 57.7553 76.9717 57.7864ZM13.8309 16.2524H4.51006V20.466H13.8309V16.2524ZM13.8309 24.9806H4.51006V29.4951H13.8309V24.9806ZM13.8309 34.0097H4.51006V38.8252H13.8309V34.0097ZM13.8309 43.3398H4.51006V48.1553H13.8309V43.3398ZM13.8309 52.6699H4.51006V57.4854H13.8309V52.6699ZM41.4926 41.835C36.2263 28.9149 32.1745 24.6796 22.851 24.6796H18.3409V57.4854H49.31C49.31 57.4854 46.9822 55.3031 41.4926 41.835Z" fill="black"/>
                                                                </svg>
                                                            </div>
                                                            <div v-if="index === 4" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 61 61" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M55.9122 47.3868C55.3475 45.2317 53.5332 39.484 49.2096 34.4021C45.7183 30.2983 43.6815 26.3065 42.6583 23.0507C48.9882 24.0921 55.1429 26.0096 60.9459 28.7483C60.9785 29.328 61 29.9109 61 30.4988C61.0078 36.5082 59.2373 42.385 55.9122 47.3868ZM51.494 8.34698C55.6741 12.3148 58.6463 17.388 60.0659 22.9787C57.8606 22.0497 51.2733 19.5475 41.8207 18.3139C41.8195 15.0468 43.7046 10.9979 51.494 8.34698ZM37.5352 17.8657C35.8549 17.7337 34.104 17.6468 32.2871 17.6177V0C37.5877 0.30273 42.7161 1.99422 47.1594 4.90531C43.9326 6.16631 37.5943 9.5958 37.5352 17.8657ZM16.5605 34.7952C16.5605 34.7952 20.9926 29.2459 22.6322 22.5743C24.5015 22.3669 26.4511 22.2163 28.4746 22.1482V60.983C20.8653 60.4828 13.7213 57.1369 8.45896 51.6085C8.47921 44.5118 16.5605 34.7952 16.5605 34.7952ZM13.791 4.94016C18.1776 2.05337 23.2371 0.35642 28.4746 0.0152759V17.6435C26.7735 17.6933 25.0221 17.8 23.2298 17.9652C23.2519 9.74904 17.0893 6.26489 13.791 4.94016ZM18.9433 18.3256C18.9433 18.3734 18.9407 18.4225 18.9398 18.4708C12.7723 19.365 6.72047 20.9301 0.891622 23.1383C2.29117 17.4977 5.26982 12.3748 9.47714 8.37228C17.1469 11.0389 18.971 15.0795 18.9433 18.3256ZM11.5566 34.3178C7.34571 39.2616 5.51595 44.8371 4.90237 47.1116C1.6944 42.1675 -0.00889937 36.3955 -2.6546e-05 30.4988C-2.6546e-05 29.8684 0.0257077 29.2445 0.0631178 28.6234C1.74729 27.8257 8.43346 24.8636 18.0312 23.2204C16.9859 26.4268 14.9621 30.3195 11.5566 34.3178ZM44.2038 34.8802C44.2038 34.8802 52.3852 44.728 52.3089 51.8455C47.0102 57.2939 39.8678 60.5587 32.2871 60.9976V22.116C34.1712 22.149 36.1089 22.2607 38.0861 22.4547C39.6876 29.2192 44.2038 34.8802 44.2038 34.8802Z" fill="black"/>
                                                                </svg>
                                                            </div>
                                                            {{ item.title }}
                                                        </div>
                                                    </div>
                                                    <div class="flex items-center -mt-3 justify-between mx-10">
                                                        <div class="flex gap-10 items-end">
                                                            <div class="flex flex-col gap-1 justify-center">
                                                                <div class="flex gap-1 text-3xl font-bold items-center">
                                                                    <span>₱ {{ value.amount_per_pax }}</span>
                                                                    <span class="text-lg font-normal text-gray-600 ">/per person</span>
                                                                </div>
                                                                <div class="flex gap-3 text-lg text-gray-600 items-end">
                                                                    <div class="flex rounded-full">
                                                                    <button
                                                                        @click="selected = '3'"
                                                                        class="px-3  rounded-l-full transition"
                                                                        :class="selected === '3' 
                                                                            ? 'bg-[#1E88E5] text-white' 
                                                                            : 'bg-white hover:bg-sky-200 text-[#1E88E5]'"
                                                                        >
                                                                        3 days
                                                                    </button>
                                                                    <!-- 1 Night -->
                                                                    <button
                                                                        @click="selected = '1'"
                                                                        class="px-3 rounded-r-full transition"
                                                                        :class="selected === '1' 
                                                                            ? 'bg-[#1E88E5] text-white' 
                                                                            : 'bg-white hover:bg-sky-200 text-[#1E88E5]'"
                                                                        >
                                                                        1 night
                                                                    </button>
                                                                </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        
                                                        <button @click="bookNow(value.id)" class="cursor-pointer">
                                                            <div class="text-2xl bg-[#1E88E5] hover:bg-[#1871be] text-white font-semibold px-6 py-3 rounded-full">Book Now</div>
                                                        </button>
                                                    </div>
                                                </div>
                                                <Swiper
                                                    :modules="[Autoplay]"
                                                    :slides-per-view="1"
                                                    :loop="true"
                                                    :pagination="{ clickable: true }"
                                                    :autoplay="{ delay: 3000, disableOnInteraction: false }"
                                                    :speed="500"
                                                    
                                                    class="w-2/3 h-full overflow-hidden"
                                                >
                                                    <SwiperSlide v-for="(image, imgIndex) in value.images.slice(1,4)" :key="`villa-${value.id}-img-${imgIndex}`">
                                                        <img
                                                            :src="image.url"
                                                            :alt="`Image ${imgIndex + 1} of ${value.title}`"
                                                            class="w-full h-150 object-cover rounded-r-3xl"
                                                            loading="lazy"
                                                        />
                                                    </SwiperSlide>
                                                </Swiper>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div v-else-if="item.label === 'DWELL'">
                                    <div v-for="value in getAllPackages()" :key="value.id">
                                        <div v-if="value.room_type === 'Dwell' && value.slug === 'THE LUXE WAKECATION' &&
                                            value.number_of_days === selectedDays" class="flex flex-col items-center justify-center gap-6">
                                            <div class="flex w-full h-full justify-center gap-6">
                                                <div class="w-2/3 h-full flex flex-col">
                                                    <div class="flex flex-col h-full rounded-full gap-2 items-center justify-center overflow-hidden w-full py-2  mt-10">
                                                        <div class="text-5xl italic font-serif font-semibold items-center text-center">
                                                            {{ value.room_type }}
                                                        </div>
                                                        <div class="font-semibold italic tracking-wider text-xl text-center">
                                                            {{ value.title }}
                                                        </div>
                                                    </div>
                                                    <!-- <div class=" h-full rounded-lg text-ce overflow-hidden my-5 mx-10">
                                                        Inclusions
                                                    </div> -->
                                                    <div class="flex px-10 mt-5 gap-4 items-center justify-center text-center">
                                                        <div v-for="(item, index) in value.inclusion.slice(0, 5)" :key="item" class="flex flex-col w-full h-40 text-center items-center rounded-lg line-clamp-3 overflow-hidden">
                                                            <div v-if="index === 0" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 178 138" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <g clip-path="url(#clip0_663_290)">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M177.854 123.27H166.981V99.236C166.981 99.236 166.784 95.3596 159.991 95.3596H15.5331C15.5331 95.3596 11.6498 95.7906 11.6498 100.787V123.27H0V95.3596C0 95.3596 8.58048 70.2358 15.5331 62.0225C16.4581 60.9301 30.0317 48.0674 90.092 48.0674C150.152 48.0674 163.874 62.7978 163.874 62.7978C163.874 62.7978 173.721 79.6213 177.854 92.2584C178.2 93.3175 177.854 123.27 177.854 123.27ZM149.894 40.3146C149.817 37.8337 149.894 27.9101 149.894 27.9101C149.894 27.9101 151.549 18.6067 123.488 18.6067C92.0802 18.6067 93.9753 27.1348 93.9753 27.1348V33.3371H84.6554V27.1348C84.6554 27.1348 83.4306 18.6067 55.1425 18.6067C26.8544 18.6067 28.7362 27.1348 28.7362 27.1348V40.3146L16.3098 46.5169V8.52809C16.3098 8.52809 15.9253 0 24.0763 0H155.331C155.331 0 162.321 1.50482 162.321 7.75281V46.5169C158.674 43.5816 154.435 41.466 149.894 40.3146ZM34.9495 108.539H143.681C144.711 108.539 145.699 108.948 146.427 109.675C147.155 110.402 147.564 111.388 147.564 112.416V132.99C147.564 134.018 147.155 135.004 146.427 135.731C145.699 136.458 144.711 136.867 143.681 136.867H136.691C135.661 136.867 134.674 136.458 133.945 135.731C133.217 135.004 132.808 134.018 132.808 132.99V123.27H45.8226V134.124C45.8226 135.152 45.4135 136.138 44.6853 136.865C43.957 137.592 42.9693 138 41.9394 138H34.9495C33.9196 138 32.9318 137.592 32.2036 136.865C31.4753 136.138 31.0662 135.152 31.0662 134.124V112.416C31.0662 111.388 31.4753 110.402 32.2036 109.675C32.9318 108.948 33.9196 108.539 34.9495 108.539Z" fill="black"/>
                                                                </g>
                                                                <defs>
                                                                <clipPath id="clip0_663_290">
                                                                <rect width="178" height="138" fill="white"/>
                                                                </clipPath>
                                                                </defs>
                                                                </svg>

                                                            </div>
                                                            <div v-if="index === 1" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 241 321" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M204.387 119.12C203.587 119.45 220.687 292.16 220.687 292.16C220.687 292.16 218.466 321 191.847 321C165.228 321 160.499 298.08 160.499 289.65C160.499 281.22 179.308 119.12 179.308 119.12C179.308 119.12 140.436 109.99 140.436 71.48V7.53003C140.436 7.53003 141.845 0 151.722 0C161.599 0 160.499 10.03 160.499 10.03V61.4399C160.499 61.4399 159.844 70.22 170.53 70.22C179.353 70.22 180.562 62.7 180.562 62.7V7.53003C180.562 7.53003 181.52 0 190.593 0C199.106 0 200.624 8.78003 200.624 8.78003V62.7C200.624 62.7 201.705 70.22 210.655 70.22C219.605 70.22 220.687 62.7 220.687 62.7V8.78003C220.687 8.78003 221.941 0 230.718 0C239.495 0 240.749 10.03 240.749 10.03V73.98C240.749 73.98 241.4 104.09 204.387 119.12ZM63.949 117.87L80.249 290.91C80.249 290.91 80.202 321 50.155 321C20.108 321 20.061 290.91 20.061 290.91L38.87 117.87C38.87 117.87 0 107.49 0 61.4399C0 15.3899 32.9 0 50.156 0C67.412 0 100.312 14.5199 100.312 61.4399C100.312 108.36 63.949 117.87 63.949 117.87Z" fill="black"/>
                                                                </svg>

                                                            </div>
                                                            <div v-if="index === 2" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M12.6445 25L27.6445 25L28.0291 22.5L13.0291 22.5L12.6445 25Z" fill="black"/>
                                                                <path d="M36.4932 1.25L35.2102 10H32.9036L34.3345 1.25L31.8013 1.25L29.0418 18.125L12.1727 18.125C11.3 18.1258 10.4549 18.4305 9.78266 18.9868C9.11038 19.5431 8.65291 20.3163 8.4889 21.1734L7.75812 25.0098C6.49653 25.0772 5.27792 25.4909 4.23608 26.2056C3.19424 26.9202 2.36947 27.9082 1.85233 29.0609C1.33519 30.2136 1.14569 31.4865 1.30462 32.7398C1.46355 33.9932 1.96477 35.1785 2.75325 36.1656C3.54173 37.1528 4.58698 37.9036 5.77422 38.3356C6.96145 38.7676 8.24477 38.8641 9.48326 38.6145C10.7218 38.3649 11.8675 37.7788 12.7947 36.9207C13.722 36.0625 14.3948 34.9655 14.7394 33.75L24.5345 33.75C27.2459 33.75 29.8662 32.7707 31.913 30.9923C33.9599 29.2139 35.2955 26.7561 35.6742 24.0712L39.0199 1.25L36.4932 1.25ZM8.1243 36.25C7.259 36.25 6.41314 35.9934 5.69368 35.5127C4.97421 35.0319 4.41346 34.3487 4.08232 33.5492C3.75119 32.7498 3.66455 31.8701 3.83336 31.0215C4.00217 30.1728 4.41885 29.3933 5.0307 28.7814C5.64256 28.1696 6.42211 27.7529 7.27078 27.5841C8.11944 27.4153 8.99911 27.5019 9.79854 27.833C10.598 28.1642 11.2812 28.7249 11.762 29.4444C12.2427 30.1638 12.4993 31.0097 12.4993 31.875C12.498 33.0349 12.0366 34.147 11.2164 34.9672C10.3963 35.7873 9.28422 36.2487 8.1243 36.25ZM33.1995 23.7162C32.9722 25.3289 32.2965 26.8453 31.2493 28.0926C30.6174 28.8476 29.8644 29.4922 29.0209 30C27.6671 30.8172 26.1158 31.2494 24.5345 31.25H14.9706C14.9128 30.6072 14.764 29.9759 14.5287 29.375H26.9705L27.3551 26.875H12.8378C12.701 26.746 12.5591 26.6227 12.412 26.5051C11.765 25.9869 11.0297 25.5902 10.2414 25.334L10.9002 21.875L10.9448 21.6411C10.9995 21.3554 11.152 21.0977 11.376 20.9123C11.6001 20.7268 11.8818 20.6252 12.1727 20.625L31.1662 20.625L32.4948 12.5H34.8438L33.1995 23.7162Z" fill="black"/>
                                                                </svg>

                                                            </div>
                                                            <div v-if="index === 3" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 208 193" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M206.477 44.5757L160.177 53.7432C160.133 53.8348 160.082 53.9231 160.025 54.0073L141.159 80.1836C141.189 81.498 140.744 82.7791 139.906 83.7927C139.068 84.8063 137.893 85.4848 136.595 85.7039C135.159 85.9429 133.686 85.6024 132.501 84.7574C131.316 83.9123 130.515 82.6317 130.275 81.1971L127.462 64.3543C126.543 64.5626 125.594 64.6089 124.659 64.4911L78.7495 58.6283L74.1927 88.3602C74.5403 88.6014 74.8687 88.869 75.175 89.1608L98.5761 111.803C98.8199 112.042 99.0484 112.296 99.2602 112.564C100.719 113.193 101.961 114.235 102.834 115.561C103.707 116.888 104.172 118.44 104.171 120.028V146.494C104.171 148.65 103.314 150.718 101.788 152.243C100.261 153.768 98.1914 154.624 96.0329 154.624C93.8745 154.624 91.8044 153.768 90.2781 152.243C88.7518 150.718 87.8944 148.65 87.8944 146.494V124.056C87.6728 123.882 87.4604 123.696 87.2579 123.5L70.5706 107.357C69.7228 108.684 68.5072 109.737 67.0716 110.386C65.6361 111.036 64.0426 111.255 62.4849 111.016L61.9926 110.943L69.4639 125.651C70.2767 127.258 70.5332 129.088 70.1932 130.856C69.8532 132.623 68.936 134.228 67.5851 135.419C67.3705 135.876 67.1138 136.312 66.8182 136.722L51.2641 158.128C50.6365 158.992 49.8447 159.724 48.9338 160.282C48.023 160.839 47.011 161.213 45.9557 161.38C44.9004 161.547 43.8225 161.504 42.7836 161.255C41.7447 161.005 40.7653 160.554 39.9012 159.926H39.8968C38.1509 158.657 36.9806 156.747 36.6429 154.617C36.3051 152.487 36.8277 150.31 38.0957 148.564L52.6609 128.518L42.9681 109.43C42.072 107.666 41.8529 105.636 42.3521 103.722C41.8605 102.42 41.7135 101.014 41.925 99.6387L47.0524 66.1925L13.6427 96.8705C12.8562 97.5929 11.9348 98.1533 10.9313 98.5198C9.92778 98.8862 8.86181 99.0514 7.79433 99.0061C6.72686 98.9606 5.6788 98.7055 4.71009 98.2552C3.74138 97.8049 2.87102 97.1683 2.14875 96.3817L2.14289 96.3751C0.683576 94.7854 -0.0844905 92.682 0.00738836 90.527C0.0992672 88.372 1.04358 86.3415 2.63292 84.8815L46.8443 44.2823C48.2911 42.9523 50.1731 42.194 52.1387 42.1492C53.042 41.1692 54.1728 40.4262 55.4314 39.9857C56.6899 39.5452 58.0377 39.4207 59.3557 39.6232L66.2534 40.6806C66.5652 40.6834 66.8765 40.7039 67.1859 40.7421L124.744 48.0933L122.188 32.8091C121.948 31.3737 122.289 29.9019 123.135 28.7174C123.982 27.5328 125.264 26.7326 126.701 26.4926C128.137 26.2537 129.61 26.5941 130.795 27.4392C131.98 28.2843 132.781 29.5649 133.021 30.9995L133.32 32.7843L160.936 48.8302C161.24 49.0081 161.492 49.2618 161.668 49.5663L205.737 40.8401C206.232 40.7424 206.746 40.8451 207.165 41.1255C207.585 41.406 207.876 41.8413 207.974 42.3358C208.023 42.5811 208.023 42.8337 207.975 43.0791C207.926 43.3245 207.83 43.558 207.69 43.766C207.551 43.9741 207.373 44.1527 207.164 44.2916C206.956 44.4306 206.723 44.5271 206.477 44.5757ZM134.221 38.1692L140.27 74.3823L155.574 53.1482C155.515 53.0185 155.471 52.8825 155.442 52.7428C155.376 52.4029 155.404 52.0514 155.523 51.7263C155.643 51.4013 155.849 51.1151 156.12 50.8988L134.221 38.1692ZM72.6318 34.5836C69.2073 34.5868 65.8587 33.5752 63.0098 31.6769C60.1609 29.7785 57.9395 27.0786 56.6268 23.9188C55.3141 20.7589 54.9689 17.2811 55.6351 13.9253C56.3012 10.5695 57.9487 7.48645 60.3691 5.06619C62.7895 2.64594 65.874 0.997218 69.2325 0.328609C72.591 -0.34 76.0726 0.0015426 79.2367 1.31003C82.4009 2.61852 85.1055 4.83516 87.0084 7.67953C88.9113 10.5239 89.927 13.8682 89.927 17.2894C89.9281 19.5594 89.4816 21.8075 88.613 23.9051C87.7444 26.0028 86.4707 27.909 84.8647 29.5149C83.2587 31.1209 81.3518 32.395 79.2529 33.2647C77.154 34.1344 74.9041 34.5826 72.6318 34.5836ZM18.7627 176.828L137.314 155.879C138.366 155.693 139.445 155.716 140.488 155.947C141.532 156.178 142.519 156.611 143.395 157.223C144.271 157.835 145.017 158.614 145.591 159.514C146.166 160.414 146.557 161.419 146.743 162.47V162.485C147.118 164.609 146.633 166.795 145.396 168.562C144.158 170.329 142.269 171.532 140.143 171.908L21.593 192.857C20.5407 193.043 19.462 193.02 18.4186 192.789C17.3752 192.558 16.3874 192.125 15.5118 191.513C14.6362 190.901 13.8899 190.122 13.3154 189.222C12.741 188.322 12.3497 187.317 12.1639 186.266V186.251C11.7889 184.127 12.2733 181.941 13.5107 180.174C14.7481 178.407 16.6372 177.204 18.7627 176.828Z" fill="black"/>
                                                                </svg>


                                                            </div>
                                                            <div v-if="index === 4" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 88 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M23.8836 43.6196H60.0423C60.0423 43.6196 59.0891 31.7906 70.1071 31.7906C81.125 31.7906 79.7991 43.6196 79.7991 43.6196H85.3906C85.3906 43.6196 88 42.8116 88 40.6624V24.7671L85.0178 5.54487C85.0178 5.54487 84.0047 0 78.6808 0H3.00852C3.00852 0 0.0263668 0.503104 0.0263668 4.06624V39.1837C0.0263668 39.1837 -0.589076 43.6196 4.12683 43.6196C4.12683 42.2711 3.43535 31.7906 13.8188 31.7906C24.8569 31.7906 23.8836 43.6196 23.8836 43.6196ZM23.8836 4.06624H39.9127V19.9615H23.8836V4.06624ZM44.0132 4.06624H60.0423V19.9615H44.0132V4.06624ZM64.1427 4.06624H77.1897C77.1897 4.06624 80.3769 4.39893 80.9174 7.0235C81.4579 9.64807 83.8995 25.876 83.8995 25.876H69.7343L64.1427 19.9615M5.99068 4.06624H20.1559V19.9615H4.12683V5.91453C4.12683 5.42433 4.3232 4.95421 4.67274 4.60759C5.02228 4.26097 5.49636 4.06624 5.99068 4.06624ZM14.0052 34.9123C15.4101 34.9123 16.7834 35.3254 17.9515 36.0994C19.1196 36.8734 20.03 37.9735 20.5677 39.2606C21.1053 40.5477 21.2459 41.964 20.9719 43.3304C20.6978 44.6967 20.0213 45.9518 19.0279 46.9369C18.0345 47.922 16.7689 48.5929 15.391 48.8646C14.0131 49.1364 12.5849 48.9969 11.287 48.4638C9.98905 47.9307 8.8797 47.0279 8.0992 45.8695C7.3187 44.7112 6.9021 43.3493 6.9021 41.9562C6.9021 40.088 7.65047 38.2964 8.98256 36.9754C10.3147 35.6544 12.1214 34.9123 14.0052 34.9123ZM69.9975 34.9123C71.4023 34.9123 72.7756 35.3254 73.9437 36.0994C75.1119 36.8734 76.0223 37.9735 76.5599 39.2606C77.0975 40.5477 77.2382 41.964 76.9641 43.3304C76.69 44.6967 76.0135 45.9518 75.0201 46.9369C74.0267 47.922 72.7611 48.5929 71.3832 48.8646C70.0053 49.1364 68.5771 48.9969 67.2792 48.4638C65.9813 47.9307 64.8719 47.0279 64.0914 45.8695C63.3109 44.7112 62.8943 43.3493 62.8943 41.9562C62.8943 40.088 63.6427 38.2964 64.9748 36.9754C66.3069 35.6544 68.1136 34.9123 69.9975 34.9123Z" fill="black"/>
                                                                </svg>
                                                            </div>
                                                            <span class="line-clamp-1">{{ item.title }}</span>
                                                        </div>
                                                        
                                                    </div>
                                                    <div class="flex px-10 gap-4 items-center justify-center text-center">
                                                        <div v-for="(item, index) in value.inclusion.slice(5, 11)" :key="item" class="flex flex-col w-full h-50 text-center items-center rounded-lg line-clamp-3 overflow-hidden">
                                                            <div v-if="index === 0" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M21.57 12.6602C21.43 12.2602 21.05 12.0002 20.6 12.0002L13.41 12.0002C12.95 12.0002 12.58 12.2602 12.43 12.6602L11 16.7702L11 22.2802C11 22.6602 11.32 23.0002 11.7 23.0002L12.32 23.0002C12.7 23.0002 13 22.6202 13 22.2402V21.0002H21V22.2402C21 22.6202 21.31 23.0002 21.69 23.0002H22.3C22.68 23.0002 23 22.6602 23 22.2802V16.7702L21.57 12.6602ZM13.41 13.0002L20.6 13.0002L21.63 16.0002L12.38 16.0002L13.41 13.0002ZM13 19.0002C12.45 19.0002 12 18.5502 12 18.0002C12 17.4502 12.45 17.0002 13 17.0002C13.55 17.0002 14 17.4502 14 18.0002C14 18.5502 13.55 19.0002 13 19.0002ZM21 19.0002C20.45 19.0002 20 18.5502 20 18.0002C20 17.4502 20.45 17.0002 21 17.0002C21.55 17.0002 22 17.4502 22 18.0002C22 18.5502 21.55 19.0002 21 19.0002ZM6.66 14.5302L7 17.0002L5.95 18.0602L4.19 14.8802L1 13.1102L2.06 12.0302L4.56 12.4002L8.43 8.53021L1 4.62021L2.42 3.21021L11.61 5.33021L15.5 1.44021C16.06 0.855215 17.06 0.855215 17.62 1.44021C18.21 2.03021 18.21 3.00021 17.62 3.56021L13.73 7.45021L14.55 11.0002H13.41C12.54 11.0002 11.79 11.5002 11.5 12.3102L11.47 12.3702L10.56 10.6302L6.66 14.5302Z" fill="black"/>
                                                                </svg>
                                                            </div>
                                                            <div v-if="index === 1" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M13.001 3C13.001 1.9 13.901 1 15.001 1C16.101 1 17.001 1.9 17.001 3C17.001 4.1 16.101 5 15.001 5C13.901 5 13.001 4.1 13.001 3ZM7.25101 22.5C6.84101 22.5 6.50101 22.84 6.50101 23.25C6.50101 23.66 6.84101 24 7.25101 24C7.66101 24 8.00101 23.66 8.00101 23.25C8.00101 22.84 7.66101 22.5 7.25101 22.5ZM15.751 22.5C15.341 22.5 15.001 22.84 15.001 23.25C15.001 23.66 15.341 24 15.751 24C16.161 24 16.501 23.66 16.501 23.25C16.501 22.84 16.161 22.5 15.751 22.5ZM19.241 19C19.1258 18.9992 19.0122 19.026 18.9095 19.0782C18.8068 19.1304 18.7182 19.2065 18.651 19.3C18.101 20.03 17.231 20.5 16.251 20.5H16.001V14.5L11.681 11.83L13.481 8.94C14.0661 9.87629 14.8797 10.6484 15.8454 11.1837C16.811 11.719 17.8969 11.9999 19.001 12V10C17.151 10 15.561 8.88 14.871 7.28L14.351 6.07C14.161 5.64 13.611 5 12.701 5H7.00101L4.50101 9L6.20101 10.06L8.10101 7H10.451L8.05101 10.84C7.74101 11.34 7.66101 11.95 7.84101 12.51L9.18101 16.65L6.06101 20.41C5.36101 20.25 4.76101 19.84 4.35101 19.29C4.2796 19.1993 4.18845 19.126 4.08449 19.0757C3.98052 19.0255 3.86648 18.9996 3.75101 19C3.61157 18.9996 3.47479 19.0382 3.35608 19.1113C3.23737 19.1845 3.14143 19.2893 3.07907 19.414C3.01672 19.5388 2.99041 19.6784 3.00312 19.8173C3.01583 19.9561 3.06704 20.0887 3.15101 20.2C3.97101 21.3 5.28101 22 6.75101 22H16.251C17.721 22 19.031 21.3 19.851 20.2C19.951 20.06 20.001 19.9 20.001 19.75C20.001 19.36 19.681 19 19.241 19ZM14.001 20.5H8.60101L11.501 17L10.501 13.7L14.001 15.9V20.5Z" fill="black"/>
                                                                </svg>

                                                            </div>
                                                            <div v-if="index === 2" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 99 53" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M81.4942 53C77.9419 53.0007 74.4737 51.9209 71.5519 49.9044C68.6301 47.8879 66.3934 45.0306 65.1399 41.7132C63.8865 38.3957 63.6758 34.7758 64.5359 31.3359C65.3961 27.8959 67.2862 24.7993 69.9545 22.4587L65.1342 14.7697L51.5677 36.1005C51.4605 36.2676 51.333 36.4207 51.188 36.5564C50.9826 36.938 50.6774 37.257 50.3049 37.4793C49.9324 37.7016 49.5064 37.8191 49.0724 37.8191H34.7782C34.2998 41.4414 32.6929 44.8221 30.1847 47.4834C27.6765 50.1447 24.3939 51.9521 20.8006 52.6501C17.2073 53.3482 13.485 52.9016 10.1599 51.3735C6.8347 49.8453 4.07472 47.313 2.26994 44.1342C0.46516 40.9554 -0.293162 37.291 0.102133 33.6587C0.497428 30.0264 2.02635 26.6099 4.47285 23.892C6.91936 21.1741 10.1597 19.2922 13.7361 18.5123C17.3124 17.7323 21.0439 18.0938 24.4033 19.5456L29.9886 10.6C30.0997 10.4235 30.2336 10.2623 30.3868 10.1206L27.3901 5.20439C27.3109 5.07417 27.2442 4.93675 27.191 4.79397H24.2557C23.6187 4.79397 23.0079 4.54143 22.5575 4.09191C22.1071 3.64239 21.8541 3.03271 21.8541 2.39699C21.8541 1.76127 22.1071 1.15159 22.5575 0.702064C23.0079 0.252543 23.6187 3.7619e-06 24.2557 3.7619e-06H38.6654C39.3023 3.7619e-06 39.9132 0.252543 40.3636 0.702064C40.814 1.15159 41.067 1.76127 41.067 2.39699C41.067 3.03271 40.814 3.64239 40.3636 4.09191C39.9132 4.54143 39.3023 4.79397 38.6654 4.79397H32.7609L34.3844 7.45729H60.55L58.7429 4.57478C58.526 4.22958 58.4015 3.83464 58.3811 3.42769C58.2056 3.06262 58.1258 2.65908 58.1492 2.25485C58.1726 1.85062 58.2983 1.45892 58.5147 1.11642C58.7311 0.77393 59.0311 0.491849 59.3865 0.296591C59.7419 0.101333 60.1411 -0.000714153 60.5468 3.7619e-06H67.4848C68.1218 3.7619e-06 68.7326 0.252543 69.183 0.702064C69.6334 1.15159 69.8864 1.76127 69.8864 2.39699C69.8864 3.03271 69.6334 3.64239 69.183 4.09191C68.7326 4.54143 68.1218 4.79397 67.4848 4.79397H64.5463L73.9606 19.8111C76.3278 18.6837 78.9189 18.1025 81.5417 18.1106C84.1646 18.1187 86.752 18.7159 89.1122 19.8578C91.4724 20.9998 93.5448 22.6572 95.1758 24.7074C96.8068 26.7575 97.9546 29.1477 98.5342 31.7008C99.1137 34.2539 99.1101 36.9045 98.5236 39.456C97.9371 42.0075 96.7828 44.3946 95.1462 46.4403C93.5096 48.486 91.4327 50.1378 89.0694 51.2734C86.7061 52.4089 84.1171 52.999 81.4942 53ZM17.4511 22.9951C15.0591 22.9947 12.7165 23.6748 10.6979 24.9556C8.67927 26.2364 7.06818 28.0649 6.05341 30.2269C5.03865 32.3888 4.66224 34.7946 4.9683 37.1623C5.27435 39.5301 6.25019 41.7618 7.78148 43.5959C9.31276 45.43 11.3361 46.7905 13.6143 47.518C15.8925 48.2456 18.3313 48.31 20.6449 47.7038C22.9585 47.0975 25.0511 45.8458 26.6775 44.0951C28.3038 42.3444 29.3966 40.1674 29.8277 37.8191H17.5845C17.1636 37.8195 16.7499 37.7092 16.3852 37.4995C16.0204 37.2898 15.7173 36.988 15.5064 36.6244C15.2955 36.2608 15.1842 35.8482 15.1836 35.428C15.183 35.0079 15.2932 34.595 15.5031 34.2308C15.544 33.8823 15.6615 33.5471 15.8471 33.2491L21.774 23.7568C20.389 23.2516 18.9257 22.9937 17.4511 22.9951ZM21.6462 33.0251H29.7794C29.2402 30.405 27.8761 28.0254 25.8861 26.2337L21.6462 33.0251ZM28.5023 22.0451C31.8849 24.7977 34.1119 28.7151 34.7444 33.0251H44.3458L33.1331 14.6288L28.5023 22.0451ZM37.3064 12.2513L48.924 31.3123L61.0469 12.2513H37.3064ZM81.4942 22.9951C79.8058 22.993 78.1343 23.3312 76.58 23.9893L82.9264 34.1126C83.2643 34.6515 83.3738 35.3023 83.2309 35.9218C83.088 36.5413 82.7044 37.0788 82.1644 37.416C81.6245 37.7532 80.9724 37.8625 80.3517 37.7199C79.731 37.5773 79.1925 37.1944 78.8546 36.6555L72.5965 26.6731C70.5376 28.7277 69.2561 31.4313 68.9705 34.3232C68.6849 37.2151 69.4129 40.1164 71.0303 42.5327C72.6477 44.949 75.0545 46.7308 77.8406 47.5745C80.6268 48.4181 83.6198 48.2715 86.3097 47.1596C88.9997 46.0476 91.2201 44.0392 92.5927 41.4764C93.9652 38.9137 94.405 35.9552 93.837 33.1051C93.2691 30.255 91.7285 27.6897 89.4779 25.8462C87.2272 24.0026 84.4058 22.9951 81.4942 22.9951Z" fill="black"/>
                                                                </svg>
                                                            </div>
                                                            <div v-if="index === 3" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 77 62" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M76.9717 57.7864V62H0V57.7864V0H4.51006V11.7379H13.8309V0H18.3409V11.7379H27.0604C27.0604 11.7379 42.5527 12.236 50.212 27.6893C57.8713 43.1427 59.1504 57.4854 76.6711 57.4854H76.9717V57.5836C76.9888 57.6146 76.9977 57.6495 76.9977 57.685C76.9977 57.7204 76.9888 57.7553 76.9717 57.7864ZM13.8309 16.2524H4.51006V20.466H13.8309V16.2524ZM13.8309 24.9806H4.51006V29.4951H13.8309V24.9806ZM13.8309 34.0097H4.51006V38.8252H13.8309V34.0097ZM13.8309 43.3398H4.51006V48.1553H13.8309V43.3398ZM13.8309 52.6699H4.51006V57.4854H13.8309V52.6699ZM41.4926 41.835C36.2263 28.9149 32.1745 24.6796 22.851 24.6796H18.3409V57.4854H49.31C49.31 57.4854 46.9822 55.3031 41.4926 41.835Z" fill="black"/>
                                                                </svg>
                                                            </div>
                                                            <div v-if="index === 4" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 61 61" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M55.9122 47.3868C55.3475 45.2317 53.5332 39.484 49.2096 34.4021C45.7183 30.2983 43.6815 26.3065 42.6583 23.0507C48.9882 24.0921 55.1429 26.0096 60.9459 28.7483C60.9785 29.328 61 29.9109 61 30.4988C61.0078 36.5082 59.2373 42.385 55.9122 47.3868ZM51.494 8.34698C55.6741 12.3148 58.6463 17.388 60.0659 22.9787C57.8606 22.0497 51.2733 19.5475 41.8207 18.3139C41.8195 15.0468 43.7046 10.9979 51.494 8.34698ZM37.5352 17.8657C35.8549 17.7337 34.104 17.6468 32.2871 17.6177V0C37.5877 0.30273 42.7161 1.99422 47.1594 4.90531C43.9326 6.16631 37.5943 9.5958 37.5352 17.8657ZM16.5605 34.7952C16.5605 34.7952 20.9926 29.2459 22.6322 22.5743C24.5015 22.3669 26.4511 22.2163 28.4746 22.1482V60.983C20.8653 60.4828 13.7213 57.1369 8.45896 51.6085C8.47921 44.5118 16.5605 34.7952 16.5605 34.7952ZM13.791 4.94016C18.1776 2.05337 23.2371 0.35642 28.4746 0.0152759V17.6435C26.7735 17.6933 25.0221 17.8 23.2298 17.9652C23.2519 9.74904 17.0893 6.26489 13.791 4.94016ZM18.9433 18.3256C18.9433 18.3734 18.9407 18.4225 18.9398 18.4708C12.7723 19.365 6.72047 20.9301 0.891622 23.1383C2.29117 17.4977 5.26982 12.3748 9.47714 8.37228C17.1469 11.0389 18.971 15.0795 18.9433 18.3256ZM11.5566 34.3178C7.34571 39.2616 5.51595 44.8371 4.90237 47.1116C1.6944 42.1675 -0.00889937 36.3955 -2.6546e-05 30.4988C-2.6546e-05 29.8684 0.0257077 29.2445 0.0631178 28.6234C1.74729 27.8257 8.43346 24.8636 18.0312 23.2204C16.9859 26.4268 14.9621 30.3195 11.5566 34.3178ZM44.2038 34.8802C44.2038 34.8802 52.3852 44.728 52.3089 51.8455C47.0102 57.2939 39.8678 60.5587 32.2871 60.9976V22.116C34.1712 22.149 36.1089 22.2607 38.0861 22.4547C39.6876 29.2192 44.2038 34.8802 44.2038 34.8802Z" fill="black"/>
                                                                </svg>
                                                            </div>
                                                            {{ item.title }}
                                                        </div>
                                                    </div>
                                                    <div class="flex items-center -mt-3 justify-between mx-10">
                                                        <div class="flex gap-10 items-end">
                                                            <div class="flex flex-col gap-1 justify-center">
                                                                <div class="flex gap-1 text-3xl font-bold items-center">
                                                                    <span>₱ {{ value.amount_per_pax }}</span>
                                                                    <span class="text-lg font-normal text-gray-600 ">/per person</span>
                                                                </div>
                                                                <div class="flex gap-3 text-lg text-gray-600 items-end">
                                                                    <div class="flex rounded-full">
                                                                    <button
                                                                        @click="selected = '3'"
                                                                        class="px-3  rounded-l-full transition"
                                                                        :class="selected === '3' 
                                                                            ? 'bg-[#1E88E5] text-white' 
                                                                            : 'bg-white hover:bg-sky-200 text-[#1E88E5]'"
                                                                        >
                                                                        3 days
                                                                    </button>
                                                                    <!-- 1 Night -->
                                                                    <button
                                                                        @click="selected = '1'"
                                                                        class="px-3 rounded-r-full transition"
                                                                        :class="selected === '1' 
                                                                            ? 'bg-[#1E88E5] text-white' 
                                                                            : 'bg-white hover:bg-sky-200 text-[#1E88E5]'"
                                                                        >
                                                                        1 night
                                                                    </button>
                                                                </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        
                                                        <button @click="bookNow(value.id)" class="cursor-pointer">
                                                            <div class="text-2xl bg-[#1E88E5] hover:bg-[#1871be] text-white font-semibold px-6 py-3 rounded-full">Book Now</div>
                                                        </button>
                                                    </div>
                                                </div>
                                                <Swiper
                                                    :modules="[Autoplay]"
                                                    :slides-per-view="1"
                                                    :loop="true"
                                                    :pagination="{ clickable: true }"
                                                    :autoplay="{ delay: 3000, disableOnInteraction: false }"
                                                    :speed="500"
                                                    
                                                    class="w-2/3 h-full overflow-hidden"
                                                >
                                                    <SwiperSlide v-for="(image, imgIndex) in value.images.slice(1,4)" :key="`villa-${value.id}-img-${imgIndex}`">
                                                        <img
                                                            :src="image.url"
                                                            :alt="`Image ${imgIndex + 1} of ${value.title}`"
                                                            class="w-full h-150 object-cover rounded-r-3xl"
                                                            loading="lazy"
                                                        />
                                                    </SwiperSlide>
                                                </Swiper>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div v-else-if="item.label === 'CABANA'">
                                    <div v-for="value in getAllPackages()" :key="value.id">
                                        <div v-if="value.room_type === 'Cabana' && value.slug === 'WAKECATION GETAWAY' &&
                                            value.number_of_days === selectedDays" class="flex flex-col items-center justify-center gap-6">
                                            <div class="flex w-full h-full justify-center gap-6">
                                                <div class="w-2/3 h-full flex flex-col">
                                                    <div class="flex flex-col h-full rounded-full gap-2 items-center justify-center overflow-hidden w-full py-2  mt-10">
                                                        <div class="text-5xl italic font-serif font-semibold items-center text-center">
                                                            {{ value.room_type }}
                                                        </div>
                                                        <div class="font-semibold italic tracking-wider text-xl text-center">
                                                            {{ value.title }}
                                                        </div>
                                                    </div>
                                                    <!-- <div class=" h-full rounded-lg text-ce overflow-hidden my-5 mx-10">
                                                        Inclusions
                                                    </div> -->
                                                    <div class="flex px-10 mt-5 gap-4 items-center justify-center text-center">
                                                        <div v-for="(item, index) in value.inclusion.slice(0, 5)" :key="item" class="flex flex-col w-full h-40 text-center items-center rounded-lg line-clamp-3 overflow-hidden">
                                                            <div v-if="index === 0" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 178 138" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <g clip-path="url(#clip0_663_290)">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M177.854 123.27H166.981V99.236C166.981 99.236 166.784 95.3596 159.991 95.3596H15.5331C15.5331 95.3596 11.6498 95.7906 11.6498 100.787V123.27H0V95.3596C0 95.3596 8.58048 70.2358 15.5331 62.0225C16.4581 60.9301 30.0317 48.0674 90.092 48.0674C150.152 48.0674 163.874 62.7978 163.874 62.7978C163.874 62.7978 173.721 79.6213 177.854 92.2584C178.2 93.3175 177.854 123.27 177.854 123.27ZM149.894 40.3146C149.817 37.8337 149.894 27.9101 149.894 27.9101C149.894 27.9101 151.549 18.6067 123.488 18.6067C92.0802 18.6067 93.9753 27.1348 93.9753 27.1348V33.3371H84.6554V27.1348C84.6554 27.1348 83.4306 18.6067 55.1425 18.6067C26.8544 18.6067 28.7362 27.1348 28.7362 27.1348V40.3146L16.3098 46.5169V8.52809C16.3098 8.52809 15.9253 0 24.0763 0H155.331C155.331 0 162.321 1.50482 162.321 7.75281V46.5169C158.674 43.5816 154.435 41.466 149.894 40.3146ZM34.9495 108.539H143.681C144.711 108.539 145.699 108.948 146.427 109.675C147.155 110.402 147.564 111.388 147.564 112.416V132.99C147.564 134.018 147.155 135.004 146.427 135.731C145.699 136.458 144.711 136.867 143.681 136.867H136.691C135.661 136.867 134.674 136.458 133.945 135.731C133.217 135.004 132.808 134.018 132.808 132.99V123.27H45.8226V134.124C45.8226 135.152 45.4135 136.138 44.6853 136.865C43.957 137.592 42.9693 138 41.9394 138H34.9495C33.9196 138 32.9318 137.592 32.2036 136.865C31.4753 136.138 31.0662 135.152 31.0662 134.124V112.416C31.0662 111.388 31.4753 110.402 32.2036 109.675C32.9318 108.948 33.9196 108.539 34.9495 108.539Z" fill="black"/>
                                                                </g>
                                                                <defs>
                                                                <clipPath id="clip0_663_290">
                                                                <rect width="178" height="138" fill="white"/>
                                                                </clipPath>
                                                                </defs>
                                                                </svg>

                                                            </div>
                                                            <div v-if="index === 1" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 241 321" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M204.387 119.12C203.587 119.45 220.687 292.16 220.687 292.16C220.687 292.16 218.466 321 191.847 321C165.228 321 160.499 298.08 160.499 289.65C160.499 281.22 179.308 119.12 179.308 119.12C179.308 119.12 140.436 109.99 140.436 71.48V7.53003C140.436 7.53003 141.845 0 151.722 0C161.599 0 160.499 10.03 160.499 10.03V61.4399C160.499 61.4399 159.844 70.22 170.53 70.22C179.353 70.22 180.562 62.7 180.562 62.7V7.53003C180.562 7.53003 181.52 0 190.593 0C199.106 0 200.624 8.78003 200.624 8.78003V62.7C200.624 62.7 201.705 70.22 210.655 70.22C219.605 70.22 220.687 62.7 220.687 62.7V8.78003C220.687 8.78003 221.941 0 230.718 0C239.495 0 240.749 10.03 240.749 10.03V73.98C240.749 73.98 241.4 104.09 204.387 119.12ZM63.949 117.87L80.249 290.91C80.249 290.91 80.202 321 50.155 321C20.108 321 20.061 290.91 20.061 290.91L38.87 117.87C38.87 117.87 0 107.49 0 61.4399C0 15.3899 32.9 0 50.156 0C67.412 0 100.312 14.5199 100.312 61.4399C100.312 108.36 63.949 117.87 63.949 117.87Z" fill="black"/>
                                                                </svg>

                                                            </div>
                                                            <div v-if="index === 2" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M12.6445 25L27.6445 25L28.0291 22.5L13.0291 22.5L12.6445 25Z" fill="black"/>
                                                                <path d="M36.4932 1.25L35.2102 10H32.9036L34.3345 1.25L31.8013 1.25L29.0418 18.125L12.1727 18.125C11.3 18.1258 10.4549 18.4305 9.78266 18.9868C9.11038 19.5431 8.65291 20.3163 8.4889 21.1734L7.75812 25.0098C6.49653 25.0772 5.27792 25.4909 4.23608 26.2056C3.19424 26.9202 2.36947 27.9082 1.85233 29.0609C1.33519 30.2136 1.14569 31.4865 1.30462 32.7398C1.46355 33.9932 1.96477 35.1785 2.75325 36.1656C3.54173 37.1528 4.58698 37.9036 5.77422 38.3356C6.96145 38.7676 8.24477 38.8641 9.48326 38.6145C10.7218 38.3649 11.8675 37.7788 12.7947 36.9207C13.722 36.0625 14.3948 34.9655 14.7394 33.75L24.5345 33.75C27.2459 33.75 29.8662 32.7707 31.913 30.9923C33.9599 29.2139 35.2955 26.7561 35.6742 24.0712L39.0199 1.25L36.4932 1.25ZM8.1243 36.25C7.259 36.25 6.41314 35.9934 5.69368 35.5127C4.97421 35.0319 4.41346 34.3487 4.08232 33.5492C3.75119 32.7498 3.66455 31.8701 3.83336 31.0215C4.00217 30.1728 4.41885 29.3933 5.0307 28.7814C5.64256 28.1696 6.42211 27.7529 7.27078 27.5841C8.11944 27.4153 8.99911 27.5019 9.79854 27.833C10.598 28.1642 11.2812 28.7249 11.762 29.4444C12.2427 30.1638 12.4993 31.0097 12.4993 31.875C12.498 33.0349 12.0366 34.147 11.2164 34.9672C10.3963 35.7873 9.28422 36.2487 8.1243 36.25ZM33.1995 23.7162C32.9722 25.3289 32.2965 26.8453 31.2493 28.0926C30.6174 28.8476 29.8644 29.4922 29.0209 30C27.6671 30.8172 26.1158 31.2494 24.5345 31.25H14.9706C14.9128 30.6072 14.764 29.9759 14.5287 29.375H26.9705L27.3551 26.875H12.8378C12.701 26.746 12.5591 26.6227 12.412 26.5051C11.765 25.9869 11.0297 25.5902 10.2414 25.334L10.9002 21.875L10.9448 21.6411C10.9995 21.3554 11.152 21.0977 11.376 20.9123C11.6001 20.7268 11.8818 20.6252 12.1727 20.625L31.1662 20.625L32.4948 12.5H34.8438L33.1995 23.7162Z" fill="black"/>
                                                                </svg>

                                                            </div>
                                                            <div v-if="index === 3" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 208 193" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M206.477 44.5757L160.177 53.7432C160.133 53.8348 160.082 53.9231 160.025 54.0073L141.159 80.1836C141.189 81.498 140.744 82.7791 139.906 83.7927C139.068 84.8063 137.893 85.4848 136.595 85.7039C135.159 85.9429 133.686 85.6024 132.501 84.7574C131.316 83.9123 130.515 82.6317 130.275 81.1971L127.462 64.3543C126.543 64.5626 125.594 64.6089 124.659 64.4911L78.7495 58.6283L74.1927 88.3602C74.5403 88.6014 74.8687 88.869 75.175 89.1608L98.5761 111.803C98.8199 112.042 99.0484 112.296 99.2602 112.564C100.719 113.193 101.961 114.235 102.834 115.561C103.707 116.888 104.172 118.44 104.171 120.028V146.494C104.171 148.65 103.314 150.718 101.788 152.243C100.261 153.768 98.1914 154.624 96.0329 154.624C93.8745 154.624 91.8044 153.768 90.2781 152.243C88.7518 150.718 87.8944 148.65 87.8944 146.494V124.056C87.6728 123.882 87.4604 123.696 87.2579 123.5L70.5706 107.357C69.7228 108.684 68.5072 109.737 67.0716 110.386C65.6361 111.036 64.0426 111.255 62.4849 111.016L61.9926 110.943L69.4639 125.651C70.2767 127.258 70.5332 129.088 70.1932 130.856C69.8532 132.623 68.936 134.228 67.5851 135.419C67.3705 135.876 67.1138 136.312 66.8182 136.722L51.2641 158.128C50.6365 158.992 49.8447 159.724 48.9338 160.282C48.023 160.839 47.011 161.213 45.9557 161.38C44.9004 161.547 43.8225 161.504 42.7836 161.255C41.7447 161.005 40.7653 160.554 39.9012 159.926H39.8968C38.1509 158.657 36.9806 156.747 36.6429 154.617C36.3051 152.487 36.8277 150.31 38.0957 148.564L52.6609 128.518L42.9681 109.43C42.072 107.666 41.8529 105.636 42.3521 103.722C41.8605 102.42 41.7135 101.014 41.925 99.6387L47.0524 66.1925L13.6427 96.8705C12.8562 97.5929 11.9348 98.1533 10.9313 98.5198C9.92778 98.8862 8.86181 99.0514 7.79433 99.0061C6.72686 98.9606 5.6788 98.7055 4.71009 98.2552C3.74138 97.8049 2.87102 97.1683 2.14875 96.3817L2.14289 96.3751C0.683576 94.7854 -0.0844905 92.682 0.00738836 90.527C0.0992672 88.372 1.04358 86.3415 2.63292 84.8815L46.8443 44.2823C48.2911 42.9523 50.1731 42.194 52.1387 42.1492C53.042 41.1692 54.1728 40.4262 55.4314 39.9857C56.6899 39.5452 58.0377 39.4207 59.3557 39.6232L66.2534 40.6806C66.5652 40.6834 66.8765 40.7039 67.1859 40.7421L124.744 48.0933L122.188 32.8091C121.948 31.3737 122.289 29.9019 123.135 28.7174C123.982 27.5328 125.264 26.7326 126.701 26.4926C128.137 26.2537 129.61 26.5941 130.795 27.4392C131.98 28.2843 132.781 29.5649 133.021 30.9995L133.32 32.7843L160.936 48.8302C161.24 49.0081 161.492 49.2618 161.668 49.5663L205.737 40.8401C206.232 40.7424 206.746 40.8451 207.165 41.1255C207.585 41.406 207.876 41.8413 207.974 42.3358C208.023 42.5811 208.023 42.8337 207.975 43.0791C207.926 43.3245 207.83 43.558 207.69 43.766C207.551 43.9741 207.373 44.1527 207.164 44.2916C206.956 44.4306 206.723 44.5271 206.477 44.5757ZM134.221 38.1692L140.27 74.3823L155.574 53.1482C155.515 53.0185 155.471 52.8825 155.442 52.7428C155.376 52.4029 155.404 52.0514 155.523 51.7263C155.643 51.4013 155.849 51.1151 156.12 50.8988L134.221 38.1692ZM72.6318 34.5836C69.2073 34.5868 65.8587 33.5752 63.0098 31.6769C60.1609 29.7785 57.9395 27.0786 56.6268 23.9188C55.3141 20.7589 54.9689 17.2811 55.6351 13.9253C56.3012 10.5695 57.9487 7.48645 60.3691 5.06619C62.7895 2.64594 65.874 0.997218 69.2325 0.328609C72.591 -0.34 76.0726 0.0015426 79.2367 1.31003C82.4009 2.61852 85.1055 4.83516 87.0084 7.67953C88.9113 10.5239 89.927 13.8682 89.927 17.2894C89.9281 19.5594 89.4816 21.8075 88.613 23.9051C87.7444 26.0028 86.4707 27.909 84.8647 29.5149C83.2587 31.1209 81.3518 32.395 79.2529 33.2647C77.154 34.1344 74.9041 34.5826 72.6318 34.5836ZM18.7627 176.828L137.314 155.879C138.366 155.693 139.445 155.716 140.488 155.947C141.532 156.178 142.519 156.611 143.395 157.223C144.271 157.835 145.017 158.614 145.591 159.514C146.166 160.414 146.557 161.419 146.743 162.47V162.485C147.118 164.609 146.633 166.795 145.396 168.562C144.158 170.329 142.269 171.532 140.143 171.908L21.593 192.857C20.5407 193.043 19.462 193.02 18.4186 192.789C17.3752 192.558 16.3874 192.125 15.5118 191.513C14.6362 190.901 13.8899 190.122 13.3154 189.222C12.741 188.322 12.3497 187.317 12.1639 186.266V186.251C11.7889 184.127 12.2733 181.941 13.5107 180.174C14.7481 178.407 16.6372 177.204 18.7627 176.828Z" fill="black"/>
                                                                </svg>


                                                            </div>
                                                            <div v-if="index === 4" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 88 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M23.8836 43.6196H60.0423C60.0423 43.6196 59.0891 31.7906 70.1071 31.7906C81.125 31.7906 79.7991 43.6196 79.7991 43.6196H85.3906C85.3906 43.6196 88 42.8116 88 40.6624V24.7671L85.0178 5.54487C85.0178 5.54487 84.0047 0 78.6808 0H3.00852C3.00852 0 0.0263668 0.503104 0.0263668 4.06624V39.1837C0.0263668 39.1837 -0.589076 43.6196 4.12683 43.6196C4.12683 42.2711 3.43535 31.7906 13.8188 31.7906C24.8569 31.7906 23.8836 43.6196 23.8836 43.6196ZM23.8836 4.06624H39.9127V19.9615H23.8836V4.06624ZM44.0132 4.06624H60.0423V19.9615H44.0132V4.06624ZM64.1427 4.06624H77.1897C77.1897 4.06624 80.3769 4.39893 80.9174 7.0235C81.4579 9.64807 83.8995 25.876 83.8995 25.876H69.7343L64.1427 19.9615M5.99068 4.06624H20.1559V19.9615H4.12683V5.91453C4.12683 5.42433 4.3232 4.95421 4.67274 4.60759C5.02228 4.26097 5.49636 4.06624 5.99068 4.06624ZM14.0052 34.9123C15.4101 34.9123 16.7834 35.3254 17.9515 36.0994C19.1196 36.8734 20.03 37.9735 20.5677 39.2606C21.1053 40.5477 21.2459 41.964 20.9719 43.3304C20.6978 44.6967 20.0213 45.9518 19.0279 46.9369C18.0345 47.922 16.7689 48.5929 15.391 48.8646C14.0131 49.1364 12.5849 48.9969 11.287 48.4638C9.98905 47.9307 8.8797 47.0279 8.0992 45.8695C7.3187 44.7112 6.9021 43.3493 6.9021 41.9562C6.9021 40.088 7.65047 38.2964 8.98256 36.9754C10.3147 35.6544 12.1214 34.9123 14.0052 34.9123ZM69.9975 34.9123C71.4023 34.9123 72.7756 35.3254 73.9437 36.0994C75.1119 36.8734 76.0223 37.9735 76.5599 39.2606C77.0975 40.5477 77.2382 41.964 76.9641 43.3304C76.69 44.6967 76.0135 45.9518 75.0201 46.9369C74.0267 47.922 72.7611 48.5929 71.3832 48.8646C70.0053 49.1364 68.5771 48.9969 67.2792 48.4638C65.9813 47.9307 64.8719 47.0279 64.0914 45.8695C63.3109 44.7112 62.8943 43.3493 62.8943 41.9562C62.8943 40.088 63.6427 38.2964 64.9748 36.9754C66.3069 35.6544 68.1136 34.9123 69.9975 34.9123Z" fill="black"/>
                                                                </svg>
                                                            </div>
                                                            <span class="line-clamp-1">{{ item.title }}</span>
                                                        </div>
                                                        
                                                    </div>
                                                    <div class="flex px-10 gap-4 items-center justify-center text-center">
                                                        <div v-for="(item, index) in value.inclusion.slice(5, 11)" :key="item" class="flex flex-col w-full h-50 text-center items-center rounded-lg line-clamp-3 overflow-hidden">
                                                            <div v-if="index === 0" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M21.57 12.6602C21.43 12.2602 21.05 12.0002 20.6 12.0002L13.41 12.0002C12.95 12.0002 12.58 12.2602 12.43 12.6602L11 16.7702L11 22.2802C11 22.6602 11.32 23.0002 11.7 23.0002L12.32 23.0002C12.7 23.0002 13 22.6202 13 22.2402V21.0002H21V22.2402C21 22.6202 21.31 23.0002 21.69 23.0002H22.3C22.68 23.0002 23 22.6602 23 22.2802V16.7702L21.57 12.6602ZM13.41 13.0002L20.6 13.0002L21.63 16.0002L12.38 16.0002L13.41 13.0002ZM13 19.0002C12.45 19.0002 12 18.5502 12 18.0002C12 17.4502 12.45 17.0002 13 17.0002C13.55 17.0002 14 17.4502 14 18.0002C14 18.5502 13.55 19.0002 13 19.0002ZM21 19.0002C20.45 19.0002 20 18.5502 20 18.0002C20 17.4502 20.45 17.0002 21 17.0002C21.55 17.0002 22 17.4502 22 18.0002C22 18.5502 21.55 19.0002 21 19.0002ZM6.66 14.5302L7 17.0002L5.95 18.0602L4.19 14.8802L1 13.1102L2.06 12.0302L4.56 12.4002L8.43 8.53021L1 4.62021L2.42 3.21021L11.61 5.33021L15.5 1.44021C16.06 0.855215 17.06 0.855215 17.62 1.44021C18.21 2.03021 18.21 3.00021 17.62 3.56021L13.73 7.45021L14.55 11.0002H13.41C12.54 11.0002 11.79 11.5002 11.5 12.3102L11.47 12.3702L10.56 10.6302L6.66 14.5302Z" fill="black"/>
                                                                </svg>
                                                            </div>
                                                            <div v-if="index === 1" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M13.001 3C13.001 1.9 13.901 1 15.001 1C16.101 1 17.001 1.9 17.001 3C17.001 4.1 16.101 5 15.001 5C13.901 5 13.001 4.1 13.001 3ZM7.25101 22.5C6.84101 22.5 6.50101 22.84 6.50101 23.25C6.50101 23.66 6.84101 24 7.25101 24C7.66101 24 8.00101 23.66 8.00101 23.25C8.00101 22.84 7.66101 22.5 7.25101 22.5ZM15.751 22.5C15.341 22.5 15.001 22.84 15.001 23.25C15.001 23.66 15.341 24 15.751 24C16.161 24 16.501 23.66 16.501 23.25C16.501 22.84 16.161 22.5 15.751 22.5ZM19.241 19C19.1258 18.9992 19.0122 19.026 18.9095 19.0782C18.8068 19.1304 18.7182 19.2065 18.651 19.3C18.101 20.03 17.231 20.5 16.251 20.5H16.001V14.5L11.681 11.83L13.481 8.94C14.0661 9.87629 14.8797 10.6484 15.8454 11.1837C16.811 11.719 17.8969 11.9999 19.001 12V10C17.151 10 15.561 8.88 14.871 7.28L14.351 6.07C14.161 5.64 13.611 5 12.701 5H7.00101L4.50101 9L6.20101 10.06L8.10101 7H10.451L8.05101 10.84C7.74101 11.34 7.66101 11.95 7.84101 12.51L9.18101 16.65L6.06101 20.41C5.36101 20.25 4.76101 19.84 4.35101 19.29C4.2796 19.1993 4.18845 19.126 4.08449 19.0757C3.98052 19.0255 3.86648 18.9996 3.75101 19C3.61157 18.9996 3.47479 19.0382 3.35608 19.1113C3.23737 19.1845 3.14143 19.2893 3.07907 19.414C3.01672 19.5388 2.99041 19.6784 3.00312 19.8173C3.01583 19.9561 3.06704 20.0887 3.15101 20.2C3.97101 21.3 5.28101 22 6.75101 22H16.251C17.721 22 19.031 21.3 19.851 20.2C19.951 20.06 20.001 19.9 20.001 19.75C20.001 19.36 19.681 19 19.241 19ZM14.001 20.5H8.60101L11.501 17L10.501 13.7L14.001 15.9V20.5Z" fill="black"/>
                                                                </svg>

                                                            </div>
                                                            <div v-if="index === 2" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 99 53" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M81.4942 53C77.9419 53.0007 74.4737 51.9209 71.5519 49.9044C68.6301 47.8879 66.3934 45.0306 65.1399 41.7132C63.8865 38.3957 63.6758 34.7758 64.5359 31.3359C65.3961 27.8959 67.2862 24.7993 69.9545 22.4587L65.1342 14.7697L51.5677 36.1005C51.4605 36.2676 51.333 36.4207 51.188 36.5564C50.9826 36.938 50.6774 37.257 50.3049 37.4793C49.9324 37.7016 49.5064 37.8191 49.0724 37.8191H34.7782C34.2998 41.4414 32.6929 44.8221 30.1847 47.4834C27.6765 50.1447 24.3939 51.9521 20.8006 52.6501C17.2073 53.3482 13.485 52.9016 10.1599 51.3735C6.8347 49.8453 4.07472 47.313 2.26994 44.1342C0.46516 40.9554 -0.293162 37.291 0.102133 33.6587C0.497428 30.0264 2.02635 26.6099 4.47285 23.892C6.91936 21.1741 10.1597 19.2922 13.7361 18.5123C17.3124 17.7323 21.0439 18.0938 24.4033 19.5456L29.9886 10.6C30.0997 10.4235 30.2336 10.2623 30.3868 10.1206L27.3901 5.20439C27.3109 5.07417 27.2442 4.93675 27.191 4.79397H24.2557C23.6187 4.79397 23.0079 4.54143 22.5575 4.09191C22.1071 3.64239 21.8541 3.03271 21.8541 2.39699C21.8541 1.76127 22.1071 1.15159 22.5575 0.702064C23.0079 0.252543 23.6187 3.7619e-06 24.2557 3.7619e-06H38.6654C39.3023 3.7619e-06 39.9132 0.252543 40.3636 0.702064C40.814 1.15159 41.067 1.76127 41.067 2.39699C41.067 3.03271 40.814 3.64239 40.3636 4.09191C39.9132 4.54143 39.3023 4.79397 38.6654 4.79397H32.7609L34.3844 7.45729H60.55L58.7429 4.57478C58.526 4.22958 58.4015 3.83464 58.3811 3.42769C58.2056 3.06262 58.1258 2.65908 58.1492 2.25485C58.1726 1.85062 58.2983 1.45892 58.5147 1.11642C58.7311 0.77393 59.0311 0.491849 59.3865 0.296591C59.7419 0.101333 60.1411 -0.000714153 60.5468 3.7619e-06H67.4848C68.1218 3.7619e-06 68.7326 0.252543 69.183 0.702064C69.6334 1.15159 69.8864 1.76127 69.8864 2.39699C69.8864 3.03271 69.6334 3.64239 69.183 4.09191C68.7326 4.54143 68.1218 4.79397 67.4848 4.79397H64.5463L73.9606 19.8111C76.3278 18.6837 78.9189 18.1025 81.5417 18.1106C84.1646 18.1187 86.752 18.7159 89.1122 19.8578C91.4724 20.9998 93.5448 22.6572 95.1758 24.7074C96.8068 26.7575 97.9546 29.1477 98.5342 31.7008C99.1137 34.2539 99.1101 36.9045 98.5236 39.456C97.9371 42.0075 96.7828 44.3946 95.1462 46.4403C93.5096 48.486 91.4327 50.1378 89.0694 51.2734C86.7061 52.4089 84.1171 52.999 81.4942 53ZM17.4511 22.9951C15.0591 22.9947 12.7165 23.6748 10.6979 24.9556C8.67927 26.2364 7.06818 28.0649 6.05341 30.2269C5.03865 32.3888 4.66224 34.7946 4.9683 37.1623C5.27435 39.5301 6.25019 41.7618 7.78148 43.5959C9.31276 45.43 11.3361 46.7905 13.6143 47.518C15.8925 48.2456 18.3313 48.31 20.6449 47.7038C22.9585 47.0975 25.0511 45.8458 26.6775 44.0951C28.3038 42.3444 29.3966 40.1674 29.8277 37.8191H17.5845C17.1636 37.8195 16.7499 37.7092 16.3852 37.4995C16.0204 37.2898 15.7173 36.988 15.5064 36.6244C15.2955 36.2608 15.1842 35.8482 15.1836 35.428C15.183 35.0079 15.2932 34.595 15.5031 34.2308C15.544 33.8823 15.6615 33.5471 15.8471 33.2491L21.774 23.7568C20.389 23.2516 18.9257 22.9937 17.4511 22.9951ZM21.6462 33.0251H29.7794C29.2402 30.405 27.8761 28.0254 25.8861 26.2337L21.6462 33.0251ZM28.5023 22.0451C31.8849 24.7977 34.1119 28.7151 34.7444 33.0251H44.3458L33.1331 14.6288L28.5023 22.0451ZM37.3064 12.2513L48.924 31.3123L61.0469 12.2513H37.3064ZM81.4942 22.9951C79.8058 22.993 78.1343 23.3312 76.58 23.9893L82.9264 34.1126C83.2643 34.6515 83.3738 35.3023 83.2309 35.9218C83.088 36.5413 82.7044 37.0788 82.1644 37.416C81.6245 37.7532 80.9724 37.8625 80.3517 37.7199C79.731 37.5773 79.1925 37.1944 78.8546 36.6555L72.5965 26.6731C70.5376 28.7277 69.2561 31.4313 68.9705 34.3232C68.6849 37.2151 69.4129 40.1164 71.0303 42.5327C72.6477 44.949 75.0545 46.7308 77.8406 47.5745C80.6268 48.4181 83.6198 48.2715 86.3097 47.1596C88.9997 46.0476 91.2201 44.0392 92.5927 41.4764C93.9652 38.9137 94.405 35.9552 93.837 33.1051C93.2691 30.255 91.7285 27.6897 89.4779 25.8462C87.2272 24.0026 84.4058 22.9951 81.4942 22.9951Z" fill="black"/>
                                                                </svg>
                                                            </div>
                                                            <div v-if="index === 3" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 77 62" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M76.9717 57.7864V62H0V57.7864V0H4.51006V11.7379H13.8309V0H18.3409V11.7379H27.0604C27.0604 11.7379 42.5527 12.236 50.212 27.6893C57.8713 43.1427 59.1504 57.4854 76.6711 57.4854H76.9717V57.5836C76.9888 57.6146 76.9977 57.6495 76.9977 57.685C76.9977 57.7204 76.9888 57.7553 76.9717 57.7864ZM13.8309 16.2524H4.51006V20.466H13.8309V16.2524ZM13.8309 24.9806H4.51006V29.4951H13.8309V24.9806ZM13.8309 34.0097H4.51006V38.8252H13.8309V34.0097ZM13.8309 43.3398H4.51006V48.1553H13.8309V43.3398ZM13.8309 52.6699H4.51006V57.4854H13.8309V52.6699ZM41.4926 41.835C36.2263 28.9149 32.1745 24.6796 22.851 24.6796H18.3409V57.4854H49.31C49.31 57.4854 46.9822 55.3031 41.4926 41.835Z" fill="black"/>
                                                                </svg>
                                                            </div>
                                                            <div v-if="index === 4" class="flex items-center justify-center w-19 mb-2 p-4 rounded-full bg-white">
                                                                <svg width="40" height="40" viewBox="0 0 61 61" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M55.9122 47.3868C55.3475 45.2317 53.5332 39.484 49.2096 34.4021C45.7183 30.2983 43.6815 26.3065 42.6583 23.0507C48.9882 24.0921 55.1429 26.0096 60.9459 28.7483C60.9785 29.328 61 29.9109 61 30.4988C61.0078 36.5082 59.2373 42.385 55.9122 47.3868ZM51.494 8.34698C55.6741 12.3148 58.6463 17.388 60.0659 22.9787C57.8606 22.0497 51.2733 19.5475 41.8207 18.3139C41.8195 15.0468 43.7046 10.9979 51.494 8.34698ZM37.5352 17.8657C35.8549 17.7337 34.104 17.6468 32.2871 17.6177V0C37.5877 0.30273 42.7161 1.99422 47.1594 4.90531C43.9326 6.16631 37.5943 9.5958 37.5352 17.8657ZM16.5605 34.7952C16.5605 34.7952 20.9926 29.2459 22.6322 22.5743C24.5015 22.3669 26.4511 22.2163 28.4746 22.1482V60.983C20.8653 60.4828 13.7213 57.1369 8.45896 51.6085C8.47921 44.5118 16.5605 34.7952 16.5605 34.7952ZM13.791 4.94016C18.1776 2.05337 23.2371 0.35642 28.4746 0.0152759V17.6435C26.7735 17.6933 25.0221 17.8 23.2298 17.9652C23.2519 9.74904 17.0893 6.26489 13.791 4.94016ZM18.9433 18.3256C18.9433 18.3734 18.9407 18.4225 18.9398 18.4708C12.7723 19.365 6.72047 20.9301 0.891622 23.1383C2.29117 17.4977 5.26982 12.3748 9.47714 8.37228C17.1469 11.0389 18.971 15.0795 18.9433 18.3256ZM11.5566 34.3178C7.34571 39.2616 5.51595 44.8371 4.90237 47.1116C1.6944 42.1675 -0.00889937 36.3955 -2.6546e-05 30.4988C-2.6546e-05 29.8684 0.0257077 29.2445 0.0631178 28.6234C1.74729 27.8257 8.43346 24.8636 18.0312 23.2204C16.9859 26.4268 14.9621 30.3195 11.5566 34.3178ZM44.2038 34.8802C44.2038 34.8802 52.3852 44.728 52.3089 51.8455C47.0102 57.2939 39.8678 60.5587 32.2871 60.9976V22.116C34.1712 22.149 36.1089 22.2607 38.0861 22.4547C39.6876 29.2192 44.2038 34.8802 44.2038 34.8802Z" fill="black"/>
                                                                </svg>
                                                            </div>
                                                            {{ item.title }}
                                                        </div>
                                                    </div>
                                                    <div class="flex items-center -mt-3 justify-between mx-10">
                                                        <div class="flex gap-10 items-end">
                                                            <div class="flex flex-col gap-1 justify-center">
                                                                <div class="flex gap-1 text-3xl font-bold items-center">
                                                                    <span>₱ {{ value.amount_per_pax }}</span>
                                                                    <span class="text-lg font-normal text-gray-600 ">/per person</span>
                                                                </div>
                                                                <div class="flex gap-3 text-lg text-gray-600 items-end">
                                                                    <div class="flex rounded-full">
                                                                    <button
                                                                        @click="selected = '3'"
                                                                        class="px-3  rounded-l-full transition"
                                                                        :class="selected === '3' 
                                                                            ? 'bg-[#1E88E5] text-white' 
                                                                            : 'bg-white hover:bg-sky-200 text-[#1E88E5]'"
                                                                        >
                                                                        3 days
                                                                    </button>
                                                                    <!-- 1 Night -->
                                                                    <button
                                                                        @click="selected = '1'"
                                                                        class="px-3 rounded-r-full transition"
                                                                        :class="selected === '1' 
                                                                            ? 'bg-[#1E88E5] text-white' 
                                                                            : 'bg-white hover:bg-sky-200 text-[#1E88E5]'"
                                                                        >
                                                                        1 night
                                                                    </button>
                                                                </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        
                                                        <button @click="bookNow(value.id)" class="cursor-pointer">
                                                            <div class="text-2xl bg-[#1E88E5] hover:bg-[#1871be] text-white font-semibold px-6 py-3 rounded-full">Book Now</div>
                                                        </button>
                                                    </div>
                                                </div>
                                                <Swiper
                                                    :modules="[Autoplay]"
                                                    :slides-per-view="1"
                                                    :loop="true"
                                                    :pagination="{ clickable: true }"
                                                    :autoplay="{ delay: 3000, disableOnInteraction: false }"
                                                    :speed="500"
                                                    
                                                    class="w-2/3 h-full overflow-hidden"
                                                >
                                                    <SwiperSlide v-for="(image, imgIndex) in value.images.slice(1,4)" :key="`villa-${value.id}-img-${imgIndex}`">
                                                        <img
                                                            :src="image.url"
                                                            :alt="`Image ${imgIndex + 1} of ${value.title}`"
                                                            class="w-full h-150 object-cover rounded-r-3xl"
                                                            loading="lazy"
                                                        />
                                                    </SwiperSlide>
                                                </Swiper>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        </Swiper>
                </div>
            </div>

            <div class="h-screen"></div> <div class="h-screen"></div> 
        </div>
    </div>
    <!-- <section class="relative z-20 items-end justify-end">
        <AppFooter />                 
    </section> -->
</template>