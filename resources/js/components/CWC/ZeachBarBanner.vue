<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue';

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
    <div class="relative min-h-[280px] md:min-h-[430px] lg:min-h-[480px] xl:min-h-[480px] bg-[#efc500] rounded-b-3xl">
        <AppHeader :user="user" :isLoading="isLoadingUser" />
        <div class="absolute top-16 sm:top-20 md:top-26 lg:top-20 left-0 right-0 flex items-center justify-center z-10 pointer-events-none">
            <img
                src="/images/CWC Assets/CWC copy.png"
                alt="CWC"
                class="h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 object-contain"
                loading="lazy"
            />
        </div>
        <div class="absolute top-28 sm:top-36 md:top-44 lg:top-40 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] xl:container bg-black p-10 sm:p-12 md:p-16 lg:p-24 z-5 rounded-xl sm:rounded-2xl text-white text-lg sm:text-xl md:text-2xl font-black">
            <h1 class="text-center">ZEACH BAR BANNER</h1>
        </div>

        <div v-if="showSearch" class="absolute bottom-0 left-0 right-0 flex justify-center z-10 px-4 sm:px-0 mb-2 sm:mb-3 md:mb-4">
            <div class="max-w-[calc(100%-2rem)] xl:container relative w-full">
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
                    class="w-full rounded-full border border-gray-200 bg-gray-100 py-3 sm:py-4 md:py-5 pl-9 sm:pl-11 pr-4 text-xs sm:text-sm text-black placeholder-gray-400 focus:ring-2 focus:ring-slate-900 focus:outline-none"
                />
            </div>
        </div>
    </div>
</template>

