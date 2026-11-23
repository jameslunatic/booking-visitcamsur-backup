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
    name: 'Mountains',
});
</script>
<template>
    <div class="relative flex min-h-screen flex-col">
        <AppHeader :user="null" overlay :on-light="false" />
        <div data-header-overlay class="relative h-[calc(100dvh-88px)] max-w-full overflow-hidden rounded-b-5xl">
            <img
                src="images/Villa Del Rey Assets/bg1.png"
                :alt="categoryData?.name || 'More'"
                class="absolute inset-0 w-full bg-cover"
            />
            <div class="absolute inset-x-0 top-[1030px] z-10 h-[260px] overflow-hidden">
                    <img src="/images/Villa Del Rey Assets/line-up.svg" alt="Waves" class="h-full w-auto object-cover" />
            </div>
        </div>
       
    </div>
</template>
