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
                    src="images/Gota Assets/bg-1.jpg"
                    :alt="categoryData?.name || ''"
                />
            </div>
            <div class="absolute z-10 inset-0 w-screen items-center h-full object-cover bg-black/30">
                <img
                    src="images/Gota Assets/GOTA-White.png"
                    alt="Camsur Landscape"
                    class="mx-auto w-2xl h-auto mt-30"
                />
            </div>
        </div>
        <div class="relative max-w-full overflow-hidden h-screen z-10">
            <div class="absolute z-10 h-full">    
                <img
                    src="images/Gota Assets/bg-2.jpg"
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
        <div class="relative max-w-full overflow-hidden h-screen z-10">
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
        <div class="relative max-w-full overflow-hidden h-screen z-10">
            <div class="absolute z-10 h-full w-screen object-cover">    
                <img
                    src="images/Gota Assets/bg-4.jpg"
                    :alt="categoryData?.name || ''"
                    class="absolute inset-0 w-full h-full object-cover"
                />
            </div>
            <div class="absolute z-10 inset-0 w-screen items-center h-full object-cover bg-black/30">
            </div>
        </div>
    </div>
</template>
