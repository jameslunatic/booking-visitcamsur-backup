<!-- This page displays all the public reviews on the site -->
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
        <div class="flex min-h-screen flex-col bg-white">
            <AppHeader :user="user" :isLoading="isLoadingUser"/>

            <!-- <CategoryIcons /> -->
            <section class="container mx-auto mt-8 md:mt-10 max-w-6xl flex-1 px-4">
                <div class="mb-4 md:mb-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
                    <div>
                        <h2 class="text-lg md:text-xl font-bold text-black">CamSur Reviews</h2>
                        <p class="text-xs md:text-sm text-gray-500">Curated reviews for the perfect CamSur adventure</p>
                    </div>
                </div>
                <template v-if="loadingReviews">
                    <div class="flex flex-col gap-6 md:gap-8">
                        <div v-for="n in 4" :key="n" class="h-96 md:h-112 animate-pulse rounded-xl bg-gray-100"></div>
                    </div>
                </template>
                <template v-else>
                    <div
                        v-for="pkg in filteredReviews"
                        :key="pkg.id"
                        :data="{ fallback: pkg }"
                        class="relative flex flex-col md:flex-row overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-lg"
                    >
                        <div class="p-6 md:p-8 w-full flex flex-col gap-2">
                            <!-- Header: Profile, Name, Date, Package -->
                            <div class="flex items-center gap-3 mb-2">
                                <div class="flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm md:text-lg">
                                    <!-- No avatar for current user, fallback to initials -->
                                    <!-- TODO: add yourself -->
                                    <span>{{ getInitials(pkg.user.first_name + " " + pkg.user.last_name) }}</span>
                                </div>
                                <div class="flex-1">
                                    <div class="font-semibold text-sm text-gray-900">{{ pkg.user.first_name + " " + pkg.user.last_name || 'Anonymous' }}</div>
                                    <div class="text-xs text-gray-500 flex gap-2">
                                        <span>{{ formatDate(pkg.created_at) }}</span>
                                        <span v-if="pkg.booking.bookable_snapshot.title">| {{ pkg.booking.bookable_snapshot.title }}</span>
                                    </div>
                                </div>
                            </div>
                            <!-- Star Rating -->
                            <div class="flex items-center mb-2">
                                <svg v-for="i in 5" :key="i" class="h-5 w-5 md:h-6 md:w-6" :class="[pkg.rating >= i ? 'text-yellow-400' : 'text-gray-200']" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z" />
                                </svg>
                                <span class="ml-2 text-xs text-gray-500">{{ pkg.rating }}/5</span>
                            </div>
                            <!-- Review Content -->
                            <div class="text-gray-800 text-base mb-2">
                                {{ pkg.description }}
                            </div>
                            <!-- Images Row -->
                            <div
                                v-if="pkg.images && pkg.images.length"
                                class="flex gap-2 mt-2 overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300"
                                style="padding-bottom: 2px;"
                            >
                                <img
                                    v-for="(img, idx) in pkg.images"
                                    :key="idx"
                                    :src="getImageUrl(img)"
                                    alt="Review Image"
                                    class="w-20 h-20 object-cover rounded-lg border"
                                />
                            </div>
                        </div>
                    </div>
                </template>
            </section>
            <AppFooter />
        </div>
    </div>
</template>

<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import CategoryIcons from '@/components/CategoryIcons.vue';
import { Link } from '@inertiajs/vue3';
import { computed, onMounted, ref } from 'vue';
import axios from 'axios';

const reviews = ref<any[]>([]);
const loadingReviews = ref(true);
const reviewsError = ref('');

const currentPage = ref(1);
const lastPage = ref(1);
const searchQuery = ref('');

function getImageUrl(img: any) {
    if (!img) return '/images/logo_blue.png';
    if (img.full_url) return img.full_url;
    if (img.url) return img.url;
    return '/images/logo_blue.png';
}

const filteredReviews = computed(() => {
    const keywords = searchQuery.value
        .toLowerCase()
        .split(' ')
        .filter(Boolean);

    if (keywords.length === 0) return reviews.value;

    return reviews.value.filter((a) => {
        // lowercase and concatenate the title and description
        const haystack =
            (a.title?.toLowerCase() || '') +
            ' ' +
            (a.description?.toLowerCase() || '');

        return keywords.every((kw) => haystack.includes(kw));
    });
});

function formatDate(dateString: string): string {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString; // fallback if invalid
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}

// Helper to get initials for avatar fallback
function getInitials(name: string) {
    const parts = name.trim().split(' ').filter(Boolean);
    if (parts.length === 0) return '';
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

async function fetchReviews(page = 1, useCache = true) {
    loadingReviews.value = true;
    reviewsError.value = '';
    // Try cache first
    if (useCache) {
        const cache = localStorage.getItem('reviewList');
        if (cache) {
            const parsed = JSON.parse(cache);
            if (parsed.timestamp && Date.now() - parsed.timestamp < 10 * 60 * 1000) {
                // 10 min
                reviews.value = parsed.data;
                currentPage.value = parsed.currentPage;
                lastPage.value = parsed.lastPage;
                loadingReviews.value = false;
                // Fetch fresh in background
                fetchReviews(page, false);
                return;
            }
        }
    }
    try {
        const res = await fetch(`https://admin.visitcamsur.com/api/reviews`, {
            headers: {
                Accept: 'application/json',
            },
        });
        if (!res.ok) throw new Error('Failed to fetch reviews');
        const data = await res.json();
        reviews.value = Array.isArray(data.data) ? data.data : data;
        currentPage.value = data.current_page || 1;
        lastPage.value = data.last_page || 1;
        // Save to cache
        localStorage.setItem(
            'reviewList',
            JSON.stringify({
                data: reviews.value,
                currentPage: currentPage.value,
                lastPage: lastPage.value,
                timestamp: Date.now(),
            }),
        );
    } catch (e: any) {
        reviewsError.value = e.message || 'Error loading tour reviews';
        // Try cache as fallback
        const cache = localStorage.getItem('reviewList');
        if (cache) {
            const parsed = JSON.parse(cache);
            reviews.value = parsed.data;
            currentPage.value = parsed.currentPage;
            lastPage.value = parsed.lastPage;
        }
    } finally {
        loadingReviews.value = false;
    }
}

onMounted(() => {
    fetchUser();
    fetchReviews();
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
        console.log(user.value)
    } catch (err) {
        console.error('Invalid token or expired', err);
        // logout();
    } finally {
        isLoadingUser.value = false;
    }
};

function getReviewImage(pkg: any) {
    if (pkg.featured_image && pkg.featured_image.full_url) return pkg.featured_image.full_url;
    if (pkg.images && pkg.images.length > 0 && pkg.images[0].full_url) return pkg.images[0].full_url;
    if (pkg.images && pkg.images.length > 0 && pkg.images[0].url) return pkg.images[0].url;
    return '/images/logo_blue.png';
}
</script>
