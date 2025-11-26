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
            <img src="images/Pili Grove Assets/-----.svg" alt="Overlay" class="absolute w-screen object-cover bottom-0" />
        </div>
    </div>
</template>
