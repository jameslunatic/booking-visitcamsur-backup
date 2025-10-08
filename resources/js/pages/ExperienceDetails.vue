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
            <AppHeader :user="user" :isLoading="isLoadingUser"/>

            <!-- <CategoryIcons /> -->
            <div v-if="loading" class="flex h-96 items-center justify-center">Loading...</div>
            <div v-else-if="error" class="flex h-96 items-center justify-center text-red-500">{{ error }}</div>
            <div v-else class="mx-auto max-w-6xl px-4 py-4 md:p-4">
                <!-- Breadcrumb -->
                <Breadcrumbs :breadcrumbs="breadcrumbItems" class="mb-4" />

                <!-- Title -->
                <h1 class="mb-2 text-xl md:text-2xl font-bold text-gray-900">{{ pkg.title }}</h1>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    <!-- Main Article (2/3 width) -->
                    <div class="md:col-span-2">
                        <!-- Thumbnail -->
                        <!-- Image -->
                        <div class="mb-6 flex flex-col md:flex-row gap-3 md:gap-4">
                            <div class="flex-1">
                                <img
                                    :src="getImageUrl(pkg.articles[currentArticle].images[0])"
                                    :alt="pkg.articles[currentArticle].images[0]?.alt_text || pkg.articles[currentArticle].title"
                                    class="h-48 md:h-72 lg:h-96 w-full rounded-lg md:rounded-xl object-cover"
                                    @error="onImageError($event)"
                                />
                            </div>
                            <div class="flex flex-row md:flex-col gap-3 md:gap-4 w-full md:w-48">
                                <img
                                    v-if="pkg.articles[currentArticle].images[1]"
                                    :src="getImageUrl(pkg.articles[currentArticle].images[1])"
                                    :alt="pkg.articles[currentArticle].images[1]?.alt_text || pkg.articles[currentArticle].title"
                                    class="h-24 md:h-32 w-1/2 md:w-full rounded-lg md:rounded-xl object-cover"
                                    @error="onImageError($event)"
                                />
                                <img
                                    v-if="pkg.articles[currentArticle].images[2]"
                                    :src="getImageUrl(pkg.articles[currentArticle].images[2])"
                                    :alt="pkg.articles[currentArticle].images[2]?.alt_text || pkg.articles[currentArticle].title"
                                    class="h-24 md:h-32 w-1/2 md:w-full rounded-lg md:rounded-xl object-cover"
                                    @error="onImageError($event)"
                                />
                            </div>
                        </div>
                        <!-- Title -->
                        <h1 class="mb-2 text-2xl font-bold text-gray-900">{{ pkg.articles[currentArticle].title }}</h1>
                        <!-- Content -->
                        <div class="mb-4 text-gray-700" v-html="pkg.articles[currentArticle].description"></div>

                        <!-- TODO: does not work, maybe experiences don't support comments. An alternative is to use the comments from the article-->
                        <!-- Comments Section -->
                        <!-- <Comments :id="pkg.id" :type="'experience'" /> -->

                        <!-- Comments Section For Main Article-->
                        <Comments :id="pkg.articles[currentArticle].id" :type="'article'"  :user="user ?? undefined" />
                    </div>
                    <!-- Sidebar Articles (1/3 width) -->
                    <div class="md:col-span-1 max-h-screen overflow-y-auto overflow-x-hidden">
                    <h2 class="mb-4 text-lg font-semibold text-gray-800">Related Articles</h2>
                    <div v-if="(pkg.articles.length - 1) >= 1 ">
                        <Link
                            v-for="(item, index) in pkg.articles"
                            :key="item.id"
                            class="flex items-center gap-3 mb-4 p-2 rounded hover:bg-gray-50 transition"
                            :href="route('experiences.show', [props.id, item.id])"
                            @click="currentArticle = index"
                            preserve-state
                            preserve-scroll
                        >
                            <img
                                :src="getImageUrl(item.images[currentArticle])"
                                alt="Thumbnail"
                                class="w-16 h-16 object-cover rounded"
                                @error="onImageError"
                            />
                            <div>
                                <div class="font-medium text-gray-900">{{ item.title }}</div>
                            </div>
                        </Link>
                    </div>
                    <div v-else class="text-gray-400">No related articles found.</div>
                </div>
                </div>
            </div>
            <AppFooter />
        </div>
    </div>
</template>

<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import Breadcrumbs from '@/components/Breadcrumbs.vue';
import CategoryIcons from '../components/CategoryIcons.vue';
import LocationIcon from '../components/icons/LocationIcon.vue';
import HeartIcon from '../components/icons/HeartIcon.vue';
import CommentIcon from '../components/icons/CommentIcon.vue';
import ShareIcon from '../components/icons/ShareIcon.vue';
import { computed, onMounted, ref, watch } from 'vue';
import { Link, router } from '@inertiajs/vue3';
import axios from 'axios';
import Comments from '@/components/Comments.vue';
const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

onMounted(() => {
    fetchUser();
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
        const res = await axios.get(`${API_BASE}/user`);
        user.value = res.data;
        console.log(user.value)
    } catch (err) {
        console.error('Invalid token or expired', err);
        // logout();
    } finally {
        isLoadingUser.value = false;
    }
};

const props = defineProps<{ id: [String, Number]; fallback?: any ; articleID: [String, Number] }>();

const pkg = ref<any | null>(props.fallback || null);
const loading = ref(true);
const error = ref('');
const galleryIndex = ref(0);
const showFullDescription = ref(false);
const searchQuery = ref('');
const recommendations = ref<any[]>([]);
const currentArticle = ref(0);


const cacheKey = `experienceDetails_${props.id}`;

function formatDate(dateString: string): string {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString; // fallback if invalid
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}

function getImageUrl(img: any) {
    if (!img) return '/images/logo_blue.png';
    if (img.full_url) return img.full_url;
    if (img.url) return img.url;
    return '/images/logo_blue.png';
}

function onImageError(event: Event) {
    const t = event.target as HTMLImageElement;
    if (t) t.src = '/images/logo_blue.png';
}

const breadcrumbItems = computed(() => [
    { title: 'Experiences', href: '/experiences' },
    { title: pkg.value?.title || 'Experience Details', href: '#' }
]);

onMounted(async () => {
    loading.value = true;
    error.value = '';
    // Try cache first
    const cache = localStorage.getItem(cacheKey);
    if (cache) {
        const parsed = JSON.parse(cache);
        if (parsed.timestamp && Date.now() - parsed.timestamp < 10 * 60 * 1000) {
            // 10 min
            pkg.value = parsed.data;
            loading.value = false;
            // Fetch fresh in background but don't overwrite current data
            fetchExperienceDetails(false);
            return;
        }
    }
    await fetchExperienceDetails(true);
});

async function fetchExperienceDetails(updateCache = true) {
    try {
        const res = await fetch(`${API_BASE}/experiences/${props.id}`, {
            headers: { Accept: 'application/json' },
        });
        if (!res.ok) throw new Error('Failed to fetch experience details');
        const data = await res.json();

        // Only update pkg.value if we're not in background refresh mode
        if (updateCache) {
            pkg.value = data.data || data;
        }
        // Fallback for missing fields
        if (props.fallback) {
            if (!pkg.value.average_rating && props.fallback.average_rating) {
                pkg.value.average_rating = props.fallback.average_rating;
            }
            if (!pkg.value.total_reviews && props.fallback.total_reviews) {
                pkg.value.total_reviews = props.fallback.total_reviews;
            }
        }

        // Save to cache
        if (updateCache) {
            localStorage.setItem(
                cacheKey,
                JSON.stringify({
                    data: pkg.value,
                    timestamp: Date.now(),
                }),
            );
        }
    } catch (e: any) {
        // If fetch fails, use fallback if available
        if (props.fallback) {
            pkg.value = props.fallback;
        }
        error.value = e.message || 'Error loading experience';
    } finally {
        loading.value = false;
    }
}
</script>

<style scoped></style>
