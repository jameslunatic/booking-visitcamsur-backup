<script setup lang="ts">
import { t } from '@/utils/i18n';
import axios from 'axios';
import { ref } from 'vue';

// Optional photos for the review a guest just posted. Uses the same secret token as the review link.
const props = defineProps<{ reference: string; token: string }>();

const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;
const MAX_FILES = 3;
const MAX_BYTES = 5 * 1024 * 1024;

const files = ref<File[]>([]);
const uploading = ref(false);
const done = ref(false);
const error = ref('');

function onPick(event: Event) {
    const picked = Array.from((event.target as HTMLInputElement).files ?? []);
    error.value = '';

    if (picked.length > MAX_FILES) {
        files.value = [];
        error.value = t('reviewLink.photosTooMany');
        return;
    }
    if (picked.some((file) => file.size > MAX_BYTES || !/^image\/(jpeg|png|webp)$/.test(file.type))) {
        files.value = [];
        error.value = t('reviewLink.photosError');
        return;
    }
    files.value = picked;
}

async function upload() {
    if (!files.value.length || uploading.value) return;

    uploading.value = true;
    error.value = '';
    const body = new FormData();
    files.value.forEach((file) => body.append('photos[]', file));

    try {
        await axios.post(`${API_BASE}/review-links/${encodeURIComponent(props.reference)}/photos`, body, { params: { token: props.token }, headers: { Accept: 'application/json' } });
        done.value = true;
    } catch {
        error.value = t('reviewLink.photosError');
    } finally {
        uploading.value = false;
    }
}
</script>

<template>
    <div class="mt-4 rounded-xl border border-gray-200 bg-white p-4" data-testid="review-photo-upload">
        <p v-if="done" class="text-center text-sm font-semibold text-green-700" role="status">{{ $t('reviewLink.photosSaved') }}</p>
        <template v-else>
            <p class="text-sm font-semibold text-gray-900">{{ $t('reviewLink.photosTitle') }}</p>
            <p class="mt-1 text-xs text-gray-500">{{ $t('reviewLink.photosHint') }}</p>
            <input
                type="file"
                multiple
                accept="image/jpeg,image/png,image/webp"
                :aria-label="$t('reviewLink.photosChoose')"
                class="mt-3 block w-full text-sm text-gray-600 file:mr-3 file:rounded-lg file:border file:bg-white file:px-3 file:py-2 file:text-sm file:font-semibold"
                @change="onPick"
            />
            <p v-if="error" class="mt-2 text-xs text-red-600" role="alert">{{ error }}</p>
            <button
                type="button"
                :disabled="!files.length || uploading"
                class="mt-3 w-full rounded-xl border p-3 text-sm font-semibold disabled:opacity-50"
                @click="upload"
            >
                {{ $t('reviewLink.photosUpload') }}
            </button>
        </template>
    </div>
</template>
