<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue';
import Card from '@/components/ui/card/Card.vue';
import CardContent from '@/components/ui/card/CardContent.vue';
import CardDescription from '@/components/ui/card/CardDescription.vue';
import CardTitle from '@/components/ui/card/CardTitle.vue';

const props = defineProps<{
    categoryData: any;
}>();
defineOptions({
    name: 'More',
});
</script>
<template>
    <div class="relative flex min-h-screen flex-col">
        <AppHeader />
        <div class="relative max-w-full overflow-hidden h-screen  md:-mt-22 lg:-mt-22">
            <img
                src="images/Pili Grove Assets/BgggGg.png"
                :alt="categoryData?.name || 'More'"
                class="absolute inset-0 w-screen h-full object-cover"
            />
            <div class="absolute inset-x-0 top-[730px] z-10 h-[240px] overflow-hidden">
                    <img src="/images/Pili Grove Assets/line.svg" alt="Waves" class="h-full w-full object-cover" />
            </div>
        </div>
        <div class="relative max-w-full overflow-hidden h-screen md:-mt-20">
            <img src="/images/Pili Grove Assets/bg2.png" alt="Waves" class="absolute h-full w-full" />
            <div class="absolute inset-x-0 top-[840px] z-10 h-[260px] overflow-hidden rotate-180">
                    <img src="/images/Pili Grove Assets/line.svg" alt="Waves" class="h-full w-full object-cover" />
            </div>
        </div>
        <div class="relative max-w-full overflow-hidden h-screen md:-mt-20">
            <div>
            <img src="/images/Pili Grove Assets/bgg.png" alt="Waves" class="absolute h-full w-1/2" />
            <img src="/images/Pili Grove Assets/bgg.png" alt="Waves" class="absolute right-0 h-full w-1/2 rotate-180" />
            </div>
            <div class="absolute inset-x-0 top-[706px] z-10 h-[260px] overflow-hidden ">
                    <img src="/images/Pili Grove Assets/line.svg" alt="Waves" class="h-full w-full object-cover" />
            </div>
        </div>
        <div class="relative max-w-full overflow-hidden h-screen md:-mt-7 bg-black">
            <div>
                <img src="/images/Pili Grove Assets/bggg.png" alt="Waves" class="absolute h-scree w-auto" />
                <img src="/images/Pili Grove Assets/bgggg.png" alt="Waves" class="absolute right-0 h-full w-1/2 rotate-180" />
            </div>
        </div>
    </div>
</template>
