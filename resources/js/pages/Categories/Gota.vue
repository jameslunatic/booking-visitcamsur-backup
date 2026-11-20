<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue';
import { router } from '@inertiajs/vue3';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Autoplay, Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { bindPageScroll, pageScrollTop } from '@/utils/pageScroll';
import { computed, onMounted, onUnmounted, ref } from 'vue';
// import { Swiper } from 'swiper/types';
const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

const isShrunk = ref(false);
const activeCard = ref(0); // 0 = none, 1 = Small, 2 = Medium

const handleScroll = () => {
    const y = pageScrollTop();
    isShrunk.value = y > 50;

    // Logic to switch cards based on scroll depth
    if (y > 50) {
        activeCard.value = 1;
    } else {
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
    } catch {}
}

const filteredAccommodations = computed(() => {
    return accomodation.value.filter((item) => {
        return item.room_type === 'Small Cabana' || item.room_type === 'Medium Cabana';
    });
});

function bookNow(id?: number) {
    if (!id) return;

    router.visit(`/packages/${id}/book?type=accommodation`);
}

onMounted(() => {
    fetchAccomodationPackages();
});

let unbindPageScroll = () => {};
onMounted(() => {
    unbindPageScroll = bindPageScroll(handleScroll);
});
onUnmounted(() => unbindPageScroll());
</script>

<template>
    <div class="relative min-h-[10vh] bg-slate-900">
        <AppHeader :user="user" overlay :on-light="false" />
        <div class="fixed inset-0 z-0">
            <img src="/images/Gota Assets/bg-4.jpg" class="h-full w-full object-cover" loading="eager" fetchpriority="high" decoding="async" />
            <div class="absolute inset-0 bg-black/40"></div>
        </div>

        <div class="relative z-10">
            <div class="sticky top-0 flex h-[calc(100dvh-88px)] flex-col items-center justify-center overflow-hidden">
                <img
                    src="/images/Gota Assets/GOTA-White.png"
                    class="z-50 -mt-30 transition-all duration-1000 ease-in-out"
                    loading="eager"
                    fetchpriority="high"
                    decoding="async"
                    :class="isShrunk ? '-mb-15 h-40 translate-y-[-35vh]' : 'h-1/2 translate-y-0'"
                />

                <div
                    class="absolute w-full max-w-[1500px] px-4 transition-all duration-1200"
                    :class="activeCard === 1 ? 'translate-y-10 opacity-100' : 'pointer-events-none translate-y-100 opacity-0'"
                >
                    <Swiper
                        :modules="[Autoplay, Navigation]"
                        :slides-per-view="1"
                        :loop="true"
                        :autoplay="{ delay: 10000000000, disableOnInteraction: false }"
                        :speed="500"
                        :navigation="true"
                        class="z-20 h-full w-full overflow-hidden rounded-lg"
                    >
                        <SwiperSlide v-for="(item, index) in filteredAccommodations" :key="`banner-${index}`">
                            <div class="mx-auto w-full py-10">
                                <div
                                    class="flex min-h-[500px] flex-col overflow-hidden rounded-[2rem] bg-white/95 shadow-2xl backdrop-blur-sm md:flex-row"
                                >
                                    <div class="flex flex-col justify-between p-8 md:w-1/2 md:p-12">
                                        <div>
                                            <p
                                                class="mb-6 inline-block w-full rounded-full text-center font-serif text-3xl font-bold tracking-wide text-blue-900 uppercase italic"
                                            >
                                                {{ item.title || $t('venues.gota.fallbackTitle') }}
                                            </p>

                                            <!-- <h2 class="text-6xl font-serif italic text-gray-800 mb-2">{{ item.name }}</h2> -->

                                            <div class="mb-8 grid grid-cols-1 gap-4">
                                                <div
                                                    v-for="inclusion in item.inclusion"
                                                    class="flex items-center justify-center gap-3 rounded-2xl bg-slate-300 py-3"
                                                >
                                                    <div v-if="inclusion.title.includes('Bed')">
                                                        <svg
                                                            width="24"
                                                            height="24"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            xmlns="http://www.w3.org/2000/svg"
                                                        >
                                                            <path
                                                                d="M7 14C8.66 14 10 12.66 10 11C10 9.34 8.66 8 7 8C5.34 8 4 9.34 4 11C4 12.66 5.34 14 7 14ZM7 10C7.55 10 8 10.45 8 11C8 11.55 7.55 12 7 12C6.45 12 6 11.55 6 11C6 10.45 6.45 10 7 10ZM19 7H11V15H3V5H1V20H3V17H21V20H23V11C23 8.79 21.21 7 19 7ZM21 15H13V9H19C20.1 9 21 9.9 21 11V15Z"
                                                                fill="black"
                                                            />
                                                        </svg>
                                                    </div>
                                                    <div v-if="inclusion.title.includes('Occupancy')">
                                                        <svg
                                                            width="24"
                                                            height="24"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            xmlns="http://www.w3.org/2000/svg"
                                                        >
                                                            <path
                                                                d="M2 20.5H22M12 6.5V3.5M12 3.5H9.5M12 3.5H14.5M19 5.5L18.5 6.5M21.5 8L20.5 8.5M5 5.5L5.5 6.5M3.5 8.5L2.5 8M3.052 14.775C3.519 14.479 3.993 14.05 4.062 13.502C4.30603 11.5689 5.24708 9.79127 6.70857 8.50268C8.17007 7.21408 10.0516 6.50308 12 6.50308C13.9484 6.50308 15.8299 7.21408 17.2914 8.50268C18.7529 9.79127 19.694 11.5689 19.938 13.502C20.007 14.05 20.481 14.479 20.948 14.775C21.361 15.037 21.661 15.467 21.747 15.98L22 17H2L2.253 15.98C2.29399 15.7341 2.38644 15.4997 2.5243 15.2921C2.66216 15.0844 2.84133 14.9082 3.052 14.775Z"
                                                                stroke="black"
                                                                stroke-width="1.5"
                                                                stroke-linecap="round"
                                                                stroke-linejoin="round"
                                                            />
                                                        </svg>
                                                    </div>
                                                    <div v-if="inclusion.title.includes('Airconditioned')">
                                                        <svg
                                                            width="24"
                                                            height="24"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            xmlns="http://www.w3.org/2000/svg"
                                                        >
                                                            <path
                                                                d="M11 17.85L8.425 20.375C8.24167 20.5583 8.01267 20.65 7.738 20.65C7.46333 20.65 7.234 20.55 7.05 20.35C6.85 20.1667 6.75 19.9377 6.75 19.663C6.75 19.3883 6.85 19.1507 7.05 18.95L11 15V13H9L5.025 16.975C4.84167 17.1583 4.61267 17.25 4.338 17.25C4.06333 17.25 3.82567 17.15 3.625 16.95C3.44167 16.7667 3.35 16.5377 3.35 16.263C3.35 15.9883 3.44167 15.759 3.625 15.575L6.15 13H2.975C2.69167 13 2.45833 12.904 2.275 12.712C2.09167 12.52 2 12.2827 2 12C2 11.7173 2.096 11.48 2.288 11.288C2.48 11.096 2.71733 11 3 11H6.15L3.625 8.45C3.44167 8.26667 3.35 8.03767 3.35 7.763C3.35 7.48834 3.45 7.25067 3.65 7.05C3.83333 6.86667 4.06267 6.775 4.338 6.775C4.61333 6.775 4.85067 6.86667 5.05 7.05L9 11H11V9L7.025 5.05C6.84167 4.86667 6.75 4.63767 6.75 4.363C6.75 4.08834 6.85 3.85067 7.05 3.65C7.23333 3.46667 7.46267 3.375 7.738 3.375C8.01333 3.375 8.24233 3.46667 8.425 3.65L11 6.15V3C11 2.71667 11.096 2.47934 11.288 2.288C11.48 2.09667 11.7173 2.00067 12 2C12.2827 1.99934 12.5203 2.09534 12.713 2.288C12.9057 2.48067 13.0013 2.718 13 3V6.15L15.55 3.65C15.7333 3.46667 15.9627 3.375 16.238 3.375C16.5133 3.375 16.7507 3.46667 16.95 3.65C17.1333 3.85 17.225 4.08767 17.225 4.363C17.225 4.63834 17.1333 4.86734 16.95 5.05L13 9V11H15L18.95 7.05C19.1333 6.86667 19.3627 6.775 19.638 6.775C19.9133 6.775 20.1507 6.875 20.35 7.075C20.5333 7.25834 20.625 7.48734 20.625 7.762C20.625 8.03667 20.5333 8.266 20.35 8.45L17.85 11H21C21.2833 11 21.521 11.096 21.713 11.288C21.905 11.48 22.0007 11.7173 22 12C21.9993 12.2827 21.9033 12.5203 21.712 12.713C21.5207 12.9057 21.2833 13.0013 21 13H17.85L20.35 15.575C20.5333 15.7583 20.625 15.9877 20.625 16.263C20.625 16.5383 20.5333 16.7673 20.35 16.95C20.15 17.15 19.9127 17.25 19.638 17.25C19.3633 17.25 19.134 17.15 18.95 16.95L15 13H13V15L16.95 18.975C17.1333 19.1583 17.225 19.3877 17.225 19.663C17.225 19.9383 17.125 20.1757 16.925 20.375C16.7417 20.5583 16.5127 20.65 16.238 20.65C15.9633 20.65 15.734 20.5583 15.55 20.375L13 17.85V21.025C13 21.3083 12.904 21.5417 12.712 21.725C12.52 21.9083 12.2827 22 12 22C11.7173 22 11.48 21.904 11.288 21.712C11.096 21.52 11 21.2827 11 21V17.85Z"
                                                                fill="black"
                                                            />
                                                        </svg>
                                                    </div>
                                                    <div v-if="inclusion.title.includes('Shower')">
                                                        <svg
                                                            width="24"
                                                            height="24"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            xmlns="http://www.w3.org/2000/svg"
                                                        >
                                                            <path
                                                                d="M21 14V15C21 16.91 19.93 18.57 18.35 19.41L19 22H17L16.5 20H7.5L7 22H5L5.65 19.41C4.8494 18.9849 4.1797 18.3498 3.71282 17.5729C3.24594 16.7959 2.99951 15.9064 3 15V14H2V12H20V5C20 4.73478 19.8946 4.48043 19.7071 4.29289C19.5196 4.10536 19.2652 4 19 4C18.5 4 18.12 4.34 18 4.79C18.63 5.33 19 6.13 19 7H13C13 6.20435 13.3161 5.44129 13.8787 4.87868C14.4413 4.31607 15.2044 4 16 4H16.17C16.58 2.84 17.69 2 19 2C19.7956 2 20.5587 2.31607 21.1213 2.87868C21.6839 3.44129 22 4.20435 22 5V14H21ZM19 14H5V15C5 15.7956 5.31607 16.5587 5.87868 17.1213C6.44129 17.6839 7.20435 18 8 18H16C16.7956 18 17.5587 17.6839 18.1213 17.1213C18.6839 16.5587 19 15.7956 19 15V14Z"
                                                                fill="black"
                                                            />
                                                        </svg>
                                                    </div>
                                                    <div>
                                                        {{ inclusion.title }}
                                                    </div>
                                                </div>
                                            </div>

                                            <div class="mb-8 flex items-baseline gap-2">
                                                <div class="flex flex-col justify-center gap-1">
                                                    <div class="flex items-center gap-1 text-3xl font-bold">
                                                        <span
                                                        class=" font-extrabold leading-none text-skyblue"
                                                        >
                                                        ${{ Number(item.total_amount_usd|| 0).toLocaleString() }}
                                                        </span>

                                                        <span
                                                            class="font-medium text-2xl text-gray-500"
                                                        >
                                                            ≈ ₱{{ Number(item.total_amount|| 0).toLocaleString() }}
                                                        </span>
                                                    </div>
                                                    <div class="flex items-center gap-1 text-3xl font-bold">
                                                        <span class="text-lg font-normal text-gray-600">{{ $t('venues.gota.perNight') }}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <button
                                            class="w-full rounded-2xl bg-blue-600 py-4 text-lg font-bold text-white shadow-lg shadow-blue-200 transition-all hover:bg-blue-700 active:scale-95"
                                            @click="bookNow(item.id)"
                                        >
                                            {{ $t('actions.book') }}
                                        </button>
                                    </div>

                                    <div class="flex h-[300px] flex-col items-end md:h-auto md:w-full">
                                        <div class="h-full w-full">
                                            <!-- <img :src="item.featured_image.url" class="h-150 w-full rounded-r-3xl object-cover" /> -->

                                            <img
                                                :src="item.featured_image.url"
                                                class="h-full w-full rounded-r-3xl object-cover"
                                                loading="lazy"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </div>
            </div>

            <div class="h-screen"></div>
            <!-- <div class="h-screen"></div>  -->
        </div>
    </div>
    <!-- <section class="relative z-20 items-end justify-end">
            <AppFooter />
        </section> -->
</template>
