<script setup lang="ts">
import { t } from '@/utils/i18n';
import { ref, watch } from 'vue';

export interface ReviewPayload {
    rating: number;
    title: string;
    description: string;
    guest_name?: string;
}

const props = withDefaults(
    defineProps<{
        submitting?: boolean;
        error?: string;
        /** Show the "your name" field (guest reviews through the QR link). */
        showName?: boolean;
        initialName?: string | null;
    }>(),
    { submitting: false, error: '', showName: false, initialName: '' },
);

const emit = defineEmits<{ submit: [payload: ReviewPayload] }>();

const rating = ref(0);
const hoverRating = ref(0);
const title = ref('');
const description = ref('');
const name = ref(props.initialName ?? '');
const localError = ref('');

// The guest's name arrives from the API after mount; never overwrite what they typed.
watch(
    () => props.initialName,
    (value) => {
        if (!name.value && value) name.value = value;
    },
);

function setRating(value: number) {
    // Clicking the same star again clears the rating.
    rating.value = rating.value === value ? 0 : value;
    localError.value = '';
}

// Drop the "choose a rating and title" message as soon as the user starts fixing it.
watch(title, () => {
    localError.value = '';
});

function reset() {
    rating.value = 0;
    title.value = '';
    description.value = '';
    name.value = props.initialName ?? '';
    localError.value = '';
}

function onSubmit() {
    if (props.submitting) return;

    if (!rating.value || !title.value.trim()) {
        localError.value = t('bookingDetails.reviewIncomplete');
        return;
    }

    localError.value = '';
    const payload: ReviewPayload = {
        rating: rating.value,
        title: title.value.trim(),
        description: description.value,
    };
    if (props.showName && name.value.trim()) payload.guest_name = name.value.trim();

    emit('submit', payload);
}
</script>

<template>
    <div class="rounded-xl border border-sky-200 bg-sky-50 p-4 md:p-5">
        <div class="mb-2 text-sm font-semibold text-sky-700">{{ $t('bookingDetails.leaveRating') }}</div>
        <p class="mb-3 text-xs text-sky-700">{{ $t('bookingDetails.ratingPrompt') }}</p>
        <div class="mx-auto flex items-center justify-center gap-6">
            <div
                v-for="star in 5"
                :key="star"
                role="button"
                tabindex="0"
                :aria-label="`${star} / 5`"
                :aria-pressed="star <= rating"
                class="cursor-pointer transition-opacity duration-200"
                :class="{
                    'opacity-100': star <= (hoverRating || rating),
                    'opacity-20 hover:opacity-100': star > (hoverRating || rating),
                }"
                @mouseenter="hoverRating = star"
                @mouseleave="hoverRating = 0"
                @click="setRating(star)"
                @keydown.enter.prevent="setRating(star)"
                @keydown.space.prevent="setRating(star)"
            >
                <svg width="46" height="44" viewBox="0 0 46 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M20.2476 1.72417C20.4932 1.20172 20.8824 0.759966 21.3698 0.450538C21.8572 0.141111 22.4226 -0.0231934 23 -0.0231934C23.5773 -0.0231934 24.1427 0.141111 24.6301 0.450538C25.1175 0.759966 25.5067 1.20172 25.7523 1.72417L31.026 12.9488L43.3327 14.4953C43.9056 14.5672 44.4463 14.8008 44.8913 15.1687C45.3363 15.5366 45.6674 16.0235 45.8459 16.5726C46.0244 17.1217 46.0428 17.7103 45.8991 18.2695C45.7554 18.8287 45.4554 19.3354 45.0343 19.7305L35.9879 28.2151L38.3191 40.3962C38.4276 40.9633 38.3726 41.5496 38.1602 42.0865C37.9478 42.6235 37.5868 43.0889 37.1196 43.4282C36.6524 43.7676 36.0983 43.967 35.5219 44.0031C34.9456 44.0392 34.371 43.9104 33.8651 43.6319L23 37.6501L12.1348 43.6319C11.629 43.9104 11.0543 44.0392 10.478 44.0031C9.90165 43.967 9.34747 43.7676 8.88029 43.4282C8.41311 43.0889 8.05216 42.6235 7.83976 42.0865C7.62735 41.5496 7.57229 40.9633 7.68086 40.3962L10.012 28.2151L0.965594 19.7305C0.544479 19.3354 0.244562 18.8287 0.100848 18.2695C-0.0428652 17.7103 -0.0244455 17.1217 0.154031 16.5726C0.332507 16.0235 0.663577 15.5366 1.10862 15.1687C1.55366 14.8008 2.09433 14.5672 2.66724 14.4953L14.9739 12.9488L20.2476 1.72417Z"
                        fill="url(#review-star-gradient)"
                    />
                    <defs>
                        <linearGradient id="review-star-gradient" x1="45" y1="44" x2="1" y2="0" gradientUnits="userSpaceOnUse">
                            <stop stop-color="#FB9928" />
                            <stop offset="0.628" stop-color="#FFD800" />
                            <stop offset="1" stop-color="#FFD800" />
                        </linearGradient>
                    </defs>
                </svg>
            </div>
        </div>
        <p class="mt-6 mb-3 text-xs text-sky-700">{{ $t('bookingDetails.tellUs') }}</p>
        <input
            v-if="showName"
            v-model="name"
            type="text"
            maxlength="255"
            :placeholder="$t('reviewLink.namePlaceholder')"
            :aria-label="$t('reviewLink.namePlaceholder')"
            class="mb-3 w-full rounded-lg border p-2 focus:ring focus:ring-yellow-400 focus:outline-none"
        />
        <input
            v-model="title"
            type="text"
            maxlength="255"
            :placeholder="$t('bookingDetails.reviewTitlePlaceholder')"
            :aria-label="$t('bookingDetails.reviewTitlePlaceholder')"
            class="w-full rounded-lg border p-2 focus:ring focus:ring-yellow-400 focus:outline-none"
        />
        <textarea
            v-model="description"
            maxlength="5000"
            :placeholder="$t('bookingDetails.reviewPlaceholder')"
            :aria-label="$t('bookingDetails.reviewPlaceholder')"
            class="mt-3 h-44 w-full resize-none overflow-y-auto rounded-lg border p-2 align-top text-xs focus:ring focus:ring-yellow-400 focus:outline-none"
        ></textarea>
        <p v-if="localError || error" class="mt-2 text-xs text-red-600" role="alert">{{ localError || error }}</p>
        <div class="mx-auto mt-3 flex w-full items-center gap-3">
            <div class="w-full rounded-xl border border-red-100 p-3">
                <button type="button" :disabled="submitting" class="w-full text-sm font-semibold" @click="reset">
                    {{ $t('bookingDetails.resetForm') }}
                </button>
            </div>
            <div class="w-full rounded-xl border p-3">
                <button type="button" :disabled="submitting" class="w-full text-sm font-semibold disabled:opacity-50" @click="onSubmit">
                    {{ $t('bookingDetails.submit') }}
                </button>
            </div>
        </div>
    </div>
</template>
