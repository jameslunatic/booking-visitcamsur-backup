<script setup lang="ts">
import ZeachBarBanner from '@/components/CWC/ZeachBarBanner.vue';
import { Head, router } from '@inertiajs/vue3';
import axios from 'axios';
import { computed, onMounted, ref } from 'vue';

const props = defineProps<{
    id: string | number;
}>();

const user = ref(null);
const isLoadingUser = ref(true);

const fetchUser = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
        isLoadingUser.value = false;
        return;
    }
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
};

const menuItem = ref<any>(null);
const relatedItems = ref<any[]>([]);
const categoryList = ref<any[]>([]);
const isLoading = ref(true);
const error = ref('');
const selectedImageIndex = ref(0);
const cwcApiBase = `${import.meta.env.VITE_EXTERNAL_API_BASE.replace(/\/+$/, '')}/cwc/api`;
const seoTitle = computed(() => {
    const suffix = ' | VisitCamSur';
    const name = menuItem.value?.name || 'Zeach Bar Menu Item';
    return `${name.slice(0, 60 - suffix.length).trim()}${suffix}`;
});
const seoDescription = computed(() => {
    const description = menuItem.value?.description;
    return typeof description === 'string' && description.trim()
        ? description.trim().slice(0, 160)
        : 'View dish details, photos, and current pricing from the Zeach Bar menu at CWC.';
});
const seoImage = computed(() => getImageUrl(menuItem.value));

const fetchCategories = async () => {
    try {
        const res = await axios.get(`${cwcApiBase}/public-menu-categories`);
        categoryList.value = res.data.data || res.data;
    } catch (err) {
        console.error('Failed to fetch categories', err);
    }
};

const fetchMenuItem = async () => {
    isLoading.value = true;
    error.value = '';
    try {
        const [menuRes] = await Promise.all([axios.get(`${cwcApiBase}/public-menu`), fetchCategories()]);
        const allItems = menuRes.data.data || menuRes.data;
        const item = allItems.find((i: any) => i.id === parseInt(props.id as string));

        if (!item) {
            error.value = 'Menu item not found';
            return;
        }

        menuItem.value = item;

        const categoryItems = allItems.filter((i: any) => i.category_id === item.category_id && i.id !== item.id);
        relatedItems.value = categoryItems.slice(0, 8);
    } catch (err) {
        console.error('Failed to fetch menu item', err);
        error.value = 'Failed to load menu item';
    } finally {
        isLoading.value = false;
    }
};

const getCategoryName = (categoryId: number | null) => {
    if (!categoryId) return 'Category';
    const category = categoryList.value.find((cat: any) => cat.id === categoryId);
    return category?.name || `Category ${categoryId}`;
};

onMounted(() => {
    fetchUser();
    fetchMenuItem();
});

const getImageUrl = (item: any) => {
    if (item?.image_url) return item.image_url;
    if (item?.additional_image_urls && item.additional_image_urls.length > 0) {
        return item.additional_image_urls[0];
    }
    return '/images/logo_blue.png';
};

const getAllImages = (item: any) => {
    const images: string[] = [];
    if (item?.image_url) images.push(item.image_url);
    if (item?.additional_image_urls) {
        images.push(...item.additional_image_urls);
    }
    return images.length > 0 ? images : ['/images/logo_blue.png'];
};

const getCurrentImage = (item: any) => {
    const images = getAllImages(item);
    return images[selectedImageIndex.value] || images[0] || '/images/logo_blue.png';
};

const selectImage = (index: number) => {
    selectedImageIndex.value = index;
};

const formatPrice = (price: string | number) => {
    const numPrice = typeof price === 'string' ? parseFloat(price) : price;
    return `₱ ${numPrice.toFixed(2)}`;
};

const goToMenuItem = (itemId: number) => {
    router.visit(`/cwc/zeach-bar/${itemId}`);
};

const goBack = () => {
    router.visit('/cwc/zeach-bar');
};
</script>
<template>
    <div>
        <Head :title="seoTitle">
            <meta name="description" :content="seoDescription" />
            <meta property="og:type" content="product" />
            <meta property="og:title" :content="seoTitle" />
            <meta property="og:description" :content="seoDescription" />
            <meta property="og:image" :content="seoImage" />
            <meta property="og:image:alt" :content="menuItem?.name || 'Zeach Bar menu item'" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" :content="seoTitle" />
            <meta name="twitter:description" :content="seoDescription" />
            <meta name="twitter:image" :content="seoImage" />
        </Head>
        <div class="relative">
            <ZeachBarBanner :user="user" :isLoadingUser="isLoadingUser" :showSearch="false" />

            <div class="container mx-auto px-3 py-4 sm:px-4 sm:py-6 md:px-6 md:py-8">
                <button
                    @click="goBack"
                    class="mb-4 flex cursor-pointer items-center gap-2 text-sm text-gray-700 transition-colors hover:text-black sm:mb-6 sm:text-base"
                >
                    <svg class="h-4 w-4 sm:h-5 sm:w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to Menu
                </button>

                <div v-if="isLoading">
                    <div class="mb-8 grid grid-cols-1 gap-4 sm:mb-10 sm:gap-6 md:mb-12 md:gap-8 lg:grid-cols-2">
                        <div>
                            <div class="mb-3 sm:mb-4">
                                <div class="skeleton-shimmer h-64 w-full rounded-lg bg-gray-200 sm:h-80 sm:rounded-xl md:h-96"></div>
                            </div>
                            <div class="grid grid-cols-2 gap-2 sm:grid-cols-4">
                                <div
                                    v-for="i in 4"
                                    :key="i"
                                    class="skeleton-shimmer h-16 w-full rounded-md bg-gray-200 sm:h-20 sm:rounded-lg md:h-24"
                                ></div>
                            </div>
                        </div>

                        <div>
                            <div class="skeleton-shimmer mb-3 h-8 w-3/4 rounded bg-gray-200 sm:mb-4 sm:h-10 md:h-12"></div>
                            <div class="skeleton-shimmer mb-4 h-10 w-32 rounded bg-gray-200 sm:mb-6 sm:h-12 md:h-14"></div>
                            <div class="mb-4 sm:mb-6">
                                <div class="skeleton-shimmer mb-2 h-6 w-32 rounded bg-gray-200 sm:h-7"></div>
                                <div class="skeleton-shimmer mb-2 h-4 w-full rounded bg-gray-200 sm:h-5"></div>
                                <div class="skeleton-shimmer mb-2 h-4 w-5/6 rounded bg-gray-200 sm:h-5"></div>
                                <div class="skeleton-shimmer h-4 w-4/6 rounded bg-gray-200 sm:h-5"></div>
                            </div>
                            <div class="skeleton-shimmer h-8 w-24 rounded-full bg-gray-200"></div>
                        </div>
                    </div>

                    <div class="mt-8 sm:mt-10 md:mt-12">
                        <div class="skeleton-shimmer mb-4 h-8 w-48 rounded bg-gray-200 sm:mb-5 sm:h-9 md:mb-6 md:h-10"></div>
                        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
                            <div v-for="i in 8" :key="i" class="overflow-hidden rounded-xl bg-white shadow-md">
                                <div class="skeleton-shimmer aspect-square bg-gray-200"></div>
                                <div class="p-3 sm:p-4">
                                    <div class="skeleton-shimmer mb-2 h-5 rounded bg-gray-200 sm:h-6"></div>
                                    <div class="skeleton-shimmer mb-3 h-5 w-3/4 rounded bg-gray-200 sm:mb-4 sm:h-6"></div>
                                    <div class="skeleton-shimmer h-7 w-20 rounded bg-gray-200 sm:h-8 sm:w-24"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div v-else-if="error" class="py-8 text-center sm:py-12">
                    <p class="text-base text-red-500 sm:text-lg md:text-xl">{{ error }}</p>
                </div>

                <template v-else-if="menuItem">
                    <div class="mb-8 grid grid-cols-1 gap-4 sm:mb-10 sm:gap-6 md:mb-12 md:gap-8 lg:grid-cols-2">
                        <div>
                            <div class="mb-3 sm:mb-4">
                                <img
                                    :src="getCurrentImage(menuItem)"
                                    :alt="menuItem.name"
                                    class="h-auto w-full rounded-lg object-cover sm:rounded-xl"
                                    loading="lazy"
                                    @error="(e: any) => (e.target.src = '/images/logo_blue.png')"
                                />
                            </div>
                            <div v-if="getAllImages(menuItem).length > 1" class="grid grid-cols-2 gap-2 sm:grid-cols-4">
                                <div
                                    v-for="(image, index) in getAllImages(menuItem)"
                                    :key="index"
                                    :class="[
                                        'relative h-16 w-full cursor-pointer overflow-hidden rounded-md transition-all sm:h-20 sm:rounded-lg md:h-24',
                                        selectedImageIndex === index ? 'ring-2 ring-black' : 'hover:opacity-75',
                                    ]"
                                    @click="selectImage(index)"
                                >
                                    <img
                                        :src="image"
                                        :alt="`${menuItem.name} ${index + 1}`"
                                        class="h-full w-full object-cover"
                                        loading="lazy"
                                        @error="(e: any) => (e.target.src = '/images/logo_blue.png')"
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <h1 class="mb-3 text-2xl font-bold text-slate-800 sm:mb-4 sm:text-3xl md:text-4xl">{{ menuItem.name }}</h1>

                            <div class="mb-4 sm:mb-6">
                                <span class="text-2xl font-bold text-slate-800 sm:text-3xl md:text-4xl">
                                    {{ formatPrice(menuItem.price) }}
                                </span>
                            </div>

                            <div v-if="menuItem.category_id" class="mb-4 flex flex-wrap gap-2 sm:mb-6">
                                <span class="rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-800 sm:px-3 sm:py-1 sm:text-sm">
                                    {{ getCategoryName(menuItem.category_id) }}
                                </span>
                            </div>

                            <div v-if="menuItem.desc" class="mb-4 sm:mb-6">
                                <p
                                    class="rounded-xl bg-gray-100 p-10 text-sm leading-relaxed whitespace-pre-line text-gray-700 uppercase sm:text-base"
                                >
                                    {{ menuItem.desc }}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div v-if="relatedItems.length > 0" class="mt-8 sm:mt-10 md:mt-12">
                        <h2 class="mb-4 text-xl font-bold text-slate-800 sm:mb-5 sm:text-2xl md:mb-6 md:text-3xl">Related Items</h2>
                        <div class="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
                            <div
                                v-for="item in relatedItems"
                                :key="item.id"
                                @click="goToMenuItem(item.id)"
                                class="group cursor-pointer overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 hover:shadow-xl"
                            >
                                <div class="relative aspect-square overflow-hidden bg-gray-100">
                                    <img
                                        :src="getImageUrl(item)"
                                        :alt="item.name"
                                        class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                                        loading="lazy"
                                        @error="(e: any) => (e.target.src = '/images/logo_blue.png')"
                                    />
                                    <div class="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10"></div>
                                </div>
                                <div class="p-3 sm:p-4">
                                    <h3 class="mb-2 line-clamp-2 min-h-[3rem] text-base font-semibold text-gray-900 sm:min-h-[3.5rem] sm:text-lg">
                                        {{ item.name }}
                                    </h3>
                                    <div class="mt-2 flex items-center justify-between sm:mt-3">
                                        <span class="text-xl font-bold text-slate-800 sm:text-2xl">
                                            {{ formatPrice(item.price) }}
                                        </span>
                                    </div>
                                    <p v-if="item.desc" class="mt-2 line-clamp-2 text-xs text-gray-600 sm:text-sm">
                                        {{ item.desc }}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </template>
            </div>
        </div>
    </div>
</template>

<style scoped>
.skeleton-shimmer {
    background: linear-gradient(90deg, #f0f0f0 0%, #e0e0e0 20%, #f0f0f0 40%, #f0f0f0 100%);
    background-size: 2000px 100%;
    animation: shimmer 2s infinite;
}

@keyframes shimmer {
    0% {
        background-position: -2000px 0;
    }
    100% {
        background-position: 2000px 0;
    }
}
</style>
