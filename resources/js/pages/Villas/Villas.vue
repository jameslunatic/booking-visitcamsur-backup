<script setup lang="ts">
import { Head } from '@inertiajs/vue3'
import VillasHeader from '../../components/VillasHeader.vue';
import VillasFooter from '../../components/VillasFooter.vue';
import AppFooter from '../../components/AppFooter.vue';
import AppHeader from '../../components/AppHeader.vue';

defineOptions({
    name: 'VillaDelRey',
});
</script>

<template>
    <Head title="Villas" />

    <div class="bg-white">

        <!-- section 1 -->
        <!-- <section
            class="w-full h-[35vh] md:h-[50vh] lg:h-[80vh] xl:h-screen bg-cover relative bg-[45%_0%] md:bg-[45%_5%] xl:bg-[45%_30%]"
            style="background-image: url('/images/Villas/Villa BG.png');"
        > -->
        <section
            class="w-full h-[35vh] md:h-[50vh] lg:h-[80vh] xl:h-screen bg-cover relative bg-center"
            style="background-image: url('/images/Villas/Villa BG.png');"
        >
            <div
                class="absolute inset-x-0 top-0 h-1/3 z-20"
                style="background-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0));"
            ></div>

            <!-- <AppHeader/> -->

            <!-- <div class="relative z-10 flex flex-col items-center lg:pt-5 xl:pt-10 2xl:pr-6"> -->
            <div class="relative z-10 flex flex-col items-center pt-10 md:pt-12 lg:pt-17 xl:pt-28 2xl:pt-20 pr-6">

                <img
                    src="/images/Villas/logo.png"
                    alt="Logo"
                    class="w-24 h-24 md:w-36 md:h-36 lg:w-62 lg:h-62 xl:w-72 xl:h-72 2xl:w-90 2xl:h-90 object-contain"
                />

            </div>
        </section>

        <!-- section 2 -->
        <section class="w-full relative -mt-1.5 md:-mt-3 lg:-mt-4 xl:-mt-5.5 2xl:-mt-8">

            <div
                class="absolute inset-0 w-full h-[20vh] bg-cover bg-[50%_100%] z-50 pointer-events-none mt-[47vh] xl:mt-[63vh] 2xl:mt-[62vh]
                    hidden md:block 2xl:bg-[length:100%_100%]"
                style="background-image: url('/images/Villas/villa line.png');"
            ></div>

            <!-- Two-column grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 overflow-hidden">
                <!-- Column 1 -->
                <div
                    class="w-full h-[50vh] md:h-[500px] xl:h-[600px] xl:h-[650px] 2xl:h-[700px] bg-cover bg-[50%_15%] md:bg-[50%_20%] xl:bg-[50%_28%]"
                    style="background-image: url('/images/Villas/bg2-2.png');"
                ></div>

                <!-- Column 2 -->
                <div
                    class="h-[50vh] md:h-[500px] xl:h-[600px] xl:h-[650px] 2xl:h-[700px] relative bg-cover bg-center"
                    style="background-image: url('/images/Villas/bg3.png');"
                >
                    <!-- Text -->
                    <div class="relative z-10 p-10 md:p-15 lg:p-20 flex flex-col justify-between h-full">
                        <!-- Top Text -->
                        <div class="space-y-6">
                            <p class="flex flex-col text-white font-medium text-3xl md:text-4xl xl:text-5xl text-left mt-10">
                                <span>Your home of</span>
                                <span>rest and adventure.</span>
                            </p>

                            <div class="space-y-2">
                                <p class="text-white text-lg">Your lakeside escape to rest and adventure.</p>
                                <p class="text-white text-lg italic">"Relax by the water, live the moment."</p>
                            </div>
                        </div>

                        <!-- Button -->
                        <button
                            class="px-6 py-3 bg-gradient-to-r from-blue-800 via-blue-500 to-blue-800 hover:from-blue-700 hover:via-blue-400 hover:to-blue-700 text-white font-semibold rounded-full transition w-40 mt-5 md:mt-0 cursor-pointer"
                        >
                            Book Now!
                        </button>
                    </div>
                </div>

            </div>

        </section>

        <!-- section 3 -->
        <section class="p-10 w-full relative overflow-hidden">
            <div
                class="absolute inset-0 bg-cover bg-center z-0"
                style="background-image: url('/images/Villas/bg4.jpg');"
            ></div>

            <!-- Overlay -->
            <div class="absolute inset-0 bg-white/50 z-10"></div>

            <!-- Contents (above background & overlay) -->
            <div class="relative z-20 w-full h-full flex items-center justify-center mt-8 md:mt-10 lg:mt-15">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-15 w-full">
                    <!-- Villas -->
                    <div class="rounded-lg flex flex-col items-center justify-center">
                        <div>
                            <p class="px-6 py-3 bg-gradient-to-r from-yellow-600 via-yellow-300 to-yellow-600 text-blue-900 font-bold rounded-full w-45 md:w-60 text-center mb-6 text-xl cursor-default">
                                VILLAS
                            </p>
                        </div>

                        <!-- Grand Wakecation -->
                        <p class="px-6 py-3 bg-gradient-to-r from-blue-800 via-blue-500 to-blue-800 text-white font-semibold rounded-2xl w-full flex items-center justify-between mb-2 mt-2 cursor-default">
                            <span>Grand Wakecation</span>

                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </p>

                        <!-- Signature Grove Escape -->
                        <p class="px-6 py-3 bg-gradient-to-r from-blue-800 via-blue-500 to-blue-800 text-white font-semibold rounded-2xl w-full flex items-center justify-between mb-5 mt-2 cursor-default">
                            <span>Signature Grove Escape</span>

                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </p>

                        <!-- Images -->
                        <div class="w-full mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div
                                class="h-64 md:h-64 bg-cover bg-center rounded-lg"
                                style="background-image: url('/images/Villas/villas/v1.jpg');"
                            ></div>

                            <div
                                class="h-64 md:h-64 bg-cover bg-center rounded-lg"
                                style="background-image: url('/images/Villas/villas/v2.png');"
                            ></div>
                        </div>

                    </div>

                    <!-- Cabins -->
                    <div class="rounded-lg flex flex-col items-center justify-center">
                        <div>
                            <p class="px-6 py-3 bg-gradient-to-r from-yellow-600 via-yellow-300 to-yellow-600 text-blue-900 font-bold rounded-full w-45 md:w-60 text-center mb-6 text-xl cursor-default">
                                CABINS
                            </p>
                        </div>

                        <!-- Glide & Hide: Cabin Edition -->
                        <p class="px-6 py-3 bg-gradient-to-r from-blue-800 via-blue-500 to-blue-800 text-white font-semibold rounded-2xl w-full flex items-center justify-between mb-2 mt-2 cursor-default">
                            <span>Glide & Hide: Cabin Edition</span>

                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </p>

                        <!-- Cabin Fairways Escape -->
                        <p class="px-6 py-3 bg-gradient-to-r from-blue-800 via-blue-500 to-blue-800 text-white font-semibold rounded-2xl w-full flex items-center justify-between mb-5 mt-2 cursor-default">
                            <span>Cabin Fairways Escape</span>

                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </p>

                        <!-- Images -->
                        <div class="w-full mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div
                                class="h-64 md:h-64 bg-cover bg-center rounded-lg"
                                style="background-image: url('/images/Villas/cabins/c1.png');"
                            ></div>

                            <div
                                class="h-64 md:h-64 bg-cover bg-center rounded-lg"
                                style="background-image: url('/images/Villas/cabins/c2.png');"
                            ></div>
                        </div>

                    </div>

                    <!-- Dwell -->
                    <div class="rounded-lg flex flex-col items-center justify-center">
                        <div>
                            <p class="px-6 py-3 bg-gradient-to-r from-yellow-600 via-yellow-300 to-yellow-600 text-blue-900 font-bold rounded-full w-45 md:w-60 text-center mb-6 text-xl cursor-default">
                                DWELL
                            </p>
                        </div>

                        <!-- Luxe Wakecation -->
                        <p class="px-6 py-3 bg-gradient-to-r from-blue-800 via-blue-500 to-blue-800 text-white font-semibold rounded-2xl w-full flex items-center justify-between mb-2 mt-2 cursor-default">
                            <span>Luxe Wakecation</span>

                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </p>

                        <!-- Luxe Grove Escape -->
                        <p class="px-6 py-3 bg-gradient-to-r from-blue-800 via-blue-500 to-blue-800 text-white font-semibold rounded-2xl w-full flex items-center justify-between mb-5 mt-2 cursor-default">
                            <span>Luxe Grove Escape</span>

                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </p>

                        <!-- Images -->
                        <div class="w-full mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">

                            <div
                                class="h-64 md:h-64 bg-cover bg-center rounded-lg"
                                style="background-image: url('/images/Villas/dwell/d1.jpg');"
                            ></div>


                            <div
                                class="h-64 md:h-64 bg-cover bg-center rounded-lg"
                                style="background-image: url('/images/Villas/dwell/d2.jpg');"
                            ></div>
                        </div>

                    </div>

                    <!-- Cabana -->
                    <div class="rounded-lg flex flex-col items-center justify-center">
                        <div>
                            <p class="px-6 py-3 bg-gradient-to-r from-yellow-600 via-yellow-300 to-yellow-600 text-blue-900 font-bold rounded-full w-45 md:w-60 text-center mb-6 text-xl cursor-default">
                                CABANA
                            </p>
                        </div>

                        <!-- Wakecation Gateway -->
                        <p class="px-6 py-3 bg-gradient-to-r from-blue-800 via-blue-500 to-blue-800 text-white font-semibold rounded-2xl w-full flex items-center justify-between mb-2 mt-2 cursor-default">
                            <span>Wakecation Gateway</span>

                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </p>

                        <!-- Grove Retreat Stay + Play -->
                        <p class="px-6 py-3 bg-gradient-to-r from-blue-800 via-blue-500 to-blue-800 text-white font-semibold rounded-2xl w-full flex items-center justify-between mb-5 mt-2 cursor-default">
                            <span>Grove Retreat Stay + Play</span>

                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </p>

                        <!-- Images -->
                        <div class="w-full mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">

                            <div
                                class="h-64 md:h-64 bg-cover bg-center rounded-lg"
                                style="background-image: url('/images/Villas/cabana/c3.jpg');"
                            ></div>


                            <div
                                class="h-64 md:h-64 bg-cover bg-center rounded-lg"
                                style="background-image: url('/images/Villas/cabana/c4.jpg');"
                            ></div>
                        </div>

                    </div>
                </div>
            </div>

            <!-- Bottom Fade -->
            <div class="absolute bottom-0 left-0 w-full h-32 md:h-48 bg-gradient-to-b from-transparent to-[#FFFFFFAB] mix-blend-multiply z-10"></div>
        </section>


        <!-- section 4 -->
        <section class="w-full min-h-screen relative overflow-hidden">
            <!-- Background image -->
            <div
                class="absolute inset-0 bg-cover bg-center"
                style="background-image: url('/images/Villas/bg6.png');"
            ></div>

            <!-- Overlay image -->
            <img
                src="/images/Villas/bg5-2.png"
                alt="Overlay"
                class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[150vh] object-cover object-[50%_70%]"
            />
        </section>


        <!-- <VillasFooter /> -->
        <AppFooter />
    </div>

</template>
