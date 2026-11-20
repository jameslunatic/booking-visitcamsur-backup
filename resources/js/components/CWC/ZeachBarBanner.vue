<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue';
import { Link } from '@inertiajs/vue3';
import CWCLogo from './svg/CWC-Logo.vue';
import ZeachBarLogo from './svg/ZeachBarLogo.vue';
defineProps<{
    user: any;
    isLoadingUser: boolean;
    showSearch?: boolean;
    searchQuery?: string;
}>();

const emit = defineEmits<{
    'update:searchQuery': [value: string];
    'search': [];
}>();

const handleSearchInput = (event: Event) => {
    const target = event.target as HTMLInputElement;
    emit('update:searchQuery', target.value);
    emit('search');
};
</script>
<template>
    <div class="Zeach Bar relative min-h-[400px] xs:min-h-[410px] xsm:min-h-[450px] sm:min-h-[430px] md:min-h-[530px] lg:min-h-[640px] xl:min-h-[740px] 2xl:min-h-[745px] bg-[#efc500] rounded-b-3xl pt-[88px]">
        <AppHeader :user="user" :isLoading="isLoadingUser" overlay :on-light="false" />

        <div class="flex flex-col items-center mt-4 px-4 sm:px-6 md:px-8">
        <Link
        :href="`/experiences/`"
                class="relative flex items-center overflow-hidden rounded-3xl aspect-[4/3] sm:aspect-[16/7] lg:aspect-[1158/531] w-full max-w-[640px] sm:max-w-[768px] md:max-w-[960px] xl:max-w-[1158px]"
    >
        <div class="absolute inset-0 overflow-hidden">
            <img
                src="https://d39671ltvq7nin.cloudfront.net/cwc_banner.jpeg"
                alt="Coming Soon"
                class="absolute inset-0 w-full h-full object-cover object-[50%_calc(80%-0px)]"
                loading="lazy"
            />
        </div>
        <div class="hidden md:absolute md:flex md:flex-row md:items-center md:justify-center md:gap-12 left-0 top-0 scale-50 translate-x-[-20%] translate-y-[-20%]">
            <div>
                <CWCLogo />
            </div>
            <div>
                <ZeachBarLogo />
            </div>
        </div>
    </Link>

            <div v-if="showSearch" class="mt-3 sm:mt-4 md:mt-5 w-full flex justify-center">
                <div class="relative w-full max-w-full sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-[640px]">
                <img
                    src="/images/Search.svg"
                    alt="Search"
                    class="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 h-3 w-3 sm:h-4 sm:w-4 pointer-events-none"
                />

                <input
                    :value="searchQuery"
                    @input="handleSearchInput"
                    type="text"
                    placeholder="Halo-halo?"
                        class="w-full rounded-full border border-gray-200 bg-gray-100 py-2.5 sm:py-3.5 md:py-4 pl-9 sm:pl-11 pr-4 text-xs sm:text-sm md:text-base text-black placeholder-gray-400 focus:ring-2 focus:ring-slate-900 focus:outline-none"
                />
                </div>
            </div>
        </div>
    </div>
</template>

