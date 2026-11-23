<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import ReviewForm, { type ReviewPayload } from '@/components/ReviewForm.vue';
import ReviewPhotoUpload from '@/components/ReviewPhotoUpload.vue';
import { locale, t } from '@/utils/i18n';
import { Head } from '@inertiajs/vue3';
import axios from 'axios';
import { computed, onMounted, ref } from 'vue';

defineOptions({ name: 'BookingReview' });

const props = defineProps<{ bookingReference: string }>();
const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

// What the API says was booked. A cart booking has several items.
interface SummaryItem {
    title: string | null;
    type: 'stay' | 'experience';
    check_in: string | null;
    check_out: string | null;
    image: string | null;
}

// invalid: bad link. not_ready: stay not finished. submitted: link already used.
// done: the guest just posted their review. error: network or server problem.
type PageState = 'loading' | 'invalid' | 'not_ready' | 'ready' | 'submitted' | 'done' | 'error';

const state = ref<PageState>('loading');
const guestName = ref<string | null>(null);
const firstName = ref<string | null>(null);
const items = ref<SummaryItem[]>([]);
const submitting = ref(false);
const formError = ref('');
const token = ref('');

// The API sends plain dates (YYYY-MM-DD). Format them for the visitor's language, without
// the timezone shift that new Date('YYYY-MM-DD') would cause.
function formatDate(value: string | null): string {
    if (!value) return '';
    const [y, m, d] = value.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString(locale.value, { day: 'numeric', month: 'long', year: 'numeric' });
}

// Only the ready and submitted states carry a summary; the page keeps it after the review is sent.
const showSummary = computed(() => ['ready', 'submitted', 'done'].includes(state.value) && items.value.length > 0);
const experienceOnly = computed(() => items.value.length > 0 && items.value.every((item) => item.type === 'experience'));

const linkUrl = () => `${API_BASE}/review-links/${encodeURIComponent(props.bookingReference)}`;

// A signed-in owner's login token is sent so the review is credited to them.
// Guests send none. The link works the same either way.
function requestHeaders(): Record<string, string> {
    const headers: Record<string, string> = { Accept: 'application/json' };
    try {
        const login = localStorage.getItem('token');
        if (login) headers.Authorization = `Bearer ${login}`;
    } catch {
        // Storage can be unavailable (private mode); review as a guest.
    }
    return headers;
}

async function loadLink() {
    if (!token.value) {
        state.value = 'invalid';
        return;
    }

    try {
        const res = await axios.get(linkUrl(), {
            params: { token: token.value },
            headers: requestHeaders(),
            validateStatus: (status) => status === 200 || status === 404,
        });

        if (res.status === 404) {
            state.value = 'invalid';
            return;
        }

        guestName.value = res.data.guest_name ?? null;
        firstName.value = res.data.summary?.guest_first_name ?? null;
        items.value = Array.isArray(res.data.summary?.items) ? res.data.summary.items : [];
        state.value = ['not_ready', 'ready', 'submitted'].includes(res.data.state) ? res.data.state : 'error';
    } catch {
        state.value = 'error';
    }
}

async function submitReview(payload: ReviewPayload) {
    if (submitting.value) return;

    submitting.value = true;
    formError.value = '';
    try {
        await axios.post(linkUrl(), payload, {
            params: { token: token.value },
            headers: { ...requestHeaders(), 'Content-Type': 'application/json' },
        });
        state.value = 'done';
    } catch (e: any) {
        const status = e?.response?.status;
        if (status === 409) state.value = 'submitted';
        else if (status === 404) state.value = 'invalid';
        else if (status === 422 && e.response.data?.state === 'not_ready') state.value = 'not_ready';
        else formError.value = t('bookingDetails.reviewFailed');
    } finally {
        submitting.value = false;
    }
}

onMounted(() => {
    token.value = new URLSearchParams(window.location.search).get('token') ?? '';
    loadLink();
});
</script>

<template>
    <Head :title="$t('reviewLink.pageTitle')">
        <!-- The link carries a secret token: keep it out of Referer headers. Search engines are
             kept out by the site's own noindex path list in resources/views/app.blade.php. -->
        <meta name="referrer" content="no-referrer" />
    </Head>

    <AppHeader :user="null" :isLoading="false" overlay :on-light="false" />
    <main class="container mx-auto max-w-xl px-4 py-10">
        <h1 v-if="state !== 'loading'" class="mb-6 text-center text-2xl font-bold text-gray-900">
            {{ experienceOnly ? $t('reviewLink.headingExperience') : $t('reviewLink.heading') }}
        </h1>

        <!-- What was booked, when, and for whom. Only sent by the API for a ready or reviewed link. -->
        <section v-if="showSummary" :aria-label="$t('reviewLink.booking')" class="mb-6 rounded-xl border border-gray-200 bg-white p-5 shadow-sm" data-testid="booking-summary">
            <p v-if="firstName" class="mb-1 text-base font-semibold text-gray-900">{{ $t('reviewLink.greeting', { name: firstName }) }}</p>
            <p v-if="state === 'ready'" class="mb-4 text-sm text-gray-600">{{ $t('reviewLink.thanksIntro') }}</p>

            <ul class="space-y-4">
                <li v-for="(item, index) in items" :key="index" class="flex gap-4" data-testid="booking-item">
                    <img
                        v-if="item.image"
                        :src="item.image"
                        alt=""
                        loading="lazy"
                        referrerpolicy="no-referrer"
                        class="h-20 w-24 shrink-0 rounded-lg object-cover"
                    />
                    <div class="min-w-0">
                        <p v-if="item.title" class="text-lg leading-snug font-bold text-indigo-600">{{ item.title }}</p>
                        <dl class="mt-2 grid grid-cols-1 gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
                            <div v-if="item.check_in">
                                <dt class="text-gray-500">{{ item.type === 'stay' ? $t('reviewLink.checkIn') : $t('reviewLink.travelDate') }}</dt>
                                <dd class="font-medium text-gray-900">{{ formatDate(item.check_in) }}</dd>
                            </div>
                            <div v-if="item.type === 'stay' && item.check_out">
                                <dt class="text-gray-500">{{ $t('reviewLink.checkOut') }}</dt>
                                <dd class="font-medium text-gray-900">{{ formatDate(item.check_out) }}</dd>
                            </div>
                        </dl>
                    </div>
                </li>
            </ul>

            <p class="mt-4 border-t border-gray-100 pt-3 text-xs text-gray-500">
                {{ $t('reviewLink.booking') }}: <span class="font-medium text-gray-700">{{ bookingReference }}</span>
            </p>
        </section>

        <p v-if="state === 'loading'" class="text-center text-sm text-gray-500" role="status">{{ $t('reviewLink.loading') }}</p>

        <p v-else-if="state === 'invalid'" class="rounded-xl border border-red-200 bg-red-50 p-4 text-center text-sm font-semibold text-red-700" role="alert">
            {{ $t('reviewLink.invalid') }}
        </p>

        <p v-else-if="state === 'not_ready'" class="text-center text-sm text-gray-500">{{ $t('reviewLink.notReady') }}</p>

        <p v-else-if="state === 'submitted'" class="rounded-xl border border-gray-200 bg-gray-50 p-4 text-center text-sm font-semibold text-gray-700">
            {{ $t('reviewLink.submitted') }}
        </p>

        <p v-else-if="state === 'done'" class="rounded-xl border border-green-200 bg-green-50 p-4 text-center text-sm font-semibold text-green-700" role="status">
            {{ $t('bookingDetails.reviewSubmitted') }}
        </p>

        <p v-else-if="state === 'error'" class="rounded-xl border border-red-200 bg-red-50 p-4 text-center text-sm font-semibold text-red-700" role="alert">
            {{ $t('reviewLink.loadError') }}
        </p>

        <ReviewForm v-else show-name :initial-name="guestName" :submitting="submitting" :error="formError" @submit="submitReview" />

        <ReviewPhotoUpload v-if="state === 'done'" :reference="bookingReference" :token="token" />

        <p v-if="state === 'submitted' || state === 'done'" class="mt-4 text-center text-sm text-gray-600">{{ $t('reviewLink.comeBack') }}</p>
    </main>
    <AppFooter />
</template>
