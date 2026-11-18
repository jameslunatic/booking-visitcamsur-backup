<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import ReviewForm, { type ReviewPayload } from '@/components/ReviewForm.vue';
import { t } from '@/utils/i18n';
import { Head } from '@inertiajs/vue3';
import axios from 'axios';
import { onMounted, ref } from 'vue';

defineOptions({ name: 'BookingReview' });

const props = defineProps<{ bookingReference: string }>();
const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

// invalid: bad link. not_ready: stay not finished. submitted: link already used.
// done: the guest just posted their review. error: network or server problem.
type PageState = 'loading' | 'invalid' | 'not_ready' | 'ready' | 'submitted' | 'done' | 'error';

const state = ref<PageState>('loading');
const guestName = ref<string | null>(null);
const submitting = ref(false);
const formError = ref('');
const token = ref('');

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

    <AppHeader :user="null" :isLoading="false" />
    <main class="container mx-auto max-w-xl px-4 py-10">
        <h1 class="mb-6 text-center text-2xl font-bold text-gray-900">{{ $t('reviewLink.heading') }}</h1>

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
    </main>
    <AppFooter />
</template>
