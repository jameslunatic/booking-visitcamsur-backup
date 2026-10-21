<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import { emphasizeFaqText, faqTopics } from '@/data/faqs';
import { t } from '@/utils/i18n';
import { Head, Link } from '@inertiajs/vue3';
import axios from 'axios';
import { computed, onMounted, ref } from 'vue';

const user = ref(null);
const isLoadingUser = ref(true);
const query = ref('');
const activeTopic = ref('');
const openId = ref('');
const topics = computed(() => faqTopics.map((topic) => ({ ...topic, title: t(`faqs.topics.${topic.id}`) })));

const visibleTopics = computed(() => {
    const term = query.value.trim().toLowerCase();

    return topics.value
        .filter((topic) => !activeTopic.value || topic.id === activeTopic.value)
        .map((topic) => ({
            ...topic,
            items: topic.items.filter((item) => {
                if (!term) return true;
                const haystack = `${item.question} ${item.answer.join(' ')}`.toLowerCase();
                return haystack.includes(term);
            }),
        }))
        .filter((topic) => topic.items.length);
});

function toggle(id: string) {
    openId.value = openId.value === id ? '' : id;
}

function selectTopic(id: string) {
    activeTopic.value = activeTopic.value === id ? '' : id;
    openId.value = '';
}

onMounted(async () => {
    document.body.style.overflow = 'auto';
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
    <Head :title="$t('meta.faqs.title')">
        <meta name="description" :content="$t('meta.faqs.description')" />
        <link rel="canonical" href="https://qa.book.visitcamsur.com/faqs" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://qa.book.visitcamsur.com/faqs" />
        <meta property="og:title" :content="$t('meta.faqs.title')" />
        <meta property="og:description" :content="$t('meta.faqs.description')" />
        <meta property="og:image" content="https://qa.book.visitcamsur.com/images/Home%20Assets/bgx.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" :content="$t('meta.faqs.title')" />
        <meta name="twitter:description" :content="$t('meta.faqs.description')" />
        <meta name="twitter:image" content="https://qa.book.visitcamsur.com/images/Home%20Assets/bgx.jpg" />
    </Head>

    <div class="flex min-h-screen flex-col bg-[#e7f3fb]">
        <AppHeader :user="user" :isLoading="isLoadingUser" />

        <main class="mx-auto w-full max-w-4xl flex-1 px-4 py-10 md:px-6 md:py-14">
            <h1 class="text-3xl font-bold text-[#035095] md:text-4xl">{{ $t('faqs.title') }}</h1>
            <p class="mt-3 max-w-2xl text-sm leading-6 text-slate-600 md:text-base">{{ $t('faqs.subtitle') }}</p>

            <div class="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <label class="relative min-w-0 flex-1">
                    <span class="sr-only">{{ $t('faqs.search') }}</span>
                    <input
                        v-model="query"
                        type="search"
                        :placeholder="$t('faqs.search')"
                        class="w-full rounded-full border border-sky-100 bg-white py-3 pr-4 pl-11 text-sm text-slate-800 shadow-sm outline-none focus:border-[#035095]"
                    />
                    <svg
                        class="absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                    >
                        <circle cx="11" cy="11" r="7" />
                        <path stroke-linecap="round" d="M20 20l-3-3" />
                    </svg>
                </label>
                <Link
                    :href="route('contact')"
                    class="inline-flex shrink-0 items-center justify-center rounded-full bg-[#035095] px-5 py-3 text-sm font-semibold text-white"
                >
                    {{ $t('footer.contactUs') }}
                </Link>
            </div>

            <p class="mt-8 text-sm font-semibold text-[#035095]">{{ $t('faqs.browse') }}</p>
            <div class="mt-3 flex flex-wrap gap-2">
                <button
                    v-for="topic in topics"
                    :key="topic.id"
                    type="button"
                    class="rounded-full border px-4 py-2 text-sm font-medium transition"
                    :class="activeTopic === topic.id ? 'border-[#035095] bg-[#035095] text-white' : 'border-sky-200 bg-white text-[#035095]'"
                    @click="selectTopic(topic.id)"
                >
                    {{ topic.title }}
                </button>
            </div>

            <div v-if="!visibleTopics.length" class="mt-8 rounded-2xl bg-white px-5 py-8 text-center text-sm text-slate-500">
                {{ $t('faqs.empty') }}
            </div>

            <section v-for="topic in visibleTopics" :key="topic.id" class="mt-8">
                <h2 class="text-lg font-bold text-[#035095]">{{ topic.title }}</h2>
                <div class="mt-3 space-y-3">
                    <article v-for="item in topic.items" :key="item.id" class="overflow-hidden rounded-2xl bg-white shadow-sm">
                        <button type="button" class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left" @click="toggle(item.id)">
                            <span class="text-base leading-6 font-bold text-slate-950 md:text-lg">
                                <template v-for="(part, index) in emphasizeFaqText(item.question)" :key="index">
                                    <strong v-if="part.emphasis" class="font-extrabold text-[#035095]">{{ part.text }}</strong>
                                    <template v-else>{{ part.text }}</template>
                                </template>
                            </span>
                            <svg
                                class="h-4 w-4 shrink-0 text-slate-500 transition-transform"
                                :class="openId === item.id ? 'rotate-180' : ''"
                                viewBox="0 0 22 32"
                                fill="none"
                            >
                                <path d="M6 3.5L19 16.5L7 28.5" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
                            </svg>
                        </button>
                        <div v-if="openId === item.id" class="space-y-3 px-5 pb-5 text-base leading-7 text-slate-800">
                            <p v-for="(paragraph, index) in item.answer" :key="index">
                                <template v-for="(part, partIndex) in emphasizeFaqText(paragraph)" :key="partIndex">
                                    <strong v-if="part.emphasis" class="font-bold text-[#035095]">{{ part.text }}</strong>
                                    <template v-else>{{ part.text }}</template>
                                </template>
                            </p>
                        </div>
                    </article>
                </div>
            </section>
        </main>

        <AppFooter />
    </div>
</template>
