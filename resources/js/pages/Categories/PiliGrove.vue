<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue';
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
];

const zeachImages = [
    '/images/Pili Grove Assets/f.png',
    '/images/Pili Grove Assets/g.png',
    '/images/Pili Grove Assets/h.png',
    '/images/Pili Grove Assets/i.png',
    '/images/Pili Grove Assets/j.png',
    '/images/Pili Grove Assets/k.png',
];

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
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
    <div class="relative flex min-h-screen flex-col overflow-x-hidden" style="overflow: hidden">
        <AppHeader :user="user" :isLoading="isLoadingUser" class="sticky" />
        <div class="relative z-10 h-screen max-w-full overflow-hidden md:-mt-22 lg:-mt-26">
            <img
                src="images/Pili Grove Assets/PILI BG.png"
                :alt="categoryData?.name || ''"
                class="absolute inset-0 z-10 h-full w-screen object-cover"
                loading="lazy"
            />
            <img
                src="images/Pili Grove Assets/logo.png"
                :alt="categoryData?.name || ''"
                class="h-lg absolute inset-0 z-10 w-auto place-self-center self-center object-cover"
                loading="lazy"
            />
        </div>

        <div class="relative -mt-16 h-screen max-w-full overflow-hidden">
            <img
                src="/images/Pili Grove Assets/PILI BG 2.png"
                alt="Waves"
                class="absolute inset-0 h-full w-full overflow-hidden object-cover object-bottom"
                loading="lazy"
            />
            <div class="mt-35 flex flex-col items-center justify-center gap-6 text-white lg:block">
                <div class="font-potato relative text-center text-7xl">THE NEWEST GOLF COURSE SOUTH OF LUZON</div>
                <div class="relative mx-auto mt-10 hidden max-w-7xl overflow-auto text-sm leading-10 md:block lg:text-xl">
                    Escape the city and unwind with a relaxing round of golf at our scenic 9-hole course overlooking Mt. Isarog. Enjoy premium
                    facilities and a peaceful setting perfect for both beginners and seasoned players. No gear? We’ve got you covered with easy
                    rentals—just swing, play, and relax on the greens.
                </div>
            </div>
        </div>

        <div class="relative z-20 mx-auto my-20 -mt-70 max-w-full overflow-hidden md:-mt-60">
            <strong class="mx-auto ml-3 block overflow-hidden text-left text-xl text-white md:max-w-7xl">Gallery</strong>
            <div class="relative flex gap-3 overflow-auto scroll-smooth p-4 md:justify-center">
                <div v-for="(image, index) in piliGroveImages" :key="index" class="rounded-lg">
                    <img :src="image" alt="Pili Grove Image" class="h-full min-w-[200px] object-cover md:w-[100px]" loading="lazy" />
                </div>
            </div>
        </div>

        <!-- <div class="absolute inset-x-0 top-[1720px] z-1 h-[220px] overflow-hidden -rotate-1">
                <img src="/images/Pili Grove Assets/-----2.png" alt="Waves" class="h-full w-full" />
        </div> -->
        <div class="relative -mt-25 flex w-full max-w-full flex-col gap-30 overflow-hidden md:-mt-20">
            <div class="z-20 mt-10 flex flex-col justify-center md:mb-30 lg:flex-row">
                <div class="z-10 flex h-full flex-col items-center justify-center gap-6 text-xl text-white">
                    <div class="mx-4">
                        <div
                            class="bg-executive-golf-radial mb-4 flex w-fit items-center justify-center gap-3 rounded-full p-3 px-4 text-sm font-semibold text-white"
                        >
                            <img src="images/Pili Grove Assets/11.png" class="h-auto w-1/9" style="" />
                            <p>EXECUTIVE GOLF</p>
                        </div>
                        <div class="flex gap-2">
                            <div>
                                <img src="/images/Pili Grove Assets/a.png" alt="" class="inline h-auto w-[190px]" />
                            </div>
                            <div>
                                <img src="/images/Pili Grove Assets/b.png" alt="" class="inline h-auto w-[190px]" />
                            </div>
                            <div class="ml-3 flex flex-col gap-3 text-center">
                                <div class="flex flex-col rounded-2xl bg-[#004735] py-3 text-lg">
                                    <strong>9 HOLE</strong>
                                    <strong class="-mt-2">GREEN</strong>
                                </div>
                                <div>
                                    <div class="rounded-full bg-[#517b23] py-2.5 text-lg">
                                        REGULAR RATE <br />
                                        6am - 5:29pm
                                    </div>
                                    <div class="text-lg text-[#517b23]">
                                        <strong>₱ 650.00</strong>
                                        <p class="-mt-2">PER HOUR</p>
                                    </div>
                                </div>
                                <div>
                                    <div class="rounded-full bg-[#517b23] px-6 py-2.5 text-lg">
                                        NIGHT RATE <br />
                                        5:30pm - 9:00pm
                                    </div>
                                    <div class="text-lg text-[#517b23]">
                                        <strong>₱ 750.00</strong>
                                        <p class="-mt-2">PER HOUR</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div class="flex gap-2">
                            <div>
                                <img src="/images/Pili Grove Assets/c.png" alt="" class="inline h-auto w-[190px]" loading="lazy" />
                            </div>
                            <div>
                                <img src="/images/Pili Grove Assets/d.png" alt="" class="inline h-auto w-[190px]" loading="lazy" />
                            </div>
                            <div class="ml-3 flex flex-col gap-3 text-center">
                                <div class="flex flex-col rounded-2xl bg-[#004735] py-3 text-lg">
                                    <strong>18 HOLE</strong>
                                    <strong class="-mt-2">GREEN</strong>
                                </div>
                                <div>
                                    <div class="rounded-full bg-[#517b23] py-2.5 text-lg">
                                        REGULAR RATE <br />
                                        6am - 5:29pm
                                    </div>
                                    <div class="text-lg text-[#517b23]">
                                        <strong>₱ 650.00</strong>
                                        <p class="-mt-2">PER HOUR</p>
                                    </div>
                                </div>
                                <div>
                                    <div class="rounded-full bg-[#517b23] px-6 py-2.5 text-lg">
                                        NIGHT RATE <br />
                                        5:30pm - 9:00pm
                                    </div>
                                    <div class="text-lg text-[#517b23]">
                                        <strong>₱ 750.00</strong>
                                        <p class="-mt-2">PER HOUR</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="z-10 flex h-full flex-col items-center justify-center gap-6 text-xl text-white">
                    <div class="mx-4">
                        <div
                            class="bg-executive-golf-radial mb-4 flex w-[200px] items-center justify-center gap-3 rounded-full p-2 text-sm font-semibold text-white"
                        >
                            <img src="images/Pili Grove Assets/22.png" class="h-[30px] w-auto" loading="lazy" />
                            <p>DRIVING RANGE</p>
                        </div>
                        <div class="flex gap-2">
                            <div>
                                <img src="/images/Pili Grove Assets/e.png" alt="" class="inline h-auto w-[400px]" loading="lazy" />
                            </div>
                            <div class="ml-3 flex flex-col gap-5 text-center">
                                <div>
                                    <div class="rounded-3xl bg-[#517b23] px-6 py-2 text-xl">
                                        REGULAR AND<br />
                                        NIGHT RATE
                                    </div>
                                    <div class="text-[#517b23]">
                                        <strong>₱ 200.00</strong>
                                        <p>PER HOUR</p>
                                    </div>
                                </div>
                                <div>
                                    <div class="rounded-3xl bg-[#517b23] px-6 py-2 text-xl">
                                        PRO GOLF <br />
                                        COACHING
                                    </div>
                                    <div class="text-[#517b23]">
                                        <strong>₱ 650.00</strong>
                                        <p>PER HOUR</p>
                                    </div>
                                </div>
                                <div>
                                    <div class="rounded-full bg-[#517b23] px-6 py-2 text-xl">TEE GIRL</div>
                                    <div class="text-[#517b23]">
                                        <strong>₱ 50.00</strong>
                                        <p>PER HOUR</p>
                                    </div>
                                </div>
                                <div>
                                    <div class="text-md rounded-3xl bg-[#517b23] px-6 py-2">
                                        GOLF CLUB<br />RENTALS
                                        <p class="text-amber-300">MAX 2 PLAYERS</p>
                                    </div>
                                    <div class="text-[#517b23]">
                                        <strong>₱ 300.00</strong>
                                        <p>PER HOUR</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="absolute top-0 flex w-full flex-col md:flex-row">
                    <img src="/images/Pili Grove Assets/bgg.png" alt="" class="z-0 w-screen md:w-1/2" loading="lazy" />
                    <img src="/images/Pili Grove Assets/bgg.png" alt="" class="z-0 w-screen md:hidden md:w-0" loading="lazy" />
                    <img src="/images/Pili Grove Assets/bgg.png" alt="" class="hidden w-0 rotate-y-180 md:block md:w-1/2" loading="lazy" />
                </div>
            </div>
            <div class="">
                <img src="/images/Pili Grove Assets/PILI ZEACH LINE.png" alt="" class="absolute bottom-0 z-5 h-auto w-full" loading="lazy" />
            </div>
        </div>

        <div class="max-h-4xl -mt-10 flex flex-col overflow-y-hidden bg-black md:flex-row">
            <div class="relative h-full w-full bg-black object-cover">
                <!-- <img src="/images/Pili Grove Assets/zeach.png" alt="Waves" class="absolute mt-20 w-1/2 right-5 h-xl" loading="lazy"/> -->
                <img src="/images/Pili Grove Assets/bgs.jpg" alt="Waves" class="z-1 h-[803px] w-full" loading="lazy" />
            </div>
            <div class="relative h-full w-full bg-green-600">
                <div>
                    <p class="absolute mt-25 w-full object-center text-center text-4xl font-bold text-white">BIRDIES BAR</p>
                </div>
                <div class="absolute top-40 right-0 left-0 mx-auto grid w-fit grid-cols-3 gap-2">
                    <div v-for="image in zeachImages" class="">
                        <img :src="image" class="h-auto w-[250px] rounded-lg border border-gray-300 shadow-md" loading="lazy" />
                    </div>
                </div>
                <div class="mt-5">
                    <p class="absolute bottom-20 w-full object-center text-center text-lg text-white">
                        Unwind after a round or simply enjoy a peaceful dining<br />
                        experience. Food, drinks, and a perfect atmosphere await.
                    </p>
                </div>
                <img src="/images/Pili Grove Assets/bgggg.png" alt="Waves" class="z-0 h-[803px] w-full" loading="lazy" />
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
