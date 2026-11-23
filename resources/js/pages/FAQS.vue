<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import FaqAnswer from '@/components/FaqAnswer.vue';
import { emphasizeFaqText, faqAnswerText, topicsForLocale } from '@/data/faqs';
import SeoHead from '@/components/SeoHead.vue';
import { locale, t } from '@/utils/i18n';
import { absoluteAsset, faqPage, namedUrl } from '@/utils/seo';
import { Link } from '@inertiajs/vue3';
import axios from 'axios';
import { computed, onMounted, ref } from 'vue';

const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

type StayPackage = {
    id: number;
    title?: string | null;
    room_type?: string | null;
    slug?: string | null;
    total_amount?: string | number | null;
    total_amount_usd?: string | number | null;
    seasonal_tags?: { slug?: string | null }[] | null;
    number_of_pax?: number | null;
    number_of_days?: number | null;
    number_of_nights?: number | null;
    is_dynamic_duration?: boolean | null;
};

const villaRooms = ['Cabana', 'Cabin', 'Dwell', 'Villa'] as const;
const gotaRooms = ['small cabana', 'medium cabana', 'small cabin', 'medium cabin'];

const pageTopics = computed(() => topicsForLocale(locale.value));

const user = ref(null);
const isLoadingUser = ref(true);
const query = ref('');
const activeTopic = ref('');
const openId = ref('');

type PackageChoice = {
    label: string;
    packages: StayPackage[];
    currency: 'php' | 'usd';
};

const openPackageTip = ref<string | null>(null);
const stayPackages = ref<StayPackage[]>([]);
const staysLoading = ref(true);

const visibleTopics = computed(() => {
    const term = query.value.trim().toLowerCase();

    return pageTopics.value
        .filter((topic) => !activeTopic.value || topic.id === activeTopic.value)
        .map((topic) => ({
            ...topic,
            items: topic.items.filter((item) => {
                if (!term) return true;
                const live =
                    item.id === 'villa-packages' || item.id === 'gota-packages'
                        ? stayPackages.value.map((pkg) => `${pkg.title ?? ''} ${pkg.room_type ?? ''}`).join(' ')
                        : '';
                const haystack = `${item.question} ${faqAnswerText(item.answer)} ${live}`.toLowerCase();
                return haystack.includes(term);
            }),
        }))
        .filter((topic) => topic.items.length);
});

const faqJsonLd = computed(() =>
    faqPage(
        visibleTopics.value.flatMap((topic) =>
            topic.items.map((item) => ({
                question: item.question,
                answer: faqAnswerText(item.answer),
            })),
        ),
    ),
);

const villaPackages = computed(() => {
    const term = query.value.trim().toLowerCase();

    return stayPackages.value.filter((item) => {
        const hasValidSlug = item.slug && item.slug !== 'n/a';
        const isVillaRoom = villaRooms.includes(item.room_type as (typeof villaRooms)[number]);
        if (!hasValidSlug || !isVillaRoom || isWinter(item)) return false;
        if (!term) return true;
        return `${item.title ?? ''} ${item.room_type ?? ''}`.toLowerCase().includes(term);
    });
});

const gotaPackages = computed(() => {
    const term = query.value.trim().toLowerCase();

    return stayPackages.value.filter((item) => {
        const room = (item.room_type ?? '').trim().toLowerCase();
        if (!gotaRooms.includes(room)) return false;
        if (!term) return true;
        return `${item.title ?? ''} ${item.room_type ?? ''}`.toLowerCase().includes(term);
    });
});

function isWinter(item: StayPackage) {
    return Boolean(item.seasonal_tags?.some((tag) => tag.slug === 'winter-package') || /winter/i.test(item.title ?? ''));
}

function packagesForRoom(room: string) {
    return villaPackages.value.filter((item) => item.room_type === room);
}

const winterPackages = computed(() => {
    const term = query.value.trim().toLowerCase();

    return stayPackages.value.filter((item) => {
        if (!isWinter(item)) return false;
        if (!term) return true;
        return `${item.title ?? ''} ${item.room_type ?? ''}`.toLowerCase().includes(term);
    });
});

function choiceLabel(title?: string | null) {
    return (title ?? t('faqs.packageFallback')).replace(/\s*\((?:single rider|minimum of two)\)\s*/gi, ' ').replace(/\s+/g, ' ').trim();
}

function toChoices(packages: StayPackage[], currency: 'php' | 'usd'): PackageChoice[] {
    const grouped = new Map<string, StayPackage[]>();

    for (const pkg of [...packages].sort((left, right) => (left.number_of_days ?? 0) - (right.number_of_days ?? 0))) {
        const label = choiceLabel(pkg.title);
        grouped.set(label, [...(grouped.get(label) ?? []), pkg]);
    }

    return [...grouped.entries()].map(([label, items]) => ({ label, packages: items, currency }));
}

const packageGroups = computed(() => {
    const rooms = villaRooms
        .map((room) => ({ label: room, choices: toChoices(packagesForRoom(room), 'php') }))
        .filter((group) => group.choices.length);
    const winter = toChoices(winterPackages.value, 'usd');

    return winter.length ? [{ label: t('faqs.winterPackage'), choices: winter }, ...rooms] : rooms;
});

const gotaGroups = computed(() => {
    const choices = toChoices(gotaPackages.value, 'php');
    if (!choices.length) return [];
    return [{ label: t('faqs.gotaRates'), choices }];
});

function peso(amount: string | number | null | undefined) {
    const value = Number(amount ?? 0);
    if (!Number.isFinite(value) || value <= 0) return t('faqs.priceOnRequest');
    return `₱${value.toLocaleString('en-PH', { maximumFractionDigits: 0 })}`;
}

function usd(amount: string | number | null | undefined) {
    const value = Number(amount ?? 0);
    if (!Number.isFinite(value) || value <= 0) return t('faqs.priceOnRequest');
    return `$${value.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

function packagePrice(pkg: StayPackage, currency: 'php' | 'usd') {
    return currency === 'usd' ? usd(pkg.total_amount_usd) : peso(pkg.total_amount);
}

function guestLabel(count?: number | null) {
    if (!count) return '';
    return `${count} ${count === 1 ? t('common.guest') : t('common.guests')}`;
}

function closePackageTip() {
    openPackageTip.value = null;
    if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
    }
}

function toggle(id: string) {
    openId.value = openId.value === id ? '' : id;
    closePackageTip();
}

function showPackageTip(key: string, event: Event) {
    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    if (!isTouch) return;
    if (openPackageTip.value === key) {
        closePackageTip();
        return;
    }
    openPackageTip.value = key;
    (event.currentTarget as HTMLElement | null)?.blur();
}

function selectTopic(id: string) {
    activeTopic.value = activeTopic.value === id ? '' : id;
    openId.value = '';
    closePackageTip();
}

async function fetchStayPackages() {
    try {
        const res = await fetch(`${API_BASE}/accommodation-packages`, {
            headers: { Accept: 'application/json' },
        });
        if (!res.ok) throw new Error('Failed to fetch accommodation packages');
        const data = await res.json();
        stayPackages.value = Array.isArray(data.data) ? data.data : data;
    } catch (err) {
        console.error('Failed to load accommodation packages', err);
        stayPackages.value = [];
    } finally {
        staysLoading.value = false;
    }
}

onMounted(async () => {
    document.body.style.overflow = 'auto';
    fetchStayPackages();

    const token = localStorage.getItem('token');
    if (!token) {
        isLoadingUser.value = false;
        return;
    }

    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

    try {
        const res = await axios.get(`${import.meta.env.VITE_EXTERNAL_API_BASE}/user`);
        user.value = res.data;
    } catch (err) {
        console.error('Invalid token or expired', err);
    } finally {
        isLoadingUser.value = false;
    }
});
</script>

<template>
    <SeoHead
        :title="$t('meta.faqs.title')"
        :description="$t('meta.faqs.description')"
        :canonical="namedUrl('faqs')"
        :image="absoluteAsset('/images/logo_blue.png')"
        :json-ld="faqJsonLd"
    />

    <div class="flex min-h-screen flex-col bg-[#e7f3fb]">
        <AppHeader :user="user" :isLoading="isLoadingUser" overlay :on-light="false" />

        <main class="mx-auto w-full max-w-4xl flex-1 px-4 py-10 md:px-6 md:py-14">
            <h1 class="text-3xl font-bold text-[#035095] md:text-4xl">{{ $t('faqs.title') }}</h1>
            <p class="mt-3 max-w-2xl text-lg leading-8 text-slate-800">{{ $t('faqs.subtitle') }}</p>

            <div class="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <label class="relative min-w-0 flex-1">
                    <span class="sr-only">{{ $t('faqs.search') }}</span>
                    <input
                        v-model="query"
                        type="search"
                        :placeholder="$t('faqs.search')"
                        class="w-full rounded-full border border-sky-100 bg-white py-3 pr-4 pl-11 text-lg text-slate-900 shadow-sm outline-none focus:border-[#035095]"
                    />
                    <svg class="absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="11" cy="11" r="7" />
                        <path stroke-linecap="round" d="M20 20l-3-3" />
                    </svg>
                </label>
                <Link
                    :href="route('contact')"
                    class="inline-flex shrink-0 items-center justify-center rounded-full bg-[#035095] px-5 py-3 text-lg font-semibold text-white"
                >
                    {{ $t('footer.contactUs') }}
                </Link>
            </div>

            <p class="mt-8 text-lg font-semibold text-[#035095]">{{ $t('faqs.browse') }}</p>
            <div class="mt-3 flex flex-wrap gap-2">
                <button
                    v-for="topic in pageTopics"
                    :key="topic.id"
                    type="button"
                    class="rounded-full border px-4 py-2 text-lg font-medium transition"
                    :class="activeTopic === topic.id ? 'border-[#035095] bg-[#035095] text-white' : 'border-sky-200 bg-white text-[#035095]'"
                    @click="selectTopic(topic.id)"
                >
                    {{ topic.title }}
                </button>
            </div>

            <div v-if="!visibleTopics.length" class="mt-8 rounded-2xl bg-white px-5 py-8 text-center text-lg text-slate-700">
                {{ $t('faqs.empty') }}
            </div>

            <section v-for="topic in visibleTopics" :key="topic.id" class="mt-8">
                <h2 class="text-xl font-bold text-[#035095]">{{ topic.title }}</h2>
                <div class="mt-3 space-y-3">
                    <article v-for="item in topic.items" :key="item.id" class="overflow-visible rounded-2xl bg-white shadow-sm">
                        <button
                            type="button"
                            class="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                            :aria-expanded="openId === item.id"
                            :aria-controls="`faq-answer-${item.id}`"
                            @click="toggle(item.id)"
                        >
                            <span class="text-lg font-bold leading-7 text-slate-950 md:text-xl">
                                <template v-for="(part, index) in emphasizeFaqText(item.question)" :key="index">
                                    <strong v-if="part.emphasis" class="font-extrabold text-[#035095]">{{ part.text }}</strong>
                                    <template v-else>{{ part.text }}</template>
                                </template>
                            </span>
                            <span class="pointer-events-none flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e7f3fb] text-[#035095]" aria-hidden="true">
                                <svg
                                    class="h-6 w-6 transition-transform duration-200"
                                    :class="openId === item.id ? 'rotate-180' : ''"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                >
                                    <path d="M6 9.5 12 15.5 18 9.5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
                            </span>
                        </button>
                        <div v-show="openId === item.id" :id="`faq-answer-${item.id}`" class="px-5 pb-5">
                            <FaqAnswer :blocks="item.answer" />
                            <div v-if="item.id === 'villa-packages' || item.id === 'gota-packages'" class="mt-6 space-y-6 border-t border-sky-100 pt-6">
                                <p v-if="staysLoading" class="text-lg text-slate-700">{{ $t('faqs.loadingPackages') }}</p>
                                <div v-else class="space-y-4">
                                    <div v-for="group in item.id === 'gota-packages' ? gotaGroups : packageGroups" :key="group.label">
                                        <h3 class="text-lg font-bold text-[#035095]">{{ group.label }}</h3>
                                        <ul class="mt-2 flex flex-wrap gap-2">
                                            <li v-for="choice in group.choices" :key="choice.label" class="group relative">
                                                <button
                                                    type="button"
                                                    class="inline-flex rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-base font-semibold text-[#035095] hover:bg-[#035095] hover:text-white focus:bg-[#035095] focus:text-white"
                                                    @click.stop="showPackageTip(`${group.label}-${choice.label}`, $event)"
                                                >
                                                    {{ choice.label }}
                                                </button>
                                                <div
                                                    class="absolute top-full left-0 z-20 pt-2 md:hidden md:group-hover:block md:group-focus-within:block"
                                                    :class="openPackageTip === `${group.label}-${choice.label}` ? 'max-md:block' : 'max-md:hidden'"
                                                >
                                                    <div class="w-60 rounded-2xl border border-sky-100 bg-white p-3 text-sm leading-6 text-slate-900 shadow-lg">
                                                        <Link
                                                            v-for="pkg in choice.packages"
                                                            :key="pkg.id"
                                                            :href="route('accommodations.show', pkg.id)"
                                                            class="block rounded-xl px-2 py-2 hover:bg-sky-50"
                                                        >
                                                            <p class="font-bold text-slate-950">{{ pkg.title }}</p>
                                                            <p v-if="pkg.is_dynamic_duration">{{ $t('faqs.flexibleStay') }}</p>
                                                            <p v-else>{{ $t('faqs.duration', { days: pkg.number_of_days || '—', nights: pkg.number_of_nights || '—' }) }}</p>
                                                            <p>{{ guestLabel(pkg.number_of_pax) || '—' }} · {{ packagePrice(pkg, choice.currency) }}</p>
                                                        </Link>
                                                    </div>
                                                </div>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </article>
                </div>
            </section>
        </main>

        <AppFooter />
    </div>
</template>
