<script setup lang="ts">
import { LOCALE_LABELS, SUPPORTED_LOCALES, switchLocale, useI18n, type Locale } from '@/utils/i18n';
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue';

const props = withDefaults(
    defineProps<{
        /** Text colour of the trigger when shown over the transparent header. */
        light?: boolean;
        /** Full-width layout for the mobile menu. */
        block?: boolean;
        /** Show the two-letter code (e.g. EN) instead of the full name. */
        // short?: boolean;
    }>(),
    { light: false, block: false, short: false },
);

const { t, locale } = useI18n();

const isOpen = ref(false);
const activeIndex = ref(0);
const root = ref<HTMLElement | null>(null);
const trigger = ref<HTMLButtonElement | null>(null);
const listbox = ref<HTMLUListElement | null>(null);
const listId = `language-list-${Math.random().toString(36).slice(2, 8)}`;

const currentLabel = computed(() => LOCALE_LABELS[locale.value]);

async function open() {
    activeIndex.value = Math.max(0, SUPPORTED_LOCALES.indexOf(locale.value));
    isOpen.value = true;
    await nextTick();
    listbox.value?.focus();
}

function close(returnFocus = true) {
    isOpen.value = false;
    if (returnFocus) trigger.value?.focus();
}

function select(code: Locale) {
    close();
    switchLocale(code);
}

function onTriggerKeydown(event: KeyboardEvent) {
    if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
        event.preventDefault();
        open();
    }
}

function onListKeydown(event: KeyboardEvent) {
    const last = SUPPORTED_LOCALES.length - 1;
    switch (event.key) {
        case 'ArrowDown':
            activeIndex.value = activeIndex.value >= last ? 0 : activeIndex.value + 1;
            break;
        case 'ArrowUp':
            activeIndex.value = activeIndex.value <= 0 ? last : activeIndex.value - 1;
            break;
        case 'Home':
            activeIndex.value = 0;
            break;
        case 'End':
            activeIndex.value = last;
            break;
        case 'Enter':
        case ' ':
            select(SUPPORTED_LOCALES[activeIndex.value]);
            break;
        case 'Escape':
            close();
            break;
        case 'Tab':
            close(false);
            return;
        default:
            return;
    }
    event.preventDefault();
}

function onDocumentClick(event: MouseEvent) {
    if (isOpen.value && root.value && !root.value.contains(event.target as Node)) close(false);
}

onMounted(() => document.addEventListener('click', onDocumentClick));
onUnmounted(() => document.removeEventListener('click', onDocumentClick));
</script>

<template>
    <div ref="root" class="relative" :class="props.block ? 'w-full' : ''">
        <button
            ref="trigger"
            type="button"
            aria-haspopup="listbox"
            :aria-expanded="isOpen"
            :aria-controls="listId"
            :aria-label="t('languageSelector.change', { language: currentLabel })"
            class="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3d7ad1] focus-visible:ring-offset-2"
            :class="[
                props.block ? 'w-full justify-between py-2 text-slate-700 hover:bg-gray-50' : 'hover:bg-black/10',
                !props.block && props.light ? 'text-white' : 'text-slate-800',
            ]"
            @click="isOpen ? close() : open()"
            @keydown="onTriggerKeydown"
        >
            <span class="flex items-center gap-1.5">
                <svg class="h-4 w-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path stroke-linecap="round" d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
                </svg>
                <span :lang="locale">{{ props.short ? locale.toUpperCase() : currentLabel }}</span>
            </span>
            <svg
                class="h-3.5 w-3.5 transition-transform"
                :class="isOpen ? 'rotate-180' : ''"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                viewBox="0 0 24 24"
                aria-hidden="true"
            >
                <path stroke-linecap="round" stroke-linejoin="round" d="m6 9 6 6 6-6" />
            </svg>
        </button>

        <ul
            v-show="isOpen"
            :id="listId"
            ref="listbox"
            role="listbox"
            tabindex="-1"
            :aria-label="t('languageSelector.label')"
            :aria-activedescendant="`${listId}-${SUPPORTED_LOCALES[activeIndex]}`"
            class="z-50 mt-1 min-w-40 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3d7ad1]"
            :class="props.block ? 'relative w-full' : 'absolute top-full right-0'"
            @keydown="onListKeydown"
        >
            <li
                v-for="(code, index) in SUPPORTED_LOCALES"
                :id="`${listId}-${code}`"
                :key="code"
                role="option"
                :lang="code"
                :aria-selected="code === locale"
                class="flex cursor-pointer items-center justify-between gap-3 px-3 py-2 text-sm text-slate-800 first:pt-3 last:pb-3"
                :class="[index === activeIndex ? 'bg-blue-50' : '', code === locale ? 'font-semibold text-[#3d7ad1]' : '']"
                @click="select(code)"
                @mouseenter="activeIndex = index"
            >
                {{ LOCALE_LABELS[code] }}
                <svg v-if="code === locale" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="m5 13 4 4L19 7" />
                </svg>
            </li>
        </ul>
    </div>
</template>
