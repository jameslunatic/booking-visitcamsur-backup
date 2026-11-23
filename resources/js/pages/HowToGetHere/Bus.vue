<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import { Head } from '@inertiajs/vue3';
import axios from 'axios';
import { onMounted, ref } from 'vue';

onMounted(() => {
    fetchUser();
});
const user = ref(null);
const isLoadingUser = ref(true);

const fetchUser = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
        isLoadingUser.value = false;
        return;
    }

    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

    try {
        const res = await axios.get('https://www.visitcamsur.com/api/user');
        user.value = res.data;
        console.log(user.value);
    } catch (err) {
        console.error('Invalid token or expired', err);
        // logout();
    } finally {
        isLoadingUser.value = false;
    }
};
// defineOptions({
//     name: 'how-to-get-here.airplane',
// });
</script>

<template>
    <div
        class="to-transparen relative flex min-h-screen flex-col bg-gradient-to-b from-[var(--color-skyblue)] via-[var(--color-skyblue-light)]"
        style="background: linear-gradient(to bottom, var(--color-skyblue) 0%, var(--color-skyblue-light) 30%, transparent 60%)"
    >
        <!-- Background Image Overlay -->
        <div
            class="pointer-events-none absolute top-0 left-0 h-96 w-full bg-cover bg-center bg-no-repeat opacity-30"
            style="background-image: url('/images/bgg.png')"
        ></div>

        <Head :title="`${$t('howToGetHere.busTitle')} | VisitCamSur`">
            <meta name="description" :content="$t('howToGetHere.busMetaDescription')" />
            <meta property="og:type" content="website" />
            <meta property="og:title" :content="`${$t('howToGetHere.busTitle')} | VisitCamSur`" />
            <meta property="og:description" :content="$t('howToGetHere.busMetaDescription')" />
            <meta property="og:image" content="https://qa.book.visitcamsur.com/images/home_test/travel-bus.jpg" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" :content="`${$t('howToGetHere.busTitle')} | VisitCamSur`" />
            <meta name="twitter:description" :content="$t('howToGetHere.busMetaDescription')" />
            <meta name="twitter:image" content="https://qa.book.visitcamsur.com/images/home_test/travel-bus.jpg" />
        </Head>

        <AppHeader :user="user" :isLoading="isLoadingUser" overlay :on-light="false" />

        <section class="container mx-auto mt-4 font-sans md:mt-6">
            <div class="relative z-10 mx-10 flex min-h-screen flex-col py-8">
                <h1 class="mb-10 text-3xl font-bold text-gray-800">{{ $t('howToGetHere.busTitle') }}</h1>
                <div class="flex flex-col items-center gap-4 md:flex-row">
                    <!-- <p class="text-gray-600">Discover the best ways to reach our destination, whether by air, bus, or private vehicle. Plan your trip with ease and enjoy a seamless travel experience.</p> -->
                    <div class="flex w-full flex-col rounded-3xl bg-white p-6 shadow-lg md:w-1/2">
                        <div class="mb-3 w-fit rounded-full bg-skyblue p-4">
                            <svg class="h-auto w-6 md:h-10 md:w-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z"
                                    stroke="white"
                                    stroke-width="2"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                />
                                <path d="M11 8V13H16" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                        </div>
                        <div>{{ $t('howToGetHere.averageTravelTime') }}</div>
                        <div class="font-semibold md:text-3xl">{{ $t('howToGetHere.busTravelTime') }}</div>
                    </div>
                    <div class="flex w-full flex-col rounded-3xl bg-white p-6 shadow-lg md:w-1/2">
                        <div class="mb-3 w-fit rounded-full bg-skyblue p-4">
                            <svg class="h-auto w-6 md:h-10 md:w-10" viewBox="0 0 65 73" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    fill-rule="evenodd"
                                    clip-rule="evenodd"
                                    d="M64.0086 30.0001H63.9976L64.0086 30.0201C64.0086 30.0201 64.2896 40.0001 55.0086 40.0001H11.0086C11.0086 40.0001 6.00864 40.2501 6.00864 44.0001V56.0001C6.00864 56.0101 6.00864 56.0101 6.00864 56.0201C6.00864 59.7601 11.0086 60.0101 11.0086 60.0101H18.0086V60.0001H43.3206C43.9205 57.5507 45.3818 55.399 47.4375 53.9383C49.4932 52.4777 52.006 51.8055 54.5164 52.045C57.0268 52.2845 59.3671 53.4196 61.1096 55.2425C62.8521 57.0655 63.8802 59.4546 64.0062 61.9732C64.1321 64.4919 63.3474 66.9719 61.7954 68.9596C60.2435 70.9473 58.028 72.31 55.554 72.7987C53.08 73.2874 50.5128 72.8693 48.3217 71.6209C46.1305 70.3726 44.4618 68.3775 43.6206 66.0001H9.00864C-0.272358 66.0001 0.00864182 56.0201 0.00864182 56.0201L0.0196434 56.0001H0.00864182V44.0001C0.00864182 44.0001 -0.272358 34.0001 9.00864 34.0001H53.0086V34.0101C53.0086 34.0101 58.0086 33.7601 58.0086 30.0201C58.0086 30.0101 58.0086 30.0101 58.0086 30.0001V18.0001C58.0086 14.2501 53.0086 14.0001 53.0086 14.0001H20.3986C19.5575 16.3775 17.8888 18.3726 15.6976 19.6209C13.5065 20.8693 10.9392 21.2874 8.46525 20.7987C5.99126 20.31 3.77579 18.9473 2.22385 16.9596C0.671908 14.9719 -0.112823 12.4919 0.0131088 9.97324C0.139041 7.4546 1.16722 5.0655 2.9097 3.24253C4.65217 1.41956 6.99253 0.284492 9.50292 0.0450216C12.0133 -0.194449 14.526 0.477678 16.5817 1.93833C18.6374 3.39899 20.0988 5.55069 20.6986 8.0001H55.0086C64.2896 8.0001 64.0086 18.0001 64.0086 18.0001V30.0001Z"
                                    fill="white"
                                />
                            </svg>
                        </div>
                        <div>{{ $t('howToGetHere.distanceFromManila') }}</div>
                        <div class="font-semibold md:text-3xl">{{ $t('howToGetHere.distanceValue') }}</div>
                    </div>
                </div>
                <div class="mt-10 items-start text-2xl font-bold">{{ $t('howToGetHere.popularBusOperators') }}</div>
                <div class="my-4 flex flex-col gap-4 md:flex-row">
                    <div class="flex items-center gap-4 rounded-xl bg-skyblue p-4 shadow-lg md:w-1/3">
                        <div class="rounded-full bg-white p-4">
                            <svg class="h-auto w-6 md:h-10 md:w-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M18 11H6V6H18M16.5 17C16.1022 17 15.7206 16.842 15.4393 16.5607C15.158 16.2794 15 15.8978 15 15.5C15 15.1022 15.158 14.7206 15.4393 14.4393C15.7206 14.158 16.1022 14 16.5 14C16.8978 14 17.2794 14.158 17.5607 14.4393C17.842 14.7206 18 15.1022 18 15.5C18 15.8978 17.842 16.2794 17.5607 16.5607C17.2794 16.842 16.8978 17 16.5 17ZM7.5 17C7.10218 17 6.72064 16.842 6.43934 16.5607C6.15804 16.2794 6 15.8978 6 15.5C6 15.1022 6.15804 14.7206 6.43934 14.4393C6.72064 14.158 7.10218 14 7.5 14C7.89782 14 8.27936 14.158 8.56066 14.4393C8.84196 14.7206 9 15.1022 9 15.5C9 15.8978 8.84196 16.2794 8.56066 16.5607C8.27936 16.842 7.89782 17 7.5 17ZM4 16C4 16.88 4.39 17.67 5 18.22V20C5 20.2652 5.10536 20.5196 5.29289 20.7071C5.48043 20.8946 5.73478 21 6 21H7C7.26522 21 7.51957 20.8946 7.70711 20.7071C7.89464 20.5196 8 20.2652 8 20V19H16V20C16 20.2652 16.1054 20.5196 16.2929 20.7071C16.4804 20.8946 16.7348 21 17 21H18C18.2652 21 18.5196 20.8946 18.7071 20.7071C18.8946 20.5196 19 20.2652 19 20V18.22C19.61 17.67 20 16.88 20 16V6C20 2.5 16.42 2 12 2C7.58 2 4 2.5 4 6V16Z"
                                    fill="#2eb9f2"
                                />
                            </svg>
                        </div>
                        <div class="flex w-full justify-between">
                            <div class="flex flex-col gap-1">
                                <div class="text-2xl font-bold text-white">Bicol Isarog</div>
                                <div class="text-md text-gray-200">{{ $t('howToGetHere.routeManilaNaga') }}</div>
                                <div class="flex flex-wrap gap-2 text-xs text-slate-600 md:flex-row md:text-sm">
                                    <div class="rounded-full bg-blue-50 px-3 py-1">{{ $t('howToGetHere.sleeperBed') }}</div>
                                    <div class="rounded-full bg-blue-50 px-3 py-1">Lazyboy</div>
                                    <div class="rounded-full bg-blue-50 px-3 py-1">{{ $t('howToGetHere.restroomOnboard') }}</div>
                                </div>
                            </div>
                            <div class="flex items-center">
                                <svg width="19" height="32" viewBox="0 0 19 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M3.48706 3.5L14.6881 15.875L3.48806 28.5"
                                        stroke="white"
                                        stroke-width="7"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>
                    <div class="flex items-center gap-4 rounded-xl bg-skyblue p-4 shadow-lg md:w-1/3">
                        <div class="rounded-full bg-white p-4">
                            <svg class="h-auto w-6 md:h-10 md:w-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M18 11H6V6H18M16.5 17C16.1022 17 15.7206 16.842 15.4393 16.5607C15.158 16.2794 15 15.8978 15 15.5C15 15.1022 15.158 14.7206 15.4393 14.4393C15.7206 14.158 16.1022 14 16.5 14C16.8978 14 17.2794 14.158 17.5607 14.4393C17.842 14.7206 18 15.1022 18 15.5C18 15.8978 17.842 16.2794 17.5607 16.5607C17.2794 16.842 16.8978 17 16.5 17ZM7.5 17C7.10218 17 6.72064 16.842 6.43934 16.5607C6.15804 16.2794 6 15.8978 6 15.5C6 15.1022 6.15804 14.7206 6.43934 14.4393C6.72064 14.158 7.10218 14 7.5 14C7.89782 14 8.27936 14.158 8.56066 14.4393C8.84196 14.7206 9 15.1022 9 15.5C9 15.8978 8.84196 16.2794 8.56066 16.5607C8.27936 16.842 7.89782 17 7.5 17ZM4 16C4 16.88 4.39 17.67 5 18.22V20C5 20.2652 5.10536 20.5196 5.29289 20.7071C5.48043 20.8946 5.73478 21 6 21H7C7.26522 21 7.51957 20.8946 7.70711 20.7071C7.89464 20.5196 8 20.2652 8 20V19H16V20C16 20.2652 16.1054 20.5196 16.2929 20.7071C16.4804 20.8946 16.7348 21 17 21H18C18.2652 21 18.5196 20.8946 18.7071 20.7071C18.8946 20.5196 19 20.2652 19 20V18.22C19.61 17.67 20 16.88 20 16V6C20 2.5 16.42 2 12 2C7.58 2 4 2.5 4 6V16Z"
                                    fill="#2eb9f2"
                                />
                            </svg>
                        </div>
                        <div class="flex w-full justify-between">
                            <div class="flex flex-col gap-1">
                                <div class="text-2xl font-bold text-white">Peñafrancia Tours</div>
                                <div class="text-sm text-gray-200">{{ $t('howToGetHere.routeCubaoNaga') }}</div>
                                <div class="flex flex-wrap gap-2 text-xs text-slate-600 md:flex-row md:text-sm">
                                    <div class="rounded-full bg-blue-50 px-3 py-1">Elite</div>
                                    <div class="rounded-full bg-blue-50 px-3 py-1">Skybus</div>
                                    <!-- <div class="px-3 py-1 bg-blue-50 rounded-full">CR inside</div> -->
                                </div>
                            </div>
                            <div class="flex items-center">
                                <svg width="19" height="32" viewBox="0 0 19 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M3.48706 3.5L14.6881 15.875L3.48806 28.5"
                                        stroke="white"
                                        stroke-width="7"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>
                    <div class="flex items-center gap-4 rounded-xl bg-skyblue p-4 shadow-lg md:w-1/3">
                        <div class="rounded-full bg-white p-4">
                            <svg class="h-auto w-6 md:h-10 md:w-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M18 11H6V6H18M16.5 17C16.1022 17 15.7206 16.842 15.4393 16.5607C15.158 16.2794 15 15.8978 15 15.5C15 15.1022 15.158 14.7206 15.4393 14.4393C15.7206 14.158 16.1022 14 16.5 14C16.8978 14 17.2794 14.158 17.5607 14.4393C17.842 14.7206 18 15.1022 18 15.5C18 15.8978 17.842 16.2794 17.5607 16.5607C17.2794 16.842 16.8978 17 16.5 17ZM7.5 17C7.10218 17 6.72064 16.842 6.43934 16.5607C6.15804 16.2794 6 15.8978 6 15.5C6 15.1022 6.15804 14.7206 6.43934 14.4393C6.72064 14.158 7.10218 14 7.5 14C7.89782 14 8.27936 14.158 8.56066 14.4393C8.84196 14.7206 9 15.1022 9 15.5C9 15.8978 8.84196 16.2794 8.56066 16.5607C8.27936 16.842 7.89782 17 7.5 17ZM4 16C4 16.88 4.39 17.67 5 18.22V20C5 20.2652 5.10536 20.5196 5.29289 20.7071C5.48043 20.8946 5.73478 21 6 21H7C7.26522 21 7.51957 20.8946 7.70711 20.7071C7.89464 20.5196 8 20.2652 8 20V19H16V20C16 20.2652 16.1054 20.5196 16.2929 20.7071C16.4804 20.8946 16.7348 21 17 21H18C18.2652 21 18.5196 20.8946 18.7071 20.7071C18.8946 20.5196 19 20.2652 19 20V18.22C19.61 17.67 20 16.88 20 16V6C20 2.5 16.42 2 12 2C7.58 2 4 2.5 4 6V16Z"
                                    fill="#2eb9f2"
                                />
                            </svg>
                        </div>
                        <div class="flex w-full justify-between">
                            <div class="flex flex-col gap-1">
                                <div class="text-2xl font-bold text-white">DLTB Co.</div>
                                <div class="text-sm text-gray-200">{{ $t('howToGetHere.routePasayNaga') }}</div>
                                <div class="flex gap-2 text-xs text-slate-600 md:text-sm">
                                    <div class="rounded-full bg-blue-50 px-3 py-1">{{ $t('howToGetHere.standardAircon') }}</div>
                                    <div class="rounded-full bg-blue-50 px-3 py-1">Greyhound</div>
                                    <!-- <div class="px-3 py-1 bg-blue-50 rounded-full">CR inside</div> -->
                                </div>
                            </div>
                            <div class="flex items-center">
                                <svg width="19" height="32" viewBox="0 0 19 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M3.48706 3.5L14.6881 15.875L3.48806 28.5"
                                        stroke="white"
                                        stroke-width="7"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="my-4 items-start text-2xl font-bold">{{ $t('howToGetHere.mainDepartureTerminals') }}</div>
                <div class="flex flex-col items-center gap-4 md:flex-row">
                    <div class="flex flex-col gap-4 rounded-xl bg-white p-4 shadow-lg md:w-1/3">
                        <div class="text-lg font-semibold">{{ $t('howToGetHere.cubaoTerminal') }}</div>
                        <div>{{ $t('howToGetHere.cubaoDescription') }}</div>
                    </div>
                    <div class="flex flex-col gap-4 rounded-xl bg-white p-4 shadow-lg md:w-1/3">
                        <div class="text-lg font-semibold">{{ $t('howToGetHere.pitxTerminal') }}</div>
                        <div>{{ $t('howToGetHere.pitxDescription') }}</div>
                    </div>
                    <div class="flex flex-col gap-4 rounded-xl bg-white p-4 shadow-lg md:w-1/3">
                        <div class="text-lg font-semibold">{{ $t('howToGetHere.otherTerminal') }}</div>
                        <div>{{ $t('howToGetHere.otherTerminalDescription') }}</div>
                    </div>
                </div>
            </div>
        </section>
        <AppFooter />
    </div>
</template>
