    <script setup lang="ts">
    import AppHeader from '@/components/AppHeader.vue';

    import { ref, onMounted, onUnmounted, computed } from 'vue';
    import { Swiper, SwiperSlide } from 'swiper/vue';
    import { Autoplay, Navigation, Pagination } from 'swiper/modules';
    import 'swiper/css';
    import 'swiper/css/navigation';
    import 'swiper/css/pagination';
    // import { Swiper } from 'swiper/types';
    const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

    const isShrunk = ref(false);
    const activeCard = ref(0); // 0 = none, 1 = Small, 2 = Medium

    const handleScroll = () => {
        const y = window.scrollY;
        isShrunk.value = y > 50;

        // Logic to switch cards based on scroll depth
        if (y > 50) {
            activeCard.value = 1;
        }
        else {
            activeCard.value = 0;
        }
    };

    const accomodation = ref<any[]>([]);

    async function fetchAccomodationPackages() {
        try {
            const res = await fetch(`${API_BASE}/accommodation-packages`, {
                headers: {
                    Accept: 'application/json',
                },
            });
            if (!res.ok) throw new Error('Failed to fetch accomodation packages');
            const data = await res.json();
            accomodation.value = Array.isArray(data.data) ? data.data : data;
            console.log(accomodation);
        }
        catch {

        }
    }

    const filteredAccommodations = computed(() => {
        return accomodation.value.filter(item => {
            return item.room_type === 'Small Cabana' || item.room_type === 'Medium Cabana';
        });
    });

    onMounted(() => {
        fetchAccomodationPackages();
        
        
    })
    onMounted(() => window.addEventListener('scroll', handleScroll));
    onUnmounted(() => window.removeEventListener('scroll', handleScroll));
    </script>

    <template>
        <section>
            <AppHeader :user="user" is-static />
        </section>
        <div class="relative min-h-[10vh] bg-slate-900">
            <div class="fixed inset-0 z-0">
                <img src="images/Gota Assets/bg-4.jpg" class="w-full h-full object-cover" />
                <div class="absolute inset-0 bg-black/40"></div>
            </div>

            <div class="relative z-10">
                <div class="sticky top-0 h-screen overflow-hidden flex flex-col items-center justify-center">
                    
                    <img 
                        src="images/Gota Assets/GOTA-White.png" 
                        class="transition-all duration-1000 ease-in-out z-50 -mt-30"
                        :class="isShrunk ? 'h-40 translate-y-[-35vh] -mb-15' : 'h-1/2 translate-y-0'"
                    />
                    
                    <div 
                        class="absolute transition-all duration-1200 px-4 w-full max-w-[1500px]"
                        :class="activeCard === 1 ? 'opacity-100 translate-y-10' : 'opacity-0 translate-y-100 pointer-events-none'"
                    >
                        <Swiper
                                :modules="[Autoplay, Navigation]"
                                :slides-per-view="1"
                                :loop="true"
                                :autoplay="{ delay: 10000000000, disableOnInteraction: false }"
                                :speed="500"
                                :navigation="true"
                                class="w-full h-full rounded-lg overflow-hidden z-20"
                        >
                            <SwiperSlide v-for="(item, index) in filteredAccommodations" :key="`banner-${index}`">
                                <div class="w-full mx-auto py-10">
                                    <div class="bg-white/95 backdrop-blur-sm rounded-[2rem] shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[500px]">
                                    
                                    <div class="p-8 md:p-12 md:w-1/2 flex flex-col justify-between">
                                        <div>
                                            <p class="inline-block text-center w-full text-blue-900 font-serif italic font-bold rounded-full mb-6 text-3xl tracking-wide uppercase">
                                                {{ item.title || 'Accommodation' }}
                                            </p>
                                            
                                            <!-- <h2 class="text-6xl font-serif italic text-gray-800 mb-2">{{ item.name }}</h2> -->
                                            

                                            <div class="grid grid-cols-2 gap-4 mb-8">
                                                <div v-for="inclusion in item.inclusion">
                                                    {{ inclusion.title }}
                                                </div>
                                            </div>

                                            <div class="flex items-baseline gap-2 mb-8">
                                                <span class="text-3xl font-black text-blue-900">₱ {{ item.amount_per_pax?.toLocaleString() }}</span>
                                                <span class="text-gray-400 text-sm">/ Night</span>
                                            </div>
                                        </div>

                                        <button class="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-blue-200 transition-all active:scale-95">
                                        Book Now
                                        </button>
                                    </div>

                                    <div class="md:w-full flex flex-col items-end h-[300px] md:h-auto">
                                        <div class="h-full w-full">
                                        <img 
                                            :src="item.featured_image.url" 
                                            class="w-full h-[600px] object-cover "
                                        />
                                        </div>
                                        
                                    </div>

                                    </div>
                                </div>
                                </SwiperSlide>
                        </Swiper>
                    </div>
                </div>

                <div class="h-screen"></div> 
                <!-- <div class="h-screen"></div>  -->
            </div>
        </div>
        <!-- <section class="relative z-20 items-end justify-end">
            <AppFooter />                 
        </section> -->
    </template>