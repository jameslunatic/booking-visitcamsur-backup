<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue';
import { onMounted, ref } from 'vue';
import axios from 'axios';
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
    }
    catch (err) {
        console.error('Invalid token or expired', err);
    }
    finally {
        isLoadingUser.value = false;
    }
};

defineOptions({
    name: 'CWC',
});

const galleryImages = [
    '/images/CWC Assets/1.jpg',
    '/images/CWC Assets/2.jpg',
    '/images/CWC Assets/3.png',
    '/images/CWC Assets/4.png',
    '/images/CWC Assets/5.png',
    '/images/CWC Assets/6.png',
];

const zeachBarImages = [
    '/images/CWC Assets/zeach-3.png',
    '/images/CWC Assets/zeach-1.png',
    '/images/CWC Assets/zeach-2.png',
    '/images/CWC Assets/copy 23.png',
    '/images/CWC Assets/copy.png',
    '/images/CWC Assets/copy1.png',
    '/images/CWC Assets/copy2.png',
    '/images/CWC Assets/copy 24.png',
    '/images/CWC Assets/copy 2.png',
    '/images/CWC Assets/copy 21.png',
    '/images/CWC Assets/copy 22.png',
    '/images/CWC Assets/copy 25.png',
];
</script>
<template>
    <div class="relative">
        <AppHeader :user="user" :isLoading="isLoadingUser" overlay :on-light="false" />
        <div data-header-overlay class="relative min-h-[calc(100dvh-88px)]">
            <img
                src="/images/CWC Assets/bgx.jpg"
                alt="CWC"
                class="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
            />
            <div class="absolute -bottom-16 md:-bottom-28 lg:-bottom-36 left-0 right-0 flex justify-center z-10">
                <img
                    src="/images/CWC Assets/CWC copy.png"
                    alt="CWC"
                    class="h-32 w-32 md:h-56 md:w-56 lg:h-72 lg:w-72 object-contain"
                    loading="lazy"
                />
            </div>
        </div>
        <section class="bg-white">
            <div class="mx-auto py-8 md:py-24 px-2">
                <div class="relative py-12 md:py-16">
                    <div class="absolute right-0 top-[-8vh] bottom-0">
                        <img src="/images/CWC Assets/bg.png" alt="Cable Tower" class="scale-y-[0.8] md:scale-y-[1] md:h-[84vh] w-auto object-contain scale-x-[-1] " loading="lazy" />
                    </div>

                    <div class="relative z-10 sm:max-w-4xl md:max-w-none lg:max-w-6xl mx-auto">
                        <div class="flex items-center justify-center gap-3 md:gap-4 mb-6 md:mb-8">
                            <img src="/images/CWC Assets/WAKEBOARDING.png" alt="Wakeboarding" class="h-auto w-auto scale-x-[0.95] md:scale-x-[0.95] lg:scale-x-[1]" loading="lazy" />
                        </div>

                        <p class="max-w-2xl mx-auto text-center text-md md:text-lg lg:text-xl text-[#445c76] leading-relaxed whitespace-normal">
                            {{ $t('venues.cwc.largest') }}
                        </p>
                    </div>
                </div>
            </div>

            <div class="w-full overflow-hidden">
                <div class="marquee-container">
                    <div class="marquee-track" aria-hidden="true">
                        <div v-for="(image, index) in [...galleryImages, ...galleryImages]" :key="`marquee-2-${index}`" class="marquee-slide">
                            <div class="w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] lg:w-[500px] lg:h-[500px]">
                                <img :src="image" alt="Wakeboarding" class="w-full h-full object-cover" loading="lazy" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="bg-white">
            <div class="mx-auto md:pt-28 lg:py-36">
                <div class="relative py-12 md:py-16">
                    <div class="absolute left-0 top-[-8vh] bottom-0" aria-hidden="true">
                        <div class="relative h-[84vh] w-auto">
                            <img src="/images/CWC Assets/bg.png" alt="Cable Tower 2" class="scale-y-[0.7] md:scale-y-[1] md:h-[84vh] w-auto object-contain" style="z-index:-50; pointer-events:none;" aria-hidden="true" loading="lazy" />
                            <div class="absolute top-0 right-0 h-full w-1/4 bg-gradient-to-l from-white to-transparent hidden md:block"></div>
                        </div>
                    </div>

                    <div class="relative z-10 mx-auto px-2 md:px-0">
                        <div class="flex items-center justify-center gap-3 md:gap-4 mb-6 md:mb-8">
                            <img src="/images/CWC Assets/THIS IS WHERE THE ACTION IS.png" alt="Wakeboarding" class="h-auto w-auto scale-x-[0.95] md:scale-x-[1] " loading="lazy" />
                        </div>

                        <p class="max-w-2xl mx-auto text-center text-base md:text-xl text-[#445c76] leading-relaxed whitespace-normal">
                            {{ $t('venues.cwc.intro') }}
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <section class="bg-[#0a5693] relative z-30" style="background: linear-gradient(to right, #0a5693 0%, #1a6ba3 30%, #2a7eb3 50%, #1a6ba3 70%, #0a5693 100%);">
            <div class="py-4 md:py-8 lg:py-9 flex flex-row justify-center items-center gap-2 md:gap-4 relative z-10 px-4">
                <img src="/images/CWC Assets/membercard.png" alt="Member Card" class="h-auto w-16 md:w-auto object-contain" loading="lazy" />
                <h1 class="text-white text-2xl md:text-4xl lg:text-5xl text-center"><span class="font-a4speed" style="font-weight: bold;">{{ $t('venues.cwc.wakeboarding') }}</span> <br><span class="font-a4speed" style="font-weight: bold;">{{ $t('venues.cwc.membership') }}</span></h1>
            </div>
        </section>

        <section class="w-full min-h-screen bg-white relative z-20" style="background-image: url('/images/CWC Assets/bgggg.png'); background-size: 100% 100%; background-position: center; background-repeat: no-repeat;">
            <div class="container mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 lg:gap-6 px-4 pt-12 md:pt-20 lg:pt-24 pb-6">
                <div>
                    <div class="text-white text-sm md:text-lg lg:text-xl px-1 py-1.5 md:py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">{{ $t('venues.cwc.oneWeek') }}</div>
                    <p class="text-slate-900 text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap mt-1">₱ 6,000.<sup class="text-xs text-slate-900">00</sup></p>
                </div>
                <div>
                    <div class="text-white text-sm md:text-lg lg:text-xl px-1 py-1.5 md:py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">{{ $t('venues.cwc.twoWeeks') }}</div>
                    <p class="text-slate-900 text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap mt-1">₱ 8,000.<sup class="text-xs text-slate-900">00</sup></p>
                </div>
                <div>
                    <div class="text-white text-sm md:text-lg lg:text-xl px-1 py-1.5 md:py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">{{ $t('venues.cwc.oneMonth') }}</div>
                    <p class="text-slate-900 text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap mt-1">₱ 15,000.<sup class="text-xs text-slate-900">00</sup></p>
                </div>
                <div>
                    <div class="text-white text-sm md:text-lg lg:text-xl px-1 py-1.5 md:py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">{{ $t('venues.cwc.threeMonths') }}</div>
                    <p class="text-slate-900 text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap mt-1">₱ 30,000.<sup class="text-xs text-slate-900">00</sup></p>
                </div>
                <div>
                    <div class="text-white text-sm md:text-lg lg:text-xl px-1 py-1.5 md:py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">{{ $t('venues.cwc.sixMonths') }}</div>
                    <p class="text-slate-900 text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap mt-1">₱ 40,000.<sup class="text-xs text-slate-900">00</sup></p>
                </div>
                <div>
                    <div class="text-white text-sm md:text-lg lg:text-xl px-1 py-1.5 md:py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">{{ $t('venues.cwc.oneYear') }}</div>
                    <p class="text-slate-900 text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap mt-1">₱ 50,000.<sup class="text-xs text-slate-900">00</sup></p>
                </div>
            </div>

            <div class="container max-w-9xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 lg:gap-10 px-4 py-6 md:py-8 lg:py-12">
                <div class="flex flex-row items-center justify-center gap-2 md:gap-4">
                    <img src="/images/CWC Assets/( _ ).png" alt="info" class="w-6 h-6 md:w-auto md:h-auto object-cover flex-shrink-0" loading="lazy" />
                    <p class="text-slate-900 text-xs md:text-base lg:text-lg font-normal text-center whitespace-nowrap">{{ $t('venues.cwc.notInclusive') }}</p>
                </div>
                <div class="flex flex-row items-center justify-center gap-2 md:gap-4">
                    <img src="/images/CWC Assets/( _ ).png" alt="info" class="w-6 h-6 md:w-auto md:h-auto object-cover flex-shrink-0" loading="lazy" />
                    <p class="text-slate-900 text-xs md:text-base lg:text-lg font-normal text-center whitespace-nowrap">{{ $t('venues.cwc.notTransferable') }}</p>
                </div>
            </div>

            <div class="container max-w-9xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-10 px-4 py-6 md:py-8 lg:py-12 mb-5">
                <!-- Left Column -->
                <div class="space-y-6 md:space-y-8 lg:space-y-10">
                    <div class="flex flex-col items-center justify-center">
                        <img src="/images/CWC Assets/Wakeboarding Cable Rates.png" alt="info" class="w-full max-w-md md:max-w-lg lg:w-auto lg:h-auto object-contain" loading="lazy" />
                    </div>
                    <div class="grid grid-cols-3 gap-x-2 md:gap-x-3 lg:gap-x-4 gap-y-4 md:gap-y-6 lg:gap-y-8">
                        <div>
                            <div class="text-white text-sm md:text-lg lg:text-xl px-1 py-1.5 md:py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">1 HOUR</div>
                            <p class="text-slate-900 text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap mt-1">₱ 250.<sup class="text-xs text-slate-900">00</sup></p>
                        </div>
                        <div>
                            <div class="text-white text-sm md:text-lg lg:text-xl px-1 py-1.5 md:py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">2 HOURS</div>
                            <p class="text-slate-900 text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap mt-1">₱ 400.<sup class="text-xs text-slate-900">00</sup></p>
                        </div>
                        <div>
                            <div class="text-white text-sm md:text-lg lg:text-xl px-1 py-1.5 md:py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">4 HOURS / HALF DAY</div>
                            <p class="text-slate-900 text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap mt-1">₱ 700.<sup class="text-xs text-slate-900">00</sup></p>
                        </div>
                        <div></div>
                        <div>
                            <div class="text-white text-sm md:text-lg lg:text-xl px-1 py-1.5 md:py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">{{ $t('venues.cwc.wholeDay') }} RATE</div>
                            <div class="flex flex-col items-center justify-center mt-1">
                                <p class="text-slate-900 text-sm md:text-lg lg:text-xl text-center whitespace-nowrap">{{ $t('venues.cwc.dayHours') }}</p>
                                <p class="text-slate-900 text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap">₱ 1,250.<sup class="text-xs text-slate-900">00</sup></p>
                            </div>
                        </div>
                        <div></div>
                    </div>
                </div>
                <!-- Right Column -->
                <div class="flex flex-col items-center justify-center order-first lg:order-last">
                    <img src="/images/CWC Assets/4.png" alt="wakeboard-girl" class="w-full max-w-xs md:max-w-md lg:w-auto lg:h-auto object-contain" loading="lazy" />
                </div>
            </div>

            <div class="container max-w-9xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-10 px-4 py-6 md:py-8 lg:py-12 mb-5">
                <!-- Left Column -->
                <div class="space-y-6 md:space-y-8 lg:space-y-10">
                    <div class="flex flex-col items-center justify-center gap-3 md:gap-4">
                        <div class="flex flex-row items-center justify-center gap-2 md:gap-4">
                            <img src="/images/CWC Assets/vest.png" alt="vest" class="w-16 h-16 md:w-16 md:h-16 lg:w-auto lg:h-auto object-contain" loading="lazy" />
                            <p class="text-[#213142] text-4xl md:text-3xl lg:text-5xl font-a4speed uppercase text-center font-black">
                                <span class="">{{ $t('venues.cwc.equipment') }}</span>
                                <span class="block -mt-1">{{ $t('venues.cwc.rental') }}</span>
                            </p>
                        </div>
                        <p class="text-[#213142] text-sm md:text-lg lg:text-xl font-normal text-center lg:whitespace-nowrap px-2">{{ $t('venues.cwc.lifevest') }}</p>
                    </div>
                    <div class="grid grid-cols-3 gap-x-2 md:gap-x-3 lg:gap-x-4 gap-y-4 md:gap-y-6 lg:gap-y-8">
                        <div>
                            <div class="text-white text-sm md:text-lg lg:text-xl px-1 py-1.5 md:py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">HOURLY RATE</div>
                            <p class="text-slate-900 text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap mt-1">₱ 50.<sup class="text-xs text-slate-900">00</sup></p>
                        </div>
                        <div>
                            <div class="text-white text-sm md:text-lg lg:text-xl px-1 py-1.5 md:py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">HALF DAY RATE</div>
                            <p class="text-slate-900 text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap mt-1">₱ 100.<sup class="text-xs text-slate-900">00</sup></p>
                        </div>
                        <div>
                            <div class="text-white text-sm md:text-lg lg:text-xl px-1 py-1.5 md:py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">WHOLE DAY RATE</div>
                            <p class="text-slate-900 text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap mt-1">₱ 150.<sup class="text-xs text-slate-900">00</sup></p>
                        </div>
                        <div></div>
                        
                        <div></div>
                    </div>
                </div>
                <!-- Right Column -->
                <div class="flex flex-col items-center justify-center order-first lg:order-last">
                    <img src="/images/CWC Assets/3.png" alt="equipment-rental" class="w-full max-w-xs md:max-w-md lg:w-auto lg:h-auto object-contain" loading="lazy" />
                </div>
            </div>

            <!-- ========================================== -->
            <!-- SWIMMING POOL SECTION -->
            <!-- ========================================== -->
            <div class="container max-w-9xl mx-auto px-4 py-6 md:py-8 lg:py-12">

                <div class="bg-[#fef0c5] rounded-2xl p-6 md:p-8 lg:p-10">

                    <!-- Section Heading -->
                    <div class="text-center mb-6 md:mb-8">
                        <p class="text-[#12538a] text-xl md:text-2xl lg:text-3xl font-bold uppercase">
                            {{ $t('venues.cwc.swimmingPool') }}
                        </p>

                        <p class="text-[#213142] text-base md:text-lg lg:text-xl font-normal mt-1">
                            {{ $t('venues.cwc.dayRate') }}
                        </p>
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center">

                        <!-- Swimming Pool Image -->
                        <div class="flex items-center justify-center">
                            <img
                                src="/images/CWC Assets/6.png"
                                alt="CWC Swimming Pool"
                                class="w-full max-w-lg h-auto object-contain"
                                loading="lazy"
                            />
                        </div>

                        <!-- Swimming Pool Rates -->
                        <div class="grid grid-cols-2 gap-3 md:gap-5">

                            <!-- Adult -->
                            <div class="text-center">
                                <p
                                    class="text-slate-100 text-sm md:text-lg lg:text-xl font-semibold text-center p-2 md:p-3 rounded-full uppercase"
                                    style="background: linear-gradient(to right, #0a407d 0%, #0b508d 30%, #0c609d 50%, #0b508d 70%, #0a407d 100%);"
                                >
                                    {{ $t('venues.cwc.adult') }}
                                </p>

                                <p class="text-[#213142] text-xs md:text-base lg:text-lg font-normal text-center py-3">
                                    {{ $t('venues.cwc.adultAge') }}
                                </p>

                                <p class="text-[#213142] text-xl md:text-2xl lg:text-3xl font-bold text-center">
                                    ₱ 150.<sup class="text-xs text-[#213142]">00</sup>
                                </p>
                            </div>

                            <!-- Children -->
                            <div class="text-center">
                                <p
                                    class="text-slate-100 text-sm md:text-lg lg:text-xl font-semibold text-center p-2 md:p-3 rounded-full uppercase"
                                    style="background: linear-gradient(to right, #0a407d 0%, #0b508d 30%, #0c609d 50%, #0b508d 70%, #0a407d 100%);"
                                >
                                    {{ $t('venues.cwc.children') }}
                                </p>

                                <p class="text-[#213142] text-xs md:text-base lg:text-lg font-normal text-center py-3">
                                    {{ $t('venues.cwc.childAge') }}
                                </p>

                                <p class="text-[#213142] text-xl md:text-2xl lg:text-3xl font-bold text-center">
                                    ₱ 130.<sup class="text-xs text-[#213142]">00</sup>
                                </p>
                            </div>

                        </div>
                    </div>
                </div>
            </div>


            <!-- ========================================== -->
            <!-- LAKESIDE MASSAGE SECTION -->
            <!-- ========================================== -->

            <!-- LAKESIDE MASSAGE SECTION -->
            <div class="container max-w-9xl mx-auto px-4 py-6 md:py-8 lg:py-12">

                <div class="bg-[#fef0c5] rounded-2xl p-6 md:p-8 lg:p-10">

                    <!-- Section Heading -->
                    <div class="text-center mb-8">
                        <p class="text-[#12538a] text-xl md:text-2xl lg:text-3xl font-bold uppercase">
                            Lakeside Massage
                        </p>
                        <p class="text-[#213142] text-sm md:text-base lg:text-lg mt-2">
                            Relax, unwind, and rejuvenate at CamSur Watersports Complex.
                        </p>
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">

                        <!-- LEFT: Image & Information -->
                        <div class="flex flex-col justify-between">

                            <div class="flex-1 flex items-center justify-center">
                                <img
                                    src="/images/CWC Assets/5.png"
                                    alt="CWC Lakeside Massage"
                                    class="w-full max-w-xl h-auto max-h-[450px] object-contain"
                                    loading="lazy"
                                />
                            </div>

                            <!-- Opening Hours & Reservations -->
                            <div class="border-t border-[#12538a]/20 pt-6 mt-6">

                                <div class="mb-5">
                                    <p class="text-[#12538a] text-sm md:text-base font-bold uppercase mb-1">
                                        Operating Hours
                                    </p>
                                    <p class="text-[#213142] text-base md:text-lg font-semibold">
                                        9:30 AM – 10:00 PM
                                    </p>
                                </div>

                                <div>
                                    <p class="text-[#12538a] text-sm md:text-base font-bold uppercase mb-2">
                                        For Reservations
                                    </p>

                                    <div class="flex flex-wrap gap-x-5 gap-y-2">
                                        <a
                                            href="tel:09998893697"
                                            class="text-[#213142] text-base md:text-lg font-semibold hover:text-[#12538a] transition-colors"
                                        >
                                            0999 889 3697
                                        </a>

                                        <a
                                            href="tel:09178954156"
                                            class="text-[#213142] text-base md:text-lg font-semibold hover:text-[#12538a] transition-colors"
                                        >
                                            0917 895 4156
                                        </a>
                                    </div>
                                </div>

                            </div>
                        </div>

                        <!-- RIGHT: Massage Menu -->
                        <div>

                            <!-- Massage Treatments -->
                            <div class="mb-6">
                                <h3 class="text-[#12538a] text-base md:text-lg font-bold uppercase border-b-2 border-[#12538a]/30 pb-2 mb-2">
                                    Massage Treatments
                                </h3>

                                <!-- Full Body Massage -->
                                <div class="py-3 border-b border-[#213142]/15">
                                    <div class="flex justify-between items-start gap-4">
                                        <div>
                                            <p class="text-[#213142] text-sm md:text-base font-semibold">
                                                Full Body Massage
                                            </p>
                                            <p class="text-[#213142]/70 text-xs md:text-sm mt-1">
                                                1 Hour
                                            </p>
                                            <p class="text-[#213142]/70 text-xs md:text-sm mt-1">
                                                Swedish · Shiatsu · Combination · Aromatherapy
                                            </p>
                                        </div>
                                    </div>

                                    <div class="flex flex-wrap gap-x-6 gap-y-2 mt-3">
                                        <p class="text-[#213142] text-sm md:text-base">
                                            Lakeside
                                            <span class="font-bold ml-1">₱450</span>
                                        </p>

                                        <p class="text-[#213142] text-sm md:text-base">
                                            Room Service
                                            <span class="font-bold ml-1">₱550</span>
                                        </p>
                                    </div>
                                </div>

                                <!-- Chair Massage -->
                                <div class="flex justify-between items-center gap-4 py-3 border-b border-[#213142]/15">
                                    <div>
                                        <p class="text-[#213142] text-sm md:text-base font-semibold">
                                            Chair Massage
                                        </p>
                                        <p class="text-[#213142]/70 text-xs md:text-sm">
                                            15 Minutes · Lakeside
                                        </p>
                                    </div>
                                    <p class="text-[#213142] text-base md:text-lg font-bold whitespace-nowrap">
                                        ₱130
                                    </p>
                                </div>

                                <!-- Express Back Massage -->
                                <div class="flex justify-between items-center gap-4 py-3 border-b border-[#213142]/15">
                                    <div>
                                        <p class="text-[#213142] text-sm md:text-base font-semibold">
                                            Express Back Massage
                                        </p>
                                        <p class="text-[#213142]/70 text-xs md:text-sm">
                                            20 Minutes · Lakeside
                                        </p>
                                    </div>
                                    <p class="text-[#213142] text-base md:text-lg font-bold whitespace-nowrap">
                                        ₱275
                                    </p>
                                </div>

                                <!-- Foot Reflexology -->
                                <div class="flex justify-between items-center gap-4 py-3 border-b border-[#213142]/15">
                                    <div>
                                        <p class="text-[#213142] text-sm md:text-base font-semibold">
                                            Foot Reflexology
                                        </p>
                                        <p class="text-[#213142]/70 text-xs md:text-sm">
                                            20 Minutes · Lakeside
                                        </p>
                                    </div>
                                    <p class="text-[#213142] text-base md:text-lg font-bold whitespace-nowrap">
                                        ₱300
                                    </p>
                                </div>

                                <!-- Thai Massage -->
                                <div class="flex justify-between items-center gap-4 py-3 border-b border-[#213142]/15">
                                    <div>
                                        <p class="text-[#213142] text-sm md:text-base font-semibold">
                                            Thai Massage
                                        </p>
                                        <p class="text-[#213142]/70 text-xs md:text-sm">
                                            1 Hour 30 Minutes · Lakeside
                                        </p>
                                    </div>
                                    <p class="text-[#213142] text-base md:text-lg font-bold whitespace-nowrap">
                                        ₱1,200
                                    </p>
                                </div>

                                <!-- CamSur Signature -->
                                <div class="flex justify-between items-center gap-4 py-3">
                                    <div>
                                        <p class="text-[#213142] text-sm md:text-base font-semibold">
                                            CamSur Signature Massage
                                        </p>
                                        <p class="text-[#213142]/70 text-xs md:text-sm">
                                            1 Hour · Lakeside
                                        </p>
                                    </div>
                                    <p class="text-[#213142] text-base md:text-lg font-bold whitespace-nowrap">
                                        ₱900
                                    </p>
                                </div>
                            </div>

                            <!-- Body Care & Beauty -->
                            <div class="mb-6">
                                <h3 class="text-[#12538a] text-base md:text-lg font-bold uppercase border-b-2 border-[#12538a]/30 pb-2 mb-2">
                                    Body Care & Beauty
                                </h3>

                                <!-- Coffee Scrub -->
                                <div class="flex justify-between items-center gap-4 py-3 border-b border-[#213142]/15">
                                    <div>
                                        <p class="text-[#213142] text-sm md:text-base font-semibold">
                                            Coffee Energizing Scrub
                                        </p>
                                        <p class="text-[#213142]/70 text-xs md:text-sm">
                                            Lakeside
                                        </p>
                                    </div>
                                    <p class="text-[#213142] text-base md:text-lg font-bold whitespace-nowrap">
                                        ₱600
                                    </p>
                                </div>

                                <!-- Foot Scrub -->
                                <div class="py-3 border-b border-[#213142]/15">
                                    <p class="text-[#213142] text-sm md:text-base font-semibold">
                                        Foot Scrub
                                    </p>

                                    <div class="flex flex-wrap gap-x-6 gap-y-2 mt-2">
                                        <p class="text-[#213142] text-sm md:text-base">
                                            Lakeside
                                            <span class="font-bold ml-1">₱300</span>
                                        </p>
                                        <p class="text-[#213142] text-sm md:text-base">
                                            Room Service
                                            <span class="font-bold ml-1">₱400</span>
                                        </p>
                                    </div>
                                </div>

                                <!-- Manicure -->
                                <div class="flex justify-between items-center gap-4 py-3 border-b border-[#213142]/15">
                                    <div>
                                        <p class="text-[#213142] text-sm md:text-base font-semibold">
                                            Manicure
                                        </p>
                                        <p class="text-[#213142]/70 text-xs md:text-sm">
                                            Lakeside
                                        </p>
                                    </div>
                                    <p class="text-[#213142] text-base md:text-lg font-bold whitespace-nowrap">
                                        ₱150
                                    </p>
                                </div>

                                <!-- Pedicure -->
                                <div class="flex justify-between items-center gap-4 py-3">
                                    <div>
                                        <p class="text-[#213142] text-sm md:text-base font-semibold">
                                            Pedicure
                                        </p>
                                        <p class="text-[#213142]/70 text-xs md:text-sm">
                                            Lakeside
                                        </p>
                                    </div>
                                    <p class="text-[#213142] text-base md:text-lg font-bold whitespace-nowrap">
                                        ₱150
                                    </p>
                                </div>
                            </div>

                            <!-- Add-On Services -->
                            <div>
                                <h3 class="text-[#12538a] text-base md:text-lg font-bold uppercase border-b-2 border-[#12538a]/30 pb-2 mb-2">
                                    Add-On Services
                                </h3>

                                <div class="flex justify-between items-center gap-4 py-3">
                                    <div>
                                        <p class="text-[#213142] text-sm md:text-base font-semibold">
                                            Ventosa
                                        </p>
                                        <p class="text-[#213142]/70 text-xs md:text-sm">
                                            Lakeside
                                        </p>
                                    </div>
                                    <p class="text-[#213142] text-base md:text-lg font-bold whitespace-nowrap">
                                        ₱250
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>

        </section>

        <section class="bg-[#0a5693] relative z-30" style="background: linear-gradient(to right, #0a5693 0%, #1a6ba3 30%, #2a7eb3 50%, #1a6ba3 70%, #0a5693 100%);">
            <div class="px-1 py-8 md:py-9 flex justify-center items-center gap-4 relative z-10">
                <img src="/images/CWC Assets/7.png" alt="Member Card" class="h-auto w-auto sm:w-16 sm:h-16 object-contain" loading="lazy" />
                <div class="text-white text-3xl md:text-5xl text-center tracking-wider"><span class="font-a4speed">{{ $t('venues.cwc.atvTitle') }}</span></div>
            </div>
        </section>

        <section class="w-full min-h-screen bg-white" style="background-image: url('/images/CWC Assets/bgggg.png'); background-size: 100% 100%; background-position: center; background-repeat: no-repeat;">
            <p class="text-[#4b5f7a] text-sm md:text-2xl font-normal text-center py-10">{{ $t('venues.cwc.atvIntro') }}</p>

            <div class="container mx-auto px-4 py-2 md:py-12">
                <div class="flex flex-col xl:flex-row items-center justify-center gap-10 w-full mb-10">
                    <div class="flex flex-col">
                        <p class="text-slate-100 text-3xl text-center p-2 rounded-full uppercase italic mb-4" style="background: linear-gradient(to right, #0a407d 0%, #0b508d 30%, #0c609d 50%, #0b508d 70%, #0a407d 100%);"><span class="font-a4speed">{{ $t('venues.cwc.funTrail') }}</span></p>
                        <img src="/images/CWC Assets/8.png" alt="ATV" class="w-auto h-auto object-cover" loading="lazy" />
                    </div>
                    <div class="flex flex-row xl:flex-col items-center justify-center gap-5 lg:gap-2">
                        <p class="text-[#504320] text-md md:text-2xl font-bold text-center lg:whitespace-nowrap">{{ $t('venues.cwc.beginner') }}</p>
                        <div class="px-4 md:px-9 py-2 bg-[#eaa700] rounded-full">
                            <p class="text-[#085a51] text-md md:text-xl font-bold text-center lg:whitespace-nowrap">{{ $t('venues.cwc.features') }}</p>
                        </div>
                        <p class="text-[#504320] text-sm md:text-xl font-normal text-center whitespace-nowrap">{{ $t('venues.cwc.terrainLevel') }} <br>{{ $t('venues.cwc.terrainMuddy') }}</p>
                    </div>
                    <div class="flex flex-col gap-2 md:gap-6">
                        <div class="flex flex-row items-center justify-center gap-3 md:gap-10 border-b-2 border-[#eee2d6] md:pb-4">
                            <img src="/images/CWC Assets/9.png" alt="atv" class="md:w-24 md:h-24 w-18 h-18 object-contain" loading="lazy" />
                            <div class="flex flex-col">
                                <div class="text-white text-base md:text-xl px-10 md:px-16 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">{{ $t('venues.cwc.atv') }}</div>
                                <p class="text-[#213142] text-2xl font-bold text-center lg:whitespace-nowrap w-full">₱ 399.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                            <div class="flex flex-col">
                                <div class="text-white text-base md:text-xl px-5 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">{{ $t('venues.cwc.backride') }}</div>
                                <p class="text-[#213142] text-2xl font-bold text-center lg:whitespace-nowrap w-full">₱ 199.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                        </div>

                        <div class="flex flex-row items-center justify-center gap-3 md:gap-10 ">
                            <img src="/images/CWC Assets/10.png" alt="atv" class="md:w-24 md:h-24 w-18 h-18 object-contain" loading="lazy" />
                            <div class="flex flex-col">
                                <div class="text-white text-base md:text-xl px-10 md:px-16 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">{{ $t('venues.cwc.atv') }}</div>
                                <p class="text-[#213142] text-2xl font-bold text-center lg:whitespace-nowrap w-full">₱ 450.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                            <div class="flex flex-col">
                                <div class="text-white text-base md:text-xl px-5 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">{{ $t('venues.cwc.backride') }}</div>
                                <p class="text-[#213142] text-2xl font-bold text-center lg:whitespace-nowrap w-full">₱ 350.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="flex flex-col xl:flex-row items-center justify-center gap-6 md:gap-10 w-full mb-10">
                    <div class="flex flex-col">
                        <p class="text-slate-100 text-3xl text-center p-2 rounded-full uppercase mb-4" style="background: linear-gradient(to right, #0a407d 0%, #0b508d 30%, #0c609d 50%, #0b508d 70%, #0a407d 100%);"><span class="font-a4speed" style="font-weight: bold;">{{ $t('venues.cwc.snakeTrail') }}</span></p>
                        <img src="/images/CWC Assets/11.png" alt="snake-trail" class="w-auto h-auto object-cover" loading="lazy" />
                    </div>
                    <div class="flex flex-row xl:flex-col items-center justify-center gap-5 lg:gap-2">
                        <p class="text-[#504320] text-md md:text-2xl font-bold text-center lg:whitespace-nowrap">{{ $t('venues.cwc.beginner') }}</p>
                        <div class="px-4 md:px-9 py-2 bg-[#eaa700] rounded-full">
                            <p class="text-[#085a51] text-md md:text-xl font-bold text-center lg:whitespace-nowrap">{{ $t('venues.cwc.features') }}</p>
                        </div>
                        <p class="text-[#504320] text-sm md:text-xl font-normal text-center whitespace-nowrap">{{ $t('venues.cwc.terrainLevel') }} <br>{{ $t('venues.cwc.terrainMuddy') }}</p>
                    </div>
                    <div class="flex flex-col gap-2 md:gap-6">
                        <div class="flex flex-row items-center justify-center gap-3 md:gap-10 border-b-2 border-[#eee2d6] md:pb-4">
                            <img src="/images/CWC Assets/9.png" alt="atv" class="md:w-24 md:h-24 w-18 h-18 object-contain" loading="lazy" />
                            <div class="flex flex-col">
                                <div class="text-white text-base md:text-xl px-10 md:px-16 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">{{ $t('venues.cwc.atv') }}</div>
                                <p class="text-[#213142] text-2xl font-bold text-center lg:whitespace-nowrap w-full">₱ 699.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                            <!-- <div class="flex flex-col">
                                <div class="text-white text-base md:text-xl px-5 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">{{ $t('venues.cwc.backride') }}</div>
                                <p class="text-[#213142] text-2xl font-bold text-center lg:whitespace-nowrap w-full">₱ 199.<sup class="text-xs text-[#213142]">00</sup></p>
                                 <p class="text-[#213142] text-2xl font-bold text-center lg:whitespace-nowrap w-full">Not Allowed<sup class="text-xs text-[#213142]"></sup></p>
                            </div> -->
                        </div>

                        <div class="flex flex-row items-center justify-center gap-3 md:gap-10">
                            <img src="/images/CWC Assets/10.png" alt="atv" class="md:w-24 md:h-24 w-18 h-18 object-contain" loading="lazy" />
                            <div class="flex flex-col">
                                <div class="text-white text-base md:text-xl px-10 md:px-16 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">{{ $t('venues.cwc.atv') }}</div>
                                <p class="text-[#213142] text-2xl font-bold text-center lg:whitespace-nowrap w-full">₱ 900.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                            <div class="flex flex-col">
                                <div class="text-white text-base md:text-xl px-5 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">{{ $t('venues.cwc.backride') }}</div>
                                <p class="text-[#213142] text-2xl font-bold text-center lg:whitespace-nowrap w-full">₱ 700.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                        </div>
                    </div>
                </div>

                <!--ENDURO TRAIL -->
                <!-- <div class="flex flex-col xl:flex-row items-center justify-evenly gap-6 md:gap-10 w-full mb-10">
                    <div class="flex flex-col">
                        <p class="text-slate-100 text-3xl text-center p-2 rounded-full uppercase italic mb-4" style="background: linear-gradient(to right, #0a407d 0%, #0b508d 30%, #0c609d 50%, #0b508d 70%, #0a407d 100%);"><span class="font-a4speed" style="font-weight: bold;">{{ $t('venues.cwc.enduroTrail') }}</span></p>
                        <img src="/images/CWC Assets/12.png" alt="enduro-trail" class="w-auto h-auto object-cover" loading="lazy" />
                    </div>
                    <div class="flex flex-row xl:flex-col items-center justify-center gap-5 lg:gap-2">
                        <p class="text-[#504320] text-md md:text-2xl font-bold text-center lg:whitespace-nowrap">{{ $t('venues.cwc.beginner') }}</p>
                        <div class="px-4 md:px-9 py-2 bg-[#eaa700] rounded-full">
                            <p class="text-[#085a51] text-md md:text-xl font-bold text-center lg:whitespace-nowrap">{{ $t('venues.cwc.features') }}</p>
                        </div>
                        <p class="text-[#504320] text-sm md:text-xl font-normal text-center whitespace-nowrap">{{ $t('venues.cwc.terrainLevel') }} <br>{{ $t('venues.cwc.terrainMuddy') }}</p>
                    </div>
                    <div class="flex flex-col gap-2 md:gap-6">
                        <div class="flex flex-row items-center justify-center gap-3 md:gap-10 border-b-2 border-[#eee2d6] md:pb-4">
                            <img src="/images/CWC Assets/9.png" alt="atv" class="md:w-24 md:h-24 w-18 h-18 object-contain" loading="lazy" />
                            <div class="flex flex-col"> 
                                <div class="text-white text-xl px-8 md:px-16 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">{{ $t('venues.cwc.atv') }}</div>
                                <p class="text-[#213142] text-2xl font-bold text-center lg:whitespace-nowrap w-full">₱ 1,199.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                            <div class="flex flex-col">
                                <div class="text-white text-base md:text-xl px-5 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">{{ $t('venues.cwc.backride') }}</div>
                                <p class="text-[#213142] text-2xl font-bold text-center lg:whitespace-nowrap w-full">Not Allowed<sup class="text-xs text-[#213142]"></sup></p>
                            </div>
                        </div>

                        <div class="flex flex-row items-center justify-center gap-3 md:gap-10">
                            <img src="/images/CWC Assets/10.png" alt="atv" class="md:w-24 md:h-24 w-18 h-18 object-contain" loading="lazy" />
                            <div class="flex flex-col">
                                <div class="text-white text-base md:text-xl px-10 md:px-16 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">{{ $t('venues.cwc.atv') }}</div>
                                <p class="text-[#213142] text-2xl font-bold text-center lg:whitespace-nowrap w-full">₱ 399.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                            <div class="flex flex-col">
                                <div class="text-white text-base md:text-xl px-5 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">{{ $t('venues.cwc.backride') }}</div>
                                <p class="text-[#213142] text-2xl font-bold text-center lg:whitespace-nowrap w-full">₱ 350.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                        </div>
                    </div>
                </div> -->
            </div>
        </section>

        <!-- Zeach Bar -->
        <section class="bg-[#f5f6f8]">
            <!-- section background image -->
            <img src="/images/CWC Assets/bg-resto.png" alt="Zeach Bar illustration" class="w-full object-contain hidden lg:block" loading="lazy" />

            <!-- background for mobile -->
            <img src="/images/CWC Assets/bgg-line.png" alt="Zeach Bar illustration" class="w-full object-contain block lg:hidden" loading="lazy" />

            <div class="relative lg:absolute bottom-5 md:bottom-10 lg:bottom-50 lg:right-0 w-full lg:w-1/2 flex flex-col items-center gap-4 md:gap-6 md:px-0 -mt-8 md:-mt-12 lg:mt-0">
                <div class="bg-[#193d4c] px-3 pt-4 pb-10 md:px-2 md:pt-2 md:pb-16 w-full max-w-2xl md:max-w-3xl rounded-b-2xl lg:rounded-t-2xl">
                    <div class="grid grid-cols-4 gap-2 lg:gap-1">
                        <div v-for="image in zeachBarImages" :key="image" class="overflow-hidden bg-white/5 rounded-sm md:rounded-none">
                            <img :src="image" alt="Zeach Bar dish" class="w-full lg:aspect-square object-cover" loading="lazy" />
                        </div>
                    </div>
                </div>

                <a href="/cwc/zeach-bar" class="relative lg:absolute bottom-10 md:bottom-15 lg:-bottom-15 text-center items-center justify-center gap-2 rounded-2xl md:rounded-3xl bg-[#0a508c] px-6 md:px-12 lg:px-24 py-2 md:py-3 text-white font-a4speed uppercase tracking-wide font-black text-base md:text-xl lg:text-2xl w-full max-w-xs md:max-w-lg">
                    {{ $t('venues.cwc.restaurantMenu') }} <br> <span class="text-xs md:text-sm text-[#fecb90]">{{ $t('venues.cwc.seeFullMenu') }}</span>
                </a>

                <div class="relative lg:absolute bottom-10 lg:-bottom-35 text-center left-0 w-full px-4 md:px-0 mt-1 md:mt-6 lg:mt-0">
                    <p class="text-[#4b5f7a] text-sm md:text-base lg:text-lg max-w-2xl mx-auto font-normal">
                        <!-- Grab a bite, sip something cool, and soak in the good vibes at <br class="hidden md:block"> <span class="">Zeach Bar, CWC's ultimate hangout spot.</span> -->
                         {{ $t('venues.cwc.zeachBlurb') }}
                    </p>
                </div>
            </div>
        </section>
    </div>
    <!-- <CWCFooter /> -->
</template>

<style scoped>
.cwc-bg {
    background-image: url('/images/CWC Assets/bgx.jpg');
    background-size: cover;
    background-position: center;
}

.marquee-container {
    position: relative;
    width: 100%;
    overflow: hidden;
}

.marquee-track {
    display: flex;
    gap: 0;
    width: fit-content;
    animation: marquee 30s linear infinite;
}

.marquee-container:hover .marquee-track {
    animation-play-state: paused;
}

.marquee-slide {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
}

.marquee-slide img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    image-rendering: -webkit-optimize-contrast;
    image-rendering: crisp-edges;
}

@keyframes marquee {
    0% {
        transform: translateX(0);
    }
    100% {
        transform: translateX(-50%);
    }
}
</style>
