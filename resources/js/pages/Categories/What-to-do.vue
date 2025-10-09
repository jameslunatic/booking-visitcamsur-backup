<script setup lang="ts">
import CommentIcon from '@/components/icons/CommentIcon.vue';
import HeartIcon from '@/components/icons/HeartIcon.vue';
import ShareIcon from '@/components/icons/ShareIcon.vue';
import Card from '@/components/ui/card/Card.vue';
import CardContent from '@/components/ui/card/CardContent.vue';
import CardDescription from '@/components/ui/card/CardDescription.vue';
import CardTitle from '@/components/ui/card/CardTitle.vue';
import { Link } from '@inertiajs/vue3';
import { computed } from 'vue';
const props = defineProps<{
    categoryData: any;
}>();
defineOptions({
    name: 'WhatToDo',
});
const activities = computed(() => {
    return props.categoryData?.filter((item: { category: { name: string } }) => item.category?.name === 'Activities') || [];
});
</script>
<template>
    <div
        class="relative flex min-h-screen flex-col bg-gradient-to-b from-[var(--color-skyblue)] via-[var(--color-skyblue-light)] to-transparent"
        style="background: linear-gradient(to bottom, var(--color-skyblue) 0%, var(--color-skyblue-light) 30%, transparent 60%)"
    >
        <!-- Background Image Overlay -->
        <div
            class="pointer-events-none absolute top-0 left-0 h-96 w-full bg-cover bg-center bg-no-repeat opacity-30"
            style="background-image: url('/images/bgg.png')"
        ></div>
        <div class="flex min-h-screen flex-col">
            <section class="container mx-auto mt-8 max-w-6xl flex-1 px-4 md:mt-10">
                <div class="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-0 md:mb-2">
                    <div>
                        <h1 class="text-lg font-bold text-black md:text-xl">What to Do?</h1>
                        <p class="text-xs text-slate-700 md:text-sm">From relaxing at the pristine beaches to extreme sports</p>
                    </div>
                </div>
                <div class="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    <div v-for="item in activities" :key="item.id">
                        <Card class="hover:shadow-lg">
                            <Link :href="route('articles.show', item.id)" :data="{ fallback: item }">
                                <CardContent>
                                    <img
                                        v-if="item.images && item.images.length"
                                        :src="item.images[0]?.full_url"
                                        :alt="item.images[0].filename"
                                        :onclick="route('articles.show', item.id)"
                                        @error="
                                            (event) => {
                                                const target = event.target as HTMLImageElement;
                                                if (target) target.src = '/images/logo_blue.png';
                                            }
                                        "
                                        class="h-50 w-full rounded-t-xl object-cover"
                                    />
                                </CardContent>
                            </Link>
                            <CardTitle class="mx-5">
                                <h1>{{ item.title }}</h1>
                            </CardTitle>
                            <CardDescription class="mx-5 mb-5">
                                <p class="truncate">{{ item.description }}</p>
                                <div class="mt-3 flex items-center gap-2 text-xs">
                                    <HeartIcon class="h-4 w-4 text-gray-400 md:h-5 md:w-5" />
                                    <span class="text-gray-500">{{ item.likes_count || '0' }}</span>
                                    <span class="text-gray-400">|</span>
                                    <CommentIcon class="h-4 w-4 text-gray-400 md:h-5 md:w-5" />
                                    <span class="text-gray-500">{{ item.comments_count || '0' }}</span>
                                    <span class="text-gray-400">|</span>
                                    <ShareIcon class="h-4 w-4 text-gray-400 md:h-5 md:w-5" />
                                    <span class="text-gray-500">{{ item.share_count || '0' }}</span>
                                </div>
                            </CardDescription>
                        </Card>
                    </div>
                </div>
            </section>
        </div>
    </div>
</template>
