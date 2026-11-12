<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue';
import Card from '@/components/ui/card/Card.vue';
import CardContent from '@/components/ui/card/CardContent.vue';
import CardDescription from '@/components/ui/card/CardDescription.vue';
import CardTitle from '@/components/ui/card/CardTitle.vue';
import { ref } from 'vue';

const user = ref(null);
const isLoadingUser = ref(true);

const props = defineProps<{
    categoryData: any;
}>();
defineOptions({
    name: 'PiliGrove',
});

const piliGroveImages = [
    '/images/Pili Grove Assets/pili1.png',
    '/images/Pili Grove Assets/pili2.png',
    '/images/Pili Grove Assets/pili3.png',
    '/images/Pili Grove Assets/pili4.png',
    '/images/Pili Grove Assets/pili5.png',
    '/images/Pili Grove Assets/pili6.png',
]

const zeachImages = [
    '/images/Pili Grove Assets/f.png',
    '/images/Pili Grove Assets/g.png',
    '/images/Pili Grove Assets/h.png',
    '/images/Pili Grove Assets/i.png',
    '/images/Pili Grove Assets/j.png',
    '/images/Pili Grove Assets/k.png',
]


// document.addEventListener('wheel', (e) => {
//   if (e.ctrlKey) {
//     e.preventDefault();
//   }
// }, { passive: false });

// document.addEventListener('keydown', (e) => {
//   if ((e.ctrlKey || e.metaKey) &&
//       (e.key === '+' || e.key === '-' || e.key === '=')) {
//     e.preventDefault();
//   }
// });
// document.addEventListener('contextmenu', e => e.preventDefault());
// document.onkeydown = (e) => {
//   if (e.key === "F12" || 
//       (e.ctrlKey && e.shiftKey && ["I","J","C"].includes(e.key)) ||
//       (e.ctrlKey && e.key === "U")) {
//     e.preventDefault();
//     return false;
//   }
// };
</script>
<template>
    <meta name="viewport"
      content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <div class="relative flex min-h-screen flex-col overflow-x-hidden" style="overflow:hidden;">
        <AppHeader :user="user" :isLoading="isLoadingUser" class="sticky" />
        <div class="relative max-w-full overflow-hidden h-screen z-10 md:-mt-22 lg:-mt-26">
            <img
                src="/images/Pili Grove Assets/PILI BG.png"
                :alt="categoryData?.name || ''"
                class="absolute z-10 inset-0 w-screen h-full object-cover"
                loading="eager"
                fetchpriority="high"
                decoding="async"
            />
            <img
                src="/images/Pili Grove Assets/logo.png"
                :alt="categoryData?.name || ''"
                class="absolute z-10 inset-0 w-auto h-lg self-center place-self-center object-cover"
                loading="eager"
                fetchpriority="high"
                decoding="async"
            />
        </div>


        <div class="relative max-w-full overflow-hidden h-screen -mt-16">
            <img src="/images/Pili Grove Assets/PILI BG 2.png" alt="Waves" class="absolute inset-0 h-full w-full object-cover object-bottom overflow-hidden" loading="lazy" />
            <div class="flex flex-col items-center justify-center gap-6 mt-35 lg:block text-white">
                <div class="relative text-7xl font-potato text-center">
                    {{ $t('venues.pili.headline') }}
                </div>
                <div class="hidden md:block relative max-w-7xl mt-10 text-sm mx-auto lg:text-xl leading-10 overflow-auto">
                    {{ $t('venues.pili.description') }}
                </div>
            </div>
        </div>

        <div class="relative overflow-hidden mx-auto max-w-full -mt-70 md:-mt-60 z-20 my-20">
            <strong class="block text-white text-xl mx-auto md:max-w-7xl ml-3 text-left overflow-hidden">{{ $t('venues.pili.gallery') }}</strong>
            <div class="relative flex gap-3 md:justify-center p-4 overflow-auto scroll-smooth">
                <div v-for="(image, index) in piliGroveImages" :key="index" class="rounded-lg">
                    <img :src="image" :alt="$t('venues.pili.galleryAlt')" class="min-w-[200px] md:w-[100px] h-full object-cover" loading="lazy"/>
                </div> 
            </div>
            
        </div>

        <!-- <div class="absolute inset-x-0 top-[1720px] z-1 h-[220px] overflow-hidden -rotate-1">
                <img src="/images/Pili Grove Assets/-----2.png" alt="Waves" class="h-full w-full" />
        </div> -->
        <div class="relative flex flex-col gap-30 max-w-full overflow-hidden w-full -mt-25 md:-mt-20">
            <div class="md:mb-30 flex flex-col lg:flex-row z-20 justify-center mt-10">
                <div class="flex flex-col text-white z-10 gap-6 text-xl justify-center items-center h-full ">
                    <div class="mx-4">
                        <div class="p-3 px-4 flex gap-3 w-fit items-center justify-center rounded-full text-white text-sm font-semibold bg-executive-golf-radial mb-4">
                            <img src="/images/Pili Grove Assets/11.png" class="w-1/9 h-auto" style=""/>
                            <p>{{ $t('venues.pili.executiveGolf') }}</p>
                            
                        </div>
                        <div class="flex gap-2">
                            <div>
                                <img src="/images/Pili Grove Assets/a.png" alt="" class="inline h-auto w-[190px]"/>
                            </div>
                            <div>
                                <img src="/images/Pili Grove Assets/b.png" alt="" class="inline h-auto w-[190px] "/>
                            </div>
                            <div class="ml-3 flex flex-col gap-3 text-center">
                                <div class="flex flex-col py-3 bg-[#004735] text-lg rounded-2xl">
                                    <strong>{{ $t('venues.pili.hole9') }}</strong>
                                    <strong class="-mt-2">{{ $t('venues.pili.green') }}</strong>
                                </div>
                                <div>
                                    <div class="py-2.5 bg-[#517b23] text-lg rounded-full">
                                        {{ $t('venues.pili.regularRate') }} <br> {{ $t('venues.pili.regularHours') }}
                                    </div>
                                    <div class="text-[#517b23] text-lg">
                                        <strong>₱ 650.00</strong>
                                        <p class="-mt-2">{{ $t('venues.pili.perHour') }}</p>
                                    </div>
                                </div>
                                <div>
                                    <div class="px-6 py-2.5 bg-[#517b23] text-lg rounded-full">
                                        {{ $t('venues.pili.nightRate') }} <br> {{ $t('venues.pili.nightHours') }}
                                    </div>
                                    <div class="text-[#517b23] text-lg">
                                        <strong>₱ 750.00</strong>
                                        <p class="-mt-2">{{ $t('venues.pili.perHour') }}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>

                        <div class="flex gap-2">
                            <div>
                                <img src="/images/Pili Grove Assets/c.png" alt="" class="inline h-auto w-[190px]" loading="lazy"/>
                            </div>
                            <div>
                                <img src="/images/Pili Grove Assets/d.png" alt="" class="inline h-auto w-[190px]" loading="lazy"/>
                            </div>
                            <div class="ml-3 flex flex-col gap-3 text-center">
                                <div class="flex flex-col py-3 bg-[#004735] text-lg rounded-2xl">
                                    <strong>{{ $t('venues.pili.hole18') }}</strong>
                                    <strong class="-mt-2">{{ $t('venues.pili.green') }}</strong>
                                </div>
                                <div>
                                    <div class="py-2.5 bg-[#517b23] text-lg rounded-full">
                                        {{ $t('venues.pili.regularRate') }} <br> {{ $t('venues.pili.regularHours') }}
                                    </div>
                                    <div class="text-[#517b23] text-lg">
                                        <strong>₱ 950.00</strong>
                                        <p class="-mt-2">{{ $t('venues.pili.perHour') }}</p>
                                    </div>
                                </div>
                                <div>
                                    <div class="px-6 py-2.5 bg-[#517b23] text-lg rounded-full">
                                        {{ $t('venues.pili.nightRate') }} <br> {{ $t('venues.pili.nightHours') }}
                                    </div>
                                    <div class="text-[#517b23] text-lg">
                                        <strong>₱ 1,050.00</strong>
                                        <p class="-mt-2">{{ $t('venues.pili.perHour') }}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="flex flex-col text-white z-10 gap-6 text-xl justify-center items-center h-full">
                        <div class="mx-4">
                            <div class="p-2 px-4 flex gap-3 w-fit min-w-[200px] text-white text-sm font-semibold bg-executive-golf-radial items-center justify-center rounded-full mb-4">
                                <img src="/images/Pili Grove Assets/22.png" class="w-auto h-[30px]" loading="lazy"/>
                                <p>{{ $t('venues.pili.drivingRange') }}</p>
                                
                            </div>
                            <div class="flex gap-2">
                                <div>
                                    <img src="/images/Pili Grove Assets/e.png" alt="" class="inline h-auto w-[400px]" loading="lazy"/>
                                </div>
                                <div class="ml-3 flex flex-col gap-5 text-center">
                                    <div>
                                        <div class="py-2.5 bg-[#517b23] text-lg rounded-full">
                                            {{ $t('venues.pili.regularRate') }} <br> {{ $t('venues.pili.regularHours') }}
                                        </div>
                                        <div class="text-[#517b23] text-lg">
                                            <strong>₱ 200.00</strong>
                                            <p class="-mt-2">{{ $t('venues.pili.perHour') }}</p>
                                        </div>
                                    </div>
                                    <div>
                                        <div class="px-6 py-2.5 bg-[#517b23] text-lg rounded-full">
                                            {{ $t('venues.pili.nightRate') }} <br> {{ $t('venues.pili.nightHours') }}
                                        </div>
                                        <div class="text-[#517b23] text-lg">
                                            <strong>₱ 200.00</strong>
                                            <p class="-mt-2">{{ $t('venues.pili.perHour') }}</p>
                                        </div>
                                    </div>
                                    <div>
                                        <div class="px-6 py-2 bg-[#517b23] text-xl rounded-3xl">
                                            {{ $t('venues.pili.proCoaching') }}
                                        </div>
                                        <div class="text-[#517b23]">
                                            <strong>₱ 650.00</strong>
                                            <p>{{ $t('venues.pili.perHour') }}</p>
                                        </div>
                                    </div>
                                    <div>
                                        <div class="px-6 py-2 bg-[#517b23] text-xl rounded-full">
                                            {{ $t('venues.pili.teeGirl') }}
                                        </div>
                                        <div class="text-[#517b23]">
                                            <strong>₱ 50.00</strong>
                                            <p>{{ $t('venues.pili.perHour') }}</p>
                                        </div>
                                    </div>
                                    <div>
                                        <div class="px-6 py-2 bg-[#517b23] text-md rounded-3xl">
                                            {{ $t('venues.pili.golfRentals') }}
                                            <p class=" text-amber-300">{{ $t('venues.pili.maxPlayers') }}</p>
                                        </div>
                                        <div class="text-[#517b23]">
                                            <strong>₱ 300.00</strong>
                                            <p>{{ $t('venues.pili.perHour') }}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="absolute flex flex-col md:flex-row  top-0 w-full">
                        <img src="/images/Pili Grove Assets/bgg.png" alt="" class="w-screen md:w-1/2 z-0" loading="lazy" />
                        <img src="/images/Pili Grove Assets/bgg.png" alt="" class="w-screen md:hidden md:w-0 z-0" loading="lazy" />
                        <img src="/images/Pili Grove Assets/bgg.png" alt="" class="w-0 hidden md:block md:w-1/2 rotate-y-180" loading="lazy" />
                    </div>
            </div>  
            <div class="">
                <img src="/images/Pili Grove Assets/PILI ZEACH LINE.png" alt="" class="absolute w-full bottom-0 z-5 h-auto" loading="lazy"/>
            </div>
        </div>
        
        <div class="flex flex-col md:flex-row max-h-4xl overflow-y-hidden bg-black -mt-10">

            <div class="relative w-full h-full object-cover bg-black">
                <!-- <img src="/images/Pili Grove Assets/zeach.png" alt="Waves" class="absolute mt-20 w-1/2 right-5 h-xl" loading="lazy"/> -->
                <img src="/images/Pili Grove Assets/bgs.jpg" alt="Waves" class="z-1 w-full h-[803px]" loading="lazy"/>
            </div>
            <div class="relative w-full h-full bg-green-600">
                <div> 
                <p class="absolute w-full text-4xl mt-25 font-bold object-center text-center text-white">{{ $t('venues.pili.birdies') }}</p>
                </div>
                <div class="grid grid-cols-3 mt-40 mx-30 items-center justify-center absolute">
                    <div v-for="image in zeachImages" class="">
                        <img :src=image class="w-[250px] h-auto" loading="lazy"/>
                    </div>
                </div>
                <div> 
                <p class="absolute w-full text-lg bottom-20 object-center text-center text-white">{{ $t('venues.pili.birdiesBlurb') }}</p>
                </div>
                <img src="/images/Pili Grove Assets/bgggg.png" alt="Waves" class="h-[803px] w-full z-0" loading="lazy"/>             
                
            </div>
        </div>
        <!-- <div class="relative max-w-full overflow-hidden h-[800px] -mt-10">
            <div class="flex-col">
                <div class="w-1/2 h-full object-cover">
                    <img src="/images/Pili Grove Assets/bgs.jpg" alt="Waves" class="z-1 w-1/2 h-full" loading="lazy"/>
                    <img src="/images/Pili Grove Assets/zeach.png" alt="Waves" class="absolute w-auto h-full" loading="lazy"/>
                </div>
                <div class="w-1/2 h-full object-cover">
                    <img src="/images/Pili Grove Assets/bgggg.png" alt="Waves" class="absolute -mt-30 md:right-0 h-full w-full md:w-1/2" loading="lazy"/>
                    <section class="absolute grid grid-cols-3 md:top-40 md:right-35 space-x-2 space-y-2">
                        <div v-for="image in zeachImages" class="" >
                            <img :src=image class="w-[200px] h-auto" loading="lazy"/>
                        </div>
                    </section>
                    <div class="absolute text-center md:right-50 md:bottom-[90px] ">
                    <div class="flex flex-col gap-6 items-center">
                        <p class="text-lg text-white">Unwind after a round or simply enjoy a peaceful dining<br /> experience. Food, drinks, and a perfect atmosphere await.</p>
                    </div>
                </div>
            </div>
            </div>
        </div> -->
    </div>
</template>
