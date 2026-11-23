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

        <Head :title="`${$t('howToGetHere.privateVehicleTitle')} | VisitCamSur`">
            <meta name="description" :content="$t('howToGetHere.privateVehicleMetaDescription')" />
            <meta property="og:type" content="website" />
            <meta property="og:title" :content="`${$t('howToGetHere.privateVehicleTitle')} | VisitCamSur`" />
            <meta property="og:description" :content="$t('howToGetHere.privateVehicleMetaDescription')" />
            <meta property="og:image" content="https://qa.book.visitcamsur.com/images/home_test/travel-road.jpg" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" :content="`${$t('howToGetHere.privateVehicleTitle')} | VisitCamSur`" />
            <meta name="twitter:description" :content="$t('howToGetHere.privateVehicleMetaDescription')" />
            <meta name="twitter:image" content="https://qa.book.visitcamsur.com/images/home_test/travel-road.jpg" />
        </Head>

        <AppHeader :user="user" :isLoading="isLoadingUser" overlay :on-light="false" />

        <section class="container mx-auto mt-4 font-sans md:mt-6">
            <div class="relative z-10 mx-10 flex min-h-screen flex-col py-8">
                <h1 class="mb-10 text-3xl font-bold text-gray-800">{{ $t('howToGetHere.privateVehicleTitle') }}</h1>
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
                        <div class="font-semibold md:text-3xl">{{ $t('howToGetHere.drivingTravelTime') }}</div>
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

                <div class="mt-10 items-start text-2xl font-bold">{{ $t('howToGetHere.tripOverview') }}</div>
                <div class="my-10 flex h-full items-center justify-center">
                    <div class="flex flex-wrap items-center justify-center gap-6 lg:flex-row 2xl:gap-0">
                        <!-- Card 1 -->
                        <div class="flex h-90 w-64 flex-col items-center justify-start gap-6 rounded-2xl bg-skyblue p-6 text-center text-white">
                            <div class="mt-8 rounded-full bg-white p-4">
                                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M12.0001 2C7.59009 2 4.00009 5.59 4.00009 10C3.97009 16.44 11.1201 21.6 11.4201 21.82C11.5901 21.94 11.8001 22.01 12.0001 22.01C12.2001 22.01 12.4101 21.95 12.5801 21.82C12.8801 21.6 20.0301 16.45 20.0001 10C20.0001 5.59 16.4101 2 12.0001 2ZM12.0001 14C9.79009 14 8.00009 12.21 8.00009 10C8.00009 7.79 9.79009 6 12.0001 6C14.2101 6 16.0001 7.79 16.0001 10C16.0001 12.21 14.2101 14 12.0001 14Z"
                                        fill="#2eb9f2"
                                    />
                                </svg>
                            </div>
                            <div class="flex flex-1 flex-col gap-2">
                                <span class="text-lg font-semibold">{{ $t('howToGetHere.metroManila') }}</span>
                                <span class="text-sm">{{ $t('howToGetHere.metroManilaDescription') }}</span>
                            </div>
                        </div>

                        <div class="hidden h-1 bg-slate-400 px-15 2xl:flex"></div>

                        <!-- Card 2 -->
                        <div class="flex h-90 w-64 flex-col items-center justify-start gap-6 rounded-2xl bg-skyblue p-6 text-center text-white">
                            <div class="mt-8 rounded-full bg-white p-4">
                                <svg width="36" height="36" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M5.99393 2.853C6.02112 2.65594 5.96891 2.45616 5.84879 2.2976C5.72867 2.13904 5.55049 2.03468 5.35343 2.0075C5.15638 1.98032 4.95659 2.03252 4.79803 2.15264C4.63947 2.27276 4.53512 2.45094 4.50793 2.648L2.50793 17.148C2.49356 17.246 2.49875 17.3459 2.52321 17.4419C2.54766 17.5379 2.59089 17.6281 2.6504 17.7073C2.70992 17.7865 2.78453 17.8532 2.86994 17.9034C2.95534 17.9536 3.04985 17.9863 3.148 17.9998C3.24614 18.0133 3.34599 18.0072 3.44176 17.9819C3.53754 17.9565 3.62735 17.9125 3.706 17.8522C3.78465 17.792 3.8506 17.7168 3.90002 17.6309C3.94944 17.5451 3.98136 17.4503 3.99393 17.352L5.99393 2.853ZM15.4939 2.648C15.4667 2.45094 15.3624 2.27276 15.2038 2.15264C15.0453 2.03252 14.8455 1.98032 14.6484 2.0075C14.4514 2.03468 14.2732 2.13904 14.1531 2.2976C14.033 2.45616 13.9807 2.65594 14.0079 2.853L16.0079 17.353C16.0351 17.5501 16.1395 17.7282 16.298 17.8484C16.4566 17.9685 16.6564 18.0207 16.8534 17.9935C17.0505 17.9663 17.2287 17.862 17.3488 17.7034C17.4689 17.5448 17.5211 17.3451 17.4939 17.148L15.4939 2.648ZM10.7509 2.75C10.7509 2.55109 10.6719 2.36032 10.5313 2.21967C10.3906 2.07902 10.1998 2 10.0009 2C9.80202 2 9.61126 2.07902 9.4706 2.21967C9.32995 2.36032 9.25093 2.55109 9.25093 2.75V5.25C9.25093 5.44891 9.32995 5.63968 9.4706 5.78033C9.61126 5.92098 9.80202 6 10.0009 6C10.1998 6 10.3906 5.92098 10.5313 5.78033C10.6719 5.63968 10.7509 5.44891 10.7509 5.25V2.75ZM9.25093 11.25C9.25093 11.4489 9.32995 11.6397 9.4706 11.7803C9.61126 11.921 9.80202 12 10.0009 12C10.1998 12 10.3906 11.921 10.5313 11.7803C10.6719 11.6397 10.7509 11.4489 10.7509 11.25V8.75C10.7509 8.55109 10.6719 8.36032 10.5313 8.21967C10.3906 8.07902 10.1998 8 10.0009 8C9.80202 8 9.61126 8.07902 9.4706 8.21967C9.32995 8.36032 9.25093 8.55109 9.25093 8.75V11.25ZM9.25093 14.75C9.25093 14.5511 9.32995 14.3603 9.4706 14.2197C9.61126 14.079 9.80202 14 10.0009 14C10.1998 14 10.3906 14.079 10.5313 14.2197C10.6719 14.3603 10.7509 14.5511 10.7509 14.75V17.25C10.7509 17.4489 10.6719 17.6397 10.5313 17.7803C10.3906 17.921 10.1998 18 10.0009 18C9.80202 18 9.61126 17.921 9.4706 17.7803C9.32995 17.6397 9.25093 17.4489 9.25093 17.25V14.75Z"
                                        fill="#2eb9f2"
                                    />
                                </svg>
                            </div>
                            <div class="flex flex-1 flex-col gap-2">
                                <span class="text-lg font-semibold">{{ $t('howToGetHere.quezonProvince') }}</span>
                                <span class="text-sm">{{ $t('howToGetHere.quezonDescription') }}</span>
                            </div>
                        </div>
                        <div class="hidden h-1 bg-slate-400 px-15 2xl:flex"></div>

                        <!-- Card 3 -->
                        <div class="flex h-90 w-64 flex-col items-center justify-start gap-6 rounded-2xl bg-skyblue p-6 text-center text-white">
                            <div class="mt-8 rounded-full bg-white p-4">
                                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M20.8907 2.006L20.9967 2L21.1267 2.008L21.2167 2.024L21.3397 2.059L21.4467 2.105L21.5467 2.162L21.6367 2.229L21.7187 2.304L21.7707 2.363L21.8527 2.479L21.9047 2.575C21.9514 2.675 21.9814 2.78033 21.9947 2.891L21.9997 2.997C21.9997 3.07233 21.9917 3.14567 21.9757 3.217L21.9407 3.34L15.4087 21.417C15.2849 21.6866 15.0863 21.9149 14.8365 22.075C14.5868 22.2351 14.2963 22.3201 13.9997 22.32C13.7326 22.3206 13.4699 22.2521 13.237 22.1212C13.0041 21.9903 12.8091 21.8015 12.6707 21.573L12.6057 21.446L9.25369 14.744L2.58369 11.408C2.33689 11.2951 2.12405 11.1194 1.96646 10.8985C1.80887 10.6775 1.71205 10.4191 1.68569 10.149L1.67969 10C1.67969 9.44 1.98069 8.928 2.52069 8.63L2.66069 8.56L20.6777 2.054L20.7837 2.024L20.8907 2.006Z"
                                        fill="#2eb9f2"
                                    />
                                </svg>
                            </div>
                            <div class="flex flex-1 flex-col gap-2">
                                <span class="text-lg font-semibold">{{ $t('howToGetHere.andayaHighway') }}</span>
                                <span class="text-sm">{{ $t('howToGetHere.andayaDescription') }}</span>
                            </div>
                        </div>
                        <div class="hidden h-1 bg-slate-400 px-15 2xl:flex"></div>

                        <!-- Card 4 -->
                        <div class="flex h-90 w-64 flex-col items-center justify-start gap-6 rounded-2xl bg-skyblue p-6 text-center text-white">
                            <div class="mt-8 rounded-full bg-white p-4">
                                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M5.75 1C5.94891 1 6.13968 1.07902 6.28033 1.21967C6.42098 1.36032 6.5 1.55109 6.5 1.75V3.6L8.22 3.256C9.87082 2.92705 11.5816 3.08406 13.145 3.708L13.349 3.789C14.9099 4.41349 16.6279 4.53035 18.259 4.123C18.4359 4.07878 18.6205 4.07546 18.7989 4.11328C18.9773 4.15111 19.1447 4.22909 19.2884 4.34129C19.4322 4.4535 19.5484 4.59699 19.6284 4.76085C19.7084 4.92472 19.75 5.10466 19.75 5.287V12.654C19.75 13.298 19.311 13.86 18.686 14.016L18.472 14.069C16.7025 14.5113 14.8386 14.385 13.145 13.708C11.5819 13.0843 9.8715 12.9272 8.221 13.256L6.5 13.6V21.75C6.5 21.9489 6.42098 22.1397 6.28033 22.2803C6.13968 22.421 5.94891 22.5 5.75 22.5C5.55109 22.5 5.36032 22.421 5.21967 22.2803C5.07902 22.1397 5 21.9489 5 21.75V1.75C5 1.55109 5.07902 1.36032 5.21967 1.21967C5.36032 1.07902 5.55109 1 5.75 1Z"
                                        fill="#2eb9f2"
                                    />
                                </svg>
                            </div>
                            <div class="flex flex-1 flex-col gap-2">
                                <span class="text-lg font-semibold">{{ $t('howToGetHere.camarinesSur') }}</span>
                                <span class="text-sm">{{ $t('howToGetHere.camarinesSurDescription') }}</span>
                            </div>
                        </div>
                    </div>

                    <!-- <div
                            v-for="(item, index) in 4"
                            :key="item || index"
                            class="flex gap-6"
                            >

                            <div class="relative flex flex-col items-center w-6 shrink-0">

                                <img :src="" class="w-6 z-10"
                                        style="filter: invert(61%) sepia(54%) saturate(2310%) hue-rotate(167deg) brightness(101%) contrast(100%);"/>

                                auto height
                                <div
                                v-if="index < pkg.itinerary_items.filter(i => i.day === day).length - 1"
                                class="flex-1 w-px bg-slate-400 py-4"
                                ></div>
                            </div>


                            <div class="flex flex-col">
                                <p class="font-medium">{{ item.time }}</p>
                                <p class="text-sm text-slate-700">{{ item.activity }}</p>
                            </div>
                        </div> -->
                </div>
                <div class="route-card">
                    <a href="https://maps.app.goo.gl/JK3uGZVagNpRnqfK8" target="_blank" rel="noopener noreferrer" class="btn-maps">
                        <svg class="maps-icon" viewBox="0 0 24 24" fill="currentColor">
                            <path
                                d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
                            />
                        </svg>
                        {{ $t('howToGetHere.openRoute') }}
                    </a>
                </div>
                <div class="mt-12 mb-4 items-start text-2xl font-bold">{{ $t('howToGetHere.travelTips') }}</div>
                <div class="flex flex-col items-center gap-4 md:flex-row">
                    <div class="flex flex-col gap-4 rounded-xl bg-white p-4 shadow-lg md:w-1/3">
                        <div class="text-lg font-semibold">{{ $t('howToGetHere.travelEarly') }}</div>
                        <div>{{ $t('howToGetHere.travelEarlyDescription') }}</div>
                    </div>
                    <div class="flex flex-col gap-4 rounded-xl bg-white p-4 shadow-lg md:w-1/3">
                        <div class="text-lg font-semibold">{{ $t('howToGetHere.gasStops') }}</div>
                        <div>{{ $t('howToGetHere.gasStopsDescription') }}</div>
                    </div>
                    <div class="flex flex-col gap-4 rounded-xl bg-white p-4 shadow-lg md:w-1/3">
                        <div class="text-lg font-semibold">{{ $t('howToGetHere.roadConditions') }}</div>
                        <div>{{ $t('howToGetHere.roadConditionsDescription') }}</div>
                    </div>
                </div>
            </div>
        </section>
        <AppFooter />
    </div>
</template>

<style scoped>
.route-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    padding: 2px;
    border-radius: 12px;
}

.btn-maps {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    padding: 12px 100px;
    background-color: #1a73e8;
    color: #ffffff;
    font-weight: 600;
    font-size: 20px;
    border-radius: 18px;
    text-decoration: none;
    transition: background-color 0.3s ease;
}

.btn-maps:hover {
    background-color: #1557b0;
}

.maps-icon {
    width: 20px;
    height: 20px;
}
</style>
