<script setup lang="ts">
import { Head, Link } from '@inertiajs/vue3'
import VillasHeader from '../../components/VillasHeader.vue';
import VillasFooter from '../../components/VillasFooter.vue';
import AppFooter from '../../components/AppFooter.vue';
import AppHeader from '../../components/AppHeader.vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { onMounted, ref, computed } from 'vue';

const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

defineOptions({
    name: 'VillaDelRey',
});

const packages = ref<any[]>([]);
const loading = ref(false);
const fetchError = ref<string | null>(null);

const categories = [
    { label: 'VILLAS', room: 'Villa' },
    { label: 'CABINS', room: 'Cabin' },
    { label: 'DWELL', room: 'Dwell' },
    { label: 'CABANA', room: 'Cabana' },
];

// Generic dropdown helpers (single function for all package toggles)
const openMap = ref<Record<number, boolean>>({});

function getAllPackages() {
  console.log("Imported packages");
  return packages.value;

}

function getPackageByTitle(title: string) {
    return packages.value.find((p: any) => p.title === title) || null;
}

function inclusionsByTitle(title: string) {
    const p = getPackageByTitle(title);
    return p && Array.isArray(p.inclusion) ? p.inclusion : [];
}

function isOpenByTitle(title: string) {
    const p = getPackageByTitle(title);
    if (!p) return false;
    return !!openMap.value[p.id];
}

function toggleByTitle(title: string) {
    const p = getPackageByTitle(title);
    if (!p) return;
    openMap.value[p.id] = !openMap.value[p.id];
}

onMounted(async () => {
    loading.value = true;
    fetchError.value = null;
    try {
        const res = await fetch(`${API_BASE}/accommodation-packages/`, {
            headers: { Accept: 'application/json' },
        });

        if (!res.ok) throw new Error(`Failed to fetch: ${res.status} ${res.statusText}`);

        const data = await res.json();
        // API may return { data: [...] } or an array directly
        if (Array.isArray(data.data)) packages.value = data.data;
        else if (Array.isArray(data)) packages.value = data;
        else packages.value = [];

        console.log('Fetched accommodation packages:', packages.value);
    } catch (error) {
        fetchError.value = (error as any)?.message || String(error);
        console.error('Error fetching accommodation packages:', error);
    } finally {
        loading.value = false;
    }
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

            <AppHeader/>

            <!-- <div class="relative z-10 flex flex-col items-center lg:pt-5 xl:pt-10 2xl:pr-6"> -->
            <div class="relative z-10 flex flex-col items-center pt-0 md:pt-0 lg:pt-10 xl:pt-12 2xl:pt-10 pr-6 2xl:pr-10">

                <img
                    src="/images/Villas/logo.png"
                    alt="Logo"
                    class="w-24 h-24 md:w-30 md:h-30 lg:w-48 lg:h-48 xl:w-70 xl:h-70 2xl:w-80 2xl:h-80 object-contain"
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
                                <span>Your home for</span>
                                <span>rest and adventure.</span>
                            </p>

                            <div class="space-y-2">
                                <p class="text-white text-lg">Your lakeside escape to rest and adventure.</p>
                                <p class="text-white text-lg italic">"Relax by the water, live the moment."</p>
                            </div>
                        </div>

                        <!-- Button -->
                        
                        <!-- <Link
                            href="/accommodations"
                            class="px-6 py-3 bg-gradient-to-r from-blue-800 via-blue-500 to-blue-800 hover:from-blue-700 hover:via-blue-400 hover:to-blue-700 text-white font-semibold rounded-full transition w-40 mt-5 md:mt-0 cursor-pointer inline-flex items-center justify-center"
                        >
                            Book Now!
                        </Link> -->
                    </div>
                </div>

            </div>

        </section>

        <!-- section 3 -->
        <section class="p-10 pb-0 w-full relative overflow-hidden">
            <div
                class="absolute inset-0 bg-cover bg-center z-0"
                style="background-image: url('/images/Villas/bg4.jpg');"
            ></div>

            <!-- Overlay -->
            <div class="absolute inset-0 bg-white/50 z-10"></div>

            <!-- Contents (above background & overlay) -->
            <div class="relative z-20 w-full h-full flex items-center justify-center mt-8 md:mt-10 lg:mt-15">
                <div class="w-full h-150 mx-20 mb-10 bg-black/10 rounded-3xl">
                    <Swiper
                            v-if="categories.length > 0"
                            :modules="[Autoplay, Pagination, Navigation]"
                            :slides-per-view="1"
                            :loop="true"
                            :pagination="{ clickable: true }"
                            :autoplay="{ delay: 100000000, disableOnInteraction: false }"
                            :speed="500"
                            :navigation="true"
                            class="w-full h-full rounded-lg overflow-hidden"
                        >
                            
                            <SwiperSlide v-for="(item, index) in categories" :key="`banner-${index}`">
                                <div v-if="item.label === 'VILLAS'">
                                    <div v-for="value in getAllPackages()" :key="value.id">
                                        <div v-if="value.room_type === 'Villa'" class="flex flex-col items-center justify-center gap-6">
                                            <div class="flex w-full h-full items-center justify-center gap-6">
                                                <div class="w-2/3 flex flex-col">
                                                    <div class=" h-full rounded-lg overflow-hidden">
                                                        {{ value.title }}
                                                    </div>
                                                    <div class=" h-full rounded-lg overflow-hidden">
                                                        {{ value.description }}
                                                    </div>
                                                    <div class="flex px-10 py-6 gap-4 items-center justify-center text-center">
                                                        <div v-for="item in value.inclusion.slice(0, 5)" :key="item" class="w-full h-50  bg-black/80 text-center rounded-lg line-clamp-3 overflow-hidden">
                                                            {{ item.title }}
                                                        </div>
                                                    </div>
                                                </div>
                                                <Swiper
                                                    :modules="[Autoplay]"
                                                    :slides-per-view="1"
                                                    :loop="true"
                                                    :pagination="{ clickable: true }"
                                                    :autoplay="{ delay: 1000, disableOnInteraction: false }"
                                                    :speed="500"
                                                    
                                                    class="w-1/2 h-3/4 rounded-lg overflow-hidden"
                                                >
                                                    <SwiperSlide v-for="(image, imgIndex) in value.images" :key="`villa-${value.id}-img-${imgIndex}`">
                                                        <img
                                                            :src="image.url"
                                                            :alt="`Image ${imgIndex + 1} of ${value.title}`"
                                                            class="w-full h-full object-cover object-center"
                                                            loading="lazy"
                                                        />
                                                    </SwiperSlide>
                                                </Swiper>
                                            </div>
                                            <div class="flex items-center justify-center gap-6 py-15">
                                                <div v-for="item in value.inclusion.slice(5, 11)" :key="item" class="w-full h-full text-center rounded-lg overflow-hidden">
                                                    {{ item.title }}
                                                </div>
                                            </div>
                                        </div>
                                        
                                    <!-- <div class="flex flex-col ">
                                        <div class="flex justify-center w-full h-full">
                                            <div class="w-1/2 flex flex-col">
                                                <p class=" m-4 px-6 py-3 bg-gradient-to-r from-yellow-600 via-yellow-300 to-yellow-600 text-blue-900 font-bold rounded-full w-45 md:w-60 text-center text-xl cursor-default">
                                                    VILLAS
                                                </p>
                                                <p class="m-4 mx-6 text-lg text-gray-800">Experience the epitome of lakeside luxury with our exclusive villas, where every moment is a blend of comfort and adventure. Nestled in serene surroundings, our villas offer a perfect retreat for those seeking relaxation and excitement by the water. Whether you're unwinding on the private deck or exploring nearby activities, our villas provide an unforgettable escape to rest and adventure.</p>
                                                <div class="flex mx-6 gap-4 items-center justify-center text-center">
                                                    <div class="flex flex-col items-center justify-center w-1/5 gap-4 border border-black py-10">
                                                        <svg width="60" height="60" viewBox="0 0 569 568" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path fill-rule="evenodd" clip-rule="evenodd" d="M284.02 0C127.16 0 0 127.142 0 284C0 440.858 127.16 568 284.02 568C440.88 568 568.03 440.85 568.03 284C568.03 127.15 440.88 0 284.02 0Z" fill="#45C0E6"/>
                                                        <path fill-rule="evenodd" clip-rule="evenodd" d="M450.228 394.123H429.778V348.839C429.778 348.839 429.408 341.539 416.638 341.539H144.948C144.948 341.539 137.648 342.351 137.648 351.764V394.126H115.738V341.536C115.738 341.536 131.878 294.201 144.948 278.727C146.688 276.669 172.218 252.435 285.178 252.435C398.138 252.435 423.938 280.188 423.938 280.188C423.938 280.188 442.458 311.879 450.228 335.693C450.888 337.689 450.228 394.123 450.228 394.123ZM397.648 237.828C397.508 233.15 397.648 214.457 397.648 214.457C397.648 214.457 400.758 196.929 347.988 196.929C288.918 196.929 292.478 212.997 292.478 212.997V224.682H274.948V212.997C274.948 212.997 272.648 196.929 219.448 196.929C166.248 196.929 169.778 212.997 169.778 212.997V237.828L146.408 249.513V177.94C146.408 177.94 145.688 161.873 161.018 161.873H407.868C407.868 161.873 421.018 164.708 421.018 176.48V249.513C414.16 243.982 406.188 239.997 397.648 237.828ZM181.468 366.367H385.958C386.918 366.366 387.868 366.555 388.754 366.921C389.641 367.288 390.446 367.825 391.125 368.503C391.804 369.181 392.342 369.986 392.71 370.872C393.078 371.758 393.268 372.708 393.268 373.667V412.429C393.269 413.389 393.08 414.34 392.713 415.227C392.346 416.114 391.807 416.92 391.128 417.599C390.45 418.278 389.643 418.817 388.756 419.184C387.869 419.551 386.918 419.74 385.958 419.739H372.818C371.859 419.739 370.909 419.55 370.022 419.182C369.136 418.815 368.331 418.276 367.653 417.597C366.975 416.918 366.437 416.113 366.071 415.226C365.705 414.339 365.517 413.389 365.518 412.429V394.119H201.918V414.569C201.918 416.505 201.149 418.362 199.78 419.731C198.411 421.1 196.554 421.869 194.618 421.869H181.468C179.532 421.869 177.675 421.1 176.306 419.731C174.937 418.362 174.168 416.505 174.168 414.569V373.673C174.167 372.714 174.356 371.764 174.722 370.878C175.089 369.991 175.626 369.186 176.304 368.507C176.982 367.829 177.787 367.291 178.673 366.923C179.559 366.556 180.509 366.367 181.468 366.367Z" fill="white"/>
                                                        </svg>
                                                        Inclusion 1
                                                    </div>
                                                    <div class="flex flex-col items-center justify-center w-1/5 gap-4 border border-black py-10">
                                                        <svg width="60" height="60" viewBox="0 0 569 568" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path fill-rule="evenodd" clip-rule="evenodd" d="M284.02 0C127.16 0 0 127.142 0 284C0 440.858 127.16 568 284.02 568C440.88 568 568.03 440.85 568.03 284C568.03 127.15 440.88 0 284.02 0Z" fill="#45C0E6"/>
                                                        <path fill-rule="evenodd" clip-rule="evenodd" d="M450.228 394.123H429.778V348.839C429.778 348.839 429.408 341.539 416.638 341.539H144.948C144.948 341.539 137.648 342.351 137.648 351.764V394.126H115.738V341.536C115.738 341.536 131.878 294.201 144.948 278.727C146.688 276.669 172.218 252.435 285.178 252.435C398.138 252.435 423.938 280.188 423.938 280.188C423.938 280.188 442.458 311.879 450.228 335.693C450.888 337.689 450.228 394.123 450.228 394.123ZM397.648 237.828C397.508 233.15 397.648 214.457 397.648 214.457C397.648 214.457 400.758 196.929 347.988 196.929C288.918 196.929 292.478 212.997 292.478 212.997V224.682H274.948V212.997C274.948 212.997 272.648 196.929 219.448 196.929C166.248 196.929 169.778 212.997 169.778 212.997V237.828L146.408 249.513V177.94C146.408 177.94 145.688 161.873 161.018 161.873H407.868C407.868 161.873 421.018 164.708 421.018 176.48V249.513C414.16 243.982 406.188 239.997 397.648 237.828ZM181.468 366.367H385.958C386.918 366.366 387.868 366.555 388.754 366.921C389.641 367.288 390.446 367.825 391.125 368.503C391.804 369.181 392.342 369.986 392.71 370.872C393.078 371.758 393.268 372.708 393.268 373.667V412.429C393.269 413.389 393.08 414.34 392.713 415.227C392.346 416.114 391.807 416.92 391.128 417.599C390.45 418.278 389.643 418.817 388.756 419.184C387.869 419.551 386.918 419.74 385.958 419.739H372.818C371.859 419.739 370.909 419.55 370.022 419.182C369.136 418.815 368.331 418.276 367.653 417.597C366.975 416.918 366.437 416.113 366.071 415.226C365.705 414.339 365.517 413.389 365.518 412.429V394.119H201.918V414.569C201.918 416.505 201.149 418.362 199.78 419.731C198.411 421.1 196.554 421.869 194.618 421.869H181.468C179.532 421.869 177.675 421.1 176.306 419.731C174.937 418.362 174.168 416.505 174.168 414.569V373.673C174.167 372.714 174.356 371.764 174.722 370.878C175.089 369.991 175.626 369.186 176.304 368.507C176.982 367.829 177.787 367.291 178.673 366.923C179.559 366.556 180.509 366.367 181.468 366.367Z" fill="white"/>
                                                        </svg>
                                                        Inclusion 1
                                                    </div>
                                                    <div class="flex flex-col items-center justify-center w-1/5 gap-4 border border-black py-10">
                                                        <svg width="60" height="60" viewBox="0 0 569 568" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path fill-rule="evenodd" clip-rule="evenodd" d="M284.02 0C127.16 0 0 127.142 0 284C0 440.858 127.16 568 284.02 568C440.88 568 568.03 440.85 568.03 284C568.03 127.15 440.88 0 284.02 0Z" fill="#45C0E6"/>
                                                        <path fill-rule="evenodd" clip-rule="evenodd" d="M450.228 394.123H429.778V348.839C429.778 348.839 429.408 341.539 416.638 341.539H144.948C144.948 341.539 137.648 342.351 137.648 351.764V394.126H115.738V341.536C115.738 341.536 131.878 294.201 144.948 278.727C146.688 276.669 172.218 252.435 285.178 252.435C398.138 252.435 423.938 280.188 423.938 280.188C423.938 280.188 442.458 311.879 450.228 335.693C450.888 337.689 450.228 394.123 450.228 394.123ZM397.648 237.828C397.508 233.15 397.648 214.457 397.648 214.457C397.648 214.457 400.758 196.929 347.988 196.929C288.918 196.929 292.478 212.997 292.478 212.997V224.682H274.948V212.997C274.948 212.997 272.648 196.929 219.448 196.929C166.248 196.929 169.778 212.997 169.778 212.997V237.828L146.408 249.513V177.94C146.408 177.94 145.688 161.873 161.018 161.873H407.868C407.868 161.873 421.018 164.708 421.018 176.48V249.513C414.16 243.982 406.188 239.997 397.648 237.828ZM181.468 366.367H385.958C386.918 366.366 387.868 366.555 388.754 366.921C389.641 367.288 390.446 367.825 391.125 368.503C391.804 369.181 392.342 369.986 392.71 370.872C393.078 371.758 393.268 372.708 393.268 373.667V412.429C393.269 413.389 393.08 414.34 392.713 415.227C392.346 416.114 391.807 416.92 391.128 417.599C390.45 418.278 389.643 418.817 388.756 419.184C387.869 419.551 386.918 419.74 385.958 419.739H372.818C371.859 419.739 370.909 419.55 370.022 419.182C369.136 418.815 368.331 418.276 367.653 417.597C366.975 416.918 366.437 416.113 366.071 415.226C365.705 414.339 365.517 413.389 365.518 412.429V394.119H201.918V414.569C201.918 416.505 201.149 418.362 199.78 419.731C198.411 421.1 196.554 421.869 194.618 421.869H181.468C179.532 421.869 177.675 421.1 176.306 419.731C174.937 418.362 174.168 416.505 174.168 414.569V373.673C174.167 372.714 174.356 371.764 174.722 370.878C175.089 369.991 175.626 369.186 176.304 368.507C176.982 367.829 177.787 367.291 178.673 366.923C179.559 366.556 180.509 366.367 181.468 366.367Z" fill="white"/>
                                                        </svg>
                                                        Inclusion 1
                                                    </div>
                                                    <div class="flex flex-col items-center justify-center w-1/5 gap-4 border border-black py-10">
                                                        <svg width="60" height="60" viewBox="0 0 569 568" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path fill-rule="evenodd" clip-rule="evenodd" d="M284.02 0C127.16 0 0 127.142 0 284C0 440.858 127.16 568 284.02 568C440.88 568 568.03 440.85 568.03 284C568.03 127.15 440.88 0 284.02 0Z" fill="#45C0E6"/>
                                                        <path fill-rule="evenodd" clip-rule="evenodd" d="M450.228 394.123H429.778V348.839C429.778 348.839 429.408 341.539 416.638 341.539H144.948C144.948 341.539 137.648 342.351 137.648 351.764V394.126H115.738V341.536C115.738 341.536 131.878 294.201 144.948 278.727C146.688 276.669 172.218 252.435 285.178 252.435C398.138 252.435 423.938 280.188 423.938 280.188C423.938 280.188 442.458 311.879 450.228 335.693C450.888 337.689 450.228 394.123 450.228 394.123ZM397.648 237.828C397.508 233.15 397.648 214.457 397.648 214.457C397.648 214.457 400.758 196.929 347.988 196.929C288.918 196.929 292.478 212.997 292.478 212.997V224.682H274.948V212.997C274.948 212.997 272.648 196.929 219.448 196.929C166.248 196.929 169.778 212.997 169.778 212.997V237.828L146.408 249.513V177.94C146.408 177.94 145.688 161.873 161.018 161.873H407.868C407.868 161.873 421.018 164.708 421.018 176.48V249.513C414.16 243.982 406.188 239.997 397.648 237.828ZM181.468 366.367H385.958C386.918 366.366 387.868 366.555 388.754 366.921C389.641 367.288 390.446 367.825 391.125 368.503C391.804 369.181 392.342 369.986 392.71 370.872C393.078 371.758 393.268 372.708 393.268 373.667V412.429C393.269 413.389 393.08 414.34 392.713 415.227C392.346 416.114 391.807 416.92 391.128 417.599C390.45 418.278 389.643 418.817 388.756 419.184C387.869 419.551 386.918 419.74 385.958 419.739H372.818C371.859 419.739 370.909 419.55 370.022 419.182C369.136 418.815 368.331 418.276 367.653 417.597C366.975 416.918 366.437 416.113 366.071 415.226C365.705 414.339 365.517 413.389 365.518 412.429V394.119H201.918V414.569C201.918 416.505 201.149 418.362 199.78 419.731C198.411 421.1 196.554 421.869 194.618 421.869H181.468C179.532 421.869 177.675 421.1 176.306 419.731C174.937 418.362 174.168 416.505 174.168 414.569V373.673C174.167 372.714 174.356 371.764 174.722 370.878C175.089 369.991 175.626 369.186 176.304 368.507C176.982 367.829 177.787 367.291 178.673 366.923C179.559 366.556 180.509 366.367 181.468 366.367Z" fill="white"/>
                                                        </svg>
                                                        Inclusion 1
                                                    </div>
                                                    <div class="flex flex-col items-center justify-center w-1/5 gap-4 border border-black py-10">
                                                        <svg width="60" height="60" viewBox="0 0 569 568" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path fill-rule="evenodd" clip-rule="evenodd" d="M284.02 0C127.16 0 0 127.142 0 284C0 440.858 127.16 568 284.02 568C440.88 568 568.03 440.85 568.03 284C568.03 127.15 440.88 0 284.02 0Z" fill="#45C0E6"/>
                                                        <path fill-rule="evenodd" clip-rule="evenodd" d="M450.228 394.123H429.778V348.839C429.778 348.839 429.408 341.539 416.638 341.539H144.948C144.948 341.539 137.648 342.351 137.648 351.764V394.126H115.738V341.536C115.738 341.536 131.878 294.201 144.948 278.727C146.688 276.669 172.218 252.435 285.178 252.435C398.138 252.435 423.938 280.188 423.938 280.188C423.938 280.188 442.458 311.879 450.228 335.693C450.888 337.689 450.228 394.123 450.228 394.123ZM397.648 237.828C397.508 233.15 397.648 214.457 397.648 214.457C397.648 214.457 400.758 196.929 347.988 196.929C288.918 196.929 292.478 212.997 292.478 212.997V224.682H274.948V212.997C274.948 212.997 272.648 196.929 219.448 196.929C166.248 196.929 169.778 212.997 169.778 212.997V237.828L146.408 249.513V177.94C146.408 177.94 145.688 161.873 161.018 161.873H407.868C407.868 161.873 421.018 164.708 421.018 176.48V249.513C414.16 243.982 406.188 239.997 397.648 237.828ZM181.468 366.367H385.958C386.918 366.366 387.868 366.555 388.754 366.921C389.641 367.288 390.446 367.825 391.125 368.503C391.804 369.181 392.342 369.986 392.71 370.872C393.078 371.758 393.268 372.708 393.268 373.667V412.429C393.269 413.389 393.08 414.34 392.713 415.227C392.346 416.114 391.807 416.92 391.128 417.599C390.45 418.278 389.643 418.817 388.756 419.184C387.869 419.551 386.918 419.74 385.958 419.739H372.818C371.859 419.739 370.909 419.55 370.022 419.182C369.136 418.815 368.331 418.276 367.653 417.597C366.975 416.918 366.437 416.113 366.071 415.226C365.705 414.339 365.517 413.389 365.518 412.429V394.119H201.918V414.569C201.918 416.505 201.149 418.362 199.78 419.731C198.411 421.1 196.554 421.869 194.618 421.869H181.468C179.532 421.869 177.675 421.1 176.306 419.731C174.937 418.362 174.168 416.505 174.168 414.569V373.673C174.167 372.714 174.356 371.764 174.722 370.878C175.089 369.991 175.626 369.186 176.304 368.507C176.982 367.829 177.787 367.291 178.673 366.923C179.559 366.556 180.509 366.367 181.468 366.367Z" fill="white"/>
                                                        </svg>
                                                        Inclusion 1
                                                    </div>
                                                </div>
                                                <div class="">

                                                </div>
                                                
                                            </div>
                                            <div class="w-1/2 h-auto object-fill">
                                                <img
                                                    src="/images/Villas/villas/v1.jpg"
                                                    alt="Villas"
                                                    class="w-300 h-110 object-cover"
                                                />
                                            </div>
                                        </div>
                                        <div class="flex items-center justify-center w-full h-full">
                                            <div class="w-1/6 h-1/3 py-15 border border-black">Inc 1</div>
                                            <div class="w-1/6 h-1/3 py-15 border border-black">Inc 2</div>
                                            <div class="w-1/6 h-1/3 py-15 border border-black">Inc 3</div>
                                            <div class="w-1/6 h-1/3 py-15 border border-black">Inc 4</div>
                                            <div class="w-1/6 h-1/3 py-15 border border-black">Inc 5</div>
                                            <div class="w-1/6 h-1/3 py-15 border border-black">Inc 6</div>
                                        </div>
                                    </div> -->
                                    </div>
                                </div>
                                <div v-else-if="item.label === 'CABINS'">
                                    <img
                                        src="/images/Villas/cabins/c1.png"
                                        alt="Cabins"
                                        class="w-full h-full rounded-lg"
                                    />
                                </div>
                                <div v-else-if="item.label === 'DWELL'">
                                    <img
                                        src="/images/Villas/dwell/d1.jpg"
                                        alt="Dwell"
                                        class="w-full h-full rounded-lg"
                                    />
                                </div>
                                <div v-else-if="item.label === 'CABANA'">
                                    <img
                                        src="/images/Villas/cabana/c1.jpg"
                                        alt="Default"
                                        class="w-full h-full rounded-lg"
                                    />
                                </div>
                            </SwiperSlide>
                        </Swiper>

                </div>
                <!-- <div class="grid grid-cols-1 lg:grid-cols-2 gap-15 w-full"> -->
                    <!-- Villas -->
                    <!-- <div class="rounded-lg flex flex-col items-center"> -->
                        <!-- <div>
                            <p class="px-6 py-3 bg-gradient-to-r from-yellow-600 via-yellow-300 to-yellow-600 text-blue-900 font-bold rounded-full w-45 md:w-60 text-center mb-6 text-xl cursor-default">
                                VILLAS
                            </p>
                        </div> -->

                        <!-- Grand Wakecation -->
                        <!-- <p class="px-6 py-3 bg-gradient-to-r from-blue-800 via-blue-500 to-blue-800 text-white font-semibold rounded-2xl w-full flex items-center justify-between mb-2 mt-2 cursor-default">
                            <span>Grand Wakecation</span>

                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </p> -->

                        <!-- Signature Grove Escape (click to toggle inclusions) -->
                        <!-- <button
                            @click="toggleByTitle('The Signature Escape')"
                            @keyup.enter.prevent="toggleByTitle('The Signature Escape')"
                            @keyup.space.prevent="toggleByTitle('The Signature Escape')"
                            :aria-expanded="isOpenByTitle('The Signature Escape')"
                            class="w-full px-6 py-3 bg-gradient-to-r from-blue-800 via-blue-500 to-blue-800 text-white font-semibold rounded-2xl flex items-center justify-between mb-0 mt-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-400"
                        >
                            <span>The Signature Escape</span>

                            <svg xmlns="http://www.w3.org/2000/svg" :class="isOpenByTitle('The Signature Escape') ? 'transform rotate-180' : ''" class="h-5 w-5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>

                        <div :class="['w-full bg-white/95 text-slate-800 rounded-b-2xl px-6 overflow-hidden transition-all duration-300', isOpenByTitle('The Signature Escape') ? 'max-h-96 py-4 mt-2 opacity-100' : 'max-h-0 py-0 mt-0 opacity-0']">
                            <ul class="list-disc list-inside space-y-2">
                                <li v-for="(inc, idx) in inclusionsByTitle('The Signature Escape')" :key="idx" class="text-sm font-medium">{{ inc.title }}</li>
                            </ul>
                        </div> -->

                        <!-- Images -->
                        <!-- <div class="w-full mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div
                                class="h-64 md:h-64 bg-cover bg-center rounded-lg"
                                style="background-image: url('/images/Villas/villas/v1.jpg');"
                            ></div>

                            <div
                                class="h-64 md:h-64 bg-cover bg-center rounded-lg"
                                style="background-image: url('/images/Villas/villas/v2.png');"
                            ></div>
                        </div> -->
                        
                        
                    <!-- </div> -->

                    <!-- Cabins -->
                    <!-- <div class="rounded-lg flex flex-col items-center">
                        <div>
                            <p class="px-6 py-3 bg-gradient-to-r from-yellow-600 via-yellow-300 to-yellow-600 text-blue-900 font-bold rounded-full w-45 md:w-60 text-center mb-6 text-xl cursor-default">
                                CABINS
                            </p>
                        </div> -->

                        <!-- Glide & Hide: Cabin Edition -->
                        <!-- <p class="px-6 py-3 bg-gradient-to-r from-blue-800 via-blue-500 to-blue-800 text-white font-semibold rounded-2xl w-full flex items-center justify-between mb-2 mt-2 cursor-default">
                            <span>Glide & Hide: Cabin Edition</span>

                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </p> -->

                        <!-- Cabin Fairways Escape (click to toggle inclusions) -->
                        <!-- <button
                            @click="toggleByTitle('Cabin Fairways Escape')"
                            @keyup.enter.prevent="toggleByTitle('Cabin Fairways Escape')"
                            @keyup.space.prevent="toggleByTitle('Cabin Fairways Escape')"
                            :aria-expanded="isOpenByTitle('Cabin Fairways Escape')"
                            class="w-full px-6 py-3 bg-gradient-to-r from-blue-800 via-blue-500 to-blue-800 text-white font-semibold rounded-2xl flex items-center justify-between mb-0 mt-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-400"
                        >
                            <span>Cabin Fairways Escape</span>

                            <svg xmlns="http://www.w3.org/2000/svg" :class="isOpenByTitle('Cabin Fairways Escape') ? 'transform rotate-180' : ''" class="h-5 w-5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>

                        <div :class="['w-full bg-white/95 text-slate-800 rounded-b-2xl px-6 overflow-hidden transition-all duration-300', isOpenByTitle('Cabin Fairways Escape') ? 'max-h-96 py-4 mt-2 opacity-100' : 'max-h-0 py-0 mt-0 opacity-0']">
                            <ul class="list-disc list-inside space-y-2">
                                <li v-for="(inc, idx) in inclusionsByTitle('Cabin Fairways Escape')" :key="idx" class="text-sm font-medium">{{ inc.title }}</li>
                            </ul>
                        </div> -->

                        <!-- Images -->
                        <!-- <div class="w-full mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div
                                class="h-64 md:h-64 bg-cover bg-center rounded-lg"
                                style="background-image: url('/images/Villas/cabins/c1.png');"
                            ></div>

                            <div
                                class="h-64 md:h-64 bg-cover bg-center rounded-lg"
                                style="background-image: url('/images/Villas/cabins/c2.png');"
                            ></div>
                        </div>

                    </div> -->

                    <!-- Dwell -->
                    <!-- <div class="rounded-lg flex flex-col items-center">
                        <div>
                            <p class="px-6 py-3 bg-gradient-to-r from-yellow-600 via-yellow-300 to-yellow-600 text-blue-900 font-bold rounded-full w-45 md:w-60 text-center mb-6 text-xl cursor-default">
                                DWELL
                            </p>
                        </div> -->

                        <!-- Luxe Wakecation -->
                        <!-- <p class="px-6 py-3 bg-gradient-to-r from-blue-800 via-blue-500 to-blue-800 text-white font-semibold rounded-2xl w-full flex items-center justify-between mb-2 mt-2 cursor-default">
                            <span>Luxe Wakecation</span>

                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </p> -->

                        <!-- Luxe Grove Escape (click to toggle inclusions) -->
                        <!-- <button
                            @click="toggleByTitle('The Luxe Escape')"
                            @keyup.enter.prevent="toggleByTitle('The Luxe Escape')"
                            @keyup.space.prevent="toggleByTitle('The Luxe Escape')"
                            :aria-expanded="isOpenByTitle('The Luxe Escape')"
                            class="w-full px-6 py-3 bg-gradient-to-r from-blue-800 via-blue-500 to-blue-800 text-white font-semibold rounded-2xl flex items-center justify-between mb-0 mt-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-400"
                        >
                            <span>The Luxe Escape</span>

                            <svg xmlns="http://www.w3.org/2000/svg" :class="isOpenByTitle('The Luxe Escape') ? 'transform rotate-180' : ''" class="h-5 w-5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>

                        <div :class="['w-full bg-white/95 text-slate-800 rounded-b-2xl px-6 overflow-hidden transition-all duration-300', isOpenByTitle('The Luxe Escape') ? 'max-h-96 py-4 mt-2 opacity-100' : 'max-h-0 py-0 mt-0 opacity-0']">
                            <ul class="list-disc list-inside space-y-2">
                                <li v-for="(inc, idx) in inclusionsByTitle('The Luxe Escape')" :key="idx" class="text-sm font-medium">{{ inc.title }}</li>
                            </ul>
                        </div> -->

                        <!-- Images -->
                        <!-- <div class="w-full mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">

                            <div
                                class="h-64 md:h-64 bg-cover bg-center rounded-lg"
                                style="background-image: url('/images/Villas/dwell/d1.jpg');"
                            ></div>


                            <div
                                class="h-64 md:h-64 bg-cover bg-center rounded-lg"
                                style="background-image: url('/images/Villas/dwell/d2.jpg');"
                            ></div>
                        </div>

                    </div> -->

                    <!-- Cabana -->
                    <!-- <div class="rounded-lg flex flex-col items-center">
                        <div>
                            <p class="px-6 py-3 bg-gradient-to-r from-yellow-600 via-yellow-300 to-yellow-600 text-blue-900 font-bold rounded-full w-45 md:w-60 text-center mb-6 text-xl cursor-default">
                                CABANA
                            </p>
                        </div> -->

                        <!-- Wakecation Gateway (click to toggle inclusions) -->
                        <!-- <button
                            @click="toggleByTitle('Wakecation Getaway')"
                            @keyup.enter.prevent="toggleByTitle('Wakecation Getaway')"
                            @keyup.space.prevent="toggleByTitle('Wakecation Getaway')"
                            :aria-expanded="isOpenByTitle('Wakecation Getaway')"
                            class="w-full px-6 py-3 bg-gradient-to-r from-blue-800 via-blue-500 to-blue-800 text-white font-semibold rounded-2xl flex items-center justify-between mb-0 mt-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-400"
                        >
                            <span>Wakecation Gateway</span>

                            <svg xmlns="http://www.w3.org/2000/svg" :class="isOpenByTitle('Wakecation Getaway') ? 'transform rotate-180' : ''" class="h-5 w-5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>

                        <div :class="['w-full bg-white/95 text-slate-800 rounded-b-2xl px-6 overflow-hidden transition-all duration-300', isOpenByTitle('Wakecation Getaway') ? 'max-h-96 py-4 mt-2 opacity-100' : 'max-h-0 py-0 mt-0 opacity-0']">
                            <ul class="list-disc list-inside space-y-2">
                                <li v-for="(inc, idx) in inclusionsByTitle('Wakecation Getaway')" :key="idx" class="text-sm font-medium">{{ inc.title }}</li>
                            </ul>
                        </div> -->

                        <!-- Grove Retreat Stay + Play -->
                        <!-- <p class="px-6 py-3 bg-gradient-to-r from-blue-800 via-blue-500 to-blue-800 text-white font-semibold rounded-2xl w-full flex items-center justify-between mb-5 mt-2 cursor-default">
                            <span>Grove Retreat Stay + Play</span>

                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </p> -->

                        <!-- Images -->
                        <!-- <div class="w-full mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">

                            <div
                                class="h-64 md:h-64 bg-cover bg-center rounded-lg"
                                style="background-image: url('/images/Villas/cabana/c3.jpg');"
                            ></div>


                            <div
                                class="h-64 md:h-64 bg-cover bg-center rounded-lg"
                                style="background-image: url('/images/Villas/cabana/c4.jpg');"
                            ></div>
                        </div> -->

                    <!-- </div> -->
                <!-- </div> -->
            </div>

            <!-- Bottom Fade -->
            <div class="absolute bottom-0 left-0 w-full h-32 md:h-48 bg-gradient-to-b from-transparent to-[#FFFFFFAB] mix-blend-multiply z-10"></div>
        </section>


        <!-- section 4 -->
        <section class="w-full min-h-screen relative overflow-hidden -mt-20">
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


        <!-- <AppFooter /> -->
    </div>

</template>
