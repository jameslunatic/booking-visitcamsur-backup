<script setup lang="ts">
import Card from '@/components/ui/card/Card.vue';
import CardContent from '@/components/ui/card/CardContent.vue';
import CardDescription from '@/components/ui/card/CardDescription.vue';
import CardTitle from '@/components/ui/card/CardTitle.vue';

const props = defineProps<{
    categoryData: any
}>();
defineOptions({
  name: "More"
})
</script>
<template>
    <div
        class="relative flex min-h-screen flex-col bg-gradient-to-b from-[var(--color-skyblue)] via-[var(--color-skyblue-light)] to-white"
        style="background: linear-gradient(to bottom, var(--color-skyblue) 0%, var(--color-skyblue-light) 30%, white 60%)"
    >
        <!-- Background Image Overlay -->
        <div
            class="pointer-events-none absolute top-0 left-0 h-96 w-full bg-cover bg-center bg-no-repeat opacity-30"
            style="background-image: url('/images/bgg.png')"
        ></div>
        <div class="flex min-h-screen flex-col">
            <section class="container mx-auto md:mt-10 max-w-6xl flex-1 px-4">
                <!-- Shopping Malls -->
                <div class="inline-flex justify-center w-full">
                    <div class="flex flex-col items-center text-center">
                    <div>
                        <h1 class="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#9234ed] to-[#c4298c] mb-3">Shop it Like its Hot</h1>
                    </div>
                    <div class="text-gray-600 text-lg">
                        <h3>From Markets to Malls</h3>
                        <h3>CamSur's got it all</h3>
                    </div>
                    </div>
                </div>
                <div class="mt-5 grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div v-for="item in 4" :key="item" class="mt-5">
                    <Card>
                    <CardContent>
                        <div class="w-full h-48 bg-gray-200 rounded-t-xl mb-4"></div>
                        <CardTitle class="mx-5">
                        <h1>Shopping Malls</h1>
                        </CardTitle>
                        <CardDescription class="mx-5 mb-5">
                        <p>Discover the best shopping destinations in CamSur, from bustling markets to modern malls.</p>
                        </CardDescription>
                    </CardContent>
                    </Card>
                </div>
                </div>
                <!-- Cinema -->
                <div class="mt-10 inline-flex justify-center w-full">
                    <div class="flex flex-col items-center text-center">
                    <div>
                        <h1 class="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#9234ed] to-[#c4298c] mb-3">Catch the Latest Blockbusters</h1>
                    </div>
                    <div class="text-gray-600 text-lg">
                        <h3>CamSur's cinemas bring the magic to life.</h3>
                    </div>
                    </div>
                </div>
                <div class="mt-5 grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div v-for="item in 4" :key="item" class="mt-5">
                    <Card>
                    <CardContent>
                        <div class="w-full h-48 bg-gray-200 rounded-t-xl mb-4"></div>
                        <CardTitle class="mx-5">
                        <h1>Shopping Malls</h1>
                        </CardTitle>
                        <CardDescription class="mx-5 mb-5">
                        <p>Discover the best shopping destinations in CamSur, from bustling markets to modern malls.</p>
                        </CardDescription>
                    </CardContent>
                    </Card>
                </div>
                </div>
                <!-- Religious Landmarks -->
                <div class="mt-10 inline-flex justify-center w-full">
                    <div class="flex flex-col items-center text-center">
                    <div>
                        <h1 class="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#9234ed] to-[#c4298c] mb-3">Discover Devotion</h1>
                    </div>
                    <div class="text-gray-600 text-lg">
                        <h3>Scroll Through Sacred</h3>
                        <h3>Discover the Divine</h3>
                    </div>
                    </div>
                </div>
                <div class="mt-5 grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div v-for="item in 4" :key="item" class="mt-5">
                    <Card>
                    <CardContent>
                        <div class="w-full h-48 bg-gray-200 rounded-t-xl mb-4"></div>
                        <CardTitle class="mx-5">
                        <h1>Shopping Malls</h1>
                        </CardTitle>
                        <CardDescription class="mx-5 mb-5">
                        <p>Discover the best shopping destinations in CamSur, from bustling markets to modern malls.</p>
                        </CardDescription>
                    </CardContent>
                    </Card>
                </div>
                </div>
                <div class="mt-10 inline-flex justify-center w-full">
                    <div class="flex flex-col items-center text-center">
                    <div>
                        <h1 class="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#9234ed] to-[#c4298c] mb-3">Revisit History</h1>
                    </div>
                    <div class="text-gray-600 text-lg">
                        <h3>Immerse yourself in the rich cultural heritage of Camarines Sur.</h3>
                        <h3>Experience the stories, traditions, and landmarks that define our identity.</h3>
                    </div>
                    </div>
                </div>
                <div class="mt-5 grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div v-for="item in 4" :key="item" class="mt-5">
                    <Card>
                    <CardContent>
                        <div class="w-full h-48 bg-gray-200 rounded-t-xl mb-4"></div>
                        <CardTitle class="mx-5">
                        <h1>Shopping Malls</h1>
                        </CardTitle>
                        <CardDescription class="mx-5 mb-5">
                        <p>Discover the best shopping destinations in CamSur, from bustling markets to modern malls.</p>
                        </CardDescription>
                    </CardContent>
                    </Card>
                </div>
                </div>
            </section>
        </div>
    </div>

</template>
