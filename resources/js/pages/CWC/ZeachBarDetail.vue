<script setup lang="ts">
import ZeachBarBanner from '@/components/CWC/ZeachBarBanner.vue';
import SeoHead from '@/components/SeoHead.vue';
import { absoluteAsset, menuItem as menuItemSchema, namedUrl, plainText } from '@/utils/seo';
import { computed, ref, onMounted } from 'vue';
import axios from 'axios';
import { router } from '@inertiajs/vue3';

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

const fetchCategories = async () => {
    try {
        const res = await axios.get('https://cwc.plgucamsur.com/api/public-menu-categories');
        categoryList.value = res.data.data || res.data;
    } catch (err) {
        console.error('Failed to fetch categories', err);
    }
};

const fetchMenuItem = async () => {
    isLoading.value = true;
    error.value = '';
    try {
        const [menuRes] = await Promise.all([
            axios.get('https://cwc.plgucamsur.com/api/public-menu'),
            fetchCategories()
        ]);
        const allItems = menuRes.data.data || menuRes.data;
        const item = allItems.find((i: any) => i.id === parseInt(props.id as string));

        if (!item) {
            error.value = 'Menu item not found';
            return;
        }

        menuItem.value = item;

        const categoryItems = allItems.filter((i: any) =>
            i.category_id === item.category_id && i.id !== item.id
        );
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

const SAMPLE_FOOD = 'https://cwc.plgucamsur.com/img/sample-food.jpg';

const menuUrl = computed(() => namedUrl('cwc.zeach-bar.show', { id: props.id }));

const menuImage = computed(() => {
    const item = menuItem.value;
    if (!item) return '';
    if (item.image_url && item.image_url !== SAMPLE_FOOD) return item.image_url;
    const extra = Array.isArray(item.additional_image_urls)
        ? item.additional_image_urls.find((url: string) => url && url !== SAMPLE_FOOD)
        : '';
    return extra || '';
});

const menuJsonLd = computed(() =>
    menuItemSchema({
        name: menuItem.value?.name,
        description: menuItem.value?.description,
        image: menuImage.value,
        url: menuUrl.value,
        price: menuItem.value?.price,
    }),
);
</script>
<template>
    <SeoHead
        :title="menuItem?.name || $t('meta.zeachBarItem.title')"
        :description="plainText(menuItem?.description) || $t('meta.zeachBarItem.description')"
        :canonical="menuUrl"
        :image="menuImage || absoluteAsset('/images/cwc_logo.png')"
        :json-ld="menuJsonLd"
    />
    <div>
        <div class="relative">
            <ZeachBarBanner
                :user="user"
                :isLoadingUser="isLoadingUser"
                :showSearch="false"
            />

            <div class="container mx-auto px-3 sm:px-4 md:px-6 py-4 sm:py-6 md:py-8">
                <button
                    @click="goBack"
                    class="mb-4 sm:mb-6 flex items-center gap-2 text-sm sm:text-base text-gray-700 hover:text-black transition-colors cursor-pointer"
                >
                    <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to Menu
                </button>

                <div v-if="isLoading">
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-10 md:mb-12">
                        <div>
                            <div class="mb-3 sm:mb-4">
                                <div class="w-full h-64 sm:h-80 md:h-96 bg-gray-200 rounded-lg sm:rounded-xl skeleton-shimmer"></div>
                            </div>
                            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                <div
                                    v-for="i in 4"
                                    :key="i"
                                    class="w-full h-16 sm:h-20 md:h-24 bg-gray-200 rounded-md sm:rounded-lg skeleton-shimmer"
                                ></div>
                            </div>
                        </div>

                        <div>
                            <div class="h-8 sm:h-10 md:h-12 bg-gray-200 rounded mb-3 sm:mb-4 w-3/4 skeleton-shimmer"></div>
                            <div class="h-10 sm:h-12 md:h-14 bg-gray-200 rounded mb-4 sm:mb-6 w-32 skeleton-shimmer"></div>
                            <div class="mb-4 sm:mb-6">
                                <div class="h-6 sm:h-7 bg-gray-200 rounded mb-2 w-32 skeleton-shimmer"></div>
                                <div class="h-4 sm:h-5 bg-gray-200 rounded mb-2 w-full skeleton-shimmer"></div>
                                <div class="h-4 sm:h-5 bg-gray-200 rounded mb-2 w-5/6 skeleton-shimmer"></div>
                                <div class="h-4 sm:h-5 bg-gray-200 rounded w-4/6 skeleton-shimmer"></div>
                            </div>
                            <div class="h-8 bg-gray-200 rounded-full w-24 skeleton-shimmer"></div>
                        </div>
                    </div>

                    <div class="mt-8 sm:mt-10 md:mt-12">
                        <div class="h-8 sm:h-9 md:h-10 bg-gray-200 rounded mb-4 sm:mb-5 md:mb-6 w-48 skeleton-shimmer"></div>
                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
                            <div
                                v-for="i in 8"
                                :key="i"
                                class="bg-white rounded-xl shadow-md overflow-hidden"
                            >
                                <div class="aspect-square bg-gray-200 skeleton-shimmer"></div>
                                <div class="p-3 sm:p-4">
                                    <div class="h-5 sm:h-6 bg-gray-200 rounded mb-2 skeleton-shimmer"></div>
                                    <div class="h-5 sm:h-6 bg-gray-200 rounded mb-3 sm:mb-4 w-3/4 skeleton-shimmer"></div>
                                    <div class="h-7 sm:h-8 bg-gray-200 rounded w-20 sm:w-24 skeleton-shimmer"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div v-else-if="error" class="text-center py-8 sm:py-12">
                    <p class="text-red-500 text-base sm:text-lg md:text-xl">{{ error }}</p>
                </div>

                <template v-else-if="menuItem">
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-10 md:mb-12">
                        <div>
                            <div class="mb-3 sm:mb-4">
                                <img
                                    :src="getCurrentImage(menuItem)"
                                    :alt="menuItem.name"
                                    class="w-full h-auto rounded-lg sm:rounded-xl object-cover"
                                    loading="lazy"
                                    @error="(e: any) => e.target.src = '/images/logo_blue.png'"
                                />
                            </div>
                            <div v-if="getAllImages(menuItem).length > 1" class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                <div
                                    v-for="(image, index) in getAllImages(menuItem)"
                                    :key="index"
                                    :class="[
                                        'relative w-full h-16 sm:h-20 md:h-24 rounded-md sm:rounded-lg cursor-pointer transition-all overflow-hidden',
                                        selectedImageIndex === index
                                            ? 'ring-2 ring-black'
                                            : 'hover:opacity-75'
                                    ]"
                                    @click="selectImage(index)"
                                >
                                    <img
                                        :src="image"
                                        :alt="`${menuItem.name} ${index + 1}`"
                                        class="w-full h-full object-cover"
                                        loading="lazy"
                                        @error="(e: any) => e.target.src = '/images/logo_blue.png'"
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <h1 class="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800 mb-3 sm:mb-4">{{ menuItem.name }}</h1>

                            <div class="mb-4 sm:mb-6">
                                <span class="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800">
                                    {{ formatPrice(menuItem.price) }}
                                </span>
                            </div>

                            <div v-if="menuItem.category_id" class="flex flex-wrap gap-2 mb-4 sm:mb-6">
                                <span
                                    class="px-2 py-1 sm:px-3 sm:py-1 bg-blue-100 text-blue-800 rounded-full text-xs sm:text-sm font-medium"
                                >
                                    {{ getCategoryName(menuItem.category_id) }}
                                </span>
                            </div>

                            <div v-if="menuItem.desc" class="mb-4 sm:mb-6">
                                <p class="text-sm sm:text-base text-gray-700 leading-relaxed whitespace-pre-line bg-gray-100 uppercase p-10 rounded-xl">{{ menuItem.desc }}</p>
                            </div>
                        </div>
                    </div>

                    <div v-if="relatedItems.length > 0" class="mt-8 sm:mt-10 md:mt-12">
                        <h2 class="text-xl sm:text-2xl md:text-3xl font-bold text-slate-800 mb-4 sm:mb-5 md:mb-6">Related Items</h2>
                        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
                            <div
                                v-for="item in relatedItems"
                                :key="item.id"
                                @click="goToMenuItem(item.id)"
                                class="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer"
                            >
                                <div class="relative aspect-square overflow-hidden bg-gray-100">
                                    <img
                                        :src="getImageUrl(item)"
                                        :alt="item.name"
                                        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                        loading="lazy"
                                        @error="(e: any) => e.target.src = '/images/logo_blue.png'"
                                    />
                                    <div class="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                                </div>
                                <div class="p-3 sm:p-4">
                                    <h3 class="text-base sm:text-lg font-semibold text-gray-900 mb-2 line-clamp-2 min-h-[3rem] sm:min-h-[3.5rem]">
                                        {{ item.name }}
                                    </h3>
                                    <div class="flex items-center justify-between mt-2 sm:mt-3">
                                        <span class="text-xl sm:text-2xl font-bold text-slate-800">
                                            {{ formatPrice(item.price) }}
                                        </span>
                                    </div>
                                    <p v-if="item.desc" class="text-xs sm:text-sm text-gray-600 mt-2 line-clamp-2">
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
    background: linear-gradient(
        90deg,
        #f0f0f0 0%,
        #e0e0e0 20%,
        #f0f0f0 40%,
        #f0f0f0 100%
    );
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

