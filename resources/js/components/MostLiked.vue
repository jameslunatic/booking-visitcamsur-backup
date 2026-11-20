<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { Link } from '@inertiajs/vue3';
import HeartIcon from '../components/icons/HeartIcon.vue';
import CommentIcon from '../components/icons/CommentIcon.vue';

const entities = ref<any[]>([]);
const loading = ref(true);

onMounted(() => {
    fetchMostLiked();
});

// TODO: fix getting image
function getArticleImage(pkg: any) {
    if (pkg.icon) return pkg.icon;
    return '/images/logo_blue.png';
}

async function fetchMostLiked() {
    loading.value = true;
    try {
        const res = await fetch(`https://admin.visitcamsur.com/api/likes/most-liked`, {
            headers: { Accept: 'application/json' },
        });
        if (!res.ok) throw new Error('Failed to fetch package details');
        const data = await res.json();
        entities.value = data.data;
    } catch (error) {
        entities.value = [];
    } finally {
        loading.value = false;
    }
}

function getPackageImage(pkg: any) {
    if (pkg.featured_image && pkg.featured_image.full_url) return pkg.featured_image.full_url;
    if (pkg.images && pkg.images.length > 0 && pkg.images[0].full_url) return pkg.images[0].full_url;
    if (pkg.images && pkg.images.length > 0 && pkg.images[0].url) return pkg.images[0].url;
    return '/images/logo_blue.png';
}
</script>

<template>
    <h2>Most Liked Widget</h2>
    <div v-if="loading">{{ $t('common.loading') }}</div>
    <div v-else-if="entities.length" class="flex flex-col gap-6 md:gap-8">
        <div v-for="pkg in entities" :key="pkg.id">
            <Link v-if="pkg.type == 'article'"
                :key="pkg.resource.id"
                :href="route('articles.show', pkg.resource.id)"
                class="relative flex flex-col md:flex-row h-full min-h-[16rem] md:min-h-[14rem] overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-lg"
            >
                <!-- Left: Details -->
                <div class="flex flex-1 flex-col p-4 md:p-6 justify-between">
                    <div>
                        <div v-if="pkg.resource.location" class="mb-1 text-xs text-gray-500 flex items-center gap-1">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke-width="1.5"
                                stroke="currentColor"
                                class="h-4 w-4 text-gray-700"
                            >
                                <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                                />
                            </svg>
                            <span class="line-clamp-1">{{ pkg.resource.location || '' }}</span>
                        </div>
                        <div class="mb-2 font-semibold text-lg md:text-xl text-gray-800 line-clamp-2">{{ pkg.resource.title || pkg.resource.name }}</div>
                        <div class="mb-2 line-clamp-3 text-sm text-gray-600">{{ pkg.resource.description || pkg.resource.summary || '' }}</div>
                    </div>
                    <div class="flex items-center gap-4 text-xs text-gray-500 mt-2">
                        <div class="flex items-center gap-1">
                            <svg class="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z"/>
                            </svg>
                            <span>{{ pkg.resource.created_at ? new Date(pkg.resource.created_at).toLocaleDateString() : '' }}</span>
                        </div>
                        <div class="flex items-center gap-1">
                            <svg class="h-4 w-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656l-7.071 7.071a1 1 0 01-1.414 0l-7.071-7.07a4 4 0 010-5.657z"/>
                            </svg>
                            <span>{{ pkg.resource.likes_count || 0 }} Likes</span>
                        </div>
                        <div class="flex items-center gap-1">
                            <svg class="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17 8h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2m10-4v4m0 0L12 15m0 0L7 10"/>
                            </svg>
                            <span>{{ pkg.resource.comments || pkg.resource.comment_count || 0 }} Comments</span>
                        </div>
                    </div>
                </div>
                <!-- Right: Image -->
                <div
                    class="md:w-1/3 w-full aspect-square flex items-center justify-center overflow-hidden rounded-b-xl md:rounded-r-xl md:rounded-bl-none bg-gray-200"
                >
                    <img
                        :src="getArticleImage(pkg.resource)"
                        :alt="pkg.resource.title || pkg.resource.name"
                        class="h-full w-full object-cover"
                        @error="(event) => {
                            const target = event.target as HTMLImageElement;
                            if (target) target.src = '/images/logo_blue.png';
                        }"
                    />
                    <template v-if="pkg.resource.status && ['special offer', 'discounted', 'discount', 'offer'].includes(pkg.resource.status.toLowerCase())">
                        <div class="absolute top-2 left-2 rounded bg-blue-600 px-2 py-1 text-xs font-semibold text-white capitalize">
                            {{ pkg.resource.status }}
                        </div>
                    </template>
                </div>
            </Link>
            <Link v-else-if="pkg.type == 'tour_package'"
                :key="`tour_package_${pkg.resource.id}`"
                :href="route('packages.show', pkg.resource.id)"
                class="relative flex h-full min-h-[16rem] md:min-h-[20rem] flex-col overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-lg"
            >
                <div class="relative mb-3 flex h-88 md:h-96 items-center justify-center overflow-hidden rounded bg-gray-200">
                    <img
                        :src="getPackageImage(pkg.resource)"
                        :alt="pkg.resource.title || pkg.resource.name"
                        class="h-full w-full object-cover"
                        @error="(event) => {
                            const target = event.target as HTMLImageElement;
                            if (target) target.src = '/images/logo_blue.png';
                        }"
                    />
                    
                    <template v-if="pkg.resource.status && ['special offer', 'discounted', 'discount', 'offer'].includes(pkg.resource.status.toLowerCase())">
                        <div class="absolute top-2 left-2 rounded bg-blue-600 px-2 py-1 text-xs font-semibold text-white capitalize">
                            {{ pkg.resource.status }}
                        </div>
                    </template>
                </div>
                <div class="flex flex-1 flex-col p-3 md:p-4">
                    <div class="mb-1 font-semibold text-sm md:text-base text-gray-800 line-clamp-2">{{ pkg.resource.title || pkg.resource.name }}</div>
                    <!-- address -->
                    <div class="mb-2 flex items-center gap-1 text-xs text-gray-500">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke-width="1.5"
                            stroke="currentColor"
                            class="h-3 w-3 md:h-4 md:w-4 text-gray-700"
                        >
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                            />
                        </svg>
                        <span class="line-clamp-1">{{ pkg.resource.location || '' }}</span>
                    </div>
                    <!-- description -->
                    <div class="mb-2 line-clamp-3 text-xs text-gray-600">{{ pkg.resource.description || pkg.resource.summary || '' }}</div>
                    <!-- socials stats -->
                    <div class="mb-2 flex items-center gap-2 text-xs">
                        <span v-if="(pkg.resource.rating || pkg.resource.average_rating) > 0" class="flex items-center gap-0.5 text-yellow-500">
                            <svg class="h-3 w-3 md:h-4 md:w-4" fill="currentColor" viewBox="0 0 20 20">
                                <path
                                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z"
                                />
                            </svg>
                            {{ pkg.resource.rating || pkg.resource.average_rating }}
                        </span>
                        <span v-if="(pkg.resource.rating || pkg.resource.average_rating) > 0" class="text-gray-400">|</span>
                        <HeartIcon class="h-4 w-4 md:h-5 md:w-5 text-gray-400" />
                        <span class="text-gray-500">{{ pkg.resource.likes_count || '0' }}</span>
                        <span class="text-gray-400">|</span>
                        <CommentIcon class="h-4 w-4 md:h-5 md:w-5 text-gray-400" />
                        <span class="text-gray-500">{{ pkg.resource.comments_count || '0' }}</span>
                    </div>
                </div>
            </Link>
        </div>
    </div>
    <div v-else>
        {{ $t('common.noResultsFound') }}
    </div>
</template>
