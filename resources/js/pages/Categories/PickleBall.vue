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
    <div class="flex min-h-screen flex-col overflow-x-hidden" style="overflow:hidden;">
        <AppHeader :user="user" :isLoading="isLoadingUser" />
        <div class="relative max-w-full overflow-hidden h-screen z-10 md:-mt-22">
            <div class="absolute z-10 inset-0 w-screen h-full object-cover">    
                <img
                    src="images/Pickleball Assets/bg-1.jpg"
                    :alt="categoryData?.name || ''"
                    class="absolute inset-0 w-full h-full object-cover"
                />
            </div>
            <div class="absolute z-10 inset-0 w-screen items-center h-full object-cover bg-black/10">
                <img
                    src="images/Pickleball Assets/Pickleball.png"
                    alt="Camsur Landscape"
                    class="mx-auto w-lg h-auto mt-30"
                />
            </div>
        </div>
        <!-- Intro -->
        <div class="relative max-w-full overflow-hidden h-125 z-0 bg-amber-600">
            <div class="absolute z-10 h-full justify-center items-center flex flex-col space-y-6">    
                <div class="text-white text-lg md:text-2xl leading-relaxed mx-20 ">
                    Pickleball Club is a vibrant and inclusive association dedicated to
                    fostering community, competition, and a lifelong love for the sport of
                    pickleball. Bringing together players of all ages and skill levels, the
                    club provides a welcoming environment where members can learn, play, and
                    grow both on and off the court.
                </div>
                
            </div>
        </div>
        <!-- Label -->
        <div class="relative max-w-full mx-auto overflow-hidden z-10 -mt-10 -mb-12">
            <div class="px-50 py-6 rounded-4xl bg-[#C73119] text-white text-3xl font-semibold">
                REGISTER A GAME TODAY
            </div>
        </div>

        <!-- Pickleball Calendar: TO BE FOLLOWED -->
        <div class="relative max-w-full overflow-hidden h-screen z-0">
            <div class="absolute z-10 h-full">    
                
            </div>
            
        </div>

        <!-- INTRO: Membership Packages -->
        <div class="relative overflow-hidden h-screen z-10 bg-[#2D95F6] text-white">
            <div class="absolute z-10 w-full h-full justify-center flex flex-col space-y-10">    
                <div class="text-center text-6xl font-bold">Play Smarter, Play Stronger<br />With a Pickleball Club<br />Membership</div>
                <div class="text-center text-2xl">Become part of the pickleball family-join today for<br>exclusive perks and essential resources.</div>
                <div class="mx-auto mt-20 px-20 py-6 rounded-4xl bg-[#C73119] text-white text-3xl font-semibold cursor-pointer hover:bg-red-700">
                    SEE OUR MEMBERSHIP PACKAGES
                </div>
            </div>
            
        </div>

        <!-- Watch Live Tournaments -->
        <div class="relative min-h-screen">
            <img
                src="images/Gota Assets/bg-3.jpg"
                class="absolute inset-0 w-full h-full object-cover z-0"
            />

            <div class="relative z-10 px-20 py-20">
                <div class="flex w-full mb-10">
                    <div class="text-5xl font-semibold">Watch Live Tournaments</div>
                    <div class="ml-auto">View All</div>
                </div>

                <img src="images/Pickleball Assets/2.jpg" class=" w-full h-120 object-cover mb-10" />

                <div class="font-semibold text-4xl">Clubs and Community</div>
                <div class="text-2xl mt-10">Be a part of the Pickleball Club Team</div>

                <div class="text-2xl mt-6 max-w-full">
                    With regular meetups, social events, and skill-building sessions, we’re all about creating an inclusive space where everyone can enjoy the fastest-growing sport around. Come join the fun—there’s always a game waiting!
                </div>

                <div class="mt-10 text-center mx-120 px-8 py-6 rounded-full bg-[#C73119] text-white text-2xl font-semibold cursor-pointer hover:bg-red-700">
                    LEARN MORE
                </div>
            </div>
        </div>
        <div class="relative max-w-full h-screen z-0 bg-amber-600">
            <div class="absolute z-10 h-full">    
                
            </div>
        </div>
        <div class="relative max-w-full overflow-hidden h-screen z-0">
            <div class="absolute z-10 h-full">    
                <img
                    src="images/Gota Assets/bg-3.jpg"
                    :alt="categoryData?.name || ''"
                />
            </div>
        </div>
        <div class="relative max-w-full overflow-hidden h-100 z-0 bg-amber-600">
            <div class="absolute flex z-10 h-full">    
                <div class="flex flex-col gap-8 p-20 mt-10 ">
                    <div class="font-semibold text-5xl">
                        Discover Players
                    </div>
                    <div class="text-2xl">
                        See More
                    </div>
                </div>
                <div v-for="value in 3">
                    <div  class="flex flex-row  rounded-full p-25 items-center bg-white mt-25 ml-25">
                        
                    </div>
                </div>
            </div>
        </div>
        <div class="relative max-w-full overflow-hidden h-100 items-center z-0">
            <div class="absolute z-10 h-full">    
                <img
                    src="images/Gota Assets/bg-3.jpg"
                    :alt="categoryData?.name || ''"
                />
            </div>
            <div class="absolute z-10 inset-0 w-screen items-center h-full object-cover px-20 mt-30">
                <div class="font-semibold text-5xl">Learn More About Pickleball</div>
                <div class="text-2xl mt-10">
                    Pickleball is pure, infectious fun—the kind that gets you smiling before
      you even realize it. With its easy-to-learn rules, quick rallies, and
      lighthearted energy, the game brings out everyone’s playful side.
                </div>
            </div>
        </div>
        <div class="relative max-w-full overflow-hidden h-125 z-0 bg-gray-100">
            <div class="absolute z-10 grid grid-cols-2 gap-10 h-full w-full justify-center items-center px-25">    
                <div class="flex flex-col gap-20 justify-center items-center ">
                    <div class="flex gap-20">
                        <img
                        src="images/Pickleball Assets/icon-1.png"
                        :alt="categoryData?.name || ''"
                        class="w-20 h-auto"
                        />
                        <div>
                            <div class="text-3xl font-semibold">Pickleball Rules</div>
                            <div class="text-lg">Pickleball's simple rules make it easy for anyone to learn and start playing in minutes.</div>
                        </div>
                    </div>
                    <div class="flex gap-18">
                        <img
                        src="images/Pickleball Assets/icon-2.png"
                        :alt="categoryData?.name || ''"
                        class="w-20 h-auto"
                        />
                        <div>
                            <div class="text-3xl font-semibold">All you need to know about Pickleball</div>
                            <div class="text-lg">Pickleball is a fun, fast-growing paddle sport that's easy to learn and exciting for all ages.</div>
                        </div>
                    </div>
                    
                </div>
                <div class="flex flex-col gap-20 justify-center items-center ">
                    <div class="flex gap-20">
                        <img
                        src="images/Pickleball Assets/icon-3.png"
                        :alt="categoryData?.name || ''"
                        class="w-20 h-auto"
                        />
                        <div>
                            <div class="text-3xl font-semibold">Your Player Level Skills</div>
                            <div class="text-lg">Sharpening your pickleball skills means improving your control, agility, and strategy to play your best game every time you step on the court.</div>
                        </div>
                    </div>
                    <div class="flex gap-18">
                        <img
                        src="images/Pickleball Assets/icon-4.png"
                        :alt="categoryData?.name || ''"
                        class="w-20 h-auto"
                        />
                        <div>
                            <div class="text-3xl font-semibold">Tips and Strategies in Pickleball</div>
                            <div class="text-lg">Mastering pickleball comes down to smart tips and simple strategies that help you play sharper, faster, and more confidently.</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="relative max-w-full overflow-hidden h-screen z-0">
            <div class="absolute z-10 h-full">    
                <img
                    src="images/Gota Assets/bg-3.jpg"
                    :alt="categoryData?.name || ''"
                />
            </div>
            <!-- <div class="absolute z-10 inset-0 w-screen items-center h-full object-cover bg-black/30">
                <img
                    src="images/Gota Assets/GOTA-White.png"
                    alt="Camsur Landscape"
                    class="mx-auto w-2xl h-auto mt-30"
                />
            </div> -->
        </div>
    </div>
</template>
