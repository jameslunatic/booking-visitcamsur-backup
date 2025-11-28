<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import AppHeader from '@/components/AppHeader.vue';
import { onMounted, ref } from 'vue';
import axios from 'axios';
import AppFooter from '@/components/AppFooter.vue';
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
    '/images/CWC Assets/.png.png',
    '/images/CWC Assets/.png-1.png',
    '/images/CWC Assets/.png-2.png',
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
        <div class="relative h-[50vh] md:h-[100vh]">
            <img
                src="/images/CWC Assets/bgx.jpg"
                alt="CWC"
                class="absolute inset-0 w-full h-full object-cover"
            />
    <AppHeader :user="user" :isLoading="isLoadingUser" />
            <div class="relative h-full flex items-center justify-center">
                <img
                    src="/images/CWC Assets/CWC copy.png"
                    alt="CWC"
                    class="h-48 w-48 md:h-72 md:w-72 object-contain z-10 mt-16 md:mt-180"
                />
            </div>
        </div>
        <section class="bg-white">
            <div class="mx-auto py-8 md:py-24">
                <div class="relative py-12 md:py-16">
                    <div class="absolute right-0 top-[-8vh] bottom-0">
                        <img src="/images/CWC Assets/bg.png" alt="Cable Tower" class="h-[84vh] w-auto object-contain scale-x-[-1] " />
                    </div>

                    <div class="relative z-10 max-w-4xl mx-auto">
                        <div class="flex items-center justify-center gap-3 md:gap-4 mb-6 md:mb-8">
                            <img src="/images/CWC Assets/WAKEBOARDING.png" alt="Wakeboarding" class="h-auto w-auto scale-x-[1]" />
                        </div>

                        <p class="text-center text-base md:text-md text-[#445c76] font-[var(--font-a4speed)] leading-relaxe lg:whitespace-nowrap">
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
                        <img src="/images/CWC Assets/1.jpg" alt="Wakeboarding" class="w-full h-full object-cover" />
                    </div>
                    <div class="min-w-[16.666%] aspect-square">
                        <img src="/images/CWC Assets/2.jpg" alt="Wakeboarding" class="w-full h-full object-cover" />
                    </div>
                    <div class="min-w-[16.666%] aspect-square">
                        <img src="/images/CWC Assets/3.png" alt="Wakeboarding" class="w-full h-full object-cover" />
                    </div>
                    <div class="min-w-[16.666%] aspect-square">
                        <img src="/images/CWC Assets/4.png" alt="Wakeboarding" class="w-full h-full object-cover" />
                    </div>
                    <div class="min-w-[16.666%] aspect-square z-10">
                        <img src="/images/CWC Assets/5.png" alt="Wakeboarding" class="w-full h-full object-cover" />
                    </div>
                    <div class="min-w-[16.666%] aspect-square z-10">
                        <img src="/images/CWC Assets/6.png" alt="Wakeboarding" class="w-full h-full object-cover" />
                    </div>
                </div>
            </div>
        </section>

        <section class="bg-white">
            <div class="mx-auto py-8 md:py-36">
                <div class="relative py-12 md:py-16">
                    <div class="absolute left-0 top-[-8vh] bottom-0">
                        <div class="relative h-[84vh] w-auto">
                            <img src="/images/CWC Assets/bg.png" alt="Cable Tower 2" class="h-[84vh] w-auto object-contain" />
                            <div class="absolute top-0 right-0 h-full w-1/4 bg-gradient-to-l from-white to-transparent"></div>
                        </div>
                    </div>

                    <div class="relative z-10 mx-auto">
                        <div class="flex items-center justify-center gap-3 md:gap-4 mb-6 md:mb-8">
                            <img src="/images/CWC Assets/THIS IS WHERE THE ACTION IS.png" alt="Wakeboarding" class="h-auto w-auto scale-x-[1]" />
                        </div>

                        <p class="text-center text-base md:text-md text-[#445c76] font-[var(--font-a4speed)] leading-relaxe lg:whitespace-nowrap">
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
            <div class="py-8 md:py-9 flex justify-center items-center gap-4 relative z-10">
                <img src="/images/CWC Assets/membercard.png" alt="Member Card" class="h-auto w-auto object-contain" />
                <h1 class="text-white text-5xl text-center italic tracking-wider"><span class="font-[var(--font-a4speed)]" style="font-weight: bold;">WAKEBOARDING</span> <br><span class="font-[var(--font-a4speed)]" style="font-weight: bold;">MEMBERSHIP</span></h1>
            </div>
        </section>

        <section class="w-full min-h-screen bg-white" style="background-image: url('/images/CWC Assets/bgggg.png'); background-size: 100% 100%; background-position: center; background-repeat: no-repeat;">
            <div class="container mx-auto grid grid-cols-6 gap-6 px-4 pt-24 pb-6">
                <div>
                    <div class="text-white text-xl px-1 py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">1 WEEK</div>
                    <p class="text-slate-900 text-2xl font-bold text-center whitespace-nowrap">₱ 1,000.<sup class="text-xs text-slate-900">00</sup></p>
                </div>
                <div>
                    <div class="text-white text-xl px-1 py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">2 WEEKs</div>
                    <p class="text-slate-900 text-2xl font-bold text-center whitespace-nowrap">₱ 8,000.<sup class="text-xs text-slate-900">00</sup></p>
                </div>
                <div>
                    <div class="text-white text-xl px-1 py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">1 month</div>
                    <p class="text-slate-900 text-2xl font-bold text-center whitespace-nowrap">₱ 15,000.<sup class="text-xs text-slate-900">00</sup></p>
                </div>
                <div>
                    <div class="text-white text-xl px-1 py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">3 months</div>
                    <p class="text-slate-900 text-2xl font-bold text-center whitespace-nowrap">₱ 30,000.<sup class="text-xs text-slate-900">00</sup></p>
                </div>
                <div>
                    <div class="text-white text-xl px-1 py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">6 months</div>
                    <p class="text-slate-900 text-2xl font-bold text-center whitespace-nowrap">₱ 40,000.<sup class="text-xs text-slate-900">00</sup></p>
                </div>
                <div>
                    <div class="text-white text-xl px-1 py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">1 year</div>
                    <p class="text-slate-900 text-2xl font-bold text-center whitespace-nowrap">₱ 50,000.<sup class="text-xs text-slate-900">00</sup></p>
                </div>
            </div>

            <div class="container max-w-9xl mx-auto grid grid-cols-2 gap-10 px-4 py-12">
                <div class="flex flex-row items-center justify-center gap-4">
                    <img src="/images/CWC Assets/( _ ).png" alt="info" class="w-auto h-auto object-cover" />
                    <p class="text-slate-900 text-lg font-normal text-center whitespace-nowrap">Not inclusive of rental gear and equipment</p>
                </div>
                <div class="flex flex-row items-center justify-center gap-4">
                    <img src="/images/CWC Assets/( _ ).png" alt="info" class="w-auto h-auto object-cover" />
                    <p class="text-slate-900 text-lg font-normal text-center whitespace-nowrap">Not transferable and non-refundable</p>
                </div>
            </div>

            <div class="container max-w-9xl mx-auto grid grid-cols-2 gap-10 px-4 py-12 mb-5">
                <!-- Left Column -->
                <div class="space-y-10">
                    <div class="flex flex-col items-center justify-center">
                        <img src="/images/CWC Assets/Wakeboarding Cable Rates.png" alt="info" class="w-auto h-auto object-contain" />
                    </div>
                    <div class="grid grid-cols-3 gap-x-4 gap-y-8">
                        <div>
                            <div class="text-white text-xl px-1 py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">3 months</div>
                            <p class="text-slate-900 text-2xl font-bold text-center whitespace-nowrap">₱ 250.<sup class="text-xs text-slate-900">00</sup></p>
                        </div>
                        <div>
                            <div class="text-white text-xl px-1 py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">6 months</div>
                            <p class="text-slate-900 text-2xl font-bold text-center whitespace-nowrap">₱ 400.<sup class="text-xs text-slate-900">00</sup></p>
                        </div>
                        <div>
                            <div class="text-white text-xl px-1 py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">1 year</div>
                            <p class="text-slate-900 text-2xl font-bold text-center whitespace-nowrap">₱ 700.<sup class="text-xs text-slate-900">00</sup></p>
                        </div>
                        <div></div>
                        <div>
                            <div class="text-white text-xl px-1 py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">Whole day</div>
                            <div class="flex flex-col items-center justify-center">
                                <p class="text-slate-900 text-xl text-center whitespace-nowrap">( 8:00 AM - 6:00 PM )</p>
                                <p class="text-slate-900 text-2xl font-bold text-center whitespace-nowrap">₱ 1,250.<sup class="text-xs text-slate-900">00</sup></p>
                            </div>
                        </div>
                        <div></div>
                    </div>
                </div>
                <!-- Right Column -->
                <div class="flex flex-col items-center justify-center">
                    <img src="/images/CWC Assets/4.png" alt="wakeboard-girl" class="w-auto h-auto object-contain" />
                </div>
            </div>

            <div class="container max-w-9xl mx-auto grid grid-cols-2 gap-10 px-4 py-12 mb-5">
                <!-- Left Column -->
                <div class="space-y-10">
                    <div class="flex flex-col items-center justify-center gap-4">
                        <div class="flex flex-row items-center justify-center gap-4">
                            <img src="/images/CWC Assets/vest.png" alt="vest" class="w-auto h-auto object-contain" />
                            <p class="text-[#213142] text-5xl font-[var(--font-a4speed)] uppercase text-center italic font-black">
                                <span class="tracking-widest">equipment</span>
                                <span class="block mt-2 tracking-widest">rental</span>
                            </p>
                        </div>
                        <p class="text-[#213142] text-xl font-normal text-center whitespace-nowrap">Lifevest and helmet with 500 deposit + ID</p>
                    </div>
                    <div class="grid grid-cols-3 gap-x-4 gap-y-8">
                        <div>
                            <div class="text-white text-xl px-1 py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">3 months</div>
                            <p class="text-slate-900 text-2xl font-bold text-center whitespace-nowrap">₱ 250.<sup class="text-xs text-slate-900">00</sup></p>
                        </div>
                        <div>
                            <div class="text-white text-xl px-1 py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">6 months</div>
                            <p class="text-slate-900 text-2xl font-bold text-center whitespace-nowrap">₱ 400.<sup class="text-xs text-slate-900">00</sup></p>
                        </div>
                        <div>
                            <div class="text-white text-xl px-1 py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">1 year</div>
                            <p class="text-slate-900 text-2xl font-bold text-center whitespace-nowrap">₱ 700.<sup class="text-xs text-slate-900">00</sup></p>
                        </div>
                        <div></div>
                        <div>
                            <div class="text-white text-xl px-1 py-2 font-semibold uppercase rounded-full text-center" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">Whole day</div>
                            <div class="flex flex-col items-center justify-center">
                                <p class="text-slate-900 text-xl text-center whitespace-nowrap">( 8:00 AM - 6:00 PM )</p>
                                <p class="text-slate-900 text-2xl font-bold text-center whitespace-nowrap">₱ 1,250.<sup class="text-xs text-slate-900">00</sup></p>
                            </div>
                        </div>
                        <div></div>
                    </div>
                </div>
                <!-- Right Column -->
                <div class="flex flex-col items-center justify-center">
                    <img src="/images/CWC Assets/3.png" alt="equipment-rental" class="w-auto h-auto object-contain" />
                </div>
            </div>

            <div class="container max-w-9xl mx-auto grid grid-cols-2 gap-10 px-4 py-12">
                <!-- Left Column -->
                <div class="bg-[#fef0c5] p-10 rounded-2xl">
                    <p class="text-[#12538a] text-2xl font-bold text-center whitespace-nowrap py-5">MASSAGE</p>
                    <img src="/images/CWC Assets/5.png" alt="massage" class="w-auto h-auto object-contain" />

                    <div class="grid grid-cols-2 gap-4 mt-5">
                        <div>
                            <p class="text-slate-100 text-xl font-semibold text-center p-2 rounded-full uppercase" style="background: linear-gradient(to right, #0a407d 0%, #0b508d 30%, #0c609d 50%, #0b508d 70%, #0a407d 100%);">Lakeside</p>
                            <p class="text-[#213142] text-2xl font-bold text-center whitespace-nowrap">₱ 250.<sup class="text-xs text-[#213142]">00</sup></p>
                        </div>
                        <div>
                            <p class="text-slate-100 text-xl font-semibold text-center p-2 rounded-full uppercase" style="background: linear-gradient(to right, #0a407d 0%, #0b508d 30%, #0c609d 50%, #0b508d 70%, #0a407d 100%);">Room Service</p>
                            <p class="text-[#213142] text-2xl font-bold text-center whitespace-nowrap">₱ 550.<sup class="text-xs text-[#213142]">00</sup></p>
                        </div>
                    </div>
                </div>
                <!-- Right Column -->
                <div class="bg-[#fef0c5] pt-9 px-10 pb-10 rounded-2xl">
                    <div class="flex flex-col items-center justify-center pt-5">
                        <p class="text-[#12538a] text-2xl font-bold text-center whitespace-nowrap uppercase">Swimming POOL</p>
                        <p class="text-[#213142] text-xl font-normal text-center whitespace-nowrap">Day Rate ( 8:00 AM - 6:00 PM )</p>
                    </div>
                    <img src="/images/CWC Assets/6.png" alt="massage" class="w-auto h-auto object-contain" />
                    <div class="grid grid-cols-2 gap-4 mt-5">
                        <div>
                            <p class="text-slate-100 text-xl font-semibold text-center p-2 rounded-full uppercase" style="background: linear-gradient(to right, #0a407d 0%, #0b508d 30%, #0c609d 50%, #0b508d 70%, #0a407d 100%);">Adult</p>
                            <p class="text-[#213142] text-xl font-normal text-center whitespace-nowrap">( 11 Years Old and Above )</p>                            <p class="text-[#213142] text-2xl font-bold text-center whitespace-nowrap">₱ 150.<sup class="text-xs text-[#213142]">00</sup></p>
                        </div>
                        <div>
                            <p class="text-slate-100 text-xl font-semibold text-center p-2 rounded-full uppercase" style="background: linear-gradient(to right, #0a407d 0%, #0b508d 30%, #0c609d 50%, #0b508d 70%, #0a407d 100%);">Children</p>
                            <p class="text-[#213142] text-xl font-normal text-center whitespace-nowrap">( 10 Years Old and Below )</p>
                            <p class="text-[#213142] text-2xl font-bold text-center whitespace-nowrap">₱ 130.<sup class="text-xs text-[#213142]">00</sup></p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="bg-[#0a5693] relative z-30" style="background: linear-gradient(to right, #0a5693 0%, #1a6ba3 30%, #2a7eb3 50%, #1a6ba3 70%, #0a5693 100%);">
            <div class="py-8 md:py-9 flex justify-center items-center gap-4 relative z-10">
                <img src="/images/CWC Assets/7.png" alt="Member Card" class="h-auto w-auto object-contain" />
                <div class="text-white text-5xl text-center italic tracking-wider"><span class="font-[var(--font-a4speed)]" style="font-weight: bold;">ATV ADVENTURE TRAIL</span></div>
            </div>
        </section>

        <section class="w-full min-h-screen bg-white" style="background-image: url('/images/CWC Assets/bgggg.png'); background-size: 100% 100%; background-position: center; background-repeat: no-repeat;">
            <p class="text-[#4b5f7a] text-2xl font-normal text-center whitespace-nowrap py-10">Experience the wild side of CamSur at ATV Adventure Trail, where adventure awaits around every turn.</p>

            <div class="container mx-auto px-4 py-12">
                <div class="flex flex-row items-center justify-center gap-10 w-full mb-10">
                    <div class="flex flex-col">
                        <p class="text-slate-100 text-3xl text-center p-2 rounded-full uppercase italic mb-4" style="background: linear-gradient(to right, #0a407d 0%, #0b508d 30%, #0c609d 50%, #0b508d 70%, #0a407d 100%);"><span class="font-[var(--font-a4speed)]" style="font-weight: bold;">Fun Trail</span></p>
                        <img src="/images/CWC Assets/8.png" alt="ATV" class="w-auto h-auto object-cover" />
                    </div>
                    <div class="flex flex-col items-center justify-center gap-2">
                        <p class="text-[#504320] text-2xl font-bold text-center whitespace-nowrap">BEGINNER</p>
                        <div class="px-4 py-2 bg-[#eaa700] rounded-full">
                            <p class="text-[#085a51] text-xl font-bold text-center whitespace-nowrap">FEATURES</p>
                        </div>
                        <p class="text-[#504320] text-xl font-normal text-center whitespace-nowrap">Level Terrain, <br>Slightly Muddy</p>
                    </div>
                    <div class="flex flex-col gap-6">
                        <div class="flex flex-row items-center justify-center gap-10 border-b-2 border-[#eee2d6] pb-4">
                            <img src="/images/CWC Assets/9.png" alt="atv" class="w-auto h-auto object-cover" />
                            <div class="flex flex-col">
                                <div class="text-white text-xl px-10 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">ATV</div>
                                <p class="text-[#213142] text-2xl font-bold text-center whitespace-nowrap w-full">₱ 130.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                            <div class="flex flex-col">
                                <div class="text-white text-xl px-4 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">+Backride</div>
                                <p class="text-[#213142] text-2xl font-bold text-center whitespace-nowrap w-full">₱ 199.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                        </div>

                        <div class="flex flex-row items-center justify-center gap-10">
                            <img src="/images/CWC Assets/10.png" alt="atv" class="w-auto h-auto object-cover" />
                            <div class="flex flex-col">
                                <div class="text-white text-xl px-10 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">ATV</div>
                                <p class="text-[#213142] text-2xl font-bold text-center whitespace-nowrap w-full">₱ 399.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                            <div class="flex flex-col">
                                <div class="text-white text-xl px-4 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">+Backride</div>
                                <p class="text-[#213142] text-2xl font-bold text-center whitespace-nowrap w-full">₱ 350.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="flex flex-row items-center justify-center gap-10 w-full mb-10">
                    <div class="flex flex-col">
                        <p class="text-slate-100 text-3xl text-center p-2 rounded-full uppercase italic mb-4" style="background: linear-gradient(to right, #0a407d 0%, #0b508d 30%, #0c609d 50%, #0b508d 70%, #0a407d 100%);"><span class="font-[var(--font-a4speed)]" style="font-weight: bold;">snake Trail</span></p>
                        <img src="/images/CWC Assets/11.png" alt="snake-trail" class="w-auto h-auto object-cover" />
                    </div>
                    <div class="flex flex-col items-center justify-center gap-2">
                        <p class="text-[#504320] text-2xl font-bold text-center whitespace-nowrap">BEGINNER</p>
                        <div class="px-4 py-2 bg-[#eaa700] rounded-full">
                            <p class="text-[#085a51] text-xl font-bold text-center whitespace-nowrap">FEATURES</p>
                        </div>
                        <p class="text-[#504320] text-xl font-normal text-center whitespace-nowrap">Level Terrain, <br>Slightly Muddy</p>
                    </div>
                    <div class="flex flex-col gap-6">
                        <div class="flex flex-row items-center justify-center gap-10 border-b-2 border-[#eee2d6] pb-4">
                            <img src="/images/CWC Assets/9.png" alt="atv" class="w-auto h-auto object-cover" />
                            <div class="flex flex-col">
                                <div class="text-white text-xl px-10 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">ATV</div>
                                <p class="text-[#213142] text-2xl font-bold text-center whitespace-nowrap w-full">₱ 399.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                            <div class="flex flex-col">
                                <div class="text-white text-xl px-4 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">+Backride</div>
                                <p class="text-[#213142] text-2xl font-bold text-center whitespace-nowrap w-full">₱ 199.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                        </div>

                        <div class="flex flex-row items-center justify-center gap-10">
                            <img src="/images/CWC Assets/10.png" alt="atv" class="w-auto h-auto object-cover" />
                            <div class="flex flex-col">
                                <div class="text-white text-xl px-10 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">ATV</div>
                                <p class="text-[#213142] text-2xl font-bold text-center whitespace-nowrap w-full">₱ 399.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                            <div class="flex flex-col">
                                <div class="text-white text-xl px-4 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">+Backride</div>
                                <p class="text-[#213142] text-2xl font-bold text-center whitespace-nowrap w-full">₱ 350.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="flex flex-row items-center justify-center gap-10 w-full mb-10">
                    <div class="flex flex-col">
                        <p class="text-slate-100 text-3xl text-center p-2 rounded-full uppercase italic mb-4" style="background: linear-gradient(to right, #0a407d 0%, #0b508d 30%, #0c609d 50%, #0b508d 70%, #0a407d 100%);"><span class="font-[var(--font-a4speed)]" style="font-weight: bold;">enduro Trail</span></p>
                        <img src="/images/CWC Assets/12.png" alt="enduro-trail" class="w-auto h-auto object-cover" />
                    </div>
                    <div class="flex flex-col items-center justify-center gap-2">
                        <p class="text-[#504320] text-2xl font-bold text-center whitespace-nowrap">BEGINNER</p>
                        <div class="px-4 py-2 bg-[#eaa700] rounded-full">
                            <p class="text-[#085a51] text-xl font-bold text-center whitespace-nowrap">FEATURES</p>
                        </div>
                        <p class="text-[#504320] text-xl font-normal text-center whitespace-nowrap">Level Terrain, <br>Slightly Muddy</p>
                    </div>
                    <div class="flex flex-col gap-6">
                        <div class="flex flex-row items-center justify-center gap-10 border-b-2 border-[#eee2d6] pb-4">
                            <img src="/images/CWC Assets/9.png" alt="atv" class="w-auto h-auto object-cover" />
                            <div class="flex flex-col">
                                <div class="text-white text-xl px-10 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">ATV</div>
                                <p class="text-[#213142] text-2xl font-bold text-center whitespace-nowrap w-full">₱ 399.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                            <div class="flex flex-col">
                                <div class="text-white text-xl px-4 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">+Backride</div>
                                <p class="text-[#213142] text-2xl font-bold text-center whitespace-nowrap w-full">₱ 199.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                        </div>

                        <div class="flex flex-row items-center justify-center gap-10">
                            <img src="/images/CWC Assets/10.png" alt="atv" class="w-auto h-auto object-cover" />
                            <div class="flex flex-col">
                                <div class="text-white text-xl px-10 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">ATV</div>
                                <p class="text-[#213142] text-2xl font-bold text-center whitespace-nowrap w-full">₱ 399.<sup class="text-xs text-[#213142]">00</sup></p>
                            </div>
                            <div class="flex flex-col">
                                <div class="text-white text-xl px-4 py-2 font-semibold uppercase rounded-full text-center w-full" style="background: linear-gradient(to right, #c56101 0%, #d57101 30%, #e58111 50%, #d57101 70%, #c56101 100%);">+Backride</div>
                                <p class="text-[#213142] text-2xl font-bold text-center whitespace-nowrap w-full">₱ 350.<sup class="text-xs text-[#213142]">00</sup></p>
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
                <div class="w-full flex justify-center">
                    <img src="/images/CWC Assets/bgz2.png" alt="Zeach Bar illustration" class="w-[160%] object-contain" />
                </div>
            </div>

            <!-- <div class="absolute bottom-0 left-0 w-full lg:w-1/2 flex flex-col items-center gap-6">
                <div class="bg-[#193d4c] rounded-[40px] px-4 md:px-6 md:pt-6 md:pb-16  shadow-2xl w-full max-w-xl">
                    <div class="grid grid-cols-3 sm:grid-cols-4 gap-3 md:gap-4">
                        <div v-for="image in zeachBarImages" :key="image" class="overflow-hidden bg-white/5">
                            <img :src="image" alt="Zeach Bar dish" class="w-full aspect-square object-cover" loading="lazy" />
                        </div>
                    </div>
                </div>

                <a href="#" class="absolute bottom-10 text-center items-center justify-center gap-2 rounded-lg bg-[#0a508c] px-8 py-3 text-white font-[var(--font-a4speed)] uppercase tracking-wider font-bold italic text-2xl">
                    Zeach Bar Menu <br> <span class="text-sm text-[#fecb90]">See Full Menu ></span>
                </a>

                <p class="text-center lg:text-left text-[#213142] text-base md:text-lg max-w-xl">
                    Grab a bite, sip something cool, and soak in the good vibes at Zeach Bar, CWC’s ultimate hangout spot.
                </p>
            </div> -->
        </section>
    </div>
    <!-- <AppFooter /> -->
</template>

<style scoped>
.cwc-bg {
    background-image: url('/images/CWC Assets/bgx.jpg');
    background-size: cover;
    background-position: center;
}
</style>
