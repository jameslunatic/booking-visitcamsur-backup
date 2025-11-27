<script setup lang="ts">
import { Head } from '@inertiajs/vue3'
import VillasHeader from '../../components/VillasHeader.vue';
import VillasFooter from '../../components/VillasFooter.vue';
</script>

<template>
    <Head title="Villas" />

    <div class="bg-white">

        <!-- section 1 -->
        <section
            class="w-full h-[35vh] md:h-[50vh] lg:h-[80vh] xl:h-screen bg-cover relative bg-[50%_0%] md:bg-[50%_5%] xl:bg-[50%_15%] overflow-hidden"
            style="background-image: url('/images/Villas/bg1.png');"
        >

            <VillasHeader/>

            <div class="relative z-10 flex flex-col items-center lg:pt-5">

                <!-- Logo -->
                <img
                    src="/images/Villas/logo.png"
                    alt="Logo"
                    class="w-24 h-24 lg:w-32 lg:h-32 xl:w-48 xl:h-48 2xl:w-64 2xl:h-64 object-contain"
                />

            </div>
        </section>

        <!-- section 2 -->
        <section class="w-full relative overflow-hidden">

            <!-- Two-column grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 overflow-hidden">
                <!-- Column 1 -->
                <div
                    class="w-full h-[50vh] md:h-[600px] bg-cover bg-[50%_40%] xl:bg-[50%_50%] 2xl:bg-[50%_55%]"
                    style="background-image: url('/images/Villas/bg2.png');"
                ></div>

                <!-- Column 2 -->
                <div
                    class="h-[50vh] md:h-[600px] relative bg-cover bg-center"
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
                            class="px-6 py-3 bg-blue-500 hover:bg-blue-400 text-white font-semibold rounded-full transition w-40 mt-5 md:mt-0"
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
            <div class="relative z-20 w-full h-full flex items-center justify-center px-6">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-2 md:gap-4 w-full">
                    <!-- Villas -->
                    <div class="rounded-lg flex flex-col items-center justify-center">
                        <div>
                            <p class="px-6 py-3 bg-blue-500 text-white font-semibold rounded-full transition w-40 text-center mb-6 text-xl">
                                VILLAS
                            </p>
                        </div>

                        <!-- Grand Wakecation -->
                        <p class="px-6 py-3 bg-blue-500 text-white font-semibold rounded-2xl transition w-full flex items-center justify-between mb-5 mt-2">
                            <span>Grand Wakecation</span>

                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </p>

                        <!-- Signature Grove Escape -->
                        <p class="px-6 py-3 bg-blue-500 text-white font-semibold rounded-2xl transition w-full flex items-center justify-between mb-5">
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
                            <p class="px-6 py-3 bg-blue-500 text-white font-semibold rounded-full transition w-40 text-center mb-6 text-xl">
                                CABINS
                            </p>
                        </div>

                        <!-- Glide & Hide: Cabin Edition -->
                        <p class="px-6 py-3 bg-blue-500 text-white font-semibold rounded-2xl transition w-full flex items-center justify-between mb-5 mt-2">
                            <span>Glide & Hide: Cabin Edition</span>

                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </p>

                        <!-- CabinFairways Escape -->
                        <p class="px-6 py-3 bg-blue-500 text-white font-semibold rounded-2xl transition w-full flex items-center justify-between mb-5">
                            <span>CabinFairways Escape</span>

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
                            <p class="px-6 py-3 bg-blue-500 text-white font-semibold rounded-full transition w-40 text-center mb-6 text-xl">
                                DWELL
                            </p>
                        </div>

                        <!-- Luxe Wakecation -->
                        <p class="px-6 py-3 bg-blue-500 text-white font-semibold rounded-2xl transition w-full flex items-center justify-between mb-5 mt-2">
                            <span>Luxe Wakecation</span>

                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </p>

                        <!-- Luxe Grove Escape -->
                        <p class="px-6 py-3 bg-blue-500 text-white font-semibold rounded-2xl transition w-full flex items-center justify-between mb-5">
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
                            <p class="px-6 py-3 bg-blue-500 text-white font-semibold rounded-full transition w-40 text-center mb-6 text-xl">
                                CABANA
                            </p>
                        </div>

                        <!-- Wakecation Gateway -->
                        <p class="px-6 py-3 bg-blue-500 text-white font-semibold rounded-2xl transition w-full flex items-center justify-between mb-5 mt-2">
                            <span>Wakecation Gateway</span>

                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </p>

                        <!-- Grove Retreat Stay + Play -->
                        <p class="px-6 py-3 bg-blue-500 text-white font-semibold rounded-2xl transition w-full flex items-center justify-between mb-5">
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
                src="/images/Villas/bg5.png"
                alt="Overlay"
                class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[150vh] object-cover object-[50%_70%]"
            />
        </section>


        <VillasFooter />
    </div>

</template>
