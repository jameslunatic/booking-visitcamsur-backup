<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue';
import Card from '@/components/ui/card/Card.vue';
import CardContent from '@/components/ui/card/CardContent.vue';
import CardDescription from '@/components/ui/card/CardDescription.vue';
import CardTitle from '@/components/ui/card/CardTitle.vue';
import { ref } from 'vue';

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


const images = [
    'images/Pickleball Assets/caro-1.jpg',
    'images/Pickleball Assets/caro-2.jpg',
    'images/Pickleball Assets/caro-3.jpg',
    'images/Pickleball Assets/caro-4.jpg',
  ]

  let current = 0

  const mainImage = document.getElementById('mainImage')
  const thumbnails = document.querySelectorAll('.thumbnail')

  function updateCarousel() {
    mainImage.src = images[current]

    thumbnails.forEach((thumb, index) => {
      thumb.classList.toggle('opacity-70', index !== current)
      thumb.classList.toggle('border-white', index === current)
    })
  }

  function nextSlide() {
    current = (current + 1) % images.length
    updateCarousel()
  }

  function prevSlide() {
    current = (current - 1 + images.length) % images.length
    updateCarousel()
  }

  function setSlide(index) {
    current = index
    updateCarousel()
  }


</script>
<template>
    <meta name="viewport"
      content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <div class="flex min-h-screen flex-col overflow-x-hidden" style="overflow:hidden;">
        <AppHeader :user="user" :isLoading="isLoadingUser" />
        <div class="relative max-w-full overflow-hidden h-screen z-10 md:-mt-22">
            <div class="absolute z-10 inset-0 w-screen h-full object-cover">    
                <img
                    src="images/Pickleball Assets/bg-1.jpg"
                    :alt="categoryData?.name || ''"
                    class="absolute inset-0 w-full h-full object-cover"
                />
            </div>
            <div class="absolute z-10 inset-0 w-screen items-center justify-center h-full object-cover bg-black/10">
                <img
                    src="images/Pickleball Assets/Pickleball.png"
                    alt="Camsur Landscape"
                    class="mx-auto w-2xl h-auto mt-50"
                />
            </div>
        </div>
        <!-- Intro -->
        <div class="relative max-w-full overflow-hidden h-100 z-0 bg-amber-600">
            <div class="absolute z-10 h-full justify-center items-center flex flex-col space-y-6">    
                <div class="text-white text-lg md:text-2xl leading-relaxed mx-20 ">
                    Pickleball Club is a vibrant and inclusive association dedicated to
                    fostering community, competition, and a lifelong love for the sport of
                    pickleball. Bringing together players of all ages and skill levels, the
                    club provides a welcoming environment where members can learn, play, and
                    grow both on and off the court.
                </div>
                
            </div>
        </div>
        <!-- Label -->
        <div class="relative max-w-full mx-auto overflow-hidden z-10 -mt-10 -mb-12">
            <div class="px-50 py-6 rounded-4xl bg-[#C73119] text-white text-3xl font-semibold">
                REGISTER A GAME TODAY
            </div>
        </div>

        <!-- Pickleball Calendar: TO BE FOLLOWED -->
        <div class="relative max-w-full overflow-hidden min-h-screen py-20 z-0">

    <!-- Header -->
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

    <!-- Days row -->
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

  <!-- Events grid -->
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

</div>


        <!-- INTRO: Membership Packages -->
        <div class="relative overflow-hidden h-[700px] z-10 bg-[#2D95F6] text-white">
            <div class="absolute z-10 w-full h-full justify-center flex flex-col space-y-10">    
                <div class="text-center text-6xl font-bold">Play Smarter, Play Stronger<br />With a Pickleball Club<br />Membership</div>
                <div class="text-center text-2xl">Become part of the pickleball family-join today for<br>exclusive perks and essential resources.</div>
                <div class="mx-auto mt-20 px-20 py-6 rounded-4xl bg-[#C73119] text-white text-3xl font-semibold cursor-pointer hover:bg-red-700">
                    SEE OUR MEMBERSHIP PACKAGES
                </div>
            </div>
            
        </div>

        <!-- Watch Live Tournaments -->
        <div class="relative min-h-screen">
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
        <div class="relative max-w-full h-200 z-0 bg-amber-600">
            <!-- Carousel container -->
            <div class="max-w-6xl mx-auto relative mt-15">

                <!-- Main image -->
                <div class="relative">
                <img
                    id="mainImage"
                    src="images/Pickleball Assets/caro-1.jpg"
                    class="w-full h-150 rounded-lg object-cover"
                />

                <!-- Left arrow -->
                <button
                    onclick="prevSlide()"
                    class="absolute left-4 top-1/2 -translate-y-1/2
                        w-12 h-12 rounded-full
                        bg-orange-500 text-white text-2xl
                        flex items-center justify-center"
                >
                    ‹
                </button>

                <!-- Right arrow -->
                <button
                    onclick="nextSlide()"
                    class="absolute right-4 top-1/2 -translate-y-1/2
                        w-12 h-12 rounded-full
                        bg-orange-500 text-white text-2xl
                        flex items-center justify-center"
                >
                    ›
                </button>
                </div>

                <!-- Thumbnails -->
                <div class="flex justify-center gap-4 mt-6">
                <img
                    onclick="setSlide(0)"
                    src="images/Pickleball Assets/caro-1.jpg"
                    class="thumbnail w-24 h-16 object-cover rounded cursor-pointer border-2 border-white"
                />
                <img
                    onclick="setSlide(1)"
                    src="images/Pickleball Assets/caro-1.jpg"
                    class="thumbnail w-24 h-16 object-cover rounded cursor-pointer opacity-70"
                />
                <img
                    onclick="setSlide(2)"
                    src="images/Pickleball Assets/caro-1.jpg"
                    class="thumbnail w-24 h-16 object-cover rounded cursor-pointer opacity-70"
                />
                <img
                    onclick="setSlide(3)"
                    src="images/Pickleball Assets/caro-1.jpg"
                    class="thumbnail w-24 h-16 object-cover rounded cursor-pointer opacity-70"
                />
                </div>

            </div>

        </div>
        <div class="relative max-w-full overflow-hidden h-[1100px] z-0">
            <div class="absolute z-10 h-full">    
                <img
                    src="images/Gota Assets/bg-3.jpg"
                    :alt="categoryData?.name || ''"
                    class="h-full object-cover"
                />
            </div>
             <div class="absolute z-10 inset-0 w-screen items-center h-full object-cover px-20 mt-20">
                <div class="flex">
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
                </div>
                <div class="font-semibold text-5xl text-center w-full mt-15">Pickleball Starts Here</div>
                <div class="flex gap-10 justify-center items-center mt-10">
                    <img src="images/Pickleball Assets/9.jpg" alt="" class="w-1/3">
                    <img src="images/Pickleball Assets/10.jpg" alt="" class="w-1/3">
                </div>
                <div class="mt-10 text-center mx-170 px-8 py-6 rounded-full bg-[#C73119] text-white text-2xl font-semibold cursor-pointer hover:bg-red-700">
                    VIEW COURTS
                </div>
            </div>
        </div>
        <div class="relative max-w-full overflow-hidden h-100 z-0 bg-amber-600">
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
        </div>
        <div class="relative max-w-full overflow-hidden h-100 items-center z-0">
            <div class="absolute z-10 h-full">    
                <img
                    src="images/Gota Assets/bg-3.jpg"
                    :alt="categoryData?.name || ''"
                />
            </div>
            <div class="absolute z-10 inset-0 w-screen items-center h-full object-cover px-20 mt-30">
                <div class="font-semibold text-5xl">Learn More About Pickleball</div>
                <div class="text-2xl mt-10">
                    Pickleball is pure, infectious fun—the kind that gets you smiling before
      you even realize it. With its easy-to-learn rules, quick rallies, and
      lighthearted energy, the game brings out everyone’s playful side.
                </div>
            </div>
        </div>
        <div class="relative max-w-full overflow-hidden h-125 z-0 bg-gray-100">
            <div class="absolute z-10 grid grid-cols-2 gap-10 h-full w-full justify-center items-center px-25">    
                <div class="flex flex-col gap-20 justify-center items-center ">
                    <div class="flex gap-20">
                        <img
                        src="images/Pickleball Assets/icon-1.png"
                        :alt="categoryData?.name || ''"
                        class="w-20 h-auto"
                        />
                        <div>
                            <div class="text-3xl font-semibold">Pickleball Rules</div>
                            <div class="text-lg">Pickleball's simple rules make it easy for anyone to learn and start playing in minutes.</div>
                        </div>
                    </div>
                    <div class="flex gap-18">
                        <img
                        src="images/Pickleball Assets/icon-2.png"
                        :alt="categoryData?.name || ''"
                        class="w-20 h-auto"
                        />
                        <div>
                            <div class="text-3xl font-semibold">All you need to know about Pickleball</div>
                            <div class="text-lg">Pickleball is a fun, fast-growing paddle sport that's easy to learn and exciting for all ages.</div>
                        </div>
                    </div>
                    
                </div>
                <div class="flex flex-col gap-20 justify-center items-center ">
                    <div class="flex gap-20">
                        <img
                        src="images/Pickleball Assets/icon-3.png"
                        :alt="categoryData?.name || ''"
                        class="w-20 h-auto"
                        />
                        <div>
                            <div class="text-3xl font-semibold">Your Player Level Skills</div>
                            <div class="text-lg">Sharpening your pickleball skills means improving your control, agility, and strategy to play your best game every time you step on the court.</div>
                        </div>
                    </div>
                    <div class="flex gap-18">
                        <img
                        src="images/Pickleball Assets/icon-4.png"
                        :alt="categoryData?.name || ''"
                        class="w-20 h-auto"
                        />
                        <div>
                            <div class="text-3xl font-semibold">Tips and Strategies in Pickleball</div>
                            <div class="text-lg">Mastering pickleball comes down to smart tips and simple strategies that help you play sharper, faster, and more confidently.</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="relative max-w-full overflow-hidden h-screen z-0">
            <div class="absolute z-10 h-full">    
                <img
                    src="images/Gota Assets/bg-3.jpg"
                    :alt="categoryData?.name || ''"
                />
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
