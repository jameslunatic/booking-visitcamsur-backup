<script setup lang="ts">
import ZeachBarBanner from '@/components/CWC/ZeachBarBanner.vue';
import SeoHead from '@/components/SeoHead.vue';
import { absoluteAsset, namedUrl, webPage } from '@/utils/seo';
import { ref, onMounted, computed, watch } from 'vue';
import axios from 'axios';
import { router } from '@inertiajs/vue3';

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

const menu = ref<any[]>([]);
const isLoadingMenu = ref(true);
const menuError = ref('');
const categoryList = ref<any[]>([]);
const isLoadingCategories = ref(true);

const fetchCategories = async () => {
    isLoadingCategories.value = true;
    try {
        const res = await axios.get('https://cwc.plgucamsur.com/api/public-menu-categories');
        categoryList.value = res.data.data || res.data;
    } catch (err) {
        console.error('Failed to fetch categories', err);
    } finally {
        isLoadingCategories.value = false;
    }
};

const fetchMenu = async () => {
    isLoadingMenu.value = true;
    menuError.value = '';
    try {
        const res = await axios.get('https://cwc.plgucamsur.com/api/public-menu');
        menu.value = res.data.data || res.data;
    } catch (err) {
        console.error('Failed to fetch menu', err);
        menuError.value = 'Failed to load menu';
    } finally {
        isLoadingMenu.value = false;
    }
};

onMounted(() => {
    fetchUser();
    fetchCategories();
    fetchMenu();
});

const searchQuery = ref('');
const selectedCategory = ref<number | null>(null);
const expandedCategories = ref<Set<number>>(new Set());

const categoryNameMap = computed(() => {
    const map = new Map<number, string>();
    categoryList.value.forEach((cat: any) => {
        map.set(cat.id, cat.name);
    });
    return map;
});

const categories = computed(() => {
    const categoryMap = new Map<number, { id: number; name: string; count: number }>();

    menu.value.forEach((item: any) => {
        if (item.category_id) {
            if (!categoryMap.has(item.category_id)) {
                const categoryName = categoryNameMap.value.get(item.category_id) || `Category ${item.category_id}`;
                categoryMap.set(item.category_id, {
                    id: item.category_id,
                    name: categoryName,
                    count: 0
                });
            }
            categoryMap.get(item.category_id)!.count++;
        }
    });
    return Array.from(categoryMap.values()).sort((a, b) => a.name.localeCompare(b.name));
});

const groupedMenu = computed(() => {
    const groups = new Map<number, any[]>();
    const categoryNameMapLocal = categoryNameMap.value;

    let filtered = menu.value;

    if (searchQuery.value) {
        filtered = filtered.filter((item: any) =>
            item.name?.toLowerCase().includes(searchQuery.value.toLowerCase())
        );
    }

    filtered.forEach((item: any) => {
        if (item.category_id) {
            if (!groups.has(item.category_id)) {
                groups.set(item.category_id, []);
            }
            groups.get(item.category_id)!.push(item);
        }
    });

    return Array.from(groups.entries())
        .map(([categoryId, items]) => ({
            id: categoryId,
            name: categoryNameMapLocal.get(categoryId) || `Category ${categoryId}`,
            items: items
        }))
        .sort((a, b) => a.name.localeCompare(b.name));
});

const handleSearch = () => {
    selectedCategory.value = null;
};

watch(searchQuery, () => {
    selectedCategory.value = null;
});

const selectCategory = (categoryId: number | null) => {
    selectedCategory.value = categoryId;
    if (categoryId !== null) {
        setTimeout(() => {
            scrollToCategory(categoryId);
        }, 100);
    } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
};

const scrollToCategory = (categoryId: number) => {
    const element = document.getElementById(`category-${categoryId}`);
    if (element) {
        const offset = 100;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
};

const toggleCategory = (categoryId: number) => {
    if (expandedCategories.value.has(categoryId)) {
        expandedCategories.value.delete(categoryId);
    } else {
        expandedCategories.value.add(categoryId);
    }
};

const isCategoryExpanded = (categoryId: number) => {
    return expandedCategories.value.has(categoryId);
};

const getImageUrl = (item: any) => {
    if (item.image_url === "https://cwc.plgucamsur.com/img/sample-food.jpg"){
        if (item.additional_image_urls && item.additional_image_urls.length > 0) {
            return item.additional_image_urls[0];
        }
        return '/images/cwc_logo.png';
    } else {
        return item.image_url;
    }
};

const formatPrice = (price: string | number) => {
    const numPrice = typeof price === 'string' ? parseFloat(price) : price;
    return `₱ ${numPrice.toFixed(2)}`;
};

const goToMenuItem = (itemId: number) => {
    router.visit(`/cwc/zeach-bar/${itemId}`);
};
</script>
<template>
    <SeoHead
        :title="$t('meta.zeachBar.title')"
        :description="$t('meta.zeachBar.description')"
        :canonical="namedUrl('cwc.zeach-bar')"
        :image="absoluteAsset('/images/cwc_logo.png')"
        :json-ld="webPage($t('meta.zeachBar.title'), $t('meta.zeachBar.description'), namedUrl('cwc.zeach-bar'))"
    />
    <div>
        <div class="relative">
            <ZeachBarBanner
                :user="user"
                :isLoadingUser="isLoadingUser"
                :showSearch="true"
                v-model:searchQuery="searchQuery"
                @search="handleSearch"
            />

            <!-- Menu Section -->
            <div class="container mx-auto px-3 sm:px-4 md:px-6 py-4 sm:py-6 md:py-8">
                <div v-if="isLoadingMenu || isLoadingCategories">
                    <!-- Skeleton Category Filter -->
                    <div class="mb-6">
                        <div class="overflow-x-auto categories-scrollbar">
                            <div class="flex gap-3 pb-2 min-w-max">
                                <div
                                    v-for="i in 8"
                                    :key="i"
                                    class="h-10 sm:h-11 md:h-12 w-24 sm:w-28 md:w-32 rounded-full bg-gray-200 skeleton-shimmer"
                                ></div>
                            </div>
                        </div>
                    </div>

                    <!-- Skeleton Category Groups -->
                    <div
                        v-for="i in 3"
                        :key="i"
                        class="mb-12"
                    >
                        <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-6 gap-3 sm:gap-0">
                            <div class="h-7 sm:h-8 md:h-9 w-32 sm:w-40 md:w-48 bg-gray-200 rounded skeleton-shimmer"></div>
                            <div class="h-8 sm:h-9 md:h-10 w-24 sm:w-28 md:w-32 bg-gray-200 rounded-lg skeleton-shimmer"></div>
                        </div>
                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
                            <div
                                v-for="j in 8"
                                :key="j"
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
                <div v-else-if="menuError" class="text-center text-2xl font-bold py-8 text-red-500">{{ menuError }}</div>
                <template v-else>
                    <!-- Categories Filter -->
                    <div class="mb-6">
                        <div class="overflow-x-auto categories-scrollbar">
                            <div class="flex gap-3 pb-2 min-w-max">
                                <button
                                    @click="selectCategory(null)"
                                    class="cursor-pointer"
                                    :class="[
                                        'px-3 py-2 sm:px-4 sm:py-2.5 md:px-6 md:py-3 rounded-full font-semibold text-xs sm:text-sm whitespace-nowrap transition-all duration-200',
                                        selectedCategory === null
                                            ? 'bg-black text-white shadow-lg'
                                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                    ]"
                                >
                                    All Items
                                    <span class="ml-1 sm:ml-2 text-[10px] sm:text-xs opacity-75">({{ groupedMenu.reduce((sum, g) => sum + g.items.length, 0) }})</span>
                                </button>
                                <button
                                    v-for="category in categories"
                                    :key="category.id"
                                    @click="selectCategory(category.id)"
                                    class="cursor-pointer"
                                    :class="[
                                        'px-3 py-2 sm:px-4 sm:py-2.5 md:px-6 md:py-3 rounded-full font-semibold text-xs sm:text-sm whitespace-nowrap transition-all duration-200',
                                        selectedCategory === category.id
                                            ? 'bg-slate-800 text-white shadow-lg'
                                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                    ]"
                                >
                                    {{ category.name }}
                                    <span class="ml-1 sm:ml-2 text-[10px] sm:text-xs opacity-75">({{ category.count }})</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div v-if="groupedMenu.length === 0" class="text-center text-base sm:text-lg md:text-xl py-6 sm:py-8 text-gray-500">
                        No items found matching your search.
                    </div>
                    <template v-else>
                        <div
                            v-for="group in groupedMenu"
                            :key="group.id"
                            :id="`category-${group.id}`"
                            class="mb-12 scroll-mt-24"
                            :class="{ 'hidden': selectedCategory !== null && selectedCategory !== group.id }"
                        >
                            <div class="flex flex-row items-start sm:items-center justify-between mb-4 sm:mb-6 gap-3 sm:gap-0">
                                <h2 class="text-xl sm:text-2xl md:text-3xl font-bold text-slate-800">{{ group.name }}</h2>
                                <button
                                    @click="toggleCategory(group.id)"
                                    v-if="group.items.length > 4"
                                    class="px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg bg-black text-white font-medium hover:bg-slate-700 transition-colors text-xs sm:text-sm cursor-pointer whitespace-nowrap"
                                >
                                    {{ isCategoryExpanded(group.id) ? 'Show Less' : `See All (${group.items.length})` }}
                                </button>
                            </div>
                            <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
                                <div
                                    v-for="item in (isCategoryExpanded(group.id) ? group.items : group.items.slice(0, 4))"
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
                                        <h3 class="text-sm sm:text-lg text-gray-900 line-clamp-2 min-h-[2rem] sm:min-h-[3.5rem] mb-2">
                                            {{ item.name }}
                                        </h3>
                                        <div class="flex items-center justify-between sm:mt-3">
                                            <span class="text-base sm:text-2xl font-bold text-slate-800">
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
                </template>
            </div>
            <!-- End of Menu Section -->
        </div>
    </div>
</template>

<style scoped>
.scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
}

.scrollbar-hide::-webkit-scrollbar {
    display: none;
}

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

.categories-scrollbar {
    scrollbar-color: black #f0f0f0;
    scrollbar-width: thin;
}

.categories-scrollbar::-webkit-scrollbar {
    height: 8px;
}

.categories-scrollbar::-webkit-scrollbar-track {
    background: #f0f0f0;
    border-radius: 4px;
}

.categories-scrollbar::-webkit-scrollbar-thumb {
    background: black;
    border-radius: 4px;
}

.categories-scrollbar::-webkit-scrollbar-thumb:hover {
    background: #333;
}
</style>
