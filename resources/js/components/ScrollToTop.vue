<script setup lang="ts">
import { t } from '@/utils/i18n';
import { bindPageScroll, pageScroller, pageScrollTop, scrollPageTo } from '@/utils/pageScroll';
import { onBeforeUnmount, onMounted, ref } from 'vue';

// Mounted once for the whole app (see app.ts), so it is available on every page.
const SHOW_AFTER = 400; // px scrolled before the button appears
const MIN_DURATION = 400;
const MAX_DURATION = 1100;

const visible = ref(false);
let frame = 0;
let unbindScroll = () => {};

const onScroll = () => {
    visible.value = pageScrollTop() > SHOW_AFTER;
};

// Cubic ease-in-out: slow start, fast middle, slow finish.
const easeInOutCubic = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

const cancel = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    const scroller: HTMLElement | Window = pageScroller() ?? window;
    scroller.removeEventListener('wheel', cancel);
    scroller.removeEventListener('touchstart', cancel);
};

function scrollToTop() {
    cancel();
    const start = pageScrollTop();
    if (start <= 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        scrollPageTo(0);
        return;
    }
    // Longer pages scroll a little longer, within limits.
    const duration = Math.min(MAX_DURATION, Math.max(MIN_DURATION, start * 0.35));
    const startTime = performance.now();
    // Let the visitor take over if they scroll during the animation.
    const scroller: HTMLElement | Window = pageScroller() ?? window;
    scroller.addEventListener('wheel', cancel, { passive: true });
    scroller.addEventListener('touchstart', cancel, { passive: true });

    const step = (now: number) => {
        const progress = Math.min(1, (now - startTime) / duration);
        scrollPageTo(start * (1 - easeInOutCubic(progress)));
        if (progress < 1) frame = requestAnimationFrame(step);
        else cancel();
    };
    frame = requestAnimationFrame(step);
}

onMounted(() => {
    onScroll();
    unbindScroll = bindPageScroll(onScroll);
});

onBeforeUnmount(() => {
    cancel();
    unbindScroll();
});
</script>

<template>
    <Transition name="scroll-top">
        <button v-show="visible" type="button" class="scroll-top" :aria-label="t('common.backToTop')" :title="t('common.backToTop')" @click="scrollToTop">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 19V5" />
                <path d="m5 12 7-7 7 7" />
            </svg>
        </button>
    </Transition>
</template>

<style scoped>
.scroll-top {
    position: fixed;
    right: 1.25rem;
    bottom: 1.25rem;
    z-index: 60;
    width: 48px;
    height: 48px;
    display: grid;
    place-items: center;
    border: none;
    border-radius: 50%;
    background: #035095;
    color: #fff;
    box-shadow: 0 10px 28px rgba(3, 80, 149, 0.35);
    cursor: pointer;
    transition:
        background 0.25s ease-in-out,
        color 0.25s ease-in-out,
        transform 0.25s ease-in-out;
}
.scroll-top:hover {
    background: #fadc3f;
    color: #035095;
    transform: translateY(-3px);
}
.scroll-top:focus-visible {
    outline: 3px solid #fadc3f;
    outline-offset: 3px;
}

/* Appear / disappear */
.scroll-top-enter-active,
.scroll-top-leave-active {
    transition:
        opacity 0.35s ease-in-out,
        transform 0.35s ease-in-out;
}
.scroll-top-enter-from,
.scroll-top-leave-to {
    opacity: 0;
    transform: translateY(16px) scale(0.9);
}

@media (max-width: 640px) {
    .scroll-top {
        right: 1rem;
        bottom: 1rem;
        width: 44px;
        height: 44px;
    }
}
@media (prefers-reduced-motion: reduce) {
    .scroll-top,
    .scroll-top-enter-active,
    .scroll-top-leave-active {
        transition: none;
    }
}
</style>
