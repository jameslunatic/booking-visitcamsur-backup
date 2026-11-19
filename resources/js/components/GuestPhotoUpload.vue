<script setup lang="ts">
import { t } from '@/utils/i18n';
import axios from 'axios';
import { ref } from 'vue';

// Optional photo of the guest, added by the account that owns the booking. It stays private unless
// the guest ticks the box to show it next to their public review.
const props = defineProps<{ reference: string; initialUrl?: string | null; initialConsent?: boolean }>();

const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;
const MAX_BYTES = 5 * 1024 * 1024;

const photoUrl = ref<string | null>(props.initialUrl ?? null);
const consent = ref(!!props.initialConsent);
const file = ref<File | null>(null);
const busy = ref(false);
const message = ref('');
const error = ref('');

const endpoint = () => `${API_BASE}/bookings/${encodeURIComponent(props.reference)}/guest-photo`;

function headers() {
    const token = localStorage.getItem('token');
    return { Accept: 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) };
}

function onPick(event: Event) {
    const picked = (event.target as HTMLInputElement).files?.[0] ?? null;
    error.value = '';
    message.value = '';

    if (picked && (picked.size > MAX_BYTES || !/^image\/(jpeg|png|webp)$/.test(picked.type))) {
        file.value = null;
        error.value = t('guestPhoto.error');
        return;
    }
    file.value = picked;
}

async function save() {
    if (!file.value || busy.value) return;

    busy.value = true;
    error.value = '';
    message.value = '';
    const body = new FormData();
    body.append('photo', file.value);
    body.append('consent', consent.value ? '1' : '0');

    try {
        const res = await axios.post(endpoint(), body, { headers: headers() });
        photoUrl.value = res.data.guest_photo_url ?? null;
        file.value = null;
        message.value = t('guestPhoto.saved');
    } catch {
        error.value = t('guestPhoto.error');
    } finally {
        busy.value = false;
    }
}

async function remove() {
    if (busy.value) return;

    busy.value = true;
    error.value = '';
    message.value = '';
    try {
        await axios.delete(endpoint(), { headers: headers() });
        photoUrl.value = null;
        consent.value = false;
        message.value = t('guestPhoto.removed');
    } catch {
        error.value = t('guestPhoto.error');
    } finally {
        busy.value = false;
    }
}
</script>

<template>
    <div class="rounded-xl border border-gray-200 bg-white p-4 md:p-5" data-testid="guest-photo-upload">
        <p class="text-sm font-semibold text-gray-900">{{ $t('guestPhoto.title') }}</p>
        <p class="mt-1 text-xs text-gray-500">{{ $t('guestPhoto.hint') }}</p>

        <img v-if="photoUrl" :src="photoUrl" alt="" referrerpolicy="no-referrer" class="mt-3 h-20 w-20 rounded-full object-cover" />

        <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            :aria-label="$t('guestPhoto.choose')"
            class="mt-3 block w-full text-sm text-gray-600 file:mr-3 file:rounded-lg file:border file:bg-white file:px-3 file:py-2 file:text-sm file:font-semibold"
            @change="onPick"
        />

        <label class="mt-3 flex items-center gap-2 text-sm text-gray-700">
            <input v-model="consent" type="checkbox" class="h-4 w-4" />
            {{ $t('guestPhoto.consent') }}
        </label>

        <p v-if="error" class="mt-2 text-xs text-red-600" role="alert">{{ error }}</p>
        <p v-else-if="message" class="mt-2 text-xs text-green-700" role="status">{{ message }}</p>

        <div class="mt-3 flex gap-3">
            <button type="button" :disabled="!file || busy" class="flex-1 rounded-xl border p-3 text-sm font-semibold disabled:opacity-50" @click="save">
                {{ $t('guestPhoto.save') }}
            </button>
            <button v-if="photoUrl" type="button" :disabled="busy" class="flex-1 rounded-xl border border-red-100 p-3 text-sm font-semibold disabled:opacity-50" @click="remove">
                {{ $t('guestPhoto.remove') }}
            </button>
        </div>
    </div>
</template>
