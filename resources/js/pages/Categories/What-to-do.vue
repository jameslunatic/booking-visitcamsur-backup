<script setup lang="ts">
import { computed } from 'vue';
import HeartIcon from '@/components/icons/HeartIcon.vue';
import CommentIcon from '@/components/icons/CommentIcon.vue';
import ShareIcon from '@/components/icons/ShareIcon.vue';
import Card from '@/components/ui/card/Card.vue'
import CardContent from '@/components/ui/card/CardContent.vue';
import CardTitle from '@/components/ui/card/CardTitle.vue';
import CardDescription from '@/components/ui/card/CardDescription.vue';
import { Link } from '@inertiajs/vue3';
const props = defineProps<{
    categoryData: any
}>();
defineOptions({
  name: "WhatToDo"
})
const activities = computed(() => {
  return props.categoryData?.filter((item: { category: { name: string; }; }) => item.category?.name === 'Activities') || []
})
</script>
<template>
<div class="flex min-h-screen flex-col bg-white wtd-fixed-theme w-full max-w-full overflow-x-hidden">
    <section class="container mx-auto mt-8 md:mt-10 max-w-6xl w-full flex-1 px-4 overflow-x-hidden">
            <div class="mb-4 md:mb-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
                <div>
                    <h1 class="text-lg md:text-xl font-bold text-black">What to Do?</h1>
                    <p class="text-xs md:text-sm text-gray-500">From relaxing at the pristine beaches to extreme sports</p>
                </div>
            </div>
            <div class="mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                <div v-for="item in activities" :key="item.id">
                    <Card
                      class="hover:shadow-lg wtd-card bg-white border border-gray-200 text-slate-900 dark:!bg-white dark:!text-slate-900 dark:!border-gray-200"
                    >
                        <Link :href="route('articles.show', item.id)" :data="{ fallback: item }">
                            <CardContent class="bg-white dark:!bg-white">
                                <img 
                                v-if="item.images && item.images.length" 
                                :src="item.images[0]?.full_url" 
                                :alt="item.images[0].filename"
                                :onclick="route('articles.show', item.id)" 
                                @error="(event) => {
                                    const target = event.target as HTMLImageElement;
                                    if (target) target.src = '/images/logo_blue.png';
                                }"
                                class="w-full rounded-t-xl h-50 object-cover"
                                />
                                
                            </CardContent>
                        </Link>
                        <CardTitle class="mx-5 text-slate-900 dark:!text-slate-900">
                            <h1>{{ item.title }}</h1>
                        </CardTitle>
                        <CardDescription class="mx-5 mb-5 text-slate-700 dark:!text-slate-700">
                            <p class="truncate">{{ item.description }}</p>
                            <div class="mt-3 flex items-center gap-2 text-xs">
                                <HeartIcon class="h-4 w-4 md:h-5 md:w-5 text-gray-400 dark:!text-slate-500" />
                                <span class="text-gray-500 dark:!text-slate-500">{{ item.likes_count || '0' }}</span>
                                <span class="text-gray-400 dark:!text-slate-400">|</span>
                                <CommentIcon class="h-4 w-4 md:h-5 md:w-5 text-gray-400 dark:!text-slate-500" />
                                <span class="text-gray-500 dark:!text-slate-500">{{ item.comments_count || '0' }}</span>
                                <span class="text-gray-400 dark:!text-slate-400">|</span>
                                <ShareIcon class="h-4 w-4 md:h-5 md:w-5 text-gray-400 dark:!text-slate-500" />
                                <span class="text-gray-500 dark:!text-slate-500">{{ item.share_count || '0' }}</span>
                            </div>
                        </CardDescription>
                    </Card>
                </div>
            </div>
    </section>
</div>

</template>

<style scoped>
/* Fixed light theme to ignore global dark mode */
.wtd-fixed-theme {
  background: #ffffff !important;
  color: #0f172a !important; /* slate-900 */
  /* Force light values for shadcn variables used by bg-card and text-card-foreground */
  --background: 0 0% 100% !important;
  --foreground: 222.2 84% 4.9% !important;
  --card: 0 0% 100% !important;
  --card-foreground: 222.2 84% 4.9% !important;
  --muted: 210 40% 96.1% !important;
  --muted-foreground: 215.4 16.3% 46.9% !important;
  --border: 214.3 31.8% 91.4% !important;
  /* Prevent horizontal overflow that can reveal page background */
  width: 100%;
  overflow-x: hidden;
  position: relative;
}

.wtd-card {
  background: #ffffff !important;
  color: #0f172a !important;
  border: 1px solid #e5e7eb !important; /* gray-200 */
  border-radius: 0.75rem;
}

/* Make sure inner elements stay light regardless of dark mode */
.wtd-card :deep(*) {
  --tw-bg-opacity: 1;
  --tw-text-opacity: 1;
}
.wtd-card :deep(h1),
.wtd-card :deep(h2),
.wtd-card :deep(p),
.wtd-card :deep(span) {
  color: #0f172a !important;
}
.wtd-card :deep(.text-gray-500),
.wtd-card :deep(.text-gray-400) {
  color: #64748b !important; /* slate-500 */
}
.wtd-card :deep([class*="bg-"]) {
  background-color: #ffffff !important;
}

.wtd-card :deep(img) { display: block; }
.wtd-card :deep(.rounded-t-xl) { background: #ffffff !important; }
</style>

<!-- Minimal global fallback to prevent horizontal scroll revealing dark body background -->
<style>
html, body { overflow-x: hidden; }
</style>