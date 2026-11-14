<script setup lang="ts">
import { t } from '@/utils/i18n';
import { ref, onMounted } from 'vue';

const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

// Reviews belong to bookings, so the API filters by the booked item's model class.
const BOOKABLE_TYPES: Record<string, string> = {
    tour_package: 'App\\Models\\TourPackage',
    accommodation_package: 'App\\Models\\AccommodationPackage',
    destination: 'App\\Models\\Destination',
};

const reviews = ref<any[]>([]);
const loadingReviews = ref(true);
const reviewsError = ref('');

onMounted(() => {
    fetchReviews();
});

const props = defineProps({
  type: { type: String, default: '' },
  id: { type: [String, Number], default: '' },
})


function formatDate(dateString: string): string {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString; // fallback if invalid
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}

async function fetchReviews() {
    loadingReviews.value = true;
    reviewsError.value = '';
    try {
        const params = new URLSearchParams();
        const bookableType = BOOKABLE_TYPES[props.type];
        if (bookableType && props.id) {
            params.set('bookable_type', bookableType);
            params.set('bookable_id', String(props.id));
        }
        const query = params.toString();
        const res = await fetch(`${API_BASE}/reviews${query ? `?${query}` : ''}`, {
            headers: {
                Accept: 'application/json',
            },
        });
        if (!res.ok) throw new Error('Failed to fetch reviews');
        const data = await res.json();
        reviews.value = Array.isArray(data.data) ? data.data : [];
    } catch (e: any) {
        reviewsError.value = t('reviews.loadFailed');
    } finally {
        loadingReviews.value = false;
    }
}

// Helper to get initials for avatar fallback
function getInitials(name: string) {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
}

function onImageError(event: Event) {
    const t = event.target as HTMLImageElement;
    if (t) t.src = '/images/logo_blue.png';
}


</script>

<template>

<!-- Reviews -->
<div class="my-6 md:my-8">
    <div v-if="loadingReviews">
        <!-- Skeleton loader -->
        <div class="rounded-lg md:rounded-xl bg-white p-3 md:p-4 shadow animate-pulse">
            <div class="font-semibold text-gray-900 text-base md:text-lg mb-3 md:mb-4">
                <div class="h-5 bg-gray-200 rounded w-1/3"></div>
            </div>
            <div class="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
                <div class="flex items-center gap-2">
                    <div class="h-7 w-16 bg-gray-200 rounded"></div>
                    <div class="flex gap-1">
                        <div v-for="i in 5" :key="i" class="h-5 w-5 md:h-6 md:w-6 bg-gray-200 rounded"></div>
                    </div>
                </div>
                <div class="h-4 w-16 bg-gray-200 rounded"></div>
            </div>
            <div class="mb-3 md:mb-4">
                <div v-for="i in 5" :key="i" class="flex items-center gap-2 mb-1">
                    <div class="h-4 w-4 bg-gray-200 rounded"></div>
                    <div class="flex-1 h-2 bg-gray-200 rounded"></div>
                    <div class="h-4 w-6 bg-gray-200 rounded ml-2"></div>
                </div>
            </div>
            <div>
                <div v-for="i in 2" :key="i" class="flex gap-3 py-3 md:py-4 border-gray-300 border-b last:border-b-0">
                    <div class="flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full bg-gray-200"></div>
                    <div class="flex-1">
                        <div class="flex items-center gap-2 mb-1">
                            <div class="h-4 w-24 bg-gray-200 rounded"></div>
                            <div class="h-3 w-16 bg-gray-200 rounded"></div>
                        </div>
                        <div class="flex items-center gap-1 mb-1">
                            <div v-for="j in 5" :key="j" class="h-3 w-3 md:h-4 md:w-4 bg-gray-200 rounded"></div>
                        </div>
                        <div class="h-4 w-full bg-gray-200 rounded"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
        <div v-else class="rounded-lg md:rounded-xl bg-white p-3 md:p-4 shadow">
    <div class="font-semibold text-slate-900 text-base md:text-lg mb-3 md:mb-4">{{ $t('reviews.title') }}</div>
        <div class="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
            <div class="flex items-center gap-2">
                <span class="text-2xl md:text-3xl font-bold text-yellow-500">{{ reviews.length ? (reviews.reduce((accumulator, currentValue) => accumulator + currentValue.rating, 0) / reviews.length).toFixed(2) : '0.00' }}</span>
                <!-- TODO: set star count -->
                <svg v-for="i in 5" :key="i" class="h-5 w-5 md:h-6 md:w-6" :class="[(reviews.reduce((accumulator, currentValue) => accumulator + currentValue.rating, 0) / reviews.length) >= i ? 'text-yellow-400' : 'text-slate-200']" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z" />
                </svg>
            </div>
            <!-- TODO: set review count -->
                <div class="text-slate-500 text-xs md:text-sm">({{ reviews.length }} reviews)</div>
        </div>
        <!-- Rating distribution (placeholder) -->
                <div class="mb-3 md:mb-4">
                <div v-for="i in 5" :key="i" class="flex items-center gap-2 mb-1">
                <span class="text-xs md:text-sm text-slate-600">{{ 6 - i }}</span>
                <div class="flex-1 h-2 bg-gray-200 rounded">
                    <div
                        class="h-2 bg-yellow-400 rounded"
                        :style="{
                            width:
                                (
                                    (reviews.filter(r => r.rating === 6 - i).length / (reviews.length || 1)) * 100
                                ).toFixed(1) + '%'
                        }"
                    ></div>
                </div>
                <span class="text-xs text-slate-500 ml-2">
                    {{ reviews.filter(r => r.rating === 6 - i).length }}
                </span>
            </div>
        </div>
        <!-- User reviews -->
        <div v-if="reviews.length">
            <div v-for="(review, idx) in reviews" :key="idx" class="flex gap-3 py-3 md:py-4 border-gray-300 border-b last:border-b-0">
                <!-- Avatar -->
                <div class="flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm md:text-lg">
                    <!-- TODO: there is no avatar in the response format of /reviews -->
                    <span v-if="review.avatar"> <img :src="review.avatar" alt="avatar" class="w-full h-full object-cover rounded-full" @error="onImageError($event)" /> </span>
                    <span v-else>{{ getInitials(review.user.first_name + " " + review.user.last_name) }}</span>
                </div>
                <div class="flex-1">
                    <div class="flex items-center gap-2">
                        <span class="font-semibold text-slate-900 text-sm md:text-base">{{ review.user.first_name + " " + review.user.last_name }}</span>
                        <span class="text-xs text-slate-400">{{ formatDate(review.updated_at) }}</span>
                    </div>
                    <div class="flex items-center gap-1 mb-1">
                        <svg v-for="i in 5" :key="i" class="h-3 w-3 md:h-4 md:w-4" :class="[review.rating >= i ? 'text-yellow-400' : 'text-slate-200']" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z" />
                        </svg>
                    </div>
                    <div class="text-slate-700 text-xs md:text-sm">{{ review.description }}</div>
                    <div v-if="review.admin_reply" class="mt-2 rounded border-l-4 border-sky-300 bg-sky-50 p-2">
                        <div class="text-xs font-semibold text-sky-800">{{ $t('reviews.adminReply') }}</div>
                        <div class="text-xs md:text-sm text-slate-700 whitespace-pre-line">{{ review.admin_reply }}</div>
                    </div>
                </div>
            </div>
        </div>
    <div v-else class="text-slate-400 text-sm md:text-base">{{ $t('reviews.empty') }}</div>
    </div>
</div>

</template>