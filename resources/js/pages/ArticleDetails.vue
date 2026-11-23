<template>
    <Head>
        <title>{{ seoTitle }}</title>
        <meta name="description" :content="seoDescription" />
        <link rel="canonical" :href="canonicalUrl" />

        <meta property="og:type" content="article" />
        <meta property="og:url" :content="canonicalUrl" />
        <meta property="og:title" :content="seoTitle" />
        <meta property="og:description" :content="seoDescription" />
        <meta property="og:image" :content="seoImage" />
        <meta property="og:image:alt" :content="pkg?.title || $t('articles.title')" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" :content="seoTitle" />
        <meta name="twitter:description" :content="seoDescription" />
        <meta name="twitter:image" :content="seoImage" />

        <component v-if="articleStructuredData" :is="'script'" type="application/ld+json" v-html="articleStructuredData"></component>
    </Head>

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
            <AppHeader :user="user" :isLoading="isLoadingUser" overlay :on-light="false" />

            <!-- <CategoryIcons /> -->
            <div v-if="loading" class="flex h-96 items-center justify-center">{{ $t('common.loading') }}</div>
            <div v-else-if="error" class="flex h-96 items-center justify-center text-red-500">{{ error }}</div>
            <div v-else class="mx-auto max-w-4xl px-4 py-4 md:p-4">
                <!-- Breadcrumb -->
                <Breadcrumbs :breadcrumbs="breadcrumbItems" class="mb-4" />
                <!-- Title -->
                <h1 class="mb-2 text-xl font-bold text-slate-900 md:text-2xl">{{ pkg.title }}</h1>
                <!-- Location and Date -->
                <!-- Info Row: Location, Heart, Comment, Share -->
                <div class="mb-4 flex flex-wrap items-center gap-3 text-slate-500 md:gap-6">
                    <div v-if="pkg.address" class="flex items-center gap-1">
                        <LocationIcon class="h-4 w-4 text-blue-500 md:h-5 md:w-5" />
                        <span class="text-xs text-slate-600 md:text-sm">{{ pkg.address }}</span>
                    </div>
                    <div class="flex items-center gap-1">
                        <span class="text-xs text-slate-600 md:text-sm">{{ $t('articles.published') }}</span>
                        <span class="text-xs font-medium text-slate-600 md:text-sm">
                            {{ formatDate(pkg.created_at) }}
                        </span>
                    </div>
                </div>

                <!-- Stats -->
                <div class="mb-4 flex flex-wrap items-center gap-3 text-slate-500 md:gap-6">
                    <div class="flex items-center gap-1">
                        <HeartIcon class="h-4 w-4 md:h-5 md:w-5" />
                        <span class="text-xs md:text-sm">6.5k</span>
                    </div>
                    <div class="flex items-center gap-1">
                        <CommentIcon class="h-4 w-4 md:h-5 md:w-5" />
                        <span class="text-xs md:text-sm">1.1k</span>
                    </div>
                    <div class="flex items-center gap-1">
                        <ShareIcon class="h-4 w-4 md:h-5 md:w-5" />
                        <span class="text-xs md:text-sm">974</span>
                    </div>
                </div>

                <!-- Image -->
                <div class="mb-6 flex flex-col gap-3 md:flex-row md:gap-4">
                    <div class="flex-1">
                        <img
                            :src="getImageUrl(pkg.images[0])"
                            :alt="pkg.images[0]?.alt_text || pkg.title"
                            class="h-48 w-full rounded-lg object-cover md:h-72 md:rounded-xl lg:h-96"
                            @error="onImageError($event)"
                        />
                    </div>
                    <div class="flex w-full flex-row gap-3 md:w-48 md:flex-col md:gap-4">
                        <img
                            v-if="pkg.images[1]"
                            :src="getImageUrl(pkg.images[1])"
                            :alt="pkg.images[1]?.alt_text || pkg.title"
                            class="h-24 w-1/2 rounded-lg object-cover md:h-32 md:w-full md:rounded-xl"
                            @error="onImageError($event)"
                        />
                        <img
                            v-if="pkg.images[2]"
                            :src="getImageUrl(pkg.images[2])"
                            :alt="pkg.images[2]?.alt_text || pkg.title"
                            class="h-24 w-1/2 rounded-lg object-cover md:h-32 md:w-full md:rounded-xl"
                            @error="onImageError($event)"
                        />
                    </div>
                </div>

                <!-- Tags Section -->
                <div v-if="pkg.tags && pkg.tags.length" class="mb-6">
                    <div class="flex flex-wrap gap-2">
                        <span
                            v-for="tag in pkg.tags"
                            :key="tag.id"
                            class="rounded-full px-3 py-1 text-sm font-medium"
                            :style="{ backgroundColor: tag.color || '#e0e7ef', color: '#fff' }"
                            :title="tag.description || tag.name"
                        >
                            {{ tag.name }}
                        </span>
                    </div>
                </div>

                <!-- Content -->
                <div class="max-w-none">
                    <div v-html="pkg.description" class="mb-4 text-slate-700"></div>
                </div>

                <!-- comments -->
                <Comments :id="pkg.id" :type="'article'" :user="user ?? undefined" />
            </div>
            <AppFooter />
        </div>
    </div>
</template>

<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import Breadcrumbs from '@/components/Breadcrumbs.vue';
import Comments from '@/components/Comments.vue';
import { t } from '@/utils/i18n';
import { limitSeoTitle } from '@/utils/seo';
import { Head } from '@inertiajs/vue3';
import axios from 'axios';
import { computed, onMounted, ref } from 'vue';
import CommentIcon from '../components/icons/CommentIcon.vue';
import HeartIcon from '../components/icons/HeartIcon.vue';
import LocationIcon from '../components/icons/LocationIcon.vue';
import ShareIcon from '../components/icons/ShareIcon.vue';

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

const props = defineProps<{ id: string; fallback?: any }>();
const pkg = ref<any | null>(props.fallback || null);

const SITE_URL = 'https://qa.book.visitcamsur.com';

const seoTitle = computed(() => {
    const title = pkg.value?.title || pkg.value?.name;
    return limitSeoTitle(title ? `${title} | VisitCamSur` : t('meta.articles.title'));
});

const seoDescription = computed(() => {
    const summary = pkg.value?.summary || pkg.value?.description || pkg.value?.excerpt;
    if (summary) {
        const text = String(summary)
            .replace(/<[^>]+>/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
        return text.length > 160 ? text.substring(0, 157) + '...' : text;
    }
    return t('meta.articles.description');
});

const seoImage = computed(() => {
    const first = pkg.value?.featured_image?.full_url || pkg.value?.featured_image?.url || pkg.value?.image || pkg.value?.images?.[0]?.url;
    if (first) {
        return first.startsWith('http') ? first : `https://admin.visitcamsur.com${first}`;
    }
    return `${SITE_URL}/images/Home%20Assets/bg1.png`;
});

const canonicalUrl = computed(() => `${SITE_URL}/articles/${props.id}`);

const articleStructuredData = computed(() => {
    if (!pkg.value) return '';

    const data: Record<string, any> = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: pkg.value.title || pkg.value.name,
        description: seoDescription.value,
        image: seoImage.value,
        url: canonicalUrl.value,
        publisher: {
            '@type': 'Organization',
            name: 'VisitCamSur',
            logo: {
                '@type': 'ImageObject',
                url: `${SITE_URL}/images/logo_blue.png`,
            },
        },
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': canonicalUrl.value,
        },
    };

    if (pkg.value.published_at || pkg.value.created_at) {
        data.datePublished = pkg.value.published_at || pkg.value.created_at;
    }
    if (pkg.value.updated_at) {
        data.dateModified = pkg.value.updated_at;
    }
    if (pkg.value.author) {
        data.author = {
            '@type': 'Person',
            name: pkg.value.author,
        };
    }

    return JSON.stringify(data);
});
const loading = ref(true);
const error = ref('');
const galleryIndex = ref(0);
const showFullDescription = ref(false);
const searchQuery = ref('');
const recommendations = ref<any[]>([]);
const cacheKey = `articleDetails_${props.id}`;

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

const wtdBreadcrumbs = [
    { title: t('nav.experiences'), href: '/experiences' },
    { title: t('articles.whatToDo'), href: '/what-to-do' },
    { title: pkg.value?.title || t('articles.details'), href: '#' },
];

const breadcrumbItems = computed(() => [
    { title: t('nav.experiences'), href: '/experiences' },
    { title: pkg.value?.title || t('articles.details'), href: '#' },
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
            fetchArticleDetails(false);
            return;
        }
    }
    await fetchArticleDetails(true);
});

async function fetchArticleDetails(updateCache = true) {
    try {
        const res = await fetch(`https://admin.visitcamsur.com/api/articles/${props.id}`, {
            headers: { Accept: 'application/json' },
        });
        if (!res.ok) throw new Error('Failed to fetch article details');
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
        error.value = t('errors.loadArticle');
    } finally {
        loading.value = false;
    }
}
</script>

<style scoped></style>
