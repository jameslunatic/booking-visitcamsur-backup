<template>
    <div
        class="relative flex min-h-screen flex-col bg-gradient-to-b from-[var(--color-skyblue)] via-[var(--color-skyblue-light)] to-transparent"
        style="background: linear-gradient(to bottom, var(--color-skyblue) 0%, var(--color-skyblue-light) 30%, transparent 60%)"
    >
        <!-- Background Image Overlay -->
        <div
            class="pointer-events-none absolute top-0 left-0 h-96 w-full bg-cover bg-center bg-no-repeat opacity-30"
            style="background-image: url('/images/bgg.png')"
        ></div>
        <AppHeader :user="user" :isLoading="isLoadingUser" />
        <div class="flex min-h-screen flex-col">
            <section class="container mx-auto mt-8 max-w-6xl flex-1 px-4 md:mt-10">
                <div class="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-0 md:mb-2">
                    <div>
                        <h2 class="text-lg font-bold text-black md:text-xl">CamSur Experiences</h2>
                        <p class="text-xs text-slate-700 md:text-sm">Curated experiences for the perfect CamSur adventure</p>
                    </div>
                </div>
                <template v-if="loadingExperiences">
                    <div class="flex flex-col gap-6 md:gap-8">
                        <div v-for="n in 4" :key="n" class="h-96 animate-pulse rounded-xl bg-gray-100 md:h-112"></div>
                    </div>
                </template>
                <template v-else>
                    <div class="mt-4 flex flex-col gap-6 md:gap-8">
                        <Link
                            :href="route('experiences.show', { id: 0, articleID: 0 })"
                            class="relative flex h-125 items-center aspect-video overflow-hidden rounded-xl bg-gray-200 md:rounded-2xl"
                        >
                            <img
                                src="https://d39671ltvq7nin.cloudfront.net/cwc_banner.jpeg"
                                alt="Coming Soon"
                                class="absolute inset-0 w-full h-full object-cover"
                            />
                        </Link>
                        <Link
                            v-for="pkg in experiences"
                            :key="pkg.id"
                            :href="route('experiences.show', { id: pkg.id, articleID: pkg.articles[0].id })"
                            class="relative flex h-full min-h-[10rem] flex-col overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-lg md:min-h-[10rem]"
                        >
                            <div class="flex flex-1 flex-col p-3 md:p-4">
                                <div class="mb-1 line-clamp-2 text-sm font-semibold text-gray-800 md:text-base">{{ pkg.title || pkg.name }}</div>
                                <div class="mb-2 line-clamp-3 text-xs text-gray-600">{{ pkg.excerpt || pkg.description || '' }}</div>
                            </div>
                            <div class="flex gap-3 px-3 py-4 md:gap-6">
                                <div v-for="item in pkg.articles" :key="item.id" class="flex flex-1 flex-col items-center">
                                    <div class="mb-2 flex aspect-square w-full items-center justify-center">
                                        <img
                                            :src="getExperienceImage(item)"
                                            alt="Experience Image"
                                            class="h-full w-full rounded-lg object-cover"
                                            style="aspect-ratio: 1 / 1"
                                        />
                                    </div>
                                    <div class="mt-1 text-center text-xs font-medium text-gray-700 md:text-sm">
                                        {{ item.title || item.name }}
                                    </div>
                                </div>
                                <!-- <div
                                    class="flex flex-1 cursor-pointer flex-col items-center justify-center rounded-lg bg-gray-100 transition hover:bg-gray-200"
                                >
                                    <span class="text-xs font-semibold text-gray-600 md:text-sm">See more</span>
                                </div> -->
                            </div>
                        </Link>
                    </div>
                    <!-- Pagination Controls -->
                    <!-- <div class="col-span-full mt-6 flex justify-center gap-3 md:gap-4">
                        <button
                            class="rounded bg-gray-200 px-3 py-2 text-sm font-semibold text-gray-700 disabled:opacity-50 md:px-4"
                            :disabled="currentPage === 1 || loadingExperiences"
                            @click="fetchExperiences(currentPage - 1)"
                        >
                            Previous
                        </button>
                        <span class="flex items-center text-sm text-gray-600">Page {{ currentPage }} of {{ lastPage }}</span>
                        <button
                            class="rounded bg-gray-200 px-3 py-2 text-sm font-semibold text-gray-700 disabled:opacity-50 md:px-4"
                            :disabled="currentPage === lastPage || loadingExperiences"
                            @click="fetchExperiences(currentPage + 1)"
                        >
                            Next
                        </button>
                    </div> -->
                </template>
            </section>
        </div>
    </div>
</template>

<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue';
import { Link } from '@inertiajs/vue3';
import axios from 'axios';
import { onMounted, ref } from 'vue';

const experiences = ref<any[]>([]);
const articles = ref<any[]>([]);
const loadingExperiences = ref(true);
const experiencesError = ref('');
const isLoadingUser = ref(true);
const currentPage = ref(1);
const lastPage = ref(1);
const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

async function fetchExperiences(page = 1, useCache = true) {
    loadingExperiences.value = true;
    experiencesError.value = '';
    // Try cache first
    if (useCache) {
        const cache = localStorage.getItem('experienceList');
        if (cache) {
            const parsed = JSON.parse(cache);
            if (parsed.timestamp && Date.now() - parsed.timestamp < 10 * 60 * 1000) {
                // 10 min
                experiences.value = parsed.data;
                currentPage.value = parsed.currentPage;
                lastPage.value = parsed.lastPage;
                loadingExperiences.value = false;
                // Fetch fresh in background
                fetchExperiences(page, false);
                return;
            }
        }
    }
    try {
        const res = await fetch(`${API_BASE}/experiences`, {
            headers: {
                Accept: 'application/json',
            },
        });
        if (!res.ok) throw new Error('Failed to fetch experiences');
        const data = await res.json();
        experiences.value = Array.isArray(data.data) ? data.data : data;

        currentPage.value = data.current_page || 1;
        lastPage.value = data.last_page || 1;
        // Save to cache
        localStorage.setItem(
            'experienceList',
            JSON.stringify({
                data: experiences.value,
                currentPage: currentPage.value,
                lastPage: lastPage.value,
                timestamp: Date.now(),
            }),
        );
    } catch (e: any) {
        experiencesError.value = e.message || 'Error loading tour experiences';
        // Try cache as fallback
        const cache = localStorage.getItem('packageList');
        if (cache) {
            const parsed = JSON.parse(cache);
            experiences.value = parsed.data;
            currentPage.value = parsed.currentPage;
            lastPage.value = parsed.lastPage;
        }
    } finally {
        loadingExperiences.value = false;
    }
}

onMounted(() => {
    fetchUser();
    fetchExperiences();
});
const user = ref(null);

const fetchUser = async () => {
    const token = localStorage.getItem('token');
    if (!token) return;

    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

    try {
        const res = await axios.get(`${API_BASE}/user`);
        user.value = res.data;
        console.log(user.value);
    } catch (err) {
        console.error('Invalid token or expired', err);
        // logout();
    }
};

function getPackageImage(pkg: any) {
    if (pkg.featured_image && pkg.featured_image.full_url) return pkg.featured_image.full_url;
    if (pkg.images && pkg.images.length > 0 && pkg.images[0].full_url) return pkg.images[0].full_url;
    if (pkg.images && pkg.images.length > 0 && pkg.images[0].url) return pkg.images[0].url;
    return '/images/logo_blue.png';
}

function getExperienceImage(pkg: any) {
    if (pkg.featured_image && pkg.featured_image.full_url) return pkg.featured_image.full_url;
    if (pkg.images && pkg.images.length > 0 && pkg.images[0].full_url) return pkg.images[0].full_url;
    if (pkg.images && pkg.images.length > 0 && pkg.images[0].url) return pkg.images[0].url;
    return '/images/logo_blue.png';
}
</script>
