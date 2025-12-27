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
        <!-- Hero -->
        <div class="relative max-w-full overflow-hidden h-screen z-10 md:-mt-22">
            <div class="absolute z-10 inset-0 w-full h-full object-cover">    
                <img
                    src="images/Gota Assets/bg-1.jpg"
                    :alt="categoryData?.name || ''"
                    class="absolute inset-0 w-full h-full object-cover object-center"
                />
            </div>
            <div class="absolute z-10 inset-0 w-screen items-center h-full object-cover bg-black/30">
                <img
                    src="images/Gota Assets/GOTA-White.png"
                    alt="Camsur Landscape"
                    class="absolute inset-0 mx-auto my-auto w-auto h-7/12"
                />
                
            </div>
        </div>
        <!-- line1 -->
        <!-- <div class="relative max-w-full mx-auto overflow-hidden z-10 -mt-10 -mb-12">
            <div class="w-screen font-semibold">
               <img src="images/Gota Assets/line.png" alt="">
            </div>
        </div> -->
        <div class="relative overflow-hidden h-screen z-10">
            <div class="absolute z-10 h-full">    
                <img
                    src="images/Gota Assets/bg-2.jpg"
                    :alt="categoryData?.name || ''"
                    class="w-screen h-full object-cover object-bottom"
                />
            </div>
             <div class="absolute z-10 inset-0 w-screen items-center h-full object-cover bg-black/25"></div>
            <div>
                <p class="absolute inset-0 mx-auto mt-50 w-3/4 text-3xl md:text-4xl italic leading-relaxed tracking-wide text-white z-10">
                    Home of Survivor <br> Home of Adventure
                </p>
            </div>
            <div class="">
                <div class="absolute inset-0 mt-130 w-xs mx-auto  text-xl md:text-3xl text-center leading-relaxed text-white z-10">
                    <a href="/accommodations" class="px-9 py-2 rounded-full bg-gradient-to-r from-blue-800 via-blue-500 to-blue-800">Book Now</a>  
                </div>
                
            </div>
        </div>
        <div class="relative max-w-full overflow-hidden h-[1600px] md:h-[800px] z-0">
            <div class="absolute z-10 h-full">    
                <img
                    src="images/Gota Assets/bg-3.jpg"
                    :alt="categoryData?.name || ''"
                    class="w-screen h-full object-cover object-bottom opacity-50"
                />   
            </div>
            <div class="absolute flex flex-col md:flex-row gap-20 justify-center mb-20 md:my-20 h-full w-full">
                <div class="rounded-lg flex flex-col items-center z-10">
                    <div>
                        <p class="px-12 py-3 bg-gradient-to-r from-[#bfa430] via-yellow-300 to-[#bfa430] text-blue-900 font-extrabold rounded-full text-center mb-6 text-4xl cursor-default">
                            SMALL CABANA
                        </p>
                    </div>
                    <div class="flex items-center justify-center w-full">
                        <img src="images/Gota Assets/sm-1.jpg" alt="" class="w-1/2 h-75">
                        <img src="images/Gota Assets/sm-2.png" alt=""  class="w-1/2 h-75 object-cover">
                    </div>
                    <div class="mt-8 text-left text-2xl w-full">
                        <strong><p class="text-3xl mb-3 text-blue-900">PHP 3,750 per Night</p></strong>
                        <ul class="list-disc ml-10">
                            <li>1 Queen Size Bed</li>
                            <li>Standard Occupancy for 2 person</li>
                            <li>Fully Airconditioned Room</li>
                            <li>Private Toilet Bathroom with Hot and Cold Shower</li>
                        </ul>
                        <p class="mt-6">Extra Person: 500 per Night</p>
                    </div>
                </div>
                <div class="rounded-lg flex flex-col items-center z-10">
                    <div>
                        <p class="px-12 py-3 bg-gradient-to-r from-[#bfa430] via-yellow-300 to-[#bfa430] text-blue-900 font-extrabold rounded-full text-center mb-6 text-4xl cursor-default">
                            MEDIUM CABANA
                        </p>
                    </div>
                    <div class="flex items-center justify-center w-full">
                        <img src="images/Gota Assets/med-1.png" alt="" class="w-1/2 h-75">
                        <img src="images/Gota Assets/med-2.png" alt=""  class="w-1/2 h-75 object-cover">
                    </div>
                    <div class="mt-8 text-left text-2xl w-full">
                        <strong><p class="text-3xl mb-3 text-blue-900">PHP 4,250 per Night</p></strong>
                        <ul class="list-disc ml-10">
                            <li>1 Queen Size Bed</li>
                            <li>Standard Occupancy for 2 person</li>
                            <li>Fully Airconditioned Room</li>
                            <li>Private Toilet Bathroom with Hot and Cold Shower</li>
                        </ul>
                        <p class="mt-6">Extra Person: 500 per Night</p>
                    </div>
                </div>
            </div>
            
        </div>
        <div class="relative max-w-full overflow-hidden h-screen z-10">
            <div class="absolute z-10 h-full w-screen object-cover">    
                <img
                    src="images/Gota Assets/bg-4.jpg"
                    :alt="categoryData?.name || ''"
                    class="absolute inset-0 w-full h-full object-cover object-bottom "
                />
            </div>
        </div>
    </div>
</template>
