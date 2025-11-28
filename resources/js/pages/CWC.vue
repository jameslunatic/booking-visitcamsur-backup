<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import AppHeader from '@/components/AppHeader.vue';
import { onMounted, ref } from 'vue';
import axios from 'axios';
// import CWCFooter from '@/components/CWCFooter.vue';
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
    <Head title="CWC" />
    <div class="relative">
        <div class="relative h-[35vh] md:h-[100vh]">
            <img
                src="/images/CWC Assets/bgx.jpg"
                alt="CWC"
                class="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
            />
    <AppHeader :user="user" :isLoading="isLoadingUser" />
            <div class="relative h-full flex items-center justify-center">
                <img
                    src="/images/CWC Assets/CWC copy.png"
                    alt="CWC"
                    class="h-32 w-32 md:h-72 md:w-72 object-contain z-10 mt-28 md:mt-180"
                    loading="lazy"
                />
            </div>
        </div>
        <section class="bg-white">
            <div class="mx-auto py-8 md:py-24">
                <div class="relative py-12 md:py-16">
                    <div class="absolute right-0 top-[-8vh] bottom-0">
                        <img src="/images/CWC Assets/bg.png" alt="Cable Tower" class="h-[84vh] w-auto object-contain scale-x-[-1] " loading="lazy" />
                    </div>

                    <div class="relative z-10 max-w-4xl mx-auto">
                        <div class="flex items-center justify-center gap-3 md:gap-4 mb-6 md:mb-8">
                            <img src="/images/CWC Assets/WAKEBOARDING.png" alt="Wakeboarding" class="h-auto w-auto scale-x-[1]" loading="lazy" />
                        </div>

                        <p class="text-center text-base md:text-md text-[#445c76] leading-relaxe lg:whitespace-nowrap">
                            The world-class cable park is the largest in the country, sprawling over 6 hectares of land. With its state-of-the-art
                            <span class="block mt-2"></span>
                            facilities, the cable park has become a favorite among international wakeboarders and wakeskaters.
                        </p>
                    </div>
                </div>
            </div>

            <div class="w-full overflow-hidden">
                <div class="flex gap-0">
                    <div class="min-w-[16.666%] aspect-square">
                        <img src="/images/CWC Assets/1.jpg" alt="Wakeboarding" class="w-full h-full object-cover" loading="lazy" />
                    </div>
                    <div class="min-w-[16.666%] aspect-square">
                        <img src="/images/CWC Assets/2.jpg" alt="Wakeboarding" class="w-full h-full object-cover" loading="lazy" />
                    </div>
                    <div class="min-w-[16.666%] aspect-square">
                        <img src="/images/CWC Assets/3.png" alt="Wakeboarding" class="w-full h-full object-cover" loading="lazy" />
                    </div>
                    <div class="min-w-[16.666%] aspect-square">
                        <img src="/images/CWC Assets/4.png" alt="Wakeboarding" class="w-full h-full object-cover" loading="lazy" />
                    </div>
                    <div class="min-w-[16.666%] aspect-square z-10">
                        <img src="/images/CWC Assets/5.png" alt="Wakeboarding" class="w-full h-full object-cover" loading="lazy" />
                    </div>
                    <div class="min-w-[16.666%] aspect-square z-10">
                        <img src="/images/CWC Assets/6.png" alt="Wakeboarding" class="w-full h-full object-cover" loading="lazy" />
                    </div>
                </div>
            </div>
        </section>

        <section class="bg-white">
            <div class="mx-auto py-8 md:py-36">
                <div class="relative py-12 md:py-16">
                    <div class="absolute left-0 top-[-8vh] bottom-0">
                        <div class="relative h-[84vh] w-auto">
                            <img src="/images/CWC Assets/bg.png" alt="Cable Tower 2" class="h-[84vh] w-auto object-contain" loading="lazy" />
                            <div class="absolute top-0 right-0 h-full w-1/4 bg-gradient-to-l from-white to-transparent"></div>
                        </div>
                    </div>

                    <div class="relative z-10 mx-auto">
                        <div class="flex items-center justify-center gap-3 md:gap-4 mb-6 md:mb-8">
                            <img src="/images/CWC Assets/THIS IS WHERE THE ACTION IS.png" alt="Wakeboarding" class="h-auto w-auto scale-x-[1]" loading="lazy" />
                        </div>

                        <p class="text-center text-base md:text-md text-[#445c76] leading-relaxe lg:whitespace-nowrap">
                            The park offers an action-filled vacation for thrill-seekers of all skill levels, with a variety of obstacles, jumps, and rails to
                            <span class="block mt-2"></span>
                            conquer. Despite its world-class reputation, the cable park offers friendly prices, making it an affordable destination for
                            <span class="block mt-2"></span>
                            wakeboarding and wakeskating enthusiasts. Whether you're a beginner or a pro, the cable park is the ultimate destination
                            <span class="block mt-2"></span>
                            for an unforgettable wakeboarding and wakeskating   experience.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <section class="bg-[#0a5693] relative z-30" style="background: linear-gradient(to right, #0a5693 0%, #1a6ba3 30%, #2a7eb3 50%, #1a6ba3 70%, #0a5693 100%);">
            <div class="py-4 md:py-8 lg:py-9 flex flex-col md:flex-row justify-center items-center gap-2 md:gap-4 relative z-10 px-4">
                <img src="/images/CWC Assets/membercard.png" alt="Member Card" class="h-auto w-16 md:w-auto object-contain" loading="lazy" />
                <h1 class="text-white text-2xl md:text-4xl lg:text-5xl text-center"><span class="font-a4speed" style="font-weight: bold;">WAKEBOARDING</span> <br><span class="font-a4speed" style="font-weight: bold;">MEMBERSHIP</span></h1>
            </div>
        </section>

        <section class="w-full min-h-screen bg-white" style="background-image: url('/images/CWC Assets/bgggg.png'); background-size: 100% 100%; background-position: center; background-repeat: no-repeat;">
            <div class="container mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 lg:gap-6 px-4 pt-12 md:pt-20 lg:pt-24 pb-6">
                <div>
                    <div class="text-white text-sm md:text-lg lg:text-xl px-1 py-1.5 md:py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">1 WEEK</div>
                    <p class="text-slate-900 text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap mt-1">₱ 1,000.<sup class="text-xs text-slate-900">00</sup></p>
                </div>
                <div>
                    <div class="text-white text-sm md:text-lg lg:text-xl px-1 py-1.5 md:py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">2 WEEKs</div>
                    <p class="text-slate-900 text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap mt-1">₱ 8,000.<sup class="text-xs text-slate-900">00</sup></p>
                </div>
                <div>
                    <div class="text-white text-sm md:text-lg lg:text-xl px-1 py-1.5 md:py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">1 month</div>
                    <p class="text-slate-900 text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap mt-1">₱ 15,000.<sup class="text-xs text-slate-900">00</sup></p>
                </div>
                <div>
                    <div class="text-white text-sm md:text-lg lg:text-xl px-1 py-1.5 md:py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">3 months</div>
                    <p class="text-slate-900 text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap mt-1">₱ 30,000.<sup class="text-xs text-slate-900">00</sup></p>
                </div>
                <div>
                    <div class="text-white text-sm md:text-lg lg:text-xl px-1 py-1.5 md:py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">6 months</div>
                    <p class="text-slate-900 text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap mt-1">₱ 40,000.<sup class="text-xs text-slate-900">00</sup></p>
                </div>
                <div>
                    <div class="text-white text-sm md:text-lg lg:text-xl px-1 py-1.5 md:py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">1 year</div>
                    <p class="text-slate-900 text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap mt-1">₱ 50,000.<sup class="text-xs text-slate-900">00</sup></p>
                </div>
            </div>

            <div class="container max-w-9xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 lg:gap-10 px-4 py-6 md:py-8 lg:py-12">
                <div class="flex flex-row items-center justify-center gap-2 md:gap-4">
                    <img src="/images/CWC Assets/( _ ).png" alt="info" class="w-6 h-6 md:w-auto md:h-auto object-cover flex-shrink-0" loading="lazy" />
                    <p class="text-slate-900 text-sm md:text-base lg:text-lg font-normal text-center lg:whitespace-nowrap">Not inclusive of rental gear and equipment</p>
                </div>
                <div class="flex flex-row items-center justify-center gap-2 md:gap-4">
                    <img src="/images/CWC Assets/( _ ).png" alt="info" class="w-6 h-6 md:w-auto md:h-auto object-cover flex-shrink-0" loading="lazy" />
                    <p class="text-slate-900 text-sm md:text-base lg:text-lg font-normal text-center lg:whitespace-nowrap">Not transferable and non-refundable</p>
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
                            <div class="text-white text-sm md:text-lg lg:text-xl px-1 py-1.5 md:py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">3 months</div>
                            <p class="text-slate-900 text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap mt-1">₱ 250.<sup class="text-xs text-slate-900">00</sup></p>
                        </div>
                        <div>
                            <div class="text-white text-sm md:text-lg lg:text-xl px-1 py-1.5 md:py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">6 months</div>
                            <p class="text-slate-900 text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap mt-1">₱ 400.<sup class="text-xs text-slate-900">00</sup></p>
                        </div>
                        <div>
                            <div class="text-white text-sm md:text-lg lg:text-xl px-1 py-1.5 md:py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">1 year</div>
                            <p class="text-slate-900 text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap mt-1">₱ 700.<sup class="text-xs text-slate-900">00</sup></p>
                        </div>
                        <div></div>
                        <div>
                            <div class="text-white text-sm md:text-lg lg:text-xl px-1 py-1.5 md:py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">Whole day</div>
                            <div class="flex flex-col items-center justify-center mt-1">
                                <p class="text-slate-900 text-sm md:text-lg lg:text-xl text-center lg:whitespace-nowrap">( 8:00 AM - 6:00 PM )</p>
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
                            <img src="/images/CWC Assets/vest.png" alt="vest" class="w-12 h-12 md:w-16 md:h-16 lg:w-auto lg:h-auto object-contain" loading="lazy" />
                            <p class="text-[#213142] text-2xl md:text-3xl lg:text-5xl font-a4speed uppercase text-center font-black">
                                <span class="">equipment</span>
                                <span class="block -mt-1">rental</span>
                            </p>
                        </div>
                        <p class="text-[#213142] text-base md:text-lg lg:text-xl font-normal text-center lg:whitespace-nowrap px-2">Lifevest and helmet with 500 deposit + ID</p>
                    </div>
                    <div class="grid grid-cols-3 gap-x-2 md:gap-x-3 lg:gap-x-4 gap-y-4 md:gap-y-6 lg:gap-y-8">
                        <div>
                            <div class="text-white text-sm md:text-lg lg:text-xl px-1 py-1.5 md:py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">3 months</div>
                            <p class="text-slate-900 text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap mt-1">₱ 250.<sup class="text-xs text-slate-900">00</sup></p>
                        </div>
                        <div>
                            <div class="text-white text-sm md:text-lg lg:text-xl px-1 py-1.5 md:py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">6 months</div>
                            <p class="text-slate-900 text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap mt-1">₱ 400.<sup class="text-xs text-slate-900">00</sup></p>
                        </div>
                        <div>
                            <div class="text-white text-sm md:text-lg lg:text-xl px-1 py-1.5 md:py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">1 year</div>
                            <p class="text-slate-900 text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap mt-1">₱ 700.<sup class="text-xs text-slate-900">00</sup></p>
                        </div>
                        <div></div>
                        <div>
                            <div class="text-white text-sm md:text-lg lg:text-xl px-1 py-1.5 md:py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">Whole day</div>
                            <div class="flex flex-col items-center justify-center mt-1">
                                <p class="text-slate-900 text-sm md:text-lg lg:text-xl text-center lg:whitespace-nowrap">( 8:00 AM - 6:00 PM )</p>
                                <p class="text-slate-900 text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap">₱ 1,250.<sup class="text-xs text-slate-900">00</sup></p>
                            </div>
                        </div>
                        <div></div>
                    </div>
                </div>
                <!-- Right Column -->
                <div class="flex flex-col items-center justify-center order-first lg:order-last">
                    <img src="/images/CWC Assets/3.png" alt="equipment-rental" class="w-full max-w-xs md:max-w-md lg:w-auto lg:h-auto object-contain" loading="lazy" />
                </div>
            </div>

            <div class="container max-w-9xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-10 px-4 py-6 md:py-8 lg:py-12">
                <!-- Left Column -->
                <div class="bg-[#fef0c5] p-6 md:p-8 lg:p-10 rounded-2xl">
                    <p class="text-[#12538a] text-xl md:text-2xl font-bold text-center lg:whitespace-nowrap py-3 md:py-4 lg:py-5">MASSAGE</p>
                    <img src="/images/CWC Assets/5.png" alt="massage" class="w-full h-auto object-contain mx-auto" loading="lazy" />

                    <div class="grid grid-cols-2 gap-3 md:gap-4 mt-4 md:mt-5">
                        <div>
                            <p class="text-slate-100 text-base md:text-lg lg:text-xl font-semibold text-center p-1.5 md:p-2 rounded-full uppercase" style="background: linear-gradient(to right, #0a407d 0%, #0b508d 30%, #0c609d 50%, #0b508d 70%, #0a407d 100%);">Lakeside</p>
                            <p class="text-[#213142] text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap mt-1">₱ 250.<sup class="text-xs text-[#213142]">00</sup></p>
                        </div>
                        <div>
                            <p class="text-slate-100 text-base md:text-lg lg:text-xl font-semibold text-center p-1.5 md:p-2 rounded-full uppercase" style="background: linear-gradient(to right, #0a407d 0%, #0b508d 30%, #0c609d 50%, #0b508d 70%, #0a407d 100%);">Room Service</p>
                            <p class="text-[#213142] text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap mt-1">₱ 550.<sup class="text-xs text-[#213142]">00</sup></p>
                        </div>
                    </div>
                </div>
                <!-- Right Column -->
                <div class="bg-[#fef0c5] pt-6 md:pt-8 lg:pt-9 px-6 md:px-8 lg:px-10 pb-6 md:pb-8 lg:pb-10 rounded-2xl">
                    <div class="flex flex-col items-center justify-center mb-4">
                        <p class="text-[#12538a] text-xl md:text-2xl font-bold text-center lg:whitespace-nowrap uppercase">Swimming POOL</p>
                        <p class="text-[#213142] text-base md:text-lg lg:text-xl font-normal text-center lg:whitespace-nowrap">Day Rate ( 8:00 AM - 6:00 PM )</p>
                    </div>
                    <img src="/images/CWC Assets/6.png" alt="massage" class="w-full h-auto object-contain mx-auto" loading="lazy" />
                    <div class="grid grid-cols-2 gap-3 md:gap-4 mt-4 md:mt-5">
                        <div>
                            <p class="text-slate-100 text-base md:text-lg lg:text-xl font-semibold text-center p-1.5 md:p-2 rounded-full uppercase" style="background: linear-gradient(to right, #0a407d 0%, #0b508d 30%, #0c609d 50%, #0b508d 70%, #0a407d 100%);">Adult</p>
                            <p class="text-[#213142] text-sm md:text-base lg:text-xl font-normal text-center lg:whitespace-nowrap py-1">( 11 Years Old and Above )</p>
                            <p class="text-[#213142] text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap">₱ 150.<sup class="text-xs text-[#213142]">00</sup></p>
                        </div>
                        <div>
                            <p class="text-slate-100 text-base md:text-lg lg:text-xl font-semibold text-center p-1.5 md:p-2 rounded-full uppercase" style="background: linear-gradient(to right, #0a407d 0%, #0b508d 30%, #0c609d 50%, #0b508d 70%, #0a407d 100%);">Children</p>
                            <p class="text-[#213142] text-sm md:text-base lg:text-xl font-normal text-center lg:whitespace-nowrap py-1">( 10 Years Old and Below )</p>
                            <p class="text-[#213142] text-lg md:text-xl lg:text-2xl font-bold text-center lg:whitespace-nowrap">₱ 130.<sup class="text-xs text-[#213142]">00</sup></p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="bg-[#0a5693] relative z-30" style="background: linear-gradient(to right, #0a5693 0%, #1a6ba3 30%, #2a7eb3 50%, #1a6ba3 70%, #0a5693 100%);">
            <div class="py-8 md:py-9 flex justify-center items-center gap-4 relative z-10">
                <img src="/images/CWC Assets/7.png" alt="Member Card" class="h-auto w-auto object-contain" loading="lazy" />
                <div class="text-white text-2xl md:text-5xl text-center tracking-wider"><span class="font-a4speed">ATV ADVENTURE TRAIL</span></div>
            </div>
        </section>

        <section class="w-full min-h-screen bg-white" style="background-image: url('/images/CWC Assets/bgggg.png'); background-size: 100% 100%; background-position: center; background-repeat: no-repeat;">
            <p class="text-[#4b5f7a] text-lg md:text-2xl font-normal text-center lg:whitespace-nowrap py-10">Experience the wild side of CamSur at ATV Adventure Trail, where adventure awaits around every turn.</p>

            <div class="container mx-auto px-4 py-2 md:py-12">
                <div class="flex flex-col md:flex-row items-center justify-center gap-10 w-full mb-10">
                    <div class="flex flex-col">
                        <p class="text-slate-100 text-3xl text-center p-2 rounded-full uppercase italic mb-4" style="background: linear-gradient(to right, #0a407d 0%, #0b508d 30%, #0c609d 50%, #0b508d 70%, #0a407d 100%);"><span class="font-a4speed">Fun Trail</span></p>
                        <img src="/images/CWC Assets/8.png" alt="ATV" class="w-auto h-auto object-cover" loading="lazy" />
                    </div>
                    <div class="flex flex-row md:flex-col items-center justify-center gap-5 md:gap-2">
                        <p class="text-[#504320] text-md md:text-2xl font-bold text-center lg:whitespace-nowrap">BEGINNER</p>
                        <div class="px-9 py-2 bg-[#eaa700] rounded-full">
                            <p class="text-[#085a51] text-md md:text-xl font-bold text-center lg:whitespace-nowrap">FEATURES</p>
                        </div>
                        <p class="text-[#504320] text-sm md:text-xl font-normal text-center lg:whitespace-nowrap">Level Terrain, <br>Slightly Muddy</p>
                    </div>
                    <div class="flex flex-col gap-2 md:gap-6">
                        <div class="flex flex-row items-center justify-center gap-6 md:gap-10 border-b-2 border-[#eee2d6] md:pb-4">
                            <img src="/images/CWC Assets/9.png" alt="atv" class="w-24 h-24 object-contain" loading="lazy" />
                            <div class="flex flex-col">
                                <div class="text-white text-xl px-8 md:px-16 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">ATV</div>
                                <p class="text-[#213142] text-2xl font-bold text-center lg:whitespace-nowrap w-full">₱ 130.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                            <div class="flex flex-col">
                                <div class="text-white text-xl px-9 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">+Backride</div>
                                <p class="text-[#213142] text-2xl font-bold text-center lg:whitespace-nowrap w-full">₱ 199.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                        </div>

                        <div class="flex flex-row items-center justify-center gap-6 md:gap-10 ">
                            <img src="/images/CWC Assets/10.png" alt="atv" class="w-24 h-24 object-contain" loading="lazy" />
                            <div class="flex flex-col">
                                <div class="text-white text-xl px-8 md:px-16 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">ATV</div>
                                <p class="text-[#213142] text-2xl font-bold text-center lg:whitespace-nowrap w-full">₱ 399.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                            <div class="flex flex-col">
                                <div class="text-white text-xl px-9 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">+Backride</div>
                                <p class="text-[#213142] text-2xl font-bold text-center lg:whitespace-nowrap w-full">₱ 350.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 w-full mb-10">
                    <div class="flex flex-col">
                        <p class="text-slate-100 text-3xl text-center p-2 rounded-full uppercase mb-4" style="background: linear-gradient(to right, #0a407d 0%, #0b508d 30%, #0c609d 50%, #0b508d 70%, #0a407d 100%);"><span class="font-a4speed" style="font-weight: bold;">snake Trail</span></p>
                        <img src="/images/CWC Assets/11.png" alt="snake-trail" class="w-auto h-auto object-cover" loading="lazy" />
                    </div>
                    <div class="flex flex-row md:flex-col items-center justify-center gap-5 md:gap-2">
                        <p class="text-[#504320] text-md md:text-2xl font-bold text-center lg:whitespace-nowrap">BEGINNER</p>
                        <div class="px-9 py-2 bg-[#eaa700] rounded-full">
                            <p class="text-[#085a51] text-md md:text-xl font-bold text-center lg:whitespace-nowrap">FEATURES</p>
                        </div>
                        <p class="text-[#504320] text-sm md:text-xl font-normal text-center lg:whitespace-nowrap">Level Terrain, <br>Slightly Muddy</p>
                    </div>
                    <div class="flex flex-col gap-2 md:gap-6">
                        <div class="flex flex-row items-center justify-center gap-6 md:gap-10 border-b-2 border-[#eee2d6] md:pb-4">
                            <img src="/images/CWC Assets/9.png" alt="atv" class="w-24 h-24 object-contain" loading="lazy" />
                            <div class="flex flex-col">
                                <div class="text-white text-xl px-8 md:px-16 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">ATV</div>
                                <p class="text-[#213142] text-2xl font-bold text-center lg:whitespace-nowrap w-full">₱ 399.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                            <div class="flex flex-col">
                                <div class="text-white text-xl px-9 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">+Backride</div>
                                <p class="text-[#213142] text-2xl font-bold text-center lg:whitespace-nowrap w-full">₱ 199.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                        </div>

                        <div class="flex flex-row items-center justify-center gap-6 md:gap-10">
                            <img src="/images/CWC Assets/10.png" alt="atv" class="w-24 h-24 object-contain" loading="lazy" />
                            <div class="flex flex-col">
                                <div class="text-white text-xl px-8 md:px-16 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">ATV</div>
                                <p class="text-[#213142] text-2xl font-bold text-center lg:whitespace-nowrap w-full">₱ 399.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                            <div class="flex flex-col">
                                <div class="text-white text-xl px-9 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">+Backride</div>
                                <p class="text-[#213142] text-2xl font-bold text-center lg:whitespace-nowrap w-full">₱ 350.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 w-full mb-10">
                    <div class="flex flex-col">
                        <p class="text-slate-100 text-3xl text-center p-2 rounded-full uppercase italic mb-4" style="background: linear-gradient(to right, #0a407d 0%, #0b508d 30%, #0c609d 50%, #0b508d 70%, #0a407d 100%);"><span class="font-a4speed" style="font-weight: bold;">enduro Trail</span></p>
                        <img src="/images/CWC Assets/12.png" alt="enduro-trail" class="w-auto h-auto object-cover" loading="lazy" />
                    </div>
                    <div class="flex flex-row md:flex-col items-center justify-center gap-5 md:gap-2">
                        <p class="text-[#504320] text-md md:text-2xl font-bold text-center lg:whitespace-nowrap">BEGINNER</p>
                        <div class="px-9 py-2 bg-[#eaa700] rounded-full">
                            <p class="text-[#085a51] text-md md:text-xl font-bold text-center lg:whitespace-nowrap">FEATURES</p>
                        </div>
                        <p class="text-[#504320] text-sm md:text-xl font-normal text-center lg:whitespace-nowrap">Level Terrain, <br>Slightly Muddy</p>
                    </div>
                    <div class="flex flex-col gap-2 md:gap-6">
                        <div class="flex flex-row items-center justify-center gap-6 md:gap-10 border-b-2 border-[#eee2d6] md:pb-4">
                            <img src="/images/CWC Assets/9.png" alt="atv" class="w-24 h-24 object-contain" loading="lazy" />
                            <div class="flex flex-col">
                                <div class="text-white text-xl px-8 md:px-16 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">ATV</div>
                                <p class="text-[#213142] text-2xl font-bold text-center lg:whitespace-nowrap w-full">₱ 399.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                            <div class="flex flex-col">
                                <div class="text-white text-xl px-9 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">+Backride</div>
                                <p class="text-[#213142] text-2xl font-bold text-center lg:whitespace-nowrap w-full">₱ 199.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                        </div>

                        <div class="flex flex-row items-center justify-center gap-6 md:gap-10">
                            <img src="/images/CWC Assets/10.png" alt="atv" class="w-24 h-24 object-contain" loading="lazy" />
                            <div class="flex flex-col">
                                <div class="text-white text-xl px-8 md:px-16 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">ATV</div>
                                <p class="text-[#213142] text-2xl font-bold text-center lg:whitespace-nowrap w-full">₱ 399.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                            <div class="flex flex-col">
                                <div class="text-white text-xl px-9 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">+Backride</div>
                                <p class="text-[#213142] text-2xl font-bold text-center lg:whitespace-nowrap w-full">₱ 350.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="relative overflow-hidden bg-[#f5f6f8]">
            <div class="absolute inset-0 pointer-events-none">
                <div class="absolute -left-[70%] -top-[-2%] w-[200%] h-[120%] bg-[#b2db61] rounded-[45%] rotate-[-3deg]"></div>
                <div class="absolute -right-[10%] top-[5%] w-[69%] h-[70%] bg-[#66ba64] rounded-[50%] rotate-[-10deg]"></div>
                <!-- <div class="absolute inset-x-0 -left-[20%] bottom-[-24%] w-[150%] h-[120%] bg-[#fecb90] rounded-[50%]"></div> -->
            </div>

            <div class="relative z-10 flex flex-col lg:flex-row items-center lg:items-end gap-10 lg:gap-16">
                <div class="w-full flex justify-center relative">
                    <img src="/images/CWC Assets/bgz2.png" alt="Zeach Bar illustration" class="w-[160%] object-contain" loading="lazy" />
                    <img src="/images/CWC Assets/Zeach Bar.png" alt="Zeach Bar logo" class="absolute translate-x-[-55%] -translate-y-[-100%] w-[20%] object-contain z-20" loading="lazy" />
                </div>

                <div class="absolute bottom-50 right-0 w-full lg:w-1/2 flex flex-col items-center gap-6">
                    <div class="bg-[#193d4c] rounded-[40px] px-4 md:px-6 md:pt-6 md:pb-16 w-full max-w-2xl">
                        <div class="grid grid-cols-3 sm:grid-cols-4 gap-3 md:gap-1">
                            <div v-for="image in zeachBarImages" :key="image" class="overflow-hidden bg-white/5">
                                <img :src="image" alt="Zeach Bar dish" class="w-full aspect-square object-cover" loading="lazy" />
                            </div>
                        </div>
                    </div>

                    <a href="#" class="absolute -bottom-15 text-center items-center justify-center gap-2 rounded-3xl bg-[#0a508c] px-24 py-3 text-white font-a4speed uppercase tracking-wide font-black text-2xl">
                        Zeach Bar Menu <br> <span class="text-sm text-[#fecb90]">See Full Menu ></span>
                    </a>

                    <div class="absolute -bottom-35 text-center left-0 w-full">
                        <p class="text-[#4b5f7a] text-base md:text-lg max-w-2xl mx-auto font-normal">
                            Grab a bite, sip something cool, and soak in the good vibes at <br> <span class="">Zeach Bar, CWC’s ultimate hangout spot.</span>
                        </p>
                    </div>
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
</style>
