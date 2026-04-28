<script setup lang="ts">
import { Head, Link } from '@inertiajs/vue3';
import AppHeader from '@/components/AppHeader.vue';
import AppFooter from '@/components/AppFooter.vue';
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
        console.log(user.value)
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
        class="relative flex min-h-screen flex-col bg-gradient-to-b from-[var(--color-skyblue)] via-[var(--color-skyblue-light)] to-transparen"
        style="background: linear-gradient(to bottom, var(--color-skyblue) 0%, var(--color-skyblue-light) 30%, transparent 60%)"
    >
        <!-- Background Image Overlay -->
        <div
            class="pointer-events-none absolute top-0 left-0 h-96 w-full bg-cover bg-center bg-no-repeat opacity-30"
            style="background-image: url('/images/bgg.png')"
        ></div>

        <Head title="How to Get Here?" />

        <AppHeader :user="user" :isLoading="isLoadingUser"/>

        <section class="container font-sans mx-auto mt-4 md:mt-6">
        <div class="flex min-h-screen flex-col mx-10 py-8 relative z-10 ">
            <h1 class="text-3xl font-bold text-gray-800 mb-10">Travel by Provincial Bus</h1>
            <div class="flex flex-col md:flex-row items-center gap-4">
                <!-- <p class="text-gray-600">Discover the best ways to reach our destination, whether by air, bus, or private vehicle. Plan your trip with ease and enjoy a seamless travel experience.</p> -->
                <div class="w-full md:w-1/2  flex flex-col bg-white rounded-3xl shadow-lg p-6">
                    <div class="p-4 rounded-full bg-skyblue w-fit mb-3">
                        <svg class="w-6 h-auto md:w-10 md:h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M11 8V13H16" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                    <div>Average Travel Time</div>
                    <div class="font-semibold md:text-3xl">8 to 10 Hours</div>
                </div>
                <div class="w-full md:w-1/2 flex flex-col bg-white rounded-3xl shadow-lg p-6">
                    <div class="p-4 rounded-full bg-skyblue w-fit mb-3"> 
                        <svg class="w-6 h-auto md:w-10 md:h-10" viewBox="0 0 65 73" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M64.0086 30.0001H63.9976L64.0086 30.0201C64.0086 30.0201 64.2896 40.0001 55.0086 40.0001H11.0086C11.0086 40.0001 6.00864 40.2501 6.00864 44.0001V56.0001C6.00864 56.0101 6.00864 56.0101 6.00864 56.0201C6.00864 59.7601 11.0086 60.0101 11.0086 60.0101H18.0086V60.0001H43.3206C43.9205 57.5507 45.3818 55.399 47.4375 53.9383C49.4932 52.4777 52.006 51.8055 54.5164 52.045C57.0268 52.2845 59.3671 53.4196 61.1096 55.2425C62.8521 57.0655 63.8802 59.4546 64.0062 61.9732C64.1321 64.4919 63.3474 66.9719 61.7954 68.9596C60.2435 70.9473 58.028 72.31 55.554 72.7987C53.08 73.2874 50.5128 72.8693 48.3217 71.6209C46.1305 70.3726 44.4618 68.3775 43.6206 66.0001H9.00864C-0.272358 66.0001 0.00864182 56.0201 0.00864182 56.0201L0.0196434 56.0001H0.00864182V44.0001C0.00864182 44.0001 -0.272358 34.0001 9.00864 34.0001H53.0086V34.0101C53.0086 34.0101 58.0086 33.7601 58.0086 30.0201C58.0086 30.0101 58.0086 30.0101 58.0086 30.0001V18.0001C58.0086 14.2501 53.0086 14.0001 53.0086 14.0001H20.3986C19.5575 16.3775 17.8888 18.3726 15.6976 19.6209C13.5065 20.8693 10.9392 21.2874 8.46525 20.7987C5.99126 20.31 3.77579 18.9473 2.22385 16.9596C0.671908 14.9719 -0.112823 12.4919 0.0131088 9.97324C0.139041 7.4546 1.16722 5.0655 2.9097 3.24253C4.65217 1.41956 6.99253 0.284492 9.50292 0.0450216C12.0133 -0.194449 14.526 0.477678 16.5817 1.93833C18.6374 3.39899 20.0988 5.55069 20.6986 8.0001H55.0086C64.2896 8.0001 64.0086 18.0001 64.0086 18.0001V30.0001Z" fill="white"/>
                        </svg>
                    </div>
                    <div>Distance from Manila</div>
                    <div class="font-semibold md:text-3xl">~400 Kilometers</div>
                </div>
            </div>
            <div class="text-2xl items-start font-bold mt-10">Trip Overview</div>
             <div class="flex h-100 items-center justify-center">
                <div class="flex md:flex-row items-center">
                    <div class="flex flex-col gap-6 items-center justify-center">
                        <div class="p-4 rounded-full bg-skyblue w-fit"> 
                            <svg class="w-6 h-auto md:w-10 md:h-10" viewBox="0 0 65 73" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M64.0086 30.0001H63.9976L64.0086 30.0201C64.0086 30.0201 64.2896 40.0001 55.0086 40.0001H11.0086C11.0086 40.0001 6.00864 40.2501 6.00864 44.0001V56.0001C6.00864 56.0101 6.00864 56.0101 6.00864 56.0201C6.00864 59.7601 11.0086 60.0101 11.0086 60.0101H18.0086V60.0001H43.3206C43.9205 57.5507 45.3818 55.399 47.4375 53.9383C49.4932 52.4777 52.006 51.8055 54.5164 52.045C57.0268 52.2845 59.3671 53.4196 61.1096 55.2425C62.8521 57.0655 63.8802 59.4546 64.0062 61.9732C64.1321 64.4919 63.3474 66.9719 61.7954 68.9596C60.2435 70.9473 58.028 72.31 55.554 72.7987C53.08 73.2874 50.5128 72.8693 48.3217 71.6209C46.1305 70.3726 44.4618 68.3775 43.6206 66.0001H9.00864C-0.272358 66.0001 0.00864182 56.0201 0.00864182 56.0201L0.0196434 56.0001H0.00864182V44.0001C0.00864182 44.0001 -0.272358 34.0001 9.00864 34.0001H53.0086V34.0101C53.0086 34.0101 58.0086 33.7601 58.0086 30.0201C58.0086 30.0101 58.0086 30.0101 58.0086 30.0001V18.0001C58.0086 14.2501 53.0086 14.0001 53.0086 14.0001H20.3986C19.5575 16.3775 17.8888 18.3726 15.6976 19.6209C13.5065 20.8693 10.9392 21.2874 8.46525 20.7987C5.99126 20.31 3.77579 18.9473 2.22385 16.9596C0.671908 14.9719 -0.112823 12.4919 0.0131088 9.97324C0.139041 7.4546 1.16722 5.0655 2.9097 3.24253C4.65217 1.41956 6.99253 0.284492 9.50292 0.0450216C12.0133 -0.194449 14.526 0.477678 16.5817 1.93833C18.6374 3.39899 20.0988 5.55069 20.6986 8.0001H55.0086C64.2896 8.0001 64.0086 18.0001 64.0086 18.0001V30.0001Z" fill="white"/>
                            </svg>
                        </div>
                        <div class="flex flex-col gap-2 w-50">
                            <span class="font-semibold">Metro Manila</span>
                            <span>Start your journey early to avoid city traffic. Head south via SLEX (South Luzon Expressway) and connect to STAR Tollway.</span>
                        </div>
                    </div>
                    <div class="flex h-1 bg-slate-400 px-6"></div>
                    <div class="p-4 rounded-full bg-skyblue w-fit "> 
                        <svg class="w-6 h-auto md:w-10 md:h-10" viewBox="0 0 65 73" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M64.0086 30.0001H63.9976L64.0086 30.0201C64.0086 30.0201 64.2896 40.0001 55.0086 40.0001H11.0086C11.0086 40.0001 6.00864 40.2501 6.00864 44.0001V56.0001C6.00864 56.0101 6.00864 56.0101 6.00864 56.0201C6.00864 59.7601 11.0086 60.0101 11.0086 60.0101H18.0086V60.0001H43.3206C43.9205 57.5507 45.3818 55.399 47.4375 53.9383C49.4932 52.4777 52.006 51.8055 54.5164 52.045C57.0268 52.2845 59.3671 53.4196 61.1096 55.2425C62.8521 57.0655 63.8802 59.4546 64.0062 61.9732C64.1321 64.4919 63.3474 66.9719 61.7954 68.9596C60.2435 70.9473 58.028 72.31 55.554 72.7987C53.08 73.2874 50.5128 72.8693 48.3217 71.6209C46.1305 70.3726 44.4618 68.3775 43.6206 66.0001H9.00864C-0.272358 66.0001 0.00864182 56.0201 0.00864182 56.0201L0.0196434 56.0001H0.00864182V44.0001C0.00864182 44.0001 -0.272358 34.0001 9.00864 34.0001H53.0086V34.0101C53.0086 34.0101 58.0086 33.7601 58.0086 30.0201C58.0086 30.0101 58.0086 30.0101 58.0086 30.0001V18.0001C58.0086 14.2501 53.0086 14.0001 53.0086 14.0001H20.3986C19.5575 16.3775 17.8888 18.3726 15.6976 19.6209C13.5065 20.8693 10.9392 21.2874 8.46525 20.7987C5.99126 20.31 3.77579 18.9473 2.22385 16.9596C0.671908 14.9719 -0.112823 12.4919 0.0131088 9.97324C0.139041 7.4546 1.16722 5.0655 2.9097 3.24253C4.65217 1.41956 6.99253 0.284492 9.50292 0.0450216C12.0133 -0.194449 14.526 0.477678 16.5817 1.93833C18.6374 3.39899 20.0988 5.55069 20.6986 8.0001H55.0086C64.2896 8.0001 64.0086 18.0001 64.0086 18.0001V30.0001Z" fill="white"/>
                        </svg>
                    </div>
                    <div class="flex h-1 bg-slate-400 px-6"></div>
                    <div class="p-4 rounded-full bg-skyblue w-fit"> 
                        <svg class="w-6 h-auto md:w-10 md:h-10" viewBox="0 0 65 73" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M64.0086 30.0001H63.9976L64.0086 30.0201C64.0086 30.0201 64.2896 40.0001 55.0086 40.0001H11.0086C11.0086 40.0001 6.00864 40.2501 6.00864 44.0001V56.0001C6.00864 56.0101 6.00864 56.0101 6.00864 56.0201C6.00864 59.7601 11.0086 60.0101 11.0086 60.0101H18.0086V60.0001H43.3206C43.9205 57.5507 45.3818 55.399 47.4375 53.9383C49.4932 52.4777 52.006 51.8055 54.5164 52.045C57.0268 52.2845 59.3671 53.4196 61.1096 55.2425C62.8521 57.0655 63.8802 59.4546 64.0062 61.9732C64.1321 64.4919 63.3474 66.9719 61.7954 68.9596C60.2435 70.9473 58.028 72.31 55.554 72.7987C53.08 73.2874 50.5128 72.8693 48.3217 71.6209C46.1305 70.3726 44.4618 68.3775 43.6206 66.0001H9.00864C-0.272358 66.0001 0.00864182 56.0201 0.00864182 56.0201L0.0196434 56.0001H0.00864182V44.0001C0.00864182 44.0001 -0.272358 34.0001 9.00864 34.0001H53.0086V34.0101C53.0086 34.0101 58.0086 33.7601 58.0086 30.0201C58.0086 30.0101 58.0086 30.0101 58.0086 30.0001V18.0001C58.0086 14.2501 53.0086 14.0001 53.0086 14.0001H20.3986C19.5575 16.3775 17.8888 18.3726 15.6976 19.6209C13.5065 20.8693 10.9392 21.2874 8.46525 20.7987C5.99126 20.31 3.77579 18.9473 2.22385 16.9596C0.671908 14.9719 -0.112823 12.4919 0.0131088 9.97324C0.139041 7.4546 1.16722 5.0655 2.9097 3.24253C4.65217 1.41956 6.99253 0.284492 9.50292 0.0450216C12.0133 -0.194449 14.526 0.477678 16.5817 1.93833C18.6374 3.39899 20.0988 5.55069 20.6986 8.0001H55.0086C64.2896 8.0001 64.0086 18.0001 64.0086 18.0001V30.0001Z" fill="white"/>
                        </svg>
                    </div>
                    <div class="flex h-1 bg-slate-400 px-6"></div>
                    <div class="p-4 rounded-full bg-skyblue w-fit"> 
                        <svg class="w-6 h-auto md:w-10 md:h-10" viewBox="0 0 65 73" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M64.0086 30.0001H63.9976L64.0086 30.0201C64.0086 30.0201 64.2896 40.0001 55.0086 40.0001H11.0086C11.0086 40.0001 6.00864 40.2501 6.00864 44.0001V56.0001C6.00864 56.0101 6.00864 56.0101 6.00864 56.0201C6.00864 59.7601 11.0086 60.0101 11.0086 60.0101H18.0086V60.0001H43.3206C43.9205 57.5507 45.3818 55.399 47.4375 53.9383C49.4932 52.4777 52.006 51.8055 54.5164 52.045C57.0268 52.2845 59.3671 53.4196 61.1096 55.2425C62.8521 57.0655 63.8802 59.4546 64.0062 61.9732C64.1321 64.4919 63.3474 66.9719 61.7954 68.9596C60.2435 70.9473 58.028 72.31 55.554 72.7987C53.08 73.2874 50.5128 72.8693 48.3217 71.6209C46.1305 70.3726 44.4618 68.3775 43.6206 66.0001H9.00864C-0.272358 66.0001 0.00864182 56.0201 0.00864182 56.0201L0.0196434 56.0001H0.00864182V44.0001C0.00864182 44.0001 -0.272358 34.0001 9.00864 34.0001H53.0086V34.0101C53.0086 34.0101 58.0086 33.7601 58.0086 30.0201C58.0086 30.0101 58.0086 30.0101 58.0086 30.0001V18.0001C58.0086 14.2501 53.0086 14.0001 53.0086 14.0001H20.3986C19.5575 16.3775 17.8888 18.3726 15.6976 19.6209C13.5065 20.8693 10.9392 21.2874 8.46525 20.7987C5.99126 20.31 3.77579 18.9473 2.22385 16.9596C0.671908 14.9719 -0.112823 12.4919 0.0131088 9.97324C0.139041 7.4546 1.16722 5.0655 2.9097 3.24253C4.65217 1.41956 6.99253 0.284492 9.50292 0.0450216C12.0133 -0.194449 14.526 0.477678 16.5817 1.93833C18.6374 3.39899 20.0988 5.55069 20.6986 8.0001H55.0086C64.2896 8.0001 64.0086 18.0001 64.0086 18.0001V30.0001Z" fill="white"/>
                        </svg>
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
            <div class="text-2xl items-start font-bold my-4">Travel Tips</div>
            <div class="flex flex-col md:flex-row items-center gap-4">
                <div class="flex flex-col md:w-1/3 bg-white shadow-lg p-4 rounded-xl gap-4">
                    <div class="font-semibold text-lg">Travel Early</div>
                    <div>Leave Manila around 3:00 AM or 4:00 AM to beat the heavy traffic in Laguna and Quezon provinces.</div>
                </div>
                <div class="flex flex-col md:w-1/3 bg-white shadow-lg p-4 rounded-xl gap-4">
                    <div class="font-semibold text-lg">Gas Stops</div>
                    <div>Fill up your tank before entering Andaya Highway, as gas stations and rest stops are limited in that stretch.</div>
                </div>
                <div class="flex flex-col md:w-1/3 bg-white shadow-lg p-4 rounded-xl gap-4">
                    <div class="font-semibold text-lg">Road Conditions</div>
                    <div>Drive carefully along Atimonan and Tagkawayan areas due to winding roads and large provincial buses.</div>
                </div>
            </div>

        </div>
        </section>
        <AppFooter />
    </div>
    
</template>
