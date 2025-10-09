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
            <AppHeader :user="user" :isLoading="isLoadingUser" />

            <!-- <CategoryIcons /> -->
            <section class="container mx-auto mt-8 max-w-6xl flex-1 px-4 md:mt-10">
                <!-- Temporary Search Input -->
                <div class="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-0 md:mb-2">
                    <div>
                        <h2 class="text-lg font-bold text-black md:text-xl">CamSur Articles</h2>
                        <p class="text-xs text-gray-500 md:text-sm">Curated articles for the perfect CamSur adventure</p>
                    </div>
                </div>
                <div class="relative mb-4 w-full max-w-md">
                    <input
                        v-model="searchQuery"
                        type="text"
                        placeholder="Search articles..."
                        class="w-full rounded-lg border border-gray-300 bg-gray-50 py-2 pr-4 pl-10 text-black transition focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                    <span class="absolute top-1/2 left-3 -translate-y-1/2 transform text-gray-400">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="2"
                                d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
                            />
                        </svg>
                    </span>
                </div>
                <template v-if="loadingArticles">
                    <div class="flex flex-col gap-6 md:gap-8">
                        <div v-for="n in 4" :key="n" class="h-96 animate-pulse rounded-xl bg-gray-100 md:h-112"></div>
                    </div>
                </template>
                <template v-else>
                    <div class="flex flex-col gap-6 md:gap-8">
                        <!-- revise article widgets -->
                        <Link
                            v-for="pkg in filteredArticles"
                            :key="pkg.id"
                            :href="route('articles.show', pkg.id)"
                            :data="{ fallback: pkg }"
                            class="relative flex h-full min-h-[16rem] flex-col overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-lg md:min-h-[14rem] md:flex-row"
                        >
                            <!-- Left: Details -->
                            <div class="flex flex-1 flex-col justify-between p-4 md:p-6">
                                <div>
                                    <div v-if="pkg.location" class="mb-1 flex items-center gap-1 text-xs text-gray-500">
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
                                        <span class="line-clamp-1">{{ pkg.location || '' }}</span>
                                    </div>
                                    <div class="mb-2 line-clamp-2 text-lg font-semibold text-gray-800 md:text-xl">{{ pkg.title || pkg.name }}</div>
                                    <div class="mb-2 line-clamp-3 text-sm text-gray-600">{{ pkg.description || pkg.summary || '' }}</div>
                                </div>
                                <div class="mt-2 flex items-center gap-4 text-xs text-gray-500">
                                    <div class="flex items-center gap-1">
                                        <svg class="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                                stroke-width="1.5"
                                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z"
                                            />
                                        </svg>
                                        <span>{{ pkg.created_at ? new Date(pkg.created_at).toLocaleDateString() : '' }}</span>
                                    </div>
                                    <div class="flex items-center gap-1">
                                        <svg class="h-4 w-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                                            <path
                                                d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656l-7.071 7.071a1 1 0 01-1.414 0l-7.071-7.07a4 4 0 010-5.657z"
                                            />
                                        </svg>
                                        <span>{{ pkg.likes || pkg.like_count || 0 }} Likes</span>
                                    </div>
                                    <div class="flex items-center gap-1">
                                        <svg class="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                                stroke-width="1.5"
                                                d="M17 8h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2m10-4v4m0 0L12 15m0 0L7 10"
                                            />
                                        </svg>
                                        <span>{{ pkg.comments || pkg.comment_count || 0 }} Comments</span>
                                    </div>
                                </div>
                            </div>
                            <!-- Right: Image -->
                            <div
                                class="flex aspect-square w-full items-center justify-center overflow-hidden rounded-b-xl bg-gray-200 md:w-1/3 md:rounded-r-xl md:rounded-bl-none"
                            >
                                <img
                                    :src="getArticleImage(pkg)"
                                    :alt="pkg.title || pkg.name"
                                    class="h-full w-full object-cover"
                                    @error="
                                        (event) => {
                                            const target = event.target as HTMLImageElement;
                                            if (target) target.src = '/images/logo_blue.png';
                                        }
                                    "
                                />
                                <template
                                    v-if="pkg.status && ['special offer', 'discounted', 'discount', 'offer'].includes(pkg.status.toLowerCase())"
                                >
                                    <div class="absolute top-2 left-2 rounded bg-blue-600 px-2 py-1 text-xs font-semibold text-white capitalize">
                                        {{ pkg.status }}
                                    </div>
                                </template>
                            </div>
                        </Link>
                    </div>

                    <!-- TODO: Currently not working, API for articles does not support pagination -->
                    <!-- Pagination Controls -->
                    <!-- <div class="col-span-full mt-6 flex justify-center gap-3 md:gap-4">
                        <button
                            class="rounded bg-gray-200 px-3 md:px-4 py-2 font-semibold text-sm text-gray-700 disabled:opacity-50"
                            :disabled="currentPage === 1 || loadingArticles"
                            @click="fetchArticles(currentPage - 1)"
                        >
                            Previous
                        </button>
                        <span class="flex items-center text-sm text-gray-600">Page {{ currentPage }} of {{ lastPage }}</span>
                        <button
                            class="rounded bg-gray-200 px-3 md:px-4 py-2 font-semibold text-sm text-gray-700 disabled:opacity-50"
                            :disabled="currentPage === lastPage || loadingArticles"
                            @click="fetchArticles(currentPage + 1)"
                        >
                            Next
                        </button>
                    </div> -->
                </template>
            </section>
            <AppFooter />
        </div>
    </div>
</template>

<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import { Link } from '@inertiajs/vue3';
import axios from 'axios';
import { computed, onMounted, ref } from 'vue';

const articles = ref<any[]>([]);
const loadingArticles = ref(true);
const articlesError = ref('');

const currentPage = ref(1);
const lastPage = ref(1);
const searchQuery = ref('');

const filteredArticles = computed(() => {
    const keywords = searchQuery.value.toLowerCase().split(' ').filter(Boolean);

    if (keywords.length === 0) return articles.value;

    return articles.value.filter((a) => {
        // lowercase and concatenate the title and description
        const haystack = (a.title?.toLowerCase() || '') + ' ' + (a.description?.toLowerCase() || '');

        return keywords.every((kw) => haystack.includes(kw));
    });
});

async function fetchArticles(page = 1, useCache = true) {
    loadingArticles.value = true;
    articlesError.value = '';
    // Try cache first
    if (useCache) {
        const cache = localStorage.getItem('articleList');
        if (cache) {
            const parsed = JSON.parse(cache);
            if (parsed.timestamp && Date.now() - parsed.timestamp < 10 * 60 * 1000) {
                // 10 min
                articles.value = parsed.data;
                currentPage.value = parsed.currentPage;
                lastPage.value = parsed.lastPage;
                loadingArticles.value = false;
                // Fetch fresh in background
                fetchArticles(page, false);
                return;
            }
        }
    }
    try {
        const res = await fetch(`https://admin.visitcamsur.com/api/articles`, {
            headers: {
                Accept: 'application/json',
            },
        });
        if (!res.ok) throw new Error('Failed to fetch articles');
        const data = await res.json();
        articles.value = Array.isArray(data.data) ? data.data : data;
        currentPage.value = data.current_page || 1;
        lastPage.value = data.last_page || 1;
        // Save to cache
        localStorage.setItem(
            'articleList',
            JSON.stringify({
                data: articles.value,
                currentPage: currentPage.value,
                lastPage: lastPage.value,
                timestamp: Date.now(),
            }),
        );
    } catch (e: any) {
        articlesError.value = e.message || 'Error loading tour articles';
        // Try cache as fallback
        const cache = localStorage.getItem('articleList');
        if (cache) {
            const parsed = JSON.parse(cache);
            articles.value = parsed.data;
            currentPage.value = parsed.currentPage;
            lastPage.value = parsed.lastPage;
        }
    } finally {
        loadingArticles.value = false;
    }
}

onMounted(() => {
    fetchUser();
    fetchArticles();
});
const user = ref(null);
const isLoadingUser = ref(true);

const fetchUser = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
        isLoadingUser.value = false;
        return;
    }

    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

    try {
        const res = await axios.get('https://www.visitcamsur.com/api/user');
        user.value = res.data;
        console.log(user.value);
    } catch (err) {
        console.error('Invalid token or expired', err);
        // logout();
    } finally {
        isLoadingUser.value = false;
    }
};

function getArticleImage(pkg: any) {
    if (pkg.featured_image && pkg.featured_image.full_url) return pkg.featured_image.full_url;
    if (pkg.images && pkg.images.length > 0 && pkg.images[0].full_url) return pkg.images[0].full_url;
    if (pkg.images && pkg.images.length > 0 && pkg.images[0].url) return pkg.images[0].url;
    return '/images/logo_blue.png';
}
</script>
