<script setup lang="ts">
import { t } from '@/utils/i18n';
import { onMounted, ref, watch } from 'vue';

// Reviews of one package: the top 3 first (highest stars, then newest), then "Show all" expands in
// place and loads 10 more at a time, newest first. Renders nothing when there are no reviews.
const props = defineProps<{ type: 'tour_package' | 'accommodation_package'; id: string | number }>();

const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;
const TOP_COUNT = 3;
const PAGE_SIZE = 10;

// Reviews belong to bookings, so the API filters by the booked item's model class.
const BOOKABLE_TYPES: Record<string, string> = {
    tour_package: 'App\\Models\\TourPackage',
    accommodation_package: 'App\\Models\\AccommodationPackage',
};

interface PublicReview {
    id: number;
    rating: number;
    title: string;
    description: string | null;
    created_at: string | null;
    reviewer_name: string | null;
    admin_reply: string | null;
    helpful_count: number;
    reviewer_photo: string | null;
    images: { id: number; url: string }[];
}

const top = ref<PublicReview[]>([]);
const all = ref<PublicReview[]>([]);
const total = ref(0);
const page = ref(0);
const lastPage = ref(0);
const expanded = ref(false);
const loading = ref(true);
const loadingMore = ref(false);
const error = ref('');
const breakdown = ref<Record<string, number> | null>(null);

// Reviews this browser already marked helpful (the server also counts one vote per browser).
const VOTED_KEY = 'reviewHelpfulVotes';
function readVoted(): number[] {
    try {
        return JSON.parse(localStorage.getItem(VOTED_KEY) || '[]');
    } catch {
        return [];
    }
}
const voted = ref<number[]>(readVoted());

const voting = new Set<number>();

async function markHelpful(review: PublicReview) {
    // The in-flight guard stops a fast double click from sending two requests.
    if (voted.value.includes(review.id) || voting.has(review.id)) return;
    voting.add(review.id);
    try {
        const res = await fetch(`${API_BASE}/reviews/${review.id}/helpful`, { method: 'POST', headers: { Accept: 'application/json' } });
        if (!res.ok) return;
        review.helpful_count = Number((await res.json()).helpful_count) || review.helpful_count + 1;
        voted.value = [...voted.value, review.id];
        try {
            localStorage.setItem(VOTED_KEY, JSON.stringify(voted.value));
        } catch {
            // Storage can be blocked; the vote still counted.
        }
    } catch {
        // A failed vote is not worth an error message.
    } finally {
        voting.delete(review.id);
    }
}

const barWidth = (stars: number) => (total.value > 0 ? Math.round(((breakdown.value?.[stars] ?? 0) / total.value) * 100) : 0);

function endpoint(extra: Record<string, string>): string {
    const params = new URLSearchParams({
        bookable_type: BOOKABLE_TYPES[props.type],
        bookable_id: String(props.id),
        ...extra,
    });
    return `${API_BASE}/reviews?${params.toString()}`;
}

async function fetchJson(url: string) {
    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error('Failed to fetch reviews');
    return res.json();
}

async function loadTop() {
    loading.value = true;
    error.value = '';
    expanded.value = false;
    all.value = [];
    page.value = 0;
    try {
        const data = await fetchJson(endpoint({ sort: 'top', limit: String(TOP_COUNT) }));
        top.value = Array.isArray(data.data) ? data.data : [];
        total.value = Number(data.total) || top.value.length;
        breakdown.value = data.breakdown ?? null;
    } catch {
        top.value = [];
        total.value = 0;
        error.value = t('reviews.loadFailed');
    } finally {
        loading.value = false;
    }
}

async function loadNextPage() {
    if (loadingMore.value) return;
    loadingMore.value = true;
    error.value = '';
    try {
        const next = page.value + 1;
        const data = await fetchJson(endpoint({ limit: String(PAGE_SIZE), page: String(next) }));
        const incoming: PublicReview[] = Array.isArray(data.data) ? data.data : [];
        const seen = new Set(all.value.map((r) => r.id));
        all.value = [...all.value, ...incoming.filter((r) => !seen.has(r.id))];
        page.value = Number(data.current_page) || next;
        lastPage.value = Number(data.last_page) || page.value;
    } catch {
        error.value = t('reviews.loadFailed');
    } finally {
        loadingMore.value = false;
    }
}

async function expand() {
    expanded.value = true;
    if (!all.value.length) await loadNextPage();
}

function collapse() {
    expanded.value = false;
    document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// "09-26": month and two-digit year of the review, the same in every language.
function monthYear(iso: string | null): string {
    if (!iso) return '';
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getFullYear()).slice(-2)}`;
}

const shown = () => (expanded.value ? all.value : top.value);

onMounted(loadTop);
watch(() => [props.type, props.id], loadTop);
</script>

<template>
    <!-- Nothing renders while loading or when there are no reviews, so a package without reviews never flashes an empty box. -->
    <section v-if="!loading && (total > 0 || error)" id="reviews" class="my-6 scroll-mt-24 md:my-8" aria-labelledby="reviews-title">
        <div class="rounded-2xl border bg-white p-4 md:p-5">
            <h2 id="reviews-title" class="mb-3 text-base font-semibold text-slate-900 md:text-lg">{{ $t('reviews.title') }}</h2>

            <!-- Reviews per star, for the whole package -->
            <ul v-if="breakdown && total > 0" class="mb-3 space-y-1" data-testid="rating-breakdown">
                <li v-for="stars in [5, 4, 3, 2, 1]" :key="stars" class="flex items-center gap-2 text-xs text-slate-600">
                    <span class="w-3 text-right">{{ stars }}</span>
                    <svg class="h-3 w-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z" />
                    </svg>
                    <div class="h-2 flex-1 overflow-hidden rounded bg-slate-100" role="img" :aria-label="`${stars}: ${breakdown[stars] ?? 0}`">
                        <div class="h-full rounded bg-yellow-400" :style="{ width: barWidth(stars) + '%' }"></div>
                    </div>
                    <span class="w-6 text-right tabular-nums">{{ breakdown[stars] ?? 0 }}</span>
                </li>
            </ul>

            <ul v-if="total > 0">
                <li v-for="review in shown()" :key="review.id" class="border-b border-gray-100 py-4 last:border-b-0" data-testid="review-item">
                    <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <img v-if="review.reviewer_photo" :src="review.reviewer_photo" alt="" loading="lazy" referrerpolicy="no-referrer" class="h-8 w-8 rounded-full object-cover" />
                        <span class="text-sm font-semibold text-slate-900 md:text-base">{{ review.reviewer_name || $t('reviews.guest') }}</span>
                        <span class="rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700">&#10003; {{ $t('reviews.verified') }}</span>
                        <span v-if="monthYear(review.created_at)" class="text-xs text-slate-400">{{ monthYear(review.created_at) }}</span>
                    </div>

                    <div class="mt-1 flex items-center gap-0.5" role="img" :aria-label="$t('reviews.starsLabel', { rating: review.rating })">
                        <svg
                            v-for="i in 5"
                            :key="i"
                            class="h-4 w-4"
                            :class="review.rating >= i ? 'text-yellow-400' : 'text-slate-200'"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                            aria-hidden="true"
                        >
                            <path
                                d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z"
                            />
                        </svg>
                    </div>

                    <p v-if="review.title" class="mt-2 text-sm font-semibold text-slate-800">{{ review.title }}</p>
                    <p v-if="review.description" class="mt-1 text-sm whitespace-pre-line text-slate-600">{{ review.description }}</p>

                    <div v-if="review.admin_reply" class="mt-3 rounded-lg bg-slate-50 p-3 text-sm text-slate-600">
                        <p class="mb-1 text-xs font-semibold text-slate-500">{{ $t('reviews.adminReply') }}</p>
                        <p class="whitespace-pre-line">{{ review.admin_reply }}</p>
                    </div>

                    <div v-if="review.images?.length" class="mt-3 flex flex-wrap gap-2">
                        <a v-for="image in review.images" :key="image.id" :href="image.url" target="_blank" rel="noopener noreferrer">
                            <img :src="image.url" :alt="$t('reviews.imageAlt')" loading="lazy" referrerpolicy="no-referrer" class="h-20 w-20 rounded-lg object-cover" />
                        </a>
                    </div>

                    <button
                        type="button"
                        class="mt-3 rounded-full border px-3 py-1 text-xs font-medium"
                        :class="voted.includes(review.id) ? 'border-green-300 bg-green-50 text-green-700' : 'border-slate-300 text-slate-600 hover:bg-slate-50'"
                        :aria-pressed="voted.includes(review.id)"
                        @click="markHelpful(review)"
                    >
                        {{ $t('reviews.helpful') }}<span v-if="review.helpful_count > 0"> ({{ review.helpful_count }})</span>
                    </button>
                </li>
            </ul>

            <p v-if="error" class="mt-2 text-sm text-red-600" role="alert">{{ error }}</p>

            <div v-if="total > TOP_COUNT" class="mt-3 flex flex-wrap items-center gap-3">
                <button
                    v-if="!expanded"
                    type="button"
                    class="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                    aria-controls="reviews"
                    :aria-expanded="false"
                    @click="expand"
                >
                    {{ $t('reviews.showAll', { count: total }) }}
                </button>
                <template v-else>
                    <button
                        v-if="page < lastPage"
                        type="button"
                        :disabled="loadingMore"
                        class="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                        @click="loadNextPage"
                    >
                        {{ $t('reviews.loadMore') }}
                    </button>
                    <button type="button" class="px-2 py-2 text-sm font-semibold text-slate-500 hover:text-slate-800" :aria-expanded="true" @click="collapse">
                        {{ $t('reviews.showFewer') }}
                    </button>
                </template>
            </div>
        </div>
    </section>
</template>
