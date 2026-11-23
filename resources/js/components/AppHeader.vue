<script setup lang="ts">
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import LanguageSelector from '@/components/LanguageSelector.vue';
import { useCart } from '@/composables/useCart';
import { Link, usePage } from '@inertiajs/vue3';
import axios from 'axios';
import { bindPageScroll, pageScrollTop, pageScroller } from '@/utils/pageScroll';
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';

const page = usePage();

const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;
const searchQuery = ref('');
const isMobileMenuOpen = ref(false);
const suggestions = ref<{ title: string; id: string }[]>([]);
// Cart functionality
const { getCartItemCount, getCartItems, getCartTotal, removeFromCart } = useCart();
const cartItemCount = getCartItemCount;
const cartItems = getCartItems;
const cartTotal = getCartTotal;
const showCartPreview = ref(false);
const scrolled = ref(false);
const pastHero = ref(page.component !== 'Home');
// Mobile / tablet (below lg) is always on the glass bar
const isDesktop = ref(typeof window === 'undefined' ? true : window.matchMedia('(min-width: 1024px)').matches);
const isScrolled = computed(() => scrolled.value || !isDesktop.value);
let desktopQuery: MediaQueryList | null = null;
function syncDesktop(e: MediaQueryList | MediaQueryListEvent) {
    isDesktop.value = e.matches;
}
// Header is fixed to the viewport; this spacer keeps its space in the page flow
const headerBar = ref<HTMLElement | null>(null);
const headerHeight = ref(0);
let headerResizeObserver: ResizeObserver | null = null;

// Track selected suggestion index for keyboard navigation
const selectedSuggestionIndex = ref(-1);

// Navbar search (same /search endpoint the Home hero search used)
const showSuggestions = ref(false);
// Search collapses to an icon; opening it temporarily hides the other nav items
const searchOpen = ref(false);
const searchInput = ref<HTMLInputElement | null>(null);
const mobileSearchInput = ref<HTMLInputElement | null>(null);

function openSearch() {
    searchOpen.value = true;
    // The field is always mounted (it only animates), so focus right away without scrolling
    (isDesktop.value ? searchInput : mobileSearchInput).value?.focus({ preventScroll: true });
}

function closeSearch() {
    searchOpen.value = false;
    showSuggestions.value = false;
    searchInput.value?.blur();
    mobileSearchInput.value?.blur();
    // Clear after the collapse animation so the text doesn't vanish mid-transition
    setTimeout(() => {
        if (!searchOpen.value) searchQuery.value = '';
    }, 450);
}
let searchDebounce: ReturnType<typeof setTimeout> | undefined;

async function fetchSearch() {
    const q = searchQuery.value.trim();
    if (!q) {
        suggestions.value = [];
        return;
    }
    try {
        const res = await fetch(`${API_BASE}/search?q=${encodeURIComponent(q)}`, { headers: { Accept: 'application/json' } });
        const data = await res.json();
        suggestions.value = data?.success && Array.isArray(data.results) ? data.results.map((item: any) => ({ title: item.title, id: item.id })) : [];
    } catch (error) {
        console.error('Error searching:', error);
        suggestions.value = [];
    }
}

function handleSearch() {
    if (!searchQuery.value.trim()) return;

    // If a suggestion is selected, go to its page
    const selected = suggestions.value[selectedSuggestionIndex.value];
    if (selected) {
        window.location.href = route('packages.show', selected.id);
        return;
    }
    clearTimeout(searchDebounce);
    fetchSearch();
    showSuggestions.value = true;
}

function hideSuggestionsSoon() {
    // Delay so clicking a suggestion registers before the list closes
    setTimeout(() => (showSuggestions.value = false), 150);
}

// Keyboard navigation for suggestions
function handleSearchKeydown(e: KeyboardEvent) {
    if (!suggestions.value.length) return;

    if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedSuggestionIndex.value = (selectedSuggestionIndex.value + 1) % suggestions.value.length;
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedSuggestionIndex.value = (selectedSuggestionIndex.value - 1 + suggestions.value.length) % suggestions.value.length;
    }
}

function handleSearchEscape() {
    if (showSuggestions.value && suggestions.value.length) {
        selectedSuggestionIndex.value = -1;
        showSuggestions.value = false;
    } else {
        closeSearch();
    }
}

// Reset selected index when suggestions change
watch(suggestions, () => {
    selectedSuggestionIndex.value = -1;
});

watch(searchQuery, () => {
    showSuggestions.value = true;
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(fetchSearch, 400);
});


const props = withDefaults(defineProps<{
    user: any;
    packages?: any[];
    isLoading?: boolean;
    overlay?: boolean;
    // Ignored: ink colour and spacing are detected from what sits under the bar. Kept so existing callers still compile.
    onLight?: boolean;
}>(), {});

// Light backdrop under the bar (plain page) = black type and the bar reserves its height.
// Photo / dark / coloured hero = white type and the bar floats over it. Glass bar is always black.
const backdropLight = ref(false);
const darkInk = computed(() => backdropLight.value || isScrolled.value);

let colorProbe: CanvasRenderingContext2D | null = null;
// Any CSS colour (rgb, oklch from Tailwind 4, ...) -> [r, g, b, a] via a 1px canvas
function toRgba(color: string): number[] {
    colorProbe ??= document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    if (!colorProbe) return [255, 255, 255, 0];
    colorProbe.clearRect(0, 0, 1, 1);
    colorProbe.fillStyle = '#000';
    colorProbe.fillStyle = color;
    colorProbe.fillRect(0, 0, 1, 1);
    return Array.from(colorProbe.getImageData(0, 0, 1, 1).data);
}

// Looks at the first visible thing under the bar. Only meaningful at the top of the page.
function detectBackdrop() {
    const bar = headerBar.value;
    if (!bar || pageScrollTop() > 0) return;
    const rect = bar.getBoundingClientRect();
    let light = true; // nothing painted = the white page
    // A page can mark its hero so the bar floats over it with white text (Home's teal hero would read as light)
    syncSpacer();
    if (document.querySelector('[data-header-overlay]')) {
        backdropLight.value = false;
        return;
    }
    for (const el of document.elementsFromPoint(8, Math.max(1, rect.top + rect.height / 2))) {
        if (el.closest('.app-header') || el === document.documentElement) continue;
        const style = getComputedStyle(el);
        if (parseFloat(style.opacity) < 0.9) continue; // faded decoration, e.g. the pale bgg.png strip
        if (el instanceof HTMLImageElement || el instanceof HTMLVideoElement || style.backgroundImage !== 'none') {
            light = false;
            break;
        }
        const [r, g, b, a] = toRgba(style.backgroundColor);
        if (a < 128) continue;
        light = 0.299 * r + 0.587 * g + 0.114 * b > 150;
        break;
    }
    backdropLight.value = light;
}

// Overlay bars float over a hero (no space); over a light page they reserve their height.
function syncSpacer() {
    // Every page reserves the bar's height unless its hero is marked data-header-overlay
    if (!props.overlay || document.querySelector('[data-header-overlay]')) headerHeight.value = 0;
    else if (!scrolled.value) headerHeight.value = headerBar.value?.offsetHeight ?? 0;
    // Page roots get this as top padding (app.css): content clears the bar, backgrounds still run under it
    pageScroller()?.style.setProperty('--header-reserve', `${headerHeight.value}px`);
}
watch(backdropLight, syncSpacer);

let backdropObserver: MutationObserver | null = null;
let backdropTimer: ReturnType<typeof setTimeout> | null = null;
function queueDetect() {
    if (backdropTimer) clearTimeout(backdropTimer);
    backdropTimer = setTimeout(detectBackdrop, 120);
}

// console.log(props.user);

const logout = async () => {
    try {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        delete axios.defaults.headers.common['Authorization'];

        console.log('Deleted token and user');
        console.log(localStorage.getItem('token'));
        console.log(localStorage.getItem('user'));
        console.log(axios.defaults.headers.common['Authorization']);
    } catch {
        console.log('Logout failed');
    }
    // window.location.href = '/login'; // OLD: redirecting to login
    window.location.href = '/'; // NEW: redirecting to home
};

function toggleMobileMenu() {
    isMobileMenuOpen.value = !isMobileMenuOpen.value;
    if (!isMobileMenuOpen.value && searchOpen.value) closeSearch();
}

// Handle mouse leave with delay to allow moving to popup
let mouseLeaveTimeout: ReturnType<typeof setTimeout> | null = null;

function handleMouseLeave() {
    // Clear any existing timeout
    if (mouseLeaveTimeout) {
        clearTimeout(mouseLeaveTimeout);
    }

    // Add a small delay to allow mouse to move to popup
    mouseLeaveTimeout = setTimeout(() => {
        showCartPreview.value = false;
    }, 150);
}

function handleMouseEnter() {
    // Clear any pending hide timeout when mouse enters
    if (mouseLeaveTimeout) {
        clearTimeout(mouseLeaveTimeout);
        mouseLeaveTimeout = null;
    }
    showCartPreview.value = true;
}

// Remove item from cart
function removeCartItem(itemId: string, date?: string, cartItemId?: string) {
    removeFromCart(itemId, date, cartItemId);
}

// Handle scroll for header transparency. The window does not scroll; #app does.
let unbindHeaderScroll = () => {};
const scrollbarInset = ref(0);
const thumbHeight = ref(0);
const thumbOffset = ref(0);
let pageResizeObserver: ResizeObserver | null = null;

// The visible scrollbar starts at the bottom of the bar on every page.
function syncScrollbarInset() {
    const scroller = pageScroller();
    if (!scroller) return;
    const height = Math.ceil(headerBar.value?.getBoundingClientRect().height ?? 0);
    scrollbarInset.value = height;
    scroller.style.setProperty('--header-bar-height', `${height}px`);
    const scrollable = scroller.scrollHeight - scroller.clientHeight;
    const track = Math.max(0, window.innerHeight - height);
    if (scrollable <= 0 || track <= 0) {
        thumbHeight.value = 0;
        thumbOffset.value = 0;
        return;
    }
    const thumb = Math.max(28, (track * scroller.clientHeight) / scroller.scrollHeight);
    thumbHeight.value = Math.min(thumb, track);
    thumbOffset.value = (scroller.scrollTop / scrollable) * (track - thumbHeight.value);
}

function handleScroll() {
    // Compact glass mode starts on any scroll and only resets at the very top
    scrolled.value = pageScrollTop() > 0;
    // Home hero already shows the big logo; hide the header one until the hero is scrolled past
    const hero = document.querySelector('[data-hero]');
    pastHero.value = !hero || hero.getBoundingClientRect().bottom <= (headerBar.value?.offsetHeight ?? 0);
    nextTick(syncScrollbarInset);
}

onMounted(() => {
    unbindHeaderScroll = bindPageScroll(handleScroll);
    handleScroll();
    desktopQuery = window.matchMedia('(min-width: 1024px)');
    syncDesktop(desktopQuery);
    desktopQuery.addEventListener('change', syncDesktop);
    if (headerBar.value) {
        headerResizeObserver = new ResizeObserver(() => {
            // Overlay pages float the bar over the hero, so the slot takes no height.
            // Otherwise keep the spacer at the full-size height so the page doesn't jump while the bar shrinks.
            syncScrollbarInset();
            syncSpacer();
        });
        headerResizeObserver.observe(headerBar.value);
    }
    detectBackdrop();
    window.addEventListener('load', queueDetect);
    window.addEventListener('resize', queueDetect);
    // Page data and images arrive after mount, so look again when the page DOM changes.
    const scrollRoot = pageScroller();
    if (scrollRoot) {
        backdropObserver = new MutationObserver(queueDetect);
        backdropObserver.observe(scrollRoot, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style', 'src'] });
    }
    const scroller = pageScroller();
    if (scroller) {
        document.documentElement.classList.add('page-scroll-below-bar');
        pageResizeObserver = new ResizeObserver(() => syncScrollbarInset());
        pageResizeObserver.observe(scroller);
    }
});

// Re-check after Inertia page changes, in case the header persists across pages
watch(
    () => page.component,
    () => nextTick(handleScroll),
);

onUnmounted(() => {
    unbindHeaderScroll();
    document.documentElement.classList.remove('page-scroll-below-bar');
    pageScroller()?.style.removeProperty('--header-bar-height');
    // The next page's header may already have set it; only clear when no header is left
    nextTick(() => {
        if (!document.querySelector('.app-header')) pageScroller()?.style.removeProperty('--header-reserve');
    });
    headerResizeObserver?.disconnect();
    pageResizeObserver?.disconnect();
    backdropObserver?.disconnect();
    if (backdropTimer) clearTimeout(backdropTimer);
    window.removeEventListener('load', queueDetect);
    window.removeEventListener('resize', queueDetect);
    desktopQuery?.removeEventListener('change', syncDesktop);
});
</script>

<template>
    <Teleport to="#app-header-slot">
    <div>
    <header
        class="app-header z-30"
        :class="[props.overlay ? 'fixed inset-x-0 top-0' : 'relative', { 'is-glass': isScrolled, 'is-compact': scrolled }]"
    >
        <div ref="headerBar" class="header-bar container mx-auto flex max-w-6xl items-center px-2 py-4">
            <!-- Mobile Menu Button -->
            <button @click="toggleMobileMenu" :aria-label="isMobileMenuOpen ? $t('nav.closeMenu') : $t('nav.openMenu')" :aria-expanded="isMobileMenuOpen" class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg hover:bg-white/30 lg:hidden mr-3">
                <Transition name="icon-swap" mode="out-in">
                    <svg v-if="!isMobileMenuOpen" key="menu" class="h-6 w-6 text-black" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                    <svg v-else key="close" class="h-6 w-6 text-black" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M5 15l7-7 7 7" />
                    </svg>
                </Transition>
            </button>
            <!-- Logo + Search -->
            <div class="flex items-center gap-4">
                <a href="https://visitcamsur.com" class="header-logo-link flex-shrink-0" :class="{ 'is-hidden': !pastHero }" :aria-hidden="!pastHero" :tabindex="pastHero ? 0 : -1">
                    <img
                        src="/images/logo_white.png"
                        alt="Visit CamSur Logo"
                        :class="{ 'is-dark': darkInk }"
                        class="header-logo relative z-10 h-10 w-auto sm:h-10 md:h-18 lg:h-14 cursor-pointer"
                    />
                </a>

                <!-- Search -->
                <div class="relative -ml-2 md:ml-4 flex items-center">
                    <!-- Search Input (desktop only) -->
                    <!-- <div class="relative hidden w-60 lg:block md:flex">
                        <input
                            v-model="searchQuery"
                            @keyup.enter="handleSearch"
                            @keydown="handleSearchKeydown"
                            type="text"
                            placeholder="Nalalata Falls?"
                            class="w-full rounded-full border border-gray-200 bg-gray-100 py-1.5 pr-4 pl-10 text-sm text-black placeholder-gray-400 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                        />
                        <button @click="handleSearch" class="absolute top-1/2 left-3 flex h-6 w-6 -translate-y-1/2 items-center justify-center">
                            <svg class="h-4 w-4 text-black" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
                                />
                            </svg>
                        </button>
                    </div> -->

                    <!-- Search Icon (mobile / tablet) -->
                    <!-- <div class="relative flex w-44 sm:w-52 md:hidden rounded-full border-gray-200 bg-gray-100">
                        <button @click="handleSearch" class="absolute top-1/2 left-3 flex h-6 w-6 -translate-y-1/2 items-center justify-center">
                            <svg class="h-4 w-4 text-black" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
                                />
                            </svg>
                        </button>
                        <input
                            v-model="searchQuery"
                            @keyup.enter="handleSearch"
                            @keydown="handleSearchKeydown"
                            type="text"
                            placeholder="Nalalata Falls?"
                            class="w-full rounded-full border py-1.5 pr-4 pl-10 text-sm text-black placeholder-gray-400 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                        />
                    </div> -->
                    <!-- Suggestions Dropdown -->
                    <!-- <div
                        v-if="suggestions.length && searchQuery"
                        class="absolute top-full left-0 z-20 mt-2 hidden w-full rounded-lg border border-gray-200 bg-white shadow-lg lg:block"
                    >
                        <ul>
                            <li v-for="(suggestion, idx) in suggestions" :key="idx" class="px-0 py-0">
                                <Link
                                    :href="route('packages.show', suggestion.id)"
                                    class="block cursor-pointer px-4 py-2 text-sm text-black hover:bg-blue-50"
                                    :class="{ 'bg-blue-100': idx === selectedSuggestionIndex }"
                                    @mouseenter="selectedSuggestionIndex = idx"
                                    @mouseleave="selectedSuggestionIndex = -1"
                                >
                                    {{ suggestion.title }}
                                </Link>
                            </li>
                        </ul>
                    </div> -->
                </div>
            </div>

            <!-- Navigation + Cart (pushed to right) -->
            <!-- Mobile / tablet tools: language + search appear with the menu; search expands to fill the bar -->
            <div class="mobile-tools relative z-20 mr-3 h-10 flex-1 lg:hidden" :class="{ 'is-menu': isMobileMenuOpen, 'is-search': searchOpen }">
                <div class="mobile-tools-icons absolute inset-y-0 right-0 flex items-center gap-2">
                    <LanguageSelector short />
                    <button
                        @click="openSearch"
                        :aria-label="$t('home.searchDestinations')"
                        :tabindex="isMobileMenuOpen && !searchOpen ? 0 : -1"
                        class="flex h-10 w-10 items-center justify-center rounded-full text-black hover:bg-white/30"
                    >
                        <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z" />
                        </svg>
                    </button>
                </div>
                <div class="mobile-search absolute top-1/2 right-0" :aria-hidden="!searchOpen">
                    <div class="flex items-center overflow-hidden rounded-full border-black/70 bg-white/20 border-2">
                        <input
                            ref="mobileSearchInput"
                            v-model="searchQuery"
                            @keyup.enter="handleSearch"
                            @keydown="handleSearchKeydown"
                            @keydown.esc="handleSearchEscape"
                            @focus="showSuggestions = true"
                            @blur="hideSuggestionsSoon"
                            type="text"
                            :tabindex="searchOpen ? 0 : -1"
                            :placeholder="$t('home.wherePlaceholder')"
                            class="min-w-0 flex-1 bg-transparent py-1.5 pl-4 text-sm text-black placeholder-gray-600 focus:outline-none"
                        />
                        <button @click="handleSearch" :tabindex="searchOpen ? 0 : -1" :aria-label="$t('home.searchDestinations')" class="flex shrink-0 items-center justify-center px-3 py-1.5">
                            <svg class="h-4 w-4 text-black" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z" />
                            </svg>
                        </button>
                        <button @click="closeSearch" :tabindex="searchOpen ? 0 : -1" aria-label="Close search" class="flex shrink-0 items-center justify-center py-1.5 pr-3 pl-1">
                            <svg class="h-4 w-4 text-black" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                    <ul
                        v-if="searchOpen && showSuggestions && searchQuery && suggestions.length"
                        class="absolute right-0 left-0 z-40 mt-2 max-h-60 overflow-y-auto rounded-2xl border border-gray-200 bg-white shadow-lg"
                    >
                        <li v-for="(suggestion, idx) in suggestions" :key="suggestion.id">
                            <Link
                                :href="route('packages.show', suggestion.id)"
                                class="block px-4 py-2 text-sm text-black hover:bg-gray-100"
                                :class="{ 'bg-blue-50': idx === selectedSuggestionIndex }"
                                @mousedown.prevent
                            >
                                {{ suggestion.title }}
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>

            <nav class="hidden w-full items-center justify-center gap-6 text-white lg:flex">
                <!-- Menu Links -->
                <div class="nav-fade hidden items-center gap-6 lg:flex" :class="{ 'is-hidden': searchOpen }">
                    <Link v-if="!route().current('home')" :href="route('home')" class="lg:text-md text-sm hover:text-slate-700 xl:text-base" :style="{ color: darkInk ? '#000000' : '#FFFFFF' }">{{ $t('nav.home') }}</Link>
                    <Link
                        :href="route('tour-package')"
                        class="lg:text-md text-sm hover:text-slate-700 xl:text-base"
                        :style="{ color: darkInk ? '#000000' : '#FFFFFF' }"
                    >
                        {{ $t('nav.toursAndActivities') }}
                    </Link>
                    <Link
                        :href="route('accommodations')"
                        class="lg:text-md text-sm hover:text-slate-700 xl:text-base"
                        :style="{ color: darkInk ? '#000000' : '#FFFFFF' }"
                    >
                        {{ $t('nav.stayAndPackages') }}
                    </Link>
                    <Link
                        :href="route('experiences')"
                        class="lg:text-md text-sm hover:text-slate-700 xl:text-base"
                        :style="{ color: darkInk ? '#000000' : '#FFFFFF' }"
                    >
                        {{ $t('nav.discoverCamSur') }}
                    </Link>
                </div>

                <!-- Authenticated User -->
                <div v-if="props.user" class="nav-fade hidden items-center gap-4 lg:flex" :class="{ 'is-hidden': searchOpen }">
                    <!-- Avatar dropdown -->
                    <DropdownMenu>
                        <DropdownMenuTrigger class="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-blue-100">
                            <span class="text-sm font-medium text-[#2eb9f2]">
                                {{ props.user.first_name?.charAt(0).toUpperCase() || 'U' }}
                            </span>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent class="mt-2 w-56">
                            <div class="px-3 py-2">
                                <div class="text-sm font-medium">{{ props.user.first_name + ' ' + props.user.last_name || $t('common.user') }}</div>
                                <div class="text-xs text-slate-500">{{ props.user.email || 'user@example.com' }}</div>
                            </div>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem as-child>
                                <Link :href="route('home')" class="px-3 py-2 text-sm">{{ $t('nav.home') }}</Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem as-child>
                                <Link :href="route('profile.edit')" class="px-3 py-2 text-sm">{{ $t('account.profile') }}</Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem as-child>
                                <Link :href="route('my-bookings')" class="px-3 py-2 text-sm">{{ $t('account.myBookings') }}</Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem as-child>
                                <button @click="logout" class="w-full px-3 py-2 text-left text-sm text-red-600">{{ $t('account.logout') }}</button>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                <!-- Guest User -->
                <div v-else class="nav-fade hidden items-center gap-4 lg:flex" :class="{ 'is-hidden': searchOpen }">
                    <!-- <a href="/register" class="hover:text-slate-700" :style="{ color: darkInk ? '#000000' : '#FFFFFF' }">{{ $t('account.signUp') }}</a> -->
                    <a href="/login" class="hover:text-slate-700" :style="{ color: darkInk ? '#000000' : '#FFFFFF' }">{{ $t('account.login') }}</a>
                </div>

                <!-- Language (desktop) -->
                <div class="nav-fade hidden lg:block" :class="{ 'is-hidden': searchOpen }">
                    <LanguageSelector short :light="!darkInk" />
                </div>

                <!-- Search (desktop): field expands leftward over the faded links, no layout shift -->
                <div class="nav-search-wrap relative hidden h-10 w-10 lg:block" :class="{ 'is-open': searchOpen }">
                    <button
                        @click="openSearch"
                        :aria-label="$t('home.searchDestinations')"
                        :tabindex="searchOpen ? -1 : 0"
                        class="search-toggle flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/20"
                        :style="{ color: darkInk ? '#000000' : '#FFFFFF' }"
                    >
                        <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z" />
                        </svg>
                    </button>
                    <div class="nav-search absolute top-1/2 right-0 z-10" :aria-hidden="!searchOpen">
                        <div class="search-field flex items-center overflow-hidden rounded-full border border-gray-200 bg-gray-100/95 shadow-sm">
                            <input
                                ref="searchInput"
                                v-model="searchQuery"
                                @keyup.enter="handleSearch"
                                @keydown="handleSearchKeydown"
                                @keydown.esc="handleSearchEscape"
                                @focus="showSuggestions = true"
                                @blur="hideSuggestionsSoon"
                                type="text"
                                :tabindex="searchOpen ? 0 : -1"
                                :placeholder="$t('home.wherePlaceholder')"
                                class="min-w-0 flex-1 bg-transparent py-1.5 pl-4 text-sm text-black placeholder-gray-400 focus:outline-none"
                            />
                            <button @click="handleSearch" :tabindex="searchOpen ? 0 : -1" :aria-label="$t('home.searchDestinations')" class="flex shrink-0 items-center justify-center px-2 py-1.5">
                                <svg class="h-4 w-4 text-black" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z" />
                                </svg>
                            </button>
                            <button @click="closeSearch" :tabindex="searchOpen ? 0 : -1" aria-label="Close search" class="search-close flex shrink-0 items-center justify-center py-1.5 pr-3 pl-1">
                                <svg class="h-4 w-4 text-black" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <ul
                            v-if="searchOpen && showSuggestions && searchQuery && suggestions.length"
                            class="absolute right-0 left-0 z-40 mt-2 max-h-60 overflow-y-auto rounded-2xl border border-gray-200 bg-white shadow-lg"
                        >
                            <li v-for="(suggestion, idx) in suggestions" :key="suggestion.id">
                                <Link
                                    :href="route('packages.show', suggestion.id)"
                                    class="block px-4 py-2 text-sm text-black hover:bg-gray-100"
                                    :class="{ 'bg-blue-50': idx === selectedSuggestionIndex }"
                                    @mousedown.prevent
                                >
                                    {{ suggestion.title }}
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <!-- Cart (desktop only, stays in nav) -->
                <div
                    v-if="props.user"
                    class="relative hidden h-10 w-10 items-center justify-center lg:flex"
                    @mouseenter="handleMouseEnter"
                    @mouseleave="handleMouseLeave"
                >
                    <a :href="route('trip-cart')" class="relative" data-cart-target>
                        <svg v-if="!darkInk" width="24" height="24" viewBox="0 0 145 131" fill="white" xmlns="http://www.w3.org/2000/svg">
                            <path
                                fill-rule="evenodd"
                                clip-rule="evenodd"
                                d="M144.33 30.792L131.842 83.975C131.677 84.6785 131.375 85.3425 130.954 85.9293C130.532 86.5161 129.999 87.0141 129.385 87.3948C128.771 87.7756 128.088 88.0316 127.375 88.1483C126.662 88.265 125.933 88.2401 125.23 88.075C125.115 88.048 125.014 87.996 124.903 87.962C124.768 87.972 124.638 88.003 124.503 88.003H42.503C41.8822 87.9965 41.2671 87.8842 40.684 87.671C39.4187 87.6899 38.1856 87.2719 37.1927 86.4875C36.1997 85.7031 35.5076 84.6003 35.233 83.365L19.131 11H5.5C4.04131 11 2.64237 10.4205 1.61092 9.38908C0.579466 8.35763 0 6.95869 0 5.5C0 4.04131 0.579466 2.64237 1.61092 1.61092C2.64237 0.579466 4.04131 0 5.5 0H22.5C23.9267 0.123663 25.2914 0.639655 26.443 1.49088C27.5946 2.3421 28.4882 3.49535 29.025 4.823L33.292 24H138.5C138.661 24 138.812 24.034 138.969 24.047C139.8 24.0377 140.623 24.2186 141.373 24.5757C142.124 24.9328 142.783 25.4567 143.3 26.1075C143.817 26.7582 144.179 27.5186 144.358 28.3305C144.536 29.1424 144.527 29.9843 144.33 30.792ZM35.739 35L45.084 77H122.184L132.047 35H35.747H35.739ZM49 95C52.5601 95 56.0402 96.0557 59.0003 98.0335C61.9603 100.011 64.2675 102.823 65.6298 106.112C66.9922 109.401 67.3487 113.02 66.6541 116.512C65.9596 120.003 64.2453 123.211 61.7279 125.728C59.2106 128.245 56.0033 129.96 52.5116 130.654C49.02 131.349 45.4008 130.992 42.1117 129.63C38.8226 128.267 36.0114 125.96 34.0336 123C32.0557 120.04 31 116.56 31 113C31 108.226 32.8964 103.648 36.2721 100.272C39.6477 96.8964 44.2261 95 49 95ZM49 120.02C50.3884 120.02 51.7457 119.608 52.9001 118.837C54.0545 118.066 54.9543 116.969 55.4856 115.686C56.017 114.404 56.156 112.992 55.8851 111.63C55.6143 110.269 54.9456 109.018 53.9639 108.036C52.9821 107.054 51.7313 106.386 50.3695 106.115C49.0078 105.844 47.5963 105.983 46.3136 106.514C45.0308 107.046 43.9345 107.945 43.1631 109.1C42.3917 110.254 41.98 111.612 41.98 113C41.98 114.862 42.7196 116.647 44.0361 117.964C45.3526 119.28 47.1382 120.02 49 120.02ZM114 95C117.56 95 121.04 96.0557 124 98.0335C126.96 100.011 129.267 102.823 130.63 106.112C131.992 109.401 132.349 113.02 131.654 116.512C130.96 120.003 129.245 123.211 126.728 125.728C124.211 128.245 121.003 129.96 117.512 130.654C114.02 131.349 110.401 130.992 107.112 129.63C103.823 128.267 101.011 125.96 99.0336 123C97.0557 120.04 96 116.56 96 113C96 108.226 97.8964 103.648 101.272 100.272C104.648 96.8964 109.226 95 114 95ZM114 120.02C115.388 120.02 116.746 119.608 117.9 118.837C119.055 118.066 119.954 116.969 120.486 115.686C121.017 114.404 121.156 112.992 120.885 111.63C120.614 110.269 119.946 109.018 118.964 108.036C117.982 107.054 116.731 106.386 115.37 106.115C114.008 105.844 112.596 105.983 111.314 106.514C110.031 107.046 108.934 107.945 108.163 109.1C107.392 110.254 106.98 111.612 106.98 113C106.98 114.862 107.72 116.647 109.036 117.964C110.353 119.28 112.138 120.02 114 120.02Z"
                                fill="#FFFFFF"
                            />
                        </svg>
                        <svg v-else width="24" height="24" viewBox="0 0 145 131" fill="white" xmlns="http://www.w3.org/2000/svg">
                            <path
                                fill-rule="evenodd"
                                clip-rule="evenodd"
                                d="M144.33 30.792L131.842 83.975C131.677 84.6785 131.375 85.3425 130.954 85.9293C130.532 86.5161 129.999 87.0141 129.385 87.3948C128.771 87.7756 128.088 88.0316 127.375 88.1483C126.662 88.265 125.933 88.2401 125.23 88.075C125.115 88.048 125.014 87.996 124.903 87.962C124.768 87.972 124.638 88.003 124.503 88.003H42.503C41.8822 87.9965 41.2671 87.8842 40.684 87.671C39.4187 87.6899 38.1856 87.2719 37.1927 86.4875C36.1997 85.7031 35.5076 84.6003 35.233 83.365L19.131 11H5.5C4.04131 11 2.64237 10.4205 1.61092 9.38908C0.579466 8.35763 0 6.95869 0 5.5C0 4.04131 0.579466 2.64237 1.61092 1.61092C2.64237 0.579466 4.04131 0 5.5 0H22.5C23.9267 0.123663 25.2914 0.639655 26.443 1.49088C27.5946 2.3421 28.4882 3.49535 29.025 4.823L33.292 24H138.5C138.661 24 138.812 24.034 138.969 24.047C139.8 24.0377 140.623 24.2186 141.373 24.5757C142.124 24.9328 142.783 25.4567 143.3 26.1075C143.817 26.7582 144.179 27.5186 144.358 28.3305C144.536 29.1424 144.527 29.9843 144.33 30.792ZM35.739 35L45.084 77H122.184L132.047 35H35.747H35.739ZM49 95C52.5601 95 56.0402 96.0557 59.0003 98.0335C61.9603 100.011 64.2675 102.823 65.6298 106.112C66.9922 109.401 67.3487 113.02 66.6541 116.512C65.9596 120.003 64.2453 123.211 61.7279 125.728C59.2106 128.245 56.0033 129.96 52.5116 130.654C49.02 131.349 45.4008 130.992 42.1117 129.63C38.8226 128.267 36.0114 125.96 34.0336 123C32.0557 120.04 31 116.56 31 113C31 108.226 32.8964 103.648 36.2721 100.272C39.6477 96.8964 44.2261 95 49 95ZM49 120.02C50.3884 120.02 51.7457 119.608 52.9001 118.837C54.0545 118.066 54.9543 116.969 55.4856 115.686C56.017 114.404 56.156 112.992 55.8851 111.63C55.6143 110.269 54.9456 109.018 53.9639 108.036C52.9821 107.054 51.7313 106.386 50.3695 106.115C49.0078 105.844 47.5963 105.983 46.3136 106.514C45.0308 107.046 43.9345 107.945 43.1631 109.1C42.3917 110.254 41.98 111.612 41.98 113C41.98 114.862 42.7196 116.647 44.0361 117.964C45.3526 119.28 47.1382 120.02 49 120.02ZM114 95C117.56 95 121.04 96.0557 124 98.0335C126.96 100.011 129.267 102.823 130.63 106.112C131.992 109.401 132.349 113.02 131.654 116.512C130.96 120.003 129.245 123.211 126.728 125.728C124.211 128.245 121.003 129.96 117.512 130.654C114.02 131.349 110.401 130.992 107.112 129.63C103.823 128.267 101.011 125.96 99.0336 123C97.0557 120.04 96 116.56 96 113C96 108.226 97.8964 103.648 101.272 100.272C104.648 96.8964 109.226 95 114 95ZM114 120.02C115.388 120.02 116.746 119.608 117.9 118.837C119.055 118.066 119.954 116.969 120.486 115.686C121.017 114.404 121.156 112.992 120.885 111.63C120.614 110.269 119.946 109.018 118.964 108.036C117.982 107.054 116.731 106.386 115.37 106.115C114.008 105.844 112.596 105.983 111.314 106.514C110.031 107.046 108.934 107.945 108.163 109.1C107.392 110.254 106.98 111.612 106.98 113C106.98 114.862 107.72 116.647 109.036 117.964C110.353 119.28 112.138 120.02 114 120.02Z"
                                fill="#000000"
                            />
                        </svg>
                        <span
                            v-if="cartItemCount > 0"
                            class="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-medium text-white"
                        >
                            {{ cartItemCount > 99 ? '99+' : cartItemCount }}
                        </span>
                    </a>

                    <!-- Cart Preview Popup -->
                    <div
                        v-if="showCartPreview"
                        @mouseenter="handleMouseEnter"
                        @mouseleave="handleMouseLeave"
                        class="absolute top-full right-0 z-40 mt-2 w-80 rounded-lg border border-gray-200 bg-white shadow-lg"
                    >
                        <div class="p-4">
                            <div class="mb-3 flex items-center justify-between">
                                <h3 class="text-lg font-semibold text-slate-900">{{ $t('cart.title') }}</h3>
                                <span class="text-sm text-slate-500">{{ $t('cart.itemCount', { count: cartItemCount }) }}</span>
                            </div>

                            <!-- Cart Items -->
                            <div v-if="cartItems.length > 0" class="max-h-64 space-y-3 overflow-y-auto">
                                <div
                                    v-for="item in cartItems"
                                    :key="`${item.id}-${item.date || 'default'}`"
                                    class="flex items-center gap-3 border-b border-gray-100 pb-3 last:border-b-0"
                                >
                                    <img :src="item.image || '/images/placeholder.jpg'" :alt="item.title" class="h-12 w-12 rounded-lg object-cover" />
                                    <div class="min-w-0 flex-1">
                                        <h4 class="truncate text-sm font-medium text-slate-900">{{ item.title }}</h4>
                                        <p v-if="item.date" class="text-xs text-slate-500">{{ item.date }}</p>
                                        <p class="text-sm font-semibold text-blue-600">₱{{ item.price?.toLocaleString() }}</p>
                                    </div>
                                    <button @click="removeCartItem(item.id, item.date, item.cartItemId)" :aria-label="$t('actions.removeFromCart')" class="text-red-500 hover:text-red-700">
                                        <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            <!-- Empty Cart -->
                            <div v-else class="py-8 text-center">
                                <img src="/images/Cart.svg" :alt="$t('cart.emptyAlt')" class="mx-auto h-12 w-12 text-slate-300" />
                                <p class="mt-2 text-sm text-slate-500">{{ $t('cart.empty') }}</p>
                            </div>

                            <!-- Cart Footer -->
                            <div v-if="cartItems.length > 0" class="mt-4 border-t border-gray-200 pt-4">
                                <div class="mb-3 flex items-center justify-between">
                                    <span class="text-lg font-semibold text-slate-900">{{ $t('common.total') }}</span>
                                    <span class="text-lg font-bold text-blue-600">₱{{ cartTotal.toLocaleString() }}</span>
                                </div>
                                <a
                                    :href="route('trip-cart')"
                                    class="block w-full rounded-lg bg-blue-600 px-4 py-2 text-center text-sm font-medium text-white transition-colors hover:bg-blue-700"
                                >
                                    {{ $t('actions.viewCart') }}
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
            <div class="flex items-center gap-2 md:gap-3 ml-auto">
                <!-- Cart (tablet only, left of BOOK NOW) -->
                <div
                    v-if="props.user"
                    class="relative flex h-10 w-10 items-center justify-center md:flex lg:hidden"
                    @mouseenter="handleMouseEnter"
                    @mouseleave="handleMouseLeave"
                >
                    <a :href="route('trip-cart')" class="relative" data-cart-target>
                        <svg v-if="!darkInk" width="24" height="24" viewBox="0 0 145 131" fill="white" xmlns="http://www.w3.org/2000/svg">
                            <path
                                fill-rule="evenodd"
                                clip-rule="evenodd"
                                d="M144.33 30.792L131.842 83.975C131.677 84.6785 131.375 85.3425 130.954 85.9293C130.532 86.5161 129.999 87.0141 129.385 87.3948C128.771 87.7756 128.088 88.0316 127.375 88.1483C126.662 88.265 125.933 88.2401 125.23 88.075C125.115 88.048 125.014 87.996 124.903 87.962C124.768 87.972 124.638 88.003 124.503 88.003H42.503C41.8822 87.9965 41.2671 87.8842 40.684 87.671C39.4187 87.6899 38.1856 87.2719 37.1927 86.4875C36.1997 85.7031 35.5076 84.6003 35.233 83.365L19.131 11H5.5C4.04131 11 2.64237 10.4205 1.61092 9.38908C0.579466 8.35763 0 6.95869 0 5.5C0 4.04131 0.579466 2.64237 1.61092 1.61092C2.64237 0.579466 4.04131 0 5.5 0H22.5C23.9267 0.123663 25.2914 0.639655 26.443 1.49088C27.5946 2.3421 28.4882 3.49535 29.025 4.823L33.292 24H138.5C138.661 24 138.812 24.034 138.969 24.047C139.8 24.0377 140.623 24.2186 141.373 24.5757C142.124 24.9328 142.783 25.4567 143.3 26.1075C143.817 26.7582 144.179 27.5186 144.358 28.3305C144.536 29.1424 144.527 29.9843 144.33 30.792ZM35.739 35L45.084 77H122.184L132.047 35H35.747H35.739ZM49 95C52.5601 95 56.0402 96.0557 59.0003 98.0335C61.9603 100.011 64.2675 102.823 65.6298 106.112C66.9922 109.401 67.3487 113.02 66.6541 116.512C65.9596 120.003 64.2453 123.211 61.7279 125.728C59.2106 128.245 56.0033 129.96 52.5116 130.654C49.02 131.349 45.4008 130.992 42.1117 129.63C38.8226 128.267 36.0114 125.96 34.0336 123C32.0557 120.04 31 116.56 31 113C31 108.226 32.8964 103.648 36.2721 100.272C39.6477 96.8964 44.2261 95 49 95ZM49 120.02C50.3884 120.02 51.7457 119.608 52.9001 118.837C54.0545 118.066 54.9543 116.969 55.4856 115.686C56.017 114.404 56.156 112.992 55.8851 111.63C55.6143 110.269 54.9456 109.018 53.9639 108.036C52.9821 107.054 51.7313 106.386 50.3695 106.115C49.0078 105.844 47.5963 105.983 46.3136 106.514C45.0308 107.046 43.9345 107.945 43.1631 109.1C42.3917 110.254 41.98 111.612 41.98 113C41.98 114.862 42.7196 116.647 44.0361 117.964C45.3526 119.28 47.1382 120.02 49 120.02ZM114 95C117.56 95 121.04 96.0557 124 98.0335C126.96 100.011 129.267 102.823 130.63 106.112C131.992 109.401 132.349 113.02 131.654 116.512C130.96 120.003 129.245 123.211 126.728 125.728C124.211 128.245 121.003 129.96 117.512 130.654C114.02 131.349 110.401 130.992 107.112 129.63C103.823 128.267 101.011 125.96 99.0336 123C97.0557 120.04 96 116.56 96 113C96 108.226 97.8964 103.648 101.272 100.272C104.648 96.8964 109.226 95 114 95ZM114 120.02C115.388 120.02 116.746 119.608 117.9 118.837C119.055 118.066 119.954 116.969 120.486 115.686C121.017 114.404 121.156 112.992 120.885 111.63C120.614 110.269 119.946 109.018 118.964 108.036C117.982 107.054 116.731 106.386 115.37 106.115C114.008 105.844 112.596 105.983 111.314 106.514C110.031 107.046 108.934 107.945 108.163 109.1C107.392 110.254 106.98 111.612 106.98 113C106.98 114.862 107.72 116.647 109.036 117.964C110.353 119.28 112.138 120.02 114 120.02Z"
                                fill="#FFFFFF"
                            />
                        </svg>
                        <svg v-else width="24" height="24" viewBox="0 0 145 131" fill="white" xmlns="http://www.w3.org/2000/svg">
                            <path
                                fill-rule="evenodd"
                                clip-rule="evenodd"
                                d="M144.33 30.792L131.842 83.975C131.677 84.6785 131.375 85.3425 130.954 85.9293C130.532 86.5161 129.999 87.0141 129.385 87.3948C128.771 87.7756 128.088 88.0316 127.375 88.1483C126.662 88.265 125.933 88.2401 125.23 88.075C125.115 88.048 125.014 87.996 124.903 87.962C124.768 87.972 124.638 88.003 124.503 88.003H42.503C41.8822 87.9965 41.2671 87.8842 40.684 87.671C39.4187 87.6899 38.1856 87.2719 37.1927 86.4875C36.1997 85.7031 35.5076 84.6003 35.233 83.365L19.131 11H5.5C4.04131 11 2.64237 10.4205 1.61092 9.38908C0.579466 8.35763 0 6.95869 0 5.5C0 4.04131 0.579466 2.64237 1.61092 1.61092C2.64237 0.579466 4.04131 0 5.5 0H22.5C23.9267 0.123663 25.2914 0.639655 26.443 1.49088C27.5946 2.3421 28.4882 3.49535 29.025 4.823L33.292 24H138.5C138.661 24 138.812 24.034 138.969 24.047C139.8 24.0377 140.623 24.2186 141.373 24.5757C142.124 24.9328 142.783 25.4567 143.3 26.1075C143.817 26.7582 144.179 27.5186 144.358 28.3305C144.536 29.1424 144.527 29.9843 144.33 30.792ZM35.739 35L45.084 77H122.184L132.047 35H35.747H35.739ZM49 95C52.5601 95 56.0402 96.0557 59.0003 98.0335C61.9603 100.011 64.2675 102.823 65.6298 106.112C66.9922 109.401 67.3487 113.02 66.6541 116.512C65.9596 120.003 64.2453 123.211 61.7279 125.728C59.2106 128.245 56.0033 129.96 52.5116 130.654C49.02 131.349 45.4008 130.992 42.1117 129.63C38.8226 128.267 36.0114 125.96 34.0336 123C32.0557 120.04 31 116.56 31 113C31 108.226 32.8964 103.648 36.2721 100.272C39.6477 96.8964 44.2261 95 49 95ZM49 120.02C50.3884 120.02 51.7457 119.608 52.9001 118.837C54.0545 118.066 54.9543 116.969 55.4856 115.686C56.017 114.404 56.156 112.992 55.8851 111.63C55.6143 110.269 54.9456 109.018 53.9639 108.036C52.9821 107.054 51.7313 106.386 50.3695 106.115C49.0078 105.844 47.5963 105.983 46.3136 106.514C45.0308 107.046 43.9345 107.945 43.1631 109.1C42.3917 110.254 41.98 111.612 41.98 113C41.98 114.862 42.7196 116.647 44.0361 117.964C45.3526 119.28 47.1382 120.02 49 120.02ZM114 95C117.56 95 121.04 96.0557 124 98.0335C126.96 100.011 129.267 102.823 130.63 106.112C131.992 109.401 132.349 113.02 131.654 116.512C130.96 120.003 129.245 123.211 126.728 125.728C124.211 128.245 121.003 129.96 117.512 130.654C114.02 131.349 110.401 130.992 107.112 129.63C103.823 128.267 101.011 125.96 99.0336 123C97.0557 120.04 96 116.56 96 113C96 108.226 97.8964 103.648 101.272 100.272C104.648 96.8964 109.226 95 114 95ZM114 120.02C115.388 120.02 116.746 119.608 117.9 118.837C119.055 118.066 119.954 116.969 120.486 115.686C121.017 114.404 121.156 112.992 120.885 111.63C120.614 110.269 119.946 109.018 118.964 108.036C117.982 107.054 116.731 106.386 115.37 106.115C114.008 105.844 112.596 105.983 111.314 106.514C110.031 107.046 108.934 107.945 108.163 109.1C107.392 110.254 106.98 111.612 106.98 113C106.98 114.862 107.72 116.647 109.036 117.964C110.353 119.28 112.138 120.02 114 120.02Z"
                                fill="#000000"
                            />
                        </svg>
                        <span
                            v-if="cartItemCount > 0"
                            class="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-medium text-white"
                        >
                            {{ cartItemCount > 99 ? '99+' : cartItemCount }}
                        </span>
                    </a>

                    <!-- Cart Preview Popup -->
                    <div
                        v-if="showCartPreview"
                        @mouseenter="handleMouseEnter"
                        @mouseleave="handleMouseLeave"
                        class="absolute top-full right-0 z-40 mt-2 w-80 rounded-lg border border-gray-200 bg-white shadow-lg"
                    >
                        <div class="p-4">
                            <div class="mb-3 flex items-center justify-between">
                                <h3 class="text-lg font-semibold text-slate-900">{{ $t('cart.title') }}</h3>
                                <span class="text-sm text-slate-500">{{ $t('cart.itemCount', { count: cartItemCount }) }}</span>
                            </div>

                            <!-- Cart Items -->
                            <div v-if="cartItems.length > 0" class="max-h-64 space-y-3 overflow-y-auto">
                                <div
                                    v-for="item in cartItems"
                                    :key="`${item.id}-${item.date || 'default'}`"
                                    class="flex items-center gap-3 border-b border-gray-100 pb-3 last:border-b-0"
                                >
                                    <img :src="item.image || '/images/placeholder.jpg'" :alt="item.title" class="h-12 w-12 rounded-lg object-cover" />
                                    <div class="min-w-0 flex-1">
                                        <h4 class="truncate text-sm font-medium text-slate-900">{{ item.title }}</h4>
                                        <p v-if="item.date" class="text-xs text-slate-500">{{ item.date }}</p>
                                        <p class="text-sm font-semibold text-blue-600">₱{{ item.price?.toLocaleString() }}</p>
                                    </div>
                                    <button @click="removeCartItem(item.id, item.date, item.cartItemId)" :aria-label="$t('actions.removeFromCart')" class="text-red-500 hover:text-red-700">
                                        <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            <!-- Empty Cart -->
                            <div v-else class="py-8 text-center">
                                <img src="/images/Cart.svg" :alt="$t('cart.emptyAlt')" class="mx-auto h-12 w-12 text-slate-300" />
                                <p class="mt-2 text-sm text-slate-500">{{ $t('cart.empty') }}</p>
                            </div>

                            <!-- Cart Footer -->
                            <div v-if="cartItems.length > 0" class="mt-4 border-t border-gray-200 pt-4">
                                <div class="mb-3 flex items-center justify-between">
                                    <span class="text-lg font-semibold text-slate-900">{{ $t('common.total') }}</span>
                                    <span class="text-lg font-bold text-blue-600">₱{{ cartTotal.toLocaleString() }}</span>
                                </div>
                                <a
                                    :href="route('trip-cart')"
                                    class="block w-full rounded-lg bg-blue-600 px-4 py-2 text-center text-sm font-medium text-white transition-colors hover:bg-blue-700"
                                >
                                    {{ $t('actions.viewCart') }}
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
                <Link :href="props.user === null ? route('tour-package') : route('login')">
                <div class="book-now bg-[#3d7ad1] font-semibold text-[#fadc3f] px-2 md:px-4 py-2 rounded-lg hover:bg-[#255bb5] whitespace-nowrap">
                    {{ $t('actions.bookNow') }}
                </div>
                </Link>
            </div>
        </div>

        <!-- Mobile Menu -->
        <div class="mobile-menu grid lg:hidden" :class="{ 'is-open': isMobileMenuOpen }" :inert="!isMobileMenuOpen">
        <div class="min-h-0 overflow-hidden">
            <!-- Mobile Search -->
            <!-- <div class="border-b border-gray-100 p-4 md:hidden">
                <div class="relative">
                    <input
                        v-model="searchQuery"
                        @keyup.enter="handleSearch"
                        @keydown="handleSearchKeydown"
                        type="text"
                        placeholder="Wakeboarding?"
                        class="w-full rounded-full border border-gray-200 bg-gray-100 py-1.5 pr-4 pl-15 text-sm text-black placeholder-gray-400 placeholder:text-left focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    />
                    <button @click="handleSearch" aria-label="Search destinations" class="absolute top-2.5 left-3 z-10">
                        <svg class="h-4 w-4 text-black" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
                            />
                        </svg>
                    </button>

                    <div
                        v-if="suggestions.length && searchQuery"
                        class="absolute top-full left-0 z-20 mt-2 w-full rounded-lg border border-gray-200 bg-white shadow-lg"
                    >
                        <ul>
                            <li v-for="(suggestion, idx) in suggestions" :key="idx" class="px-0 py-0">
                                <Link
                                    :href="route('packages.show', suggestion.id)"
                                    class="block cursor-pointer px-4 py-2 text-sm text-black hover:bg-blue-50"
                                    :class="{ 'bg-blue-100': idx === selectedSuggestionIndex }"
                                    @mouseenter="selectedSuggestionIndex = idx"
                                    @mouseleave="selectedSuggestionIndex = -1"
                                >
                                    {{ suggestion.title }}
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </div> -->

            <!-- Mobile Navigation -->
            <nav class="mobile-menu-nav container mx-auto max-w-6xl px-6 pt-0 pb-4 font-semibold [&_a]:!text-black [&_a]:!py-1.5">
                <Link v-if="!route().current('home')" :href="route('home')" class="block py-2 text-slate-700 transition-colors hover:text-blue-600">{{ $t('nav.home') }}</Link>
                <!-- <Link :href="route('winter-packages')" class="block py-2 text-slate-700 transition-colors hover:text-blue-600">Winter Packages</Link> -->
                <Link :href="route('tour-package')" class="block py-2 text-slate-700 transition-colors hover:text-slate-700">{{ $t('nav.toursAndActivities') }}</Link>
                <Link :href="route('accommodations')" class="block py-2 text-slate-700 transition-colors hover:text-slate-700"
                    >{{ $t('nav.stayAndPackages') }}</Link
                >
                <Link :href="route('experiences')" class="block py-2 text-slate-700 transition-colors hover:text-slate-700">
                        {{ $t('nav.discoverCamSur') }}
                </Link>

                <!-- <a :href="route('trip-cart')" class="flex items-center gap-2 py-2 text-gray-700 transition-colors hover:text-blue-600">
                    <img src="/images/Cart.svg" alt="Cart" class="h-6 w-6" />
                    <span>Cart</span>
                    <span
                        v-if="cartItemCount > 0"
                        class="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-medium text-white"
                    >
                        {{ cartItemCount > 99 ? '99+' : cartItemCount }}
                    </span>
                </a> -->


                <!-- Mobile Loading State -->
                <div v-if="props.isLoading" class="space-y-2">
                    <div class="flex items-center gap-3 border-b border-gray-100 py-2">
                        <div class="h-8 w-8 animate-pulse rounded-full bg-gray-200"></div>
                        <div class="flex-1">
                            <div class="mb-1 h-4 w-20 animate-pulse rounded bg-gray-200"></div>
                            <div class="h-3 w-32 animate-pulse rounded bg-gray-200"></div>
                        </div>
                    </div>
                </div>

                <!-- Mobile Authenticated User Menu -->
                <div v-else-if="props.user" class="space-y-2">
                    <div class="flex items-center gap-3 border-b border-gray-100 py-2">
                        <div class="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                            <span class="text-sm font-medium text-blue-600">{{ props.user.first_name?.charAt(0).toUpperCase() || 'U' }}</span>
                        </div>
                        <div>
                            <div class="text-sm font-medium">{{ props.user.first_name || $t('common.user') }}</div>
                            <div class="text-xs text-gray-500">{{ props.user.email || 'user@example.com' }}</div>
                        </div>
                    </div>
                    <Link :href="route('profile.edit')" class="flex items-center gap-2 py-2 text-slate-700 transition-colors hover:text-blue-600">
                        <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                            />
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {{ $t('account.profile') }}
                    </Link>
                    <button @click="logout" class="flex w-full items-center gap-2 py-2 text-left text-red-600 transition-colors hover:text-red-700">
                        <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                            />
                        </svg>
                        {{ $t('account.logout') }}
                    </button>
                </div>

                <!-- Mobile Guest User Links -->
                <div v-else class="space-y-0">
                    <!-- <a href="#" class="block py-2 text-gray-700 transition-colors hover:text-blue-600">{{ $t('account.signUp') }}</a> -->
                    <!-- <a href="/login" class="block py-2 text-gray-700 transition-colors hover:text-blue-600">{{ $t('account.login') }}</a> -->
                    <!-- <Link :href="route('register')" class="block py-2 text-slate-700 transition-colors hover:text-slate-700">{{ $t('account.signUp') }}</Link> -->
                    <Link :href="route('login')" class="block py-2 text-slate-700 transition-colors hover:text-slate-700">{{ $t('account.login') }}</Link>
                </div>
            </nav>
        </div>
        </div>
    </header>
    <div v-if="thumbHeight > 0" class="page-scrollbar" :style="{ top: `${scrollbarInset}px` }" aria-hidden="true">
        <div class="page-scrollbar-thumb" :style="{ height: `${thumbHeight}px`, transform: `translateY(${thumbOffset}px)` }"></div>
    </div>
    </div>
    </Teleport>
</template>

<style scoped>
.app-header {
    --header-ease: cubic-bezier(0.65, 0, 0.35, 1);
    background: transparent;
    border-bottom: 1px solid transparent;
    transition:
        background 0.45s var(--header-ease),
        box-shadow 0.45s var(--header-ease),
        border-color 0.45s var(--header-ease),
        backdrop-filter 0.45s var(--header-ease);
}

.page-scrollbar {
    position: fixed;
    right: 2px;
    bottom: 2px;
    z-index: 40;
    width: 4px;
    pointer-events: none;
}

.page-scrollbar-thumb {
    width: 100%;
    border-radius: 999px;
    background: #1b9ccf;
}

/* Glassmorphism */
.app-header.is-glass {
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.72) 0%, rgba(255, 255, 255, 0.1) 100%);
    -webkit-backdrop-filter: blur(18px) saturate(180%);
    backdrop-filter: blur(3px) saturate(150%);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.6), 0 8px 32px rgba(15, 40, 90, 0.12);
}

/* White logo turns black on the glass bar */
.header-logo {
    transition: all 0.45s var(--header-ease), filter 0.45s var(--header-ease);
}
.header-logo.is-dark {
    filter: brightness(0);
}
.header-logo-link {
    transition: opacity 0.3s var(--header-ease), visibility 0s linear 0s;
}
.header-logo-link.is-hidden {
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition: opacity 0.3s var(--header-ease), visibility 0s linear 0.3s;
}

/* Search open/close: links fade out, field grows leftward from the magnifier */
.nav-fade {
    transition:
        opacity 0.35s cubic-bezier(0.65, 0, 0.35, 1),
        transform 0.35s cubic-bezier(0.65, 0, 0.35, 1),
        visibility 0s linear 0s;
}
.nav-fade.is-hidden {
    opacity: 0;
    transform: translateY(-4px);
    pointer-events: none;
    visibility: hidden;
    transition:
        opacity 0.25s cubic-bezier(0.65, 0, 0.35, 1),
        transform 0.25s cubic-bezier(0.65, 0, 0.35, 1),
        visibility 0s linear 0.25s;
}

.nav-search-wrap .search-toggle {
    transition:
        opacity 0.25s cubic-bezier(0.65, 0, 0.35, 1),
        transform 0.35s cubic-bezier(0.65, 0, 0.35, 1),
        background-color 0.2s ease;
}
.nav-search-wrap.is-open .search-toggle {
    opacity: 0;
    transform: scale(0.8) rotate(-20deg);
    pointer-events: none;
}

.nav-search {
    transform: translateY(-50%);
    pointer-events: none;
}
.nav-search-wrap.is-open .nav-search {
    pointer-events: auto;
}
.nav-search .search-field {
    width: 2.5rem;
    opacity: 0;
    will-change: width, opacity;
    transition:
        width 0.45s cubic-bezier(0.65, 0, 0.35, 1),
        opacity 0.25s cubic-bezier(0.65, 0, 0.35, 1) 0.1s;
}
.nav-search-wrap.is-open .search-field {
    width: min(34rem, 48vw);
    opacity: 1;
    transition:
        width 0.45s cubic-bezier(0.65, 0, 0.35, 1) 0.05s,
        opacity 0.2s cubic-bezier(0.65, 0, 0.35, 1);
}
.nav-search .search-field > * {
    opacity: 0;
    transition: opacity 0.15s ease;
}
.nav-search-wrap.is-open .search-field > * {
    opacity: 1;
    transition: opacity 0.25s ease 0.25s;
}
.nav-search .search-close svg {
    transition: transform 0.45s cubic-bezier(0.65, 0, 0.35, 1);
    transform: rotate(-90deg);
}
.nav-search-wrap.is-open .search-close svg {
    transform: rotate(0deg);
}

/* Smoothly animated sizes */
.header-bar,
.header-bar .header-logo,
.header-bar .book-now,
.header-bar svg,
.header-bar .h-10.w-10,
.header-bar :is(a, button, span) {
    transition: all 0.45s var(--header-ease);
}

/* Compact mode: ~70% height */
.is-compact .header-bar {
    padding-top: 0.6875rem;
    padding-bottom: 0.6875rem;
}
.is-compact .header-logo {
    height: 2.5rem !important;
}
.is-compact .header-bar :is(a, button, span):not(.book-now *) {
    font-size: 0.875rem;
}
.is-compact .header-bar svg {
    width: 20px;
    height: 20px;
}
.is-compact .header-bar .nav-search svg {
    width: 14px;
    height: 14px;
}
.is-compact .header-bar .h-10.w-10 {
    height: 2.25rem;
    width: 2.25rem;
}
.is-compact .book-now {
    padding: 0.375rem 0.875rem;
    font-size: 0.875rem;
    border-radius: 0.5rem;
}
.is-compact .nav-search input {
    padding-top: 0.25rem;
    padding-bottom: 0.25rem;
    font-size: 0.8125rem;
}
.is-compact .header-bar :deep(.language-selector),
.is-compact .header-bar :deep(button) {
    font-size: 0.875rem;
}

/* Mobile / tablet: hamburger <-> chevron swap */
.icon-swap-enter-active,
.icon-swap-leave-active {
    transition: opacity 0.2s var(--header-ease), transform 0.2s var(--header-ease);
}
.icon-swap-enter-from {
    opacity: 0;
    transform: rotate(-90deg) scale(0.7);
}
.icon-swap-leave-to {
    opacity: 0;
    transform: rotate(90deg) scale(0.7);
}

/* Mobile / tablet: menu slides open */
.mobile-menu {
    grid-template-rows: 0fr;
    opacity: 0;
    transition:
        grid-template-rows 0.4s var(--header-ease),
        opacity 0.3s var(--header-ease);
}
.mobile-menu.is-open {
    grid-template-rows: 1fr;
    opacity: 1;
}
.mobile-menu-nav {
    transform: translateY(-8px);
    transition: transform 0.4s var(--header-ease);
}
.mobile-menu.is-open .mobile-menu-nav {
    transform: translateY(0);
}

/* Mobile / tablet: language + search icons fade in with the menu, out when search expands */
.mobile-tools-icons {
    opacity: 0;
    transform: translateX(8px);
    pointer-events: none;
    visibility: hidden;
    transition:
        opacity 0.3s var(--header-ease),
        transform 0.3s var(--header-ease),
        visibility 0s linear 0.3s;
}
.mobile-tools.is-menu:not(.is-search) .mobile-tools-icons {
    opacity: 1;
    transform: translateX(0);
    pointer-events: auto;
    visibility: visible;
    transition:
        opacity 0.3s var(--header-ease) 0.1s,
        transform 0.3s var(--header-ease) 0.1s,
        visibility 0s linear 0s;
}
.mobile-search {
    width: 2.5rem;
    max-width: 100%;
    opacity: 0;
    transform: translateY(-50%);
    pointer-events: none;
    transition:
        width 0.45s var(--header-ease),
        opacity 0.25s var(--header-ease);
}
.mobile-tools.is-search .mobile-search {
    width: 100%;
    opacity: 1;
    pointer-events: auto;
    transition:
        width 0.45s var(--header-ease) 0.05s,
        opacity 0.2s var(--header-ease);
}

@media (prefers-reduced-motion: reduce) {
    .mobile-menu,
    .mobile-menu *,
    .mobile-tools *,
    .app-header,
    .header-bar,
    .header-bar * {
        transition: none !important;
    }
}
</style>
