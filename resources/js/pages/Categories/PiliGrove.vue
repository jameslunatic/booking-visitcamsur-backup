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
        <div class="relative max-w-full overflow-hidden h-screen  md:-mt-22 lg:-mt-26">
            <img
                src="images/Pili Grove Assets/BgggGg.png"
                :alt="categoryData?.name || 'More'"
                class="absolute inset-0 w-screen h-full object-cover"
            />
        </div>

        <div class="absolute inset-x-0 top-[700px] z-10 h-[250px] overflow-hidden">
                <img src="/images/Pili Grove Assets/-----.png" alt="Waves" class="h-full w-full" />
        </div>

        <div class="relative max-w-full overflow-hidden h-screen md:-mt-16">
            <img src="/images/Pili Grove Assets/bg2.png" alt="Waves" class="absolute h-screen w-full" />
            <div class="flex flex-col w-full items-center gap-6">
                    <div class="relative w-auto text-center items-center justify-center mt-60 lg:block text-white">
                        <p class="text-7xl font-potato">THE NEWEST GOLF COURSE SOUTH OF LUZON</p>
                        <div class="w-7xl mt-10 text-left px-4 text-sm lg:text-xl leading-10">
                            <p>Escape the city and unwind with a relaxing round of golf at our scenic 9-hole course overlooking Mt. Isarog. Enjoy premium facilities and a peaceful setting perfect for both beginners and seasoned players. No gear? We’ve got you covered with easy rentals—just swing, play, and relax on the greens.</p>
                            <div class="relative text-2xl mt-30 text-white max-w-7xl mx-auto text-left ">
                                <strong>Gallery</strong>
                            </div>
                        </div>
                    </div>
            </div>
        </div>

        <div class="relative mx-auto max-w-8xl -mt-70 z-20">
            <div class="flex flex-wrap gap-3 justify-center px-4">
                <div v-for="(image, index) in piliGroveImages" :key="index" class=" rounded-lg overflow-hidden">
                    <img :src="image" alt="Pili Grove Image" class="w-[200px] h-full object-cover" />
                </div> 
            </div>
            <div class="flex justify-center mt-6 mb-20 text-green-600 hover:text-green-800 cursor-pointer gap-6">
                <p>View All</p>
                <svg width="10" height="20" viewBox="0 0 19 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.48706 3.5L14.6881 15.875L3.48806 28.5" stroke="green" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>

            </div>   
        </div>

        <div class="absolute inset-x-0 top-[1720px] z-1 h-[220px] overflow-hidden -rotate-1">
                <img src="/images/Pili Grove Assets/-----2.png" alt="Waves" class="h-full w-full" />
        </div>
        <div class="relative max-w-full overflow-hidden h-screen md:-mt-40">
            <div class="absolute z-0 left-0 h-screen w-1/2 object-cover overflow-hidden">
                <img src="/images/Pili Grove Assets/bgg.png" alt="" class="" />
                <section class="absolute left-35 top-0 h-full w-full">
                    <div class="flex flex-col text-white text-xl justify-center items-center h-full">
                        <div>
                            <div class="p-2 flex gap-3 w-[250px] bg-green-900 items-center justify-center rounded-full mb-4">
                                <img src="images/Pili Grove Assets/11.png" class="w-1/9 h-auto"/>
                                <p>EXECUTIVE GOLF</p>
                                
                            </div>
                            <div class="flex gap-2">
                                <div>
                                    <img src="/images/Pili Grove Assets/a.png" alt="" class="inline h-auto w-[200px]"/>
                                </div>
                                <div>
                                    <img src="/images/Pili Grove Assets/b.png" alt="" class="inline h-auto w-[200px] "/>
                                </div>
                                <div class="ml-3 flex flex-col gap-5 text-center">
                                    <div class="px-4 py-4 bg-green-900 text-2xl rounded-3xl">
                                        <strong>9 HOLE GREEN</strong>
                                    </div>
                                    <div>
                                        <div class="px-6 py-3 bg-green-900 text-2xl rounded-full">
                                            REGULAR RATE
                                        </div>
                                        <div class="text-green-900">
                                            <strong>₱ 650.00</strong>
                                            <p>PER HOUR</p>
                                        </div>
                                    </div>
                                    <div>
                                        <div class="px-6 py-3 bg-green-900 text-2xl rounded-full">
                                            NIGHT RATE
                                        </div>
                                        <div class="text-green-900">
                                            <strong>₱ 750.00</strong>
                                            <p>PER HOUR</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div>

                            <div class="flex gap-2">
                                <div>
                                    <img src="/images/Pili Grove Assets/c.png" alt="" class="inline h-auto w-[200px]"/>
                                </div>
                                <div>
                                    <img src="/images/Pili Grove Assets/d.png" alt="" class="inline h-auto w-[200px]"/>
                                </div>
                                <div class="ml-3 flex flex-col gap-5 text-center">
                                    <div class="px-4 py-4 bg-green-900 text-2xl rounded-3xl">
                                        <strong>18 HOLE GREEN</strong>
                                    </div>
                                    <div>
                                        <div class="px-6 py-3 bg-green-900 text-2xl rounded-full">
                                            REGULAR RATE
                                        </div>
                                        <div class="text-green-900">
                                            <strong>₱ 950.00</strong>
                                            <p>PER HOUR</p>
                                        </div>
                                    </div>
                                    <div>
                                        <div class="px-6 py-3 bg-green-900 text-2xl rounded-full">
                                            NIGHT RATE
                                        </div>
                                        <div class="text-green-900">
                                            <strong>₱ 1050.00</strong>
                                            <p>PER HOUR</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
            <div class="absolute right-0 h-screen w-1/2 object-cover overflow-hidden ">
                <img src="/images/Pili Grove Assets/bgg.png" alt="" class="rotate-y-180" />
                <section class="absolute top-30 ml-3 h-full w-full">
                    <div class="flex flex-col text-white text-xl h-full">
                        <div>
                            <div class="p-2 flex gap-3 w-[250px] bg-green-900 items-center justify-center rounded-full mb-4">
                                <img src="images/Pili Grove Assets/22.png" class="w-auto h-[30px]"/>
                                <p>DRIVING RANGE</p>
                                
                            </div>
                            <div class="flex gap-2">
                                <div>
                                    <img src="/images/Pili Grove Assets/e.png" alt="" class="inline h-auto w-[400px]"/>
                                </div>
                                <div class="ml-3 flex flex-col gap-5 text-center">
                                    <div>
                                        <div class="px-6 py-2 bg-green-900 text-xl rounded-3xl">
                                            REGULAR AND<br> NIGHT RATE
                                        </div>
                                        <div class="text-green-900">
                                            <strong>₱ 650.00</strong>
                                            <p>PER HOUR</p>
                                        </div>
                                    </div>
                                    <div>
                                        <div class="px-6 py-2 bg-green-900 text-xl rounded-full">
                                            TEE GIRL
                                        </div>
                                        <div class="text-green-900">
                                            <strong>₱ 750.00</strong>
                                            <p>PER HOUR</p>
                                        </div>
                                    </div>
                                    <div>
                                        <div class="px-6 py-2 bg-green-900 text-md rounded-3xl">
                                            GOLF CLUB<br />RENTALS
                                            <p class=" text-amber-300">MAX 2 PLAYERS</p>
                                        </div>
                                        <div class="text-green-900">
                                            <strong>₱ 650.00</strong>
                                            <p>PER HOUR</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
            
        </div>
        
        <div class="absolute inset-x-0 z-10 bottom-[760px] h-[280px] object-cover overflow-hidden">
            <img src="/images/Pili Grove Assets/Line.svg" alt="Waves" class="h-full w-full object-cover" />
        </div>
        
        <div class="relative max-w-full overflow-hidden h-[800px] bg-black">
            <div class=" bg-black">
                <img src="/images/Pili Grove Assets/bggg.png" alt="Waves" class="absolute w-auto top-30" />
                <section>
                    <img src="/images/Pili Grove Assets/zeach.png" alt="Waves" class="absolute w-auto top-30 left-120" />
                </section>
            </div>
            <div class=" bg-green-700" >
                <img src="/images/Pili Grove Assets/bgggg.png" alt="Waves" class="absolute right-0 h-full w-1/2" />
                <section class="absolute grid grid-cols-3 top-40 right-35 space-x-2 space-y-2">
                    <div v-for="image in zeachImages" class="" >
                        <img :src=image class="w-[200px] h-auto"/>
                    </div>
                </section>
                <div class="absolute text-center right-50 bottom-[90px] ">
                    <div class="flex flex-col gap-6 items-center">
                        <div class="flex gap-3 items-center">
                        <p class="text-lg text-white">View All</p>
                        <svg width="10" height="20" viewBox="0 0 19 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3.48706 3.5L14.6881 15.875L3.48806 28.5" stroke="white" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        </div>
                        <p class="text-lg text-white">Unwind after a round or simply enjoy a peaceful dining<br /> experience. Food, drinks, and a perfect atmosphere await.</p>
                    </div>
                </div>
            </div>

        </div>
    </div>
</template>
