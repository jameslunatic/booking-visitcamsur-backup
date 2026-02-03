<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { onMounted, ref } from 'vue';

const user = ref(null);
const isLoadingUser = ref(true);

const props = defineProps<{
    categoryData: any;
}>();


const Months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

const currentIndex = ref(0);

type DayItem = {
  date: number
  day: string
  dayIndex: number
}


const getDaysInMonth = (month: number, year: number): DayItem[] => {
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  return Array.from({ length: daysInMonth }, (_, i) => {
    const dateObj = new Date(year, month, i + 1)

    return {
      date: i + 1,
      day: dateObj.toLocaleDateString('en-US', { weekday: 'short' }),
      dayIndex: dateObj.getDay(), // 0 = Sun, 6 = Sat
    }
  })
}
const images = ref([]);
const facilityImages = ref([
    { image: 'images/Pickleball Assets/Facility/1.jpg' },
    { image: 'images/Pickleball Assets/Facility/2.jpg' },
    { image: 'images/Pickleball Assets/Facility/3.jpg' },
    { image: 'images/Pickleball Assets/Facility/4.jpg' },
    { image: 'images/Pickleball Assets/Facility/5.jpg' },
    { image: 'images/Pickleball Assets/Facility/6.jpg' },
    { image: 'images/Pickleball Assets/Facility/7.jpg' },
]);
async function fetchPickleballGallery() {
    try {
        // Placeholder for future API call to fetch gallery images
        const res = await fetch('https://pickleball.camsur.com/api/gallery');
        const data = await res.json();
        console.log('Pickleball Gallery Data:', data);
        images.value = data;
    } catch (error) {
        console.error('Error fetching pickleball gallery:', error);
    }
}

onMounted(() => {
    fetchPickleballGallery();
});
</script>
<template>
    <meta name="viewport"
      content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <div class="flex min-h-screen flex-col overflow-x-hidden" style="overflow:hidden;">
        <AppHeader :user="user" :isLoading="isLoadingUser" />
        <div class="relative max-w-full overflow-hidden h-100 md:h-screen z-10 md:-mt-22">
            <div class="absolute z-10 inset-0 w-screen h-full object-cover">    
                <img
                    src="images/Pickleball Assets/pickleball/bg.png"
                    :alt="categoryData?.name || ''"
                    class="absolute hidden md:block inset-0 w-full h-full object-cover"
                />
                <img src="images/Pickleball Assets/bg-1.jpg" alt=""
                    class="absolute md:hidden inset-0 w-full h-full object-cover">
            </div>
            <div class="absolute z-10 inset-0 w-screen items-center justify-center h-full object-cover bg-black/10">
                <div class="flex flex-col">
                    <img
                    src="images/Pickleball Assets/Pickleball.png"
                    alt="Camsur Landscape"
                    class="mx-auto w-60 mt-10 md:w-lg h-auto md:mt-30 "
                    />
                    <img
                    src="images/Pickleball Assets/pickleball/pickleball-icons.png"
                    alt="Camsur Landscape"
                    class="mx-auto w-40 md:w-sm h-auto mt-10"
                    />
                </div>
                
            </div>
        </div>
        <!-- Intro -->
        <div class="relative max-w-full overflow-hidden h-100 z-0 bg-amber-600">
            <div class="absolute z-10 h-full justify-center items-center flex flex-col space-y-6">    
                <div class="text-white text-sm mx-10 md:text-2xl leading-relaxed md:mx-20 ">
                    Pickleball Club is a vibrant and inclusive association dedicated to
                    fostering community, competition, and a lifelong love for the sport of
                    pickleball. Bringing together players of all ages and skill levels, the
                    club provides a welcoming environment where members can learn, play, and
                    grow both on and off the court.
                </div>
                
            </div>
        </div>
        <!-- Label -->
        <!-- <div class="relative max-w-full mx-auto overflow-hidden z-10 -mt-10 -mb-12">
            <div class="px-10 py-3 text-lg lg:px-50 md:py-6 rounded-4xl bg-[#C73119] text-white md:text-3xl font-extrabold">
                REGISTER A GAME TODAY
            </div>
        </div> -->

        <!-- Pickleball Calendar: TO BE FOLLOWED 
        <div class="relative max-w-full overflow-hidden min-h-screen py-20 z-0">

             Header
            <div class="flex flex-col sm:flex-row items-start sm:items-center
                        px-6 sm:px-10 lg:px-20
                        gap-6">
                <div class="font-semibold text-3xl sm:text-4xl lg:text-5xl">
                Your Pickleball Calendar
                </div>

                <div class="flex gap-6 ml-0 sm:ml-auto text-xl sm:text-2xl cursor-pointer">
                    <div @click="currentIndex = (currentIndex - 1 + Months.length) % Months.length">‹</div>
                    <div>{{ Months[currentIndex] }}</div>
                    <div @click="currentIndex = (currentIndex + 1) % Months.length">›</div>
                </div>
            </div>

            Days row 
            <div class="flex gap-4 sm:gap-6
                        overflow-x-auto
                        px-6 sm:px-10 lg:px-2
                        mt-8 sm:mt-10
                        pb-4 mx-20">

                <div
                v-for="value in getDaysInMonth(currentIndex, 2024)"
                :key="value.date"
                class="flex-shrink-0
                        flex flex-col
                        bg-gray-200
                        py-6 sm:py-9
                        px-4 sm:px-6
                        rounded-full
                        text-xl sm:text-2xl lg:text-4xl"
                >
                <div class="text-center text-blue-900 font-semibold">
                    {{ value.day.toUpperCase() }}
                </div>

                <div
                    class="mx-auto mt-3 sm:mt-4
                        w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24
                        bg-blue-900 text-white
                        rounded-full
                        flex items-center justify-center"
                >
                    {{ value.date < 10 ? `0${value.date}` : value.date }}
                </div>
                </div>
        </div>

         Events grid 
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
                    gap-6 sm:gap-8 lg:gap-10
                    text-center
                    text-xl sm:text-2xl lg:text-3xl
                    px-6 sm:px-10 lg:px-20
                    mt-10 
                    text-white">

            <div class="flex gap-1 rounded-3xl p-4 sm:p-5 border border-orange-500 text-orange-600">
                <div class="bg-orange-500 flex flex-col rounded-full p-3 sm:p-5 mr-4">
                    <div class="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 flex items-center justify-center text-white border-b-3 border-white">
                        11
                    </div>
                    <div class="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 flex items-center justify-center text-white">
                        Dec
                    </div>
                </div>
                <div class="flex flex-col items-start justify-center text-left">
                    <strong>1PM - 5PM</strong>
                    <p>Novice Tournament at HEA Pickleball Court</p>
                </div>
            </div>
            <div class="flex gap-1 rounded-3xl p-4 sm:p-5 border border-orange-500 text-orange-600">
                <div class="bg-orange-500 flex flex-col rounded-full p-3 sm:p-5 mr-4">
                    <div class="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 flex items-center justify-center text-white border-b-3 border-white">
                        16
                    </div>
                    <div class="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 flex items-center justify-center text-white">
                        Jan
                    </div>
                </div>
                <div class="flex flex-col items-start justify-center text-left">
                    <strong>1PM - 5PM</strong>
                    <p>Novice Tournament at HEA Pickleball Court</p>
                </div>
            </div>
            <div class="flex gap-1 rounded-3xl p-4 sm:p-5 border border-orange-500 text-orange-600">
                <div class="bg-orange-500 flex flex-col rounded-full p-3 sm:p-5 mr-4">
                    <div class="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 flex items-center justify-center text-white border-b-3 border-white">
                        18
                    </div>
                    <div class="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 flex items-center justify-center text-white">
                        Jan
                    </div>
                </div>
                <div class="flex flex-col items-start justify-center text-left">
                    <strong>1PM - 5PM</strong>
                    <p>Novice Tournament at HEA Pickleball Court</p>
                </div>
            </div>
            <div class="flex gap-1 rounded-3xl p-4 sm:p-5 border border-orange-500 text-orange-600">
                <div class="bg-orange-500 flex flex-col rounded-full p-3 sm:p-5 mr-4">
                    <div class="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 flex items-center justify-center text-white border-b-3 border-white">
                        02
                    </div>
                    <div class="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 flex items-center justify-center text-white">
                        Feb
                    </div>
                </div>
                <div class="flex flex-col items-start justify-center text-left">
                    <strong>1PM - 5PM</strong>
                    <p>Novice Tournament at HEA Pickleball Court</p>
                </div>
            </div>
            <div class="flex gap-1 rounded-3xl p-4 sm:p-5 border border-orange-500 text-orange-600">
                <div class="bg-orange-500 flex flex-col rounded-full p-3 sm:p-5 mr-4">
                    <div class="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 flex items-center justify-center text-white border-b-3 border-white">
                        10
                    </div>
                    <div class="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 flex items-center justify-center text-white">
                        Feb
                    </div>
                </div>
                <div class="flex flex-col items-start justify-center text-left">
                    <strong>1PM - 5PM</strong>
                    <p>Novice Tournament at HEA Pickleball Court</p>
                </div>
            </div>
            <div class="flex gap-1 rounded-3xl p-4 sm:p-5 border border-orange-500 text-orange-600">
                <div class="bg-orange-500 flex flex-col rounded-full p-3 sm:p-5 mr-4">
                    <div class="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 flex items-center justify-center text-white border-b-3 border-white">
                        28
                    </div>
                    <div class="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 flex items-center justify-center text-white">
                        Feb
                    </div>
                </div>
                <div class="flex flex-col items-start justify-center text-left">
                    <strong>1PM - 5PM</strong>
                    <p>Novice Tournament at HEA Pickleball Court</p>
                </div>
            </div>

        </div>

        </div> -->


        <!-- INTRO: Membership Packages -->
        <div class="relative h-[2500px] sm:h-[2200px] md:h-[1800px] xl:h-[1200px] z-10 text-white bg-no-repeat bg-center bg-cover"
            style="background-image: url('images/Pickleball Assets/pickleball/bg-blue.png');">
            <div class="absolute z-10 w-full h-full justify-center flex flex-col space-y-10">    
                <div class="mx-auto px-20 py-4 text-2xl md:px-20 rounded-full bg-[#1e4b85] shadow-[6px_6px_0px_#c7e150] text-white md:text-3xl font-extrabold">
                    <div class="flex gap-6 items-center">
                        <div class="">
                            <img src="images/Pickleball Assets/pickleball/rate-icon.png" alt="" class="w-4 md:w-8 h-auto">
                        </div>
                        <div>
                            RATES
                        </div>
                    </div>
                </div>
                <div class="flex flex-col xl:flex-row mx-10 justify-center gap-12">
                    <div class="flex flex-col rounded-4xl gap-12">
                        <div class="flex flex-col">
                            <!-- card container -->
                            <div class="shadow-lg bg-white rounded-4xl">
                                <!-- card title -->
                                <div class="text-2xl font-bold bg-[#f48a15] text-white p-4 text-center rounded-t-2xl">
                                    EQUIPMENTS
                                </div>
                                <!-- card content -->
                                
                                <!-- Paddle -->
                                <div class="rounded-b-2xl">
                                    <!-- card item title -->
                                    <div class="flex items-center justify-center sm:justify-start gap-4 font-extrabold text-[#1e4b85] mx-5 my-2 bg-white">
                                        <!-- card item logo -->
                                        <div class="shrink-0">
                                            <img src="/images/Pickleball Assets/pickleball/rapas.png" alt="">
                                        </div>
                                        <!-- card item text -->
                                        <div class="text-md">PADDLE</div>
                                    </div>
                                    <!-- card item description -->
                                    <div class="flex flex-col gap-3 text-[#1e4b85] mx-5 my-2">
                                        <div class="flex flex-col sm:flex-row items-center justify-between">
                                            <div class="text-left">Branded</div>
                                            <div class="flex items-center rounded-full bg-[#c7e150] px-4 py-2">
                                                <strong>Php 150.00</strong>
                                                <span class="text-xs"> /per paddle (per hour)</span>
                                            </div>
                                        </div>
                                        <div class="flex flex-col sm:flex-row items-center justify-between">
                                            <div class="text-left">Non-branded</div>
                                            <div class="flex items-center rounded-full bg-[#c7e150] px-4 py-2">
                                                <strong>Php 100.00</strong> 
                                                <span class="text-xs"> /per paddle (per hour)</span>
                                            </div>
                                        </div>
                                    </div>
                                    <!-- Balls -->
                                    <div>
                                        <!-- card item title -->
                                        <div class="flex flex-col sm:flex-row items-center justify-between gap-3 text-[#1e4b85] m-5">
                                            <!-- card item logo -->
                                            <div class="flex items-center gap-4 shrink-0">
                                                <img src="/images/Pickleball Assets/pickleball/red.png" alt="">
                                                <div class="font-extrabold text-md text-left">BALLS (3pcs)</div>
                                            </div>
                                            <!-- card item text -->

                                            <div class="flex items-center rounded-full bg-[#c7e150] px-4 py-2">
                                                <strong>Php 100.00</strong> 
                                                <span class="text-xs"> /per hour</span>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- towel -->
                                    <div>
                                        <!-- card item title -->
                                        <div class="flex flex-col sm:flex-row items-center justify-between gap-4 text-[#1e4b85] m-5">
                                            <!-- card item logo -->
                                            <div class="flex gap-4 shrink-0">
                                                <img src="/images/Pickleball Assets/pickleball/too well.png" alt="">
                                                <div class="font-extrabold text-md text-left">TOWEL</div>
                                            </div>
                                            <!-- card item text -->

                                            <div class="flex flex-col items-center sm:flex-row rounded-full bg-[#c7e150] px-4 py-2">
                                                <strong>Php 50.00</strong>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- Ball Machine -->
                                    <div>
                                        <!-- card item title -->
                                        <div class="flex flex-col sm:flex-row items-center justify-between gap-4 text-[#1e4b85] m-5">
                                            <!-- card item logo -->
                                            <div class="flex gap-4 shrink-0">
                                                <img src="/images/Pickleball Assets/pickleball/camera.png" alt="">
                                                <div class="font-extrabold text-md text-left">BALL MACHINE</div>
                                            </div>
                                            <!-- card item text -->


                                            <div class="flex items-center rounded-full bg-[#c7e150] px-4 py-2">
                                                <strong>Php 600.00</strong> 
                                                <span class="text-xs"> /per hour</span>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- Locker Access -->
                                    <div>
                                        <!-- card item title -->
                                        <div class="flex flex-col sm:flex-row items-center justify-between gap-4 text-[#1e4b85] m-5">
                                            <!-- card item logo -->
                                            <div class="flex gap-4 shrink-0">
                                                <img src="/images/Pickleball Assets/pickleball/gate.png" alt="">
                                                <div class="font-extrabold text-md text-left">LOCKER ACCESS</div>
                                            </div>
                                            <!-- card item text -->

                                            <div class="flex items-center rounded-full bg-[#c7e150] px-4 py-2">
                                                <strong>Php 50.00</strong> 
                                                <span class="text-xs">(for 3 hours)</span>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- Ball Picker -->
                                    <div>
                                        <!-- card item title -->
                                        <div class="flex flex-col sm:flex-row items-center justify-between gap-2 text-[#1e4b85] m-5">
                                            <!-- card item logo -->
                                            <div class="flex gap-4 items-center shrink-0">
                                                <img src="/images/Pickleball Assets/pickleball/red.png" alt="">
                                                <div class="font-extrabold text-md text-left">BALL PICKER</div>
                                            </div>
                                            <!-- card item text -->
                                            <div class="flex items-center rounded-full bg-[#c7e150] px-4 py-2">
                                                <strong>Php 100.00</strong> 
                                                <span class="text-xs"> /per hour</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                            </div>

                            
                        </div>

                        <div class="flex flex-col">
                            <!-- card container -->
                            <div class="shadow-lg bg-white rounded-2xl">
                                <!-- card title -->
                                <div class="flex flex-col font-bold bg-[#f48a15] text-white p-4 text-center rounded-t-2xl ">
                                    <div class="text-2xl">TOURIST AND SHORT STAY PACKAGES</div>
                                    <div class="text-xs">(FOR CHECKED IN GUESTS)</div>
                                </div>
                                <!-- card content -->
                                
                                <!-- Paddle -->
                                <div class=" rounded-b-2xl">
                                    <!-- card item title -->
                                    <!-- 1 day pass -->
                                    <div>
                                        <!-- card item title -->
                                        <div class="flex flex-col md:flex-row items-center justify-between gap-4 text-[#1e4b85] m-5">
                                            <!-- card item logo -->
                                            <div class="flex gap-4 shrink-0">
                                                <img src="/images/Pickleball Assets/pickleball/2x2.png" alt="" class="w-8 h-8">
                                                <div class="flex flex-col">
                                                    <div class="font-extrabold text-md text-left">
                                                        1 DAY PASS
                                                    </div>
                                                    <div class="text-xs italic">
                                                        (2 hour slot)
                                                    </div>
                                                </div>
                                            </div>
                                            <!-- card item text -->
                                            

                                            <div class="flex items-center rounded-full bg-[#c7e150] px-4 py-2">
                                                <strong>Php 400.00</strong> 
                                                <span class="text-xs"> /per court</span>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- 3 day pass -->
                                    <div>
                                        <!-- card item title -->
                                        <div class="flex flex-col md:flex-row items-center justify-between gap-4 text-[#1e4b85] m-5">
                                            <!-- card item logo -->
                                            <div class="flex gap-4 shrink-0">
                                                <img src="/images/Pickleball Assets/pickleball/2x2.png" alt="" class="w-8 h-8">
                                                <div class="flex flex-col">
                                                    <div class="font-extrabold text-md text-left">
                                                        3 DAY PASS
                                                    </div>
                                                    <div class="text-xs italic">
                                                        (2 hour slot)
                                                    </div>
                                                </div>
                                            </div>
                                            <!-- card item text -->
                                            <div class="flex items-center rounded-full bg-[#c7e150] px-4 py-2">
                                                <strong>Php 1000.00</strong>
                                                <span class="text-xs"> /per court</span>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- weekly pass -->
                                    <div>
                                        <!-- card item title -->
                                        <div class="flex flex-col md:flex-row items-center justify-between gap-4 text-[#1e4b85] m-5">
                                            <!-- card item logo -->
                                            <div class="flex gap-4 shrink-0">
                                                <img src="/images/Pickleball Assets/pickleball/2x2.png" alt="" class="w-8 h-8">
                                                <div class="flex flex-col">
                                                    <div class="font-extrabold text-md text-left">
                                                        WEEKLY PASS
                                                    </div>
                                                    <div class="text-xs italic">
                                                        (2 hour slot)
                                                    </div>
                                                </div>
                                            </div>
                                            <!-- card item text -->
                                            <div class="flex items-center rounded-full bg-[#c7e150] px-4 py-2">
                                                <strong>Php 2000.00</strong>
                                                <span class="text-xs"> /per court</span>
                                            </div>
                                        </div>
                                    </div>
                                    
                                </div>

                            </div>

                            
                        </div>
                    </div>
                    <div class="flex flex-col rounded-4xl gap-12">
                        <div class="flex flex-col">
                            <!-- card container -->
                            <div class="shadow-lg bg-white rounded-2xl">
                                <!-- card title -->
                                <div class="text-2xl font-bold bg-[#f48a15] text-white p-4 text-center rounded-t-2xl">
                                    WEEKDAYS
                                </div>
                                <!-- card content -->
                                
                                <!-- Paddle -->
                                <div class=" rounded-b-2xl">
                                    <!-- card item title -->
                                    <!-- 1 day pass -->
                                    <!-- Peak Hours -->
                                    <div>
                                        <!-- card item title -->
                                        <div class="flex flex-col sm:flex-row items-center justify-between gap-4 text-[#1e4b85] m-5">
                                            <!-- card item logo -->
                                            <div class="flex gap-4">
                                                <div class="shrink-0">
                                                    <img src="/images/Pickleball Assets/pickleball/oras.png" alt="">
                                                </div>
                                                <!-- card item text -->
                                                <div class="flex flex-col">
                                                    <div class="font-extrabold text-md text-left">
                                                        Morning Peak Hours
                                                    </div>
                                                    <div class="text-xs italic">
                                                        (6:00 a.m. – 8:00 a.m.)
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="rounded-full bg-[#c7e150] p-2">
                                                <strong>Php 600.00</strong> /per hour
                                            </div>
                                        </div>
                                    </div>
                                    <!-- Off Peak Hours -->
                                    <div>
                                        <!-- card item title -->
                                        <div class="flex flex-col sm:flex-row items-center justify-between gap-4 text-[#1e4b85] m-5">
                                            <!-- card item logo -->
                                            <div class="flex gap-4">
                                                <div class="shrink-0">
                                                    <img src="/images/Pickleball Assets/pickleball/oras.png" alt="">
                                                </div>
                                                <!-- card item text -->
                                                <div class="flex flex-col">
                                                    <div class="font-extrabold text-md text-left">
                                                        Off-Peak Hours
                                                    </div>
                                                    <div class="text-xs italic">
                                                        (8:01 a.m. – 4:00 p.m.)
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="rounded-full bg-[#c7e150] p-2">
                                                <strong>Php 500.00</strong> /per hour
                                            </div>
                                        </div>
                                    </div>
                                    <!-- Peak Hours -->
                                    <div>
                                        <!-- card item title -->
                                        <div class="flex flex-col sm:flex-row items-center justify-between gap-4 text-[#1e4b85] m-5">
                                            <!-- card item logo -->
                                            <div class="flex gap-4">
                                                <div class="shrink-0">
                                                    <img src="/images/Pickleball Assets/pickleball/oras.png" alt="">
                                                </div>
                                                <!-- card item text -->
                                                <div class="flex flex-col">
                                                    <div class="font-extrabold text-md text-left">
                                                        Evening Peak Hours
                                                    </div>
                                                    <div class="text-xs italic">
                                                        (4:01 p.m. – 10:00 p.m.)
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="rounded-full bg-[#c7e150] p-2">
                                                <strong>Php 600.00</strong> /per hour
                                            </div>
                                        </div>
                                    </div>
                                    
                                </div>

                            </div>

                            
                        </div>

                        <div class="flex flex-col">
                            <!-- card container -->
                            <div class="shadow-lg bg-white rounded-2xl">
                                <!-- card title -->
                                <div class="text-2xl font-bold bg-[#f48a15] text-white p-4 text-center rounded-t-2xl">
                                    WEEKENDS
                                </div>
                                <!-- card content -->
                                
                                <!-- Paddle -->
                                <div class=" rounded-b-2xl">
                                    <!-- card item title -->
                                    <!-- 1 day pass -->
                                    <!-- Peak Hours -->
                                    <div>
                                        <!-- card item title -->
                                        <div class="flex flex-col sm:flex-row items-center justify-between gap-4 text-[#1e4b85] m-5">
                                            <!-- card item logo -->
                                            <div class="flex gap-4">
                                                <div class="shrink-0">
                                                    <img src="/images/Pickleball Assets/pickleball/oras.png" alt="">
                                                </div>
                                                <!-- card item text -->
                                                <div class="flex flex-col">
                                                    <div class="font-extrabold text-md text-left">
                                                        Morning Peak Hours
                                                    </div>
                                                    <div class="text-xs italic">
                                                        (6:00 a.m. – 8:00 a.m.)
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="rounded-full bg-[#c7e150] p-2">
                                                <strong>Php 600.00</strong> /per hour
                                            </div>
                                        </div>
                                    </div>
                                    <!-- Off Peak Hours -->
                                    <div>
                                        <!-- card item title -->
                                        <div class="flex flex-col sm:flex-row items-center justify-between gap-4 text-[#1e4b85] m-5">
                                            <!-- card item logo -->
                                            <div class="flex gap-4">
                                                <div class="shrink-0">
                                                    <img src="/images/Pickleball Assets/pickleball/oras.png" alt="">
                                                </div>
                                                <!-- card item text -->
                                                <div class="flex flex-col">
                                                    <div class="font-extrabold text-md text-left">
                                                        Off-Peak Hours
                                                    </div>
                                                    <div class="text-xs italic">
                                                        (8:01 a.m. – 4:00 p.m.)
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="rounded-full bg-[#c7e150] p-2">
                                                <strong>Php 500.00</strong> /per hour
                                            </div>
                                        </div>
                                    </div>
                                    <!-- Peak Hours -->
                                    <div>
                                        <!-- card item title -->
                                        <div class="flex flex-col sm:flex-row items-center justify-between gap-4 text-[#1e4b85] m-5">
                                            <!-- card item logo -->
                                            <div class="flex gap-4">
                                                <div class="shrink-0">
                                                    <img src="/images/Pickleball Assets/pickleball/oras.png" alt="">
                                                </div>
                                                <!-- card item text -->
                                                <div class="flex flex-col">
                                                    <div class="font-extrabold text-md text-left">
                                                        Evening Peak Hours
                                                    </div>
                                                    <div class="text-xs italic">
                                                        (4:01 p.m. – 10:00 p.m.)
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="rounded-full bg-[#c7e150] p-2">
                                                <strong>Php 600.00</strong> /per hour
                                            </div>
                                        </div>
                                    </div>
                                    
                                </div>

                            </div>

                            
                        </div>
                    </div>
                </div>
            </div>
            
        </div>

        <!-- Watch Live Tournaments -->
        <!-- <div class="relative min-h-screen">
            <img
                src="images/Gota Assets/bg-3.jpg"
                class="absolute inset-0 w-full h-full object-cover z-0"
            />

            <div class="relative z-10 px-20 py-20">
                <div class="flex w-full mb-10">
                    <div class="text-5xl font-semibold">Watch Live Tournaments</div>
                    <div class="ml-auto">View All</div>
                </div>

                <img src="images/Pickleball Assets/2.jpg" class=" w-full h-120 object-cover mb-10" />

                <div class="font-semibold text-4xl">Clubs and Community</div>
                <div class="text-2xl mt-10">Be a part of the Pickleball Club Team</div>

                <div class="text-2xl mt-6 max-w-full">
                    With regular meetups, social events, and skill-building sessions, we’re all about creating an inclusive space where everyone can enjoy the fastest-growing sport around. Come join the fun—there’s always a game waiting!
                </div>

                <div class="mt-10 text-center mx-120 px-8 py-6 rounded-full bg-[#C73119] text-white text-2xl font-semibold cursor-pointer hover:bg-red-700">
                    LEARN MORE
                </div>
            </div>
        </div>
    -->
        <div class="relative max-w-full h-200 z-0"
            style="background-image: url('images/Pickleball Assets/pickleball/WhiteBG.jpg');
                   background-size: cover;
                   background-position: center;">
                <div class="mx-auto w-sm my-10 px-20 py-4 text-2xl md:px-20 rounded-full bg-[#1e4b85] shadow-[6px_6px_0px_#c7e150] text-white md:text-3xl font-extrabold">
                    <div class="flex gap-6 items-center justify-center">
                        <div class="shrink-0">
                            <img src="images/Pickleball Assets/pickleball/paddleball.png" alt="" class="w-8 h-auto">
                        </div>
                        <div>
                            GALLERY
                        </div>
                    </div>
                </div>
            <!-- Carousel container -->
            <div class="max-w-6xl mx-10 lg:mx-auto relative">
                <Swiper
                    :modules="[Autoplay, Navigation, Pagination]"
                    :slides-per-view="1"
                    :space-between="24"
                    :loop="true"
                    :pagination="{ clickable: true }"
                    :autoplay="{
                    delay: 2500,
                    disableOnInteraction: false
                    
                    }"
                    navigation
                    class="w-full"
                >
                    <SwiperSlide v-for="(i, index) in images" :key="index">
                        <div class="w-full h-150 rounded-lg overflow-hidden">
                            <img
                                :src=i.image
                                :alt="`Carousel Image ${index + 1}`"
                                class="w-full h-full object-contain bg-accent"
                            />
                        </div>
                    </SwiperSlide>
                </Swiper>

                <!-- Carousel images -->
                <!-- <div class="overflow-hidden">
                    <div
                        class="flex animate-scrollSpaceX space-x-6"
                        :style="{ width: `${images.length * 300}px` }"
                    >
                        <div
                            v-for="(i, index) in images"
                            :key="index"
                            class="flex-shrink-0 w-72 h-48 rounded-lg overflow-hidden"
                        >
                            <img
                                :src="i.image"
                                :alt="`Carousel Image ${index + 1}`"
                                class="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div> -->
            </div>
        </div>
        <div class="relative max-w-full overflow-hidden h-[900px] z-0"
            style="background-color: #c7e150;
                   background-size: cover;
                   background-position: center;">
             <div class="absolute max-w-6xl lg:mx-auto z-10 inset-0 md:w-screen items-center h-full object-cover mt-10 mx-10">
                <!-- <div class="flex">
                    <div class="font-semibold text-5xl">Main Events this Month</div>
                    <div class="ml-auto text-2xl underline-offset-4 cursor-pointer">View Tournaments</div>
                </div>
                <div class="grid grid-cols-3 gap-10 text-center text-3xl mx-30 mt-10 text-white">
                    <div class="rounded-full p-5 items-center bg-[#C73119]">
                        Echo Paddle Cup
                    </div>
                    <div class="rounded-full p-5 items-center bg-[#C73119]">
                        Twin Paddles Trials Cup
                    </div>
                    <div class="rounded-full p-5 items-center bg-[#C73119]">
                        The Rally Realm Cup
                    </div>
                    <div class="rounded-full p-5 items-center bg-[#C73119] mt-5">
                        Ace Maker Cup
                    </div>
                    <div class="rounded-full p-5 items-center bg-[#C73119] mt-5">
                        Tospin Trophy Cup
                    </div>
                    <div class="rounded-full p-5 items-center bg-[#C73119] mt-5">
                        Perfect Placement Cup
                    </div>
                </div> -->
                <div class="mx-auto w-75 md:w-sm m-10 py-4 text-2xl md:px-20 rounded-full bg-[#1e4b85] shadow-[6px_6px_0px_#f48a15] text-white md:text-3xl font-extrabold">
                    <div class="flex gap-6 items-center justify-center">
                        <div class="shrink-0">
                            <img src="images/Pickleball Assets/pickleball/paddleball.png" alt="" class="w-8 h-auto">
                        </div>
                        <div>
                            FACILITIES
                        </div>
                    </div>
                </div>
                <Swiper
                    :modules="[Autoplay, Navigation, Pagination]"
                    :slides-per-view="1"
                    :space-between="24"
                    :loop="true"
                    :pagination="{ clickable: true }"
                    :autoplay="{
                    delay: 2500,
                    disableOnInteraction: false
                    
                    }"
                    navigation
                    class="w-full mx-10"
                >
                    <SwiperSlide v-for="(i, index) in facilityImages" :key="index">
                        <div class="w-full h-150 rounded-lg overflow-hidden">
                            <img
                                :src=i.image
                                :alt="`Carousel Image ${index + 1}`"
                                class="w-full h-full object-cover"
                            />
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>
        </div>
        <!-- <div class="relative max-w-full overflow-hidden h-100 z-0 bg-amber-600">
            <div class="absolute flex z-10 h-full">    
                <div class="flex flex-col gap-8 p-20 mt-10 ">
                    <div class="font-semibold text-5xl">
                        Discover Players
                    </div>
                    <div class="text-2xl">
                        See More
                    </div>
                </div>
                <div v-for="value in 3">
                    <div  class="flex flex-row  rounded-full p-25 items-center bg-white mt-25 ml-25">
                        
                    </div>
                </div>
            </div>
        </div> -->
        <div class="relative h-[1500px] md:h-[1000px] items-center z-0"
            style="background-image: url('images/Pickleball Assets/pickleball/33.png');
                   background-size: cover;
                   background-position: center;">
                <div class="mx-auto w-[300px] md:w-[400px] md:px-20 py-4 rounded-full bg-[#1e4b85] shadow-[6px_6px_0px_#c7e150] text-white text-2xl font-extrabold mt-20">
                    <div class="flex gap-6 items-center justify-center">
                        <div class="">
                            <img src="images/Pickleball Assets/pickleball/rule-icon.png" alt="" class="w-8 h-auto">
                        </div>
                        <div>
                            COURT RULES
                        </div>
                    </div>
                </div>

                <div class="flex flex-col md:flex-row gap-12 justify-center mt-10">
                    <!-- Pickleball Rules and Regulation -->
                    <div class="flex flex-col">
                        <div class="mx-auto px-6 md:w-150 md:px-15 py-4 rounded-full bg-[#1e4b85] shadow-[6px_6px_0px_#f48a15] text-white text-center text-lg md:text-4xl font-bold">
                            PICKLEBALL RULES AND REGULATION
                        </div>
                        <div class="mt-3 mx-10 text-center text-white text-md md:text-lg font-semibold">
                            PLAY FAIR, PLAY SAFE, RESPECT THE GAME
                        </div>
                        <div class="flex flex-col mx-10 md:w-[600px] gap-3 mt-6 text-lg text-white">
                            <div class="flex gap-3 items-center">
                                <div class="shrink-0">
                                    <img src="images/Pickleball Assets/pickleball/blue.png" alt="" class="w-10 h-10 bg-white rounded-full">
                                </div>
                                <div>Proper Court Etiquette must be observed at all times.</div>
                            </div>
                            <div class="flex gap-3 items-center">
                                <div class="shrink-0">
                                    <img src="images/Pickleball Assets/pickleball/blue.png" alt="" class="w-10 h-10 bg-white rounded-full">
                                </div>
                                <div>First come, First serve basis unless scheduled.</div>
                            </div>
                            <div class="flex gap-3 items-center">
                                <div class="shrink-0">
                                    <img src="images/Pickleball Assets/pickleball/blue.png" alt="" class="w-10 h-10 bg-white rounded-full">
                                </div>
                                <div>Wear proper sports attire and non-marking shoes.</div>
                            </div>
                            <div class="flex gap-3 items-center">
                                <div class="shrink-0">
                                    <img src="images/Pickleball Assets/pickleball/blue.png" alt="" class="w-10 h-10 bg-white rounded-full">
                                </div>
                                <div>Respect fellow players, Coaches, and Staff.</div>
                            </div>
                            <div class="flex gap-3 items-center">
                                <div class="shrink-0">
                                    <img src="images/Pickleball Assets/pickleball/blue.png" alt="" class="w-10 h-10 bg-white rounded-full">
                                </div>
                                <div>Outside Food and Drinks Not Allowed. (Personal Tumbler and<br /> Water is allowed)</div>
                            </div>
                            <div class="flex gap-3 items-center">
                                <div class="shrink-0">
                                    <img src="images/Pickleball Assets/pickleball/blue.png" alt="" class="w-10 h-10 bg-white rounded-full">
                                </div>
                                <div>Help keep the court clean and damage-free.</div>
                            </div>
                            <div class="flex gap-3 items-center">
                                <div class="shrink-0">
                                    <img src="images/Pickleball Assets/pickleball/blue.png" alt="" class="w-10 h-10 bg-white rounded-full">
                                </div>
                                <div>Follow staff instructions for everyone's safety.</div>
                            </div>
                        </div>
                    </div>

                    <!-- Court Rules and Etiquette, House Rules -->
                    <div class="flex flex-col gap-12">
                        <div class="flex flex-col">
                            <div class="mx-auto px-6 md:w-150 md:px-15 py-4 rounded-full bg-[#1e4b85] shadow-[6px_6px_0px_#f48a15] text-white text-center text-xl md:text-4xl font-bold">
                                COURT RULES AND ETIQUETTE
                            </div>
                            <div class="mt-3 mx-10 text-center text-white text-md md:text-lg font-semibold">
                                WHERE FUN MEETS RESPECT
                            </div>
                            <div class="flex flex-col mx-10 md:w-[600px] gap-3 mt-6 text-lg text-white">
                                <div class="flex gap-3 items-center">
                                    <div class="shrink-0">
                                        <img src="images/Pickleball Assets/pickleball/green.png" alt="" class="w-10 h-10 bg-white rounded-full">
                                    </div>
                                    <div>Play responsibly, share the court, and showsportsmanship.</div>
                                </div>
                                <div class="flex gap-3 items-center">
                                    <div class="shrink-0">
                                        <img src="images/Pickleball Assets/pickleball/green.png" alt="" class="w-10 h-10 bg-white rounded-full">
                                    </div>
                                    <div>Your cooperation keeps the game enjoyable for everyone.</div>
                                </div>
                            </div>
                        </div>
                        <div class="flex flex-col">
                            <div class="mx-auto px-6 md:w-150 md:px-15 py-4 rounded-full bg-[#1e4b85] shadow-[6px_6px_0px_#f48a15] text-white text-center text-xl md:text-4xl font-bold">
                                HOUSE RULES
                            </div>
                            <div class="mt-3 mx-10 text-center text-white text-md md:text-lg font-semibold">
                                WHERE FUN PLAY SMART. PLAY KIND. PLAY PICKLEBALL WITH RESPECT
                            </div>
                            <div class="flex flex-col mx-10 md:w-[600px] gap-3 mt-6 text-lg text-white
                            0">
                                <div class="flex gap-3 items-center">
                                    <div class="shrink-0">
                                        <img src="images/Pickleball Assets/pickleball/yellow.png" alt="" class="w-10 h-10 bg-white rounded-full">
                                    </div>
                                    <div>By entering the court, you agree to follow all rules and<br /> respect other players.</div>
                                </div>
                                <div class="flex gap-3 items-center">
                                    <div class="shrink-0">
                                        <img src="images/Pickleball Assets/pickleball/yellow.png" alt="" class="w-10 h-10 bg-white rounded-full">
                                    </div>
                                    <div>Let's keep the game fun and safe for all!</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
        </div>
        <div class="relative flex flex-col gap-10 items-center justify-center max-w-full overflow-hidden font-semibold md:h-125 h-210 z-0"
            style="background-image: url('images/Pickleball Assets/pickleball/55.png');
                   background-size: cover;
                   background-position: center;">
                <div class="w-1/2 flex flex-col md:flex-row gap-10 md:gap-20 justify-center items-center">
                        <div class="flex flex-col gap-6">
                             <div class="mx-auto w-75 md:w-150 px-10 py-4 rounded-full bg-[#1e4b85] shadow-[6px_6px_0px_#c7e150] text-white text-center md:text-xl font-bold ">Pickleball Rules</div>
                            <div class="text-sm md:text-lg">Pickleball's simple rules make it easy for anyone to learn and start playing in minutes.</div>
                        </div>

                        <div class="flex flex-col gap-6">
                             <div class="mx-auto w-75 md:w-150 px-10 py-4 rounded-full bg-[#1e4b85] shadow-[6px_6px_0px_#c7e150] text-white text-center md:text-xl font-bold ">All you need to know about Pickleball</div>
                            <div class="text-sm md:text-lg">Pickleball is a fun, fast-growing paddle sport that's easy to learn and exciting for all ages.</div>
                        </div>

                </div>
                <div class="w-1/2 flex flex-col md:flex-row gap-10 md:gap-20 justify-center items-center">
                        <div class="flex flex-col gap-6">
                             <div class="mx-auto w-75 md:w-150 px-10 py-4 rounded-full bg-[#1e4b85] shadow-[6px_6px_0px_#c7e150] text-white text-center md:text-xl font-bold">Your Player Level Skills</div>
                            <div class="text-sm md:text-lg">Sharpening your pickleball skills means improving your control, agility, and strategy to play your best game every time you step on the court.</div>
                        </div>

                        <div class="flex flex-col gap-6">
                             <div class="mx-auto w-75 md:w-150 px-10 py-4 rounded-full bg-[#1e4b85] shadow-[6px_6px_0px_#c7e150] text-white text-center md:text-xl font-bold ">Tips and Strategies in Pickleball</div>
                            <div class="text-sm md:text-lg">Mastering pickleball comes down to smart tips and simple strategies that help you play sharper, faster, and more confidently.</div>
                        </div>

                </div>

        </div>
        <div class="relative max-w-full overflow-hidden pb-10 md:h-screen z-0"
            style="background-image: url('images/Pickleball Assets/pickleball/WhiteBG.jpg');
                   background-size: cover;
                   background-position: center;">

                <div class="mx-auto w-[300px] md:w-[400px] px-20 py-4 rounded-full bg-[#1e4b85] shadow-[6px_6px_0px_#c7e150] text-white text-2xl font-extrabold  mt-20">
                    <div class="flex gap-6 items-center justify-center">
                        <div class="shrink-0">
                            <img src="images/Pickleball Assets/pickleball/pin.png" alt="" class="w-8 h-auto">
                        </div>
                        <div>
                            LOCATION
                        </div>
                    </div>
                </div>
                <div class="flex flex-col mx-10 md:flex-row gap-12 justify-center mt-10">
                    <div class="md:w-1/2">
                        <img src="images/Pickleball Assets/pickleball/map.jpg" alt="" class="object-cover md:w-[1100px] md:h-[600px]">
                    </div>
                    <div class="flex flex-col gap-6 md:w-1/5">
                        <div class="flex gap-3 items-center justify-center bg-[#f37e16] rounded-full text-md px-6 py-4">
                            <div>
                                <img src="images/Pickleball Assets/pickleball/waze.png" alt="" class="w-10 h-10 rounded-full">
                            </div>
                            <div class="font-semibold text-white">Drive with Waze</div>
                        </div>
                        <div class="flex gap-3 items-center justify-center bg-[#f37e16] rounded-full text-md px-6 py-4">
                            <div>
                                <img src="images/Pickleball Assets/pickleball/gmaps.png" alt="" class="w-8 h-8 rounded-full">
                            </div>
                            <div class="font-semibold text-white">Drive with Google Maps</div>
                        </div>
                        <div class="flex flex-col">
                            <div class="flex gap-3 items-center justify-center text-md px-6 py-4">
                                <div class="p-3 rounded-2xl bg-[#1e4b85]">
                                    <img src="images/Pickleball Assets/pickleball/FB.png" alt="" class="w-8 h-8">
                                </div>
                                <div class="p-3 rounded-2xl bg-[#1e4b85]">
                                    <img src="images/Pickleball Assets/pickleball/INSTA.png" alt="" class="w-8 h-8">
                                </div>
                                <div class="p-3 rounded-2xl bg-[#1e4b85]">
                                    <img src="images/Pickleball Assets/pickleball/UTUBE.png" alt="" class="w-8 h-8">
                                </div>
                                <div class="p-3 rounded-2xl bg-[#1e4b85]">
                                    <img src="images/Pickleball Assets/pickleball/tiktox.png" alt="" class="w-8 h-8">
                                </div>
                            </div>
                            <div class="text-lg text-[#274e7f] text-center font-semibold">
                                @camsurpickleball
                            </div>
                        </div>
                        <div class="flex gap-3 items-center">
                            <div class="shrink-0">
                                <img src="images/Pickleball Assets/pickleball/pinn.png" alt="" class="w-8 h-10"
                                     style="filter: invert(19%) sepia(94%) saturate(1831%) hue-rotate(188deg) brightness(91%) contrast(101%);">
                            </div>
                            <div class="text-lg text-[#274e7f] font-semibold">
                                Fuerte CamSur Sports Complex, Capitol Complex, Cadlan, Pili, Camarines Sur.
                            </div>
                        </div>
                        <div class="flex gap-3 items-center">
                            <div class="shrink-0">
                                <img src="images/Pickleball Assets/pickleball/call.png" alt="" class="w-8 h-8"
                                     style="filter: invert(19%) sepia(94%) saturate(1831%) hue-rotate(188deg) brightness(91%) contrast(101%);">
                            </div>
                            <div class="text-lg text-[#274e7f] font-semibold">
                                +63 918 905 2392
                            </div>
                        </div>
                        <div class="flex gap-3 items-center">
                            <div class="shrink-0">
                                <img src="images/Pickleball Assets/pickleball/message.png" alt="" class="w-8 h-6"
                                     style="filter: invert(19%) sepia(94%) saturate(1831%) hue-rotate(188deg) brightness(91%) contrast(101%);">
                            </div>
                            <div class="text-lg text-[#274e7f] font-semibold">
                                camsurpickleball@gmail.com
                            </div>
                        </div>
                        <div class="flex gap-3 items-center">
                            <div class="shrink-0">
                                <img src="images/Pickleball Assets/pickleball/oras.png" alt="" class="w-8 h-8"
                                     style="filter: brightness(0) invert(20%) sepia(55%) saturate(3000%) hue-rotate(185deg) brightness(95%) contrast(105%);">
                            </div>
                            <div class="text-lg text-[#274e7f] font-semibold">
                                Monday - Sunday - 6AM to 10PM
                            </div>
                        </div>
                    </div>
                </div>


            <!-- <div class="absolute z-10 inset-0 w-screen items-center h-full object-cover bg-black/30">
                <img
                    src="images/Gota Assets/GOTA-White.png"
                    alt="Camsur Landscape"
                    class="mx-auto w-2xl h-auto mt-30"
                />
            </div> -->
        </div>
    </div>
</template>

<style>
.swiper-button-next {
    right: 2rem;
    color: #c7e150;
}
.swiper-button-prev {
    left: 2rem;
    color: #c7e150;
}
.swiper-pagination-bullet {
    width: 8px;
    height: 8px;
    border-radius: 9999px;
    transition: all 0.3s ease;
}
.swiper-pagination-bullet-active {
    width: 20px;
    background-color: #c7e150;
}



</style>