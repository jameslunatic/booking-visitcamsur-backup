<script setup lang="ts">
import { computed } from 'vue';
import Card from '@/components/ui/card/Card.vue'
import CardContent from '@/components/ui/card/CardContent.vue';
import CardTitle from '@/components/ui/card/CardTitle.vue';
import CardDescription from '@/components/ui/card/CardDescription.vue';
import HeartIcon from '@/components/icons/HeartIcon.vue';
import CommentIcon from '@/components/icons/CommentIcon.vue';
import ShareIcon from '@/components/icons/ShareIcon.vue';

const props = defineProps<{
    categoryData: any
}>();
defineOptions({
  name: "Waterfalls"
})
const waterfalls = computed(() => {
  return props.categoryData?.filter((item: { category: { name: string; }; }) => item.category?.name === 'Waterfalls') || []
})
</script>
<template>
    <div
        class="relative flex min-h-screen flex-col bg-gradient-to-b from-[var(--color-skyblue)] via-[var(--color-skyblue-light)] to-white"
        style="background: linear-gradient(to bottom, var(--color-skyblue) 0%, var(--color-skyblue-light) 30%, white 60%)"
    >
        <!-- Background Image Overlay -->
        <div
            class="pointer-events-none absolute top-0 left-0 h-96 w-full bg-cover bg-center bg-no-repeat opacity-30"
            style="background-image: url('/images/bgg.png')"
        ></div>
        <div class="flex min-h-screen flex-col">
            <section class="container mx-auto mt-8 md:mt-10 max-w-6xl flex-1 px-4">
                    <div class="mb-4 md:mb-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
                        <div>
                            <h2 class="text-lg md:text-xl font-bold text-black">Waterfalls</h2>
                            <p class="text-xs md:text-sm text-gray-500">Taste the best of CamSur, from local favorites to iconic dishes.</p>
                        </div>
                    </div>
                    <div v-for="item in waterfalls" class="mt-5">
                    <Card class="hover:shadow-2xs">
                    <CardContent>
                        <img
                        v-if="item.images && item.images.length"
                        :src="item.images[0]?.full_url"
                        :alt="item.images[0].filename"
                        @error="(event) => {
                            const target = event.target as HTMLImageElement;
                            if (target) target.src = '/images/logo_blue.png';
                        }"
                        class="w-full rounded-t-xl h-90 object-cover"
                        />

                    </CardContent>
                    <CardTitle class="mx-5">
                        <h1>{{ item.title }}</h1>
                    </CardTitle>
                    <CardDescription class="mx-5 mb-5">
                        <p>{{ item.description }}</p>
                        <div class="mt-3 flex items-center gap-2 text-xs">
                            <HeartIcon class="h-4 w-4 md:h-5 md:w-5 text-gray-400" />
                            <span class="text-gray-500">{{ item.likes_count || '0' }}</span>
                            <span class="text-gray-400">|</span>
                            <CommentIcon class="h-4 w-4 md:h-5 md:w-5 text-gray-400" />
                            <span class="text-gray-500">{{ item.comments_count || '0' }}</span>
                            <span class="text-gray-400">|</span>
                            <ShareIcon class="h-4 w-4 md:h-5 md:w-5 text-gray-400" />
                            <span class="text-gray-500">{{ item.share_count || '0' }}</span>
                        </div>
                    </CardDescription>

                    </Card>
                </div>
            </section>
        </div>
    </div>
</template>
