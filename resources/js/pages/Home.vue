<template>
    <div
        class="relative flex min-h-screen flex-col bg-gradient-to-b from-[var(--color-skyblue)] via-[var(--color-skyblue-light)] to-transparent"
        style="background: linear-gradient(to bottom, var(--color-skyblue) 0%, var(--color-skyblue-light) 30%, transparent 60%)"
    >
        <!-- Background Image Overlay -->
        <div
            class="pointer-events-none absolute top-0 left-0 h-96 w-full bg-cover bg-center bg-no-repeat opacity-30"
            style="background-image: url('/images/bgg.png')"
        ></div>

        <Head title="Visit CamSur" />
        <AppHeader :user="user" :isLoading="isLoadingUser" />

        <!-- <CategoryIcons /> -->
        <!-- Hero Banner -->
        <section class="container font-sans mx-auto mt-4 max-w-6xl px-4 md:mt-6">
            <div class="relative flex h-100 items-center overflow-hidden rounded-xl bg-gray-200 md:rounded-2xl">
                <img
                    src="../../img/new-cover.jpg"
                    alt="Camsur Landscape"
                    class="absolute inset-0 h-full w-full object-cover object-[50%_calc(40%-10px)]"
                    @error="
                        (event) => {
                            const target = event.target as HTMLImageElement;
                            if (target) target.src = '/images/logo_blue.png';
                        }
                    "
                />
                <div class="relative z-10 flex h-full w-full items-center justify-center px-4 md:px-8">

                    <div class="flex flex-col items-center text-center md:hidden">
                        <div>
                            <img
                                src="/images/logo_white.png"
                                alt="Visit CamSur Logo"
                                class="h-50 w-auto drop-shadow-lg"
                                @error="
                                    (event) => {
                                        const target = event.target as HTMLImageElement;
                                        if (target) target.src = '/images/logo_blue.png';
                                    }
                                "
                            />
                        </div>
                        <div class="max-w-lg text-center text-white -mt-6">
                            <p class="text-sm italic font-medium drop-shadow-lg lg:text-xl">
                                <div>Find your calm.</div>
                                <div>Chase your thrill.</div>
                                <div>Only in CamSur</div>
                            </p>
                        </div>
                        <div class="w-60 mb-12">
                            <div class="bg-white rounded-3xl mt-4 justify-center space-x-4 text-sm p-2">Tour Packages</div>
                            <div class="bg-white rounded-3xl mt-4 justify-center space-x-4 text-sm p-2">Accommodation Packages</div>
                        </div>
                    </div>

                    <div class="grid-cols-1 hidden md:grid">
                        <div class="hidden w-full items-center justify-between md:flex gap-125 -mb-3 overflow-hidden">
                            <div>
                                <img
                                    src="/images/logo_white.png"
                                    alt="Visit CamSur Logo"
                                    class="h-60 w-auto drop-shadow-lg "
                                    @error="
                                        (event) => {
                                            const target = event.target as HTMLImageElement;
                                            if (target) target.src = '/images/logo_blue.png';
                                        }
                                    "
                                />
                            </div>
                            <div class="max-w-lg text-white text-left">
                                <p class="text-lg font-medium drop-shadow-lg lg:text-xl">
                                    <div>Find your calm.</div>
                                    <div>Chase your thrill.</div>
                                    <div>Only in CamSur</div>
                                </p>
                            </div>
                        </div>
                        <!-- <div class="flex gap-10 mx-auto -mb-5">
                            <div class="bg-white rounded-3xl space-x-4 text-sm px-4 py-2">Tour Packages</div>
                            <div class="bg-white rounded-3xl space-x-4 text-sm px-4 py-2">Accommodation Packages</div>
                        </div> -->
                    </div>
                </div>

                <div class="absolute inset-0 bg-black/30" />
            </div>
        </section>

        <!-- Commented out sliding banner
        <section class="container mx-auto mt-4 max-w-6xl px-4 md:mt-6">
            <div class="relative flex items-center overflow-hidden rounded-xl md:rounded-2xl">
                <div class="relative mb-3 flex flex-1 items-stretch overflow-hidden rounded-xl md:mb-0 md:rounded-2xl"
                    style="aspect-ratio: 16/9">
                    <transition :name="transitionName">
                        <img :key="bannerIndex" :src="bannerImages[bannerIndex]" alt="Banner Images"
                            class="absolute inset-0 object-cover rounded-xl md:rounded-2xl" @error="
                                (event) => {
                                    const target = event.target as HTMLImageElement;
                                    if (target) target.src = '/images/logo_blue.png';
                                }
                            " />
                    </transition>
                </div>
            </div>
        </section>
        -->

        <!-- New Static Banner Section -->
        <!-- <section class="container mx-auto mt-4 max-w-6xl px-4 md:mt-6">
            <div class="flex flex-col md:flex-row sm:gap-4 gap-4 md:gap-6">
                <div class="flex-1">
                    <div class="relative shrink-0 overflow-hidden rounded-xl md:rounded-2xl" style="aspect-ratio: 16/9">
                        <img
                            src="/images/banner.png"
                            alt="Winter Package Wakeboarding 2025-2026"
                            class="h-full w-full object-cover"
                            :class="'animate-zoom'"
                            @error="
                                (event) => {
                                    const target = event.target as HTMLImageElement;
                                    if (target) target.src = '/images/logo_blue.png';
                                }
                            "
                        />
                    </div>
                </div>

                <div class="flex md:w-64 justify-evenly max-h-48 min-w-64 md:max-h-full flex-1 md:flex-0 gap-5 md:flex-col" style="aspect-ratio: 16/9">
                    <div v-if="loadingWinterPackages" class="flex flex-1 items-center justify-center">
                        <div class="text-sm text-gray-500">Loading winter packages...</div>
                    </div>

                    <div v-else-if="winterPackagesError" class="flex flex-1 items-center justify-center">
                        <div class="text-sm text-red-500">{{ winterPackagesError }}</div>
                    </div>

                    <template v-else>
                        <Link
                            v-for="(pkg, index) in winterPackages.slice(0, 2)"
                            :key="pkg.id"
                            :href="route('accomodations.show', pkg.id)"
                            :class="[
                                'flex flex-1 flex-col justify-between rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-lg cursor-pointer opacity-90',
                            ]"
                        >
                            <div>
                                <div class="mb-2 flex items-start justify-between">
                                    <div>
                                        <h3 class="text-sm font-semibold text-gray-800">{{ pkg.title }}</h3>
                                        <p class="mt-1 text-xs text-gray-500">{{ pkg.duration_text }}</p>
                                    </div>
                                    <!-- TODO: handle this like button -->
                                    <!-- <div class="flex items-center gap-1">
                                        <svg class="h-4 w-4 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                                            <path
                                                fill-rule="evenodd"
                                                d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                                                clip-rule="evenodd"
                                            />
                                        </svg>
                                    </div>
                                </div>
                                <div class="mb-2 flex items-center gap-1">
                                    <span
                                        v-if="pkg.seasonal_tags && pkg.seasonal_tags.length > 0"
                                        class="rounded-full px-2 py-1 text-xs font-medium"
                                        :style="{
                                            backgroundColor: pkg.seasonal_tags[0].color + '20',
                                            color: pkg.seasonal_tags[0].color,
                                        }"
                                    >
                                        {{ pkg.seasonal_tags[0].name }}
                                    </span>
                                    <span v-else class="rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-800">🔥 Hot Deal</span>
                                </div>
                            </div>
                            <div class="text-right">
                                <span class="text-xs text-gray-500">From</span>
                                <span class="ml-1 text-lg font-bold text-[var(--color-skyblue)]">$ {{ pkg.total_amount_usd }}</span>
                            </div>
                        </Link>
                    </template>
                </div>
            </div>
        </section> -->

        <!-- Feature Cards -->
        <section class="container mx-auto mt-8 max-w-6xl flex-1 px-4 md:mt-10">
            <!-- CWC Card
            <div
                class="feature-card relative mb-3 flex flex-1 items-stretch overflow-hidden rounded-xl md:mb-0 md:rounded-2xl"
                style="aspect-ratio: 16/9"
            >
                <transition name="fade">
                    <img
                        :key="cwcIndex"
                        :src="cwcImages[cwcIndex]"
                        alt="CWC Wakepark"
                        class="feature-card-img"
                        @error="
                            (event) => {
                                const target = event.target as HTMLImageElement;
                                if (target) target.src = '/images/logo_blue.png';
                            }
                        "
                    />
                </transition>
            </div>
            -->
            <!-- Pili Grove Card
            <div class="feature-card relative flex flex-1 items-stretch overflow-hidden rounded-xl md:rounded-2xl" style="aspect-ratio: 16/9">
                <transition name="fade">
                    <img
                        :key="piliGroveIndex"
                        :src="piliGroveImages[piliGroveIndex]"
                        alt="Pili Grove Golf"
                        class="feature-card-img"
                        @error="
                            (event) => {
                                const target = event.target as HTMLImageElement;
                                if (target) target.src = '/images/logo_blue.png';
                            }
                        "
                    />
                </transition>
            </div>
            -->
            <!--
            <div class="flex justify-between overflow-x-auto space-x-4 scrollbar-hide mt-4">
            <div v-for="item in accomodation" :key="item.id" class="w-[300px] p-2 flex-shrink-0">
                <Card class="flex flex-col h-full w-full">
                <div class="bg-gray-500 w-full rounded-t-xl h-45">
                    <div class="relative h-full w-full mx-3 overflow-hidden rounded-t-xl">
                        <svg class="absolute bottom-0 left-0 p-1 text-sm" width="20" height="30" viewBox="0 0 44 59" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clip-path="url(#clip0_663_22)">
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M42.1563 31.0117C36.4192 46.3077 22.0648 59.0579 21.9996 58.9999C7.41009 46.0074 2.42933 32.7282 1.79355 30.9021C0.348138 27.5295 -0.240614 23.8481 0.0803361 20.1896C0.401286 16.531 1.62185 13.0103 3.63207 9.94461C5.64228 6.87892 8.37898 4.36458 11.5956 2.62815C14.8122 0.891706 18.4077 -0.0122788 22.058 -0.00236067C25.7083 0.00755752 29.2989 0.931067 32.5061 2.68496C35.7134 4.43885 38.4365 6.96802 40.4303 10.0446C42.424 13.1212 43.6256 16.6485 43.9269 20.3087C44.2283 23.9689 43.6197 27.6471 42.1563 31.0117ZM21.9996 11.9333C24.0049 11.9333 25.9653 12.5316 27.6327 13.6526C29.3001 14.7735 30.5997 16.3668 31.3672 18.2309C32.1346 20.095 32.3354 22.1462 31.9441 24.1252C31.5529 26.1041 30.5872 27.9218 29.1692 29.3486C27.7512 30.7753 25.9445 31.7469 23.9777 32.1405C22.0108 32.5342 19.9721 32.3321 18.1194 31.56C16.2666 30.7879 14.6831 29.4803 13.5689 27.8026C12.4548 26.125 11.8601 24.1526 11.8601 22.1349C11.8601 19.4293 12.9284 16.8344 14.8299 14.9213C16.7314 13.0081 19.3104 11.9333 21.9996 11.9333Z" fill="white"/>
                            </g>
                            <defs>
                            <clipPath id="clip0_663_22">
                            <rect width="44" height="59" fill="white"/>
                            </clipPath>
                            </defs>
                        </svg>
                        <p class="absolute bottom-0 left-0 py-1 mx-6 text-md text-white">CWC</p>
                    </div>

                </div>
                <div class="flex flex-1 flex-col py-2">
                    <div class="flex-1 mx-3 text-md">
                        {{ item.title }}
                    </div>
                    <div class="flex items-center gap-1 px-3">
                        From<p class="font-bold">₱{{ item.amount_per_pax.toLocaleString() }}</p>
                    </div>
                </div>
                </Card>
            </div>
            </div> -->
            <SectionCard title="Winter Package" subtitle="Forget the Frost; find your fire in CamSur" link-href="/winter-packages">
                <!-- <div class="relative mt-3">
                    <button
                        class="absolute top-1/2 left-0 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow hover:bg-white"
                        @click="scrollRow(recRowRef, -1)"
                        aria-label="Scroll left"
                    >
                        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <div ref="recRowRef" class="no-scrollbar flex gap-4 overflow-x-auto overflow-y-hidden scroll-smooth pb-0">
                        <Link
                            v-for="item in accomodation"
                            :key="item.id"
                            :href="route('accomodations.show', item.id)"
                            class="w-[300px] flex-shrink-0 p-2"
                        >
                            <Card class="flex h-full w-full flex-col border-none bg-white transition-shadow hover:shadow-lg ">
                                <div class="h-45 w-full rounded-t-xl overflow-hidden">
                                    <img
                                    :src="getPackageImage(item)"
                                    class="h-full w-full object-cover rounded-t-xl hover:transition-transform duration-[4500ms] ease-in-out hover:scale-110"
                                    @error="
                                        (event) => {
                                            const target = event.target as HTMLImageElement;
                                            if (target) target.src = '/images/logo_blue.png';
                                        }
                                    "
                                    />

                                    <div class="relative mx-3 h-full w-full overflow-hidden rounded-t-xl">
                                        <svg
                                            class="absolute bottom-0 left-0 p-1 text-sm"
                                            width="20"
                                            height="30"
                                            viewBox="0 0 44 59"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <g clip-path="url(#clip0_663_22)">
                                                <path
                                                    fill-rule="evenodd"
                                                    clip-rule="evenodd"
                                                    d="M42.1563 31.0117C36.4192 46.3077 22.0648 59.0579 21.9996 58.9999C7.41009 46.0074 2.42933 32.7282 1.79355 30.9021C0.348138 27.5295 -0.240614 23.8481 0.0803361 20.1896C0.401286 16.531 1.62185 13.0103 3.63207 9.94461C5.64228 6.87892 8.37898 4.36458 11.5956 2.62815C14.8122 0.891706 18.4077 -0.0122788 22.058 -0.00236067C25.7083 0.00755752 29.2989 0.931067 32.5061 2.68496C35.7134 4.43885 38.4365 6.96802 40.4303 10.0446C42.424 13.1212 43.6256 16.6485 43.9269 20.3087C44.2283 23.9689 43.6197 27.6471 42.1563 31.0117ZM21.9996 11.9333C24.0049 11.9333 25.9653 12.5316 27.6327 13.6526C29.3001 14.7735 30.5997 16.3668 31.3672 18.2309C32.1346 20.095 32.3354 22.1462 31.9441 24.1252C31.5529 26.1041 30.5872 27.9218 29.1692 29.3486C27.7512 30.7753 25.9445 31.7469 23.9777 32.1405C22.0108 32.5342 19.9721 32.3321 18.1194 31.56C16.2666 30.7879 14.6831 29.4803 13.5689 27.8026C12.4548 26.125 11.8601 24.1526 11.8601 22.1349C11.8601 19.4293 12.9284 16.8344 14.8299 14.9213C16.7314 13.0081 19.3104 11.9333 21.9996 11.9333Z"
                                                    fill="white"
                                                />
                                            </g>
                                            <defs>
                                                <clipPath id="clip0_663_22">
                                                    <rect width="44" height="59" fill="white" />
                                                </clipPath>
                                            </defs>
                                        </svg>
                                        <p class="text-md absolute bottom-0 left-0 mx-6 py-1 text-white">CWC</p>
                                    </div>
                                </div>
                                <div class="flex flex-1 flex-col py-0 px-5 pb-5">
                                    <div class="text-md mx-0 flex-1 text-black">
                                        {{ item.title }}
                                    </div>
                                    <div class="flex items-center gap-1 px-0 text-black">
                                        From
                                        <p class="font-bold text-[#2eb9f2]">{{ item.price_display.toLocaleString() }}</p>
                                    </div>
                                </div>
                            </Card>
                        </Link>
                    </div>
                    <button
                        class="absolute top-1/2 right-0 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow hover:bg-white"
                        @click="scrollRow(recRowRef, 1)"
                        aria-label="Scroll right"
                    >
                        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div> -->
                 <div class="mx-auto max-w-6xl">

                    <Card class="relative h-125 w-full rounded-xl overflow-hidden">
                        <div v-if="loading" class="flex h-125 items-center justify-center">Loading...</div>
                        <div v-else-if="error" class="flex h-125 items-center justify-center text-red-500">{{ error }}</div>
                        <div v-else class="relative h-125 w-full overflow-hidden aspect-[16/9]" style="aspect-ratio: 16/9">
                        <Transition name="fade">
                            <img
                                    :key="bannerIndex"
                                    :src="banners[bannerIndex]"
                                    alt="Pili Grove Golf"
                                    class="feature-card-img transition-transform duration-[4500ms] ease-in-out aspect-auto"
                                    :class="isZoomed ? 'scale-110': 'scale-100'"
                                    @error="
                                        (event) => {
                                            const target = event.target as HTMLImageElement;
                                            if (target) target.src = '/images/logo_blue.png';
                                        }
                                    "
                                />
                        </Transition>
                        </div>
                    </Card>
                </div>
            </SectionCard>
        </section>

        <!-- Tour Packages -->

        <section class="container mx-auto mt-8 max-w-6xl flex-1 px-4 md:mt-10">
            <SectionCard title="Tour Packages" subtitle="Comfortable stays for your CamSur Adventure" link-href="">
                <div class="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-0 md:mb-2">
                    <div></div>
                    <div class="relative">
                        <button
                            class="flex items-center gap-1 self-start rounded-full border px-3 py-1.5 text-xs font-medium text-gray-600 sm:self-auto md:py-1 md:text-sm"
                            @click="isSortOpen = !isSortOpen"
                        >
                            <svg class="h-3 w-3 md:h-4 md:w-4" viewBox="0 0 161 134" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    fill-rule="evenodd"
                                    clip-rule="evenodd"
                                    d="M59.6259 133C57.761 133.018 55.9644 132.299 54.6259 131C54.6259 131 33.6459 109.039 38.5589 114.079L4.11691 78.7434C1.43252 75.9895 -0.0479495 72.282 0.00118509 68.4366C0.0503197 64.5912 1.62504 60.9227 4.37891 58.2384C7.13279 55.554 10.8402 54.0735 14.6857 54.1226C18.5311 54.1718 22.1995 55.7465 24.8839 58.5004L36.6259 70.5484V14.5004C36.6259 10.6547 38.1536 6.96658 40.8729 4.24731C43.5921 1.52803 47.2803 0.0003554 51.1259 0.0003554C54.9715 0.0003554 58.6597 1.52803 61.379 4.24731C64.0982 6.96658 65.6259 10.6547 65.6259 14.5004V128C65.6259 128 65.3259 133 59.6259 133ZM100.66 0.0003554C102.534 -0.0183236 104.34 0.699943 105.689 2.00036C105.689 2.00036 126.789 23.9624 121.847 18.9214L156.487 54.2574C157.822 55.6171 158.875 57.2278 159.585 58.9964C160.295 60.765 160.648 62.6567 160.623 64.5623C160.599 66.468 160.197 68.3499 159.442 70.0997C158.687 71.8494 157.593 73.4324 156.223 74.7574C153.446 77.4426 149.721 78.9218 145.858 78.8727C141.995 78.8236 138.309 77.2503 135.601 74.4954L123.792 62.4484V118.5C123.792 122.368 122.255 126.077 119.521 128.812C116.786 131.547 113.077 133.083 109.209 133.083C105.341 133.083 101.632 131.547 98.8972 128.812C96.1623 126.077 94.6259 122.368 94.6259 118.5V5.00036C94.6259 5.00036 94.9259 0.0003554 100.66 0.0003554Z"
                                    fill="black"
                                />
                            </svg>
                            {{ sortLabel(sortBy) }}
                        </button>
                        <div v-if="isSortOpen" class="absolute right-0 z-20 mt-2 w-56 rounded-2xl border bg-white p-2 shadow-lg">
                            <div
                                v-for="opt in sortOptions"
                                :key="opt.value"
                                class="cursor-pointer rounded-xl px-3 py-2 text-sm hover:bg-gray-100"
                                @click="changeSort(opt.value)"
                            >
                                {{ opt.label }}
                            </div>
                        </div>
                    </div>
                </div>
                <div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3 xl:grid-cols-3">
                    <template v-if="loadingPackages">
                        <div v-for="n in 4" :key="n" class="h-48 animate-pulse rounded-xl bg-gray-100 md:h-56"></div>
                    </template>
                    <template v-else-if="packagesError">
                        <template v-if="demoPackages.length">
                            <div v-for="pkg in demoPackages" :key="pkg.id" class="relative flex flex-col rounded-xl bg-white p-3 md:p-4">
                                <div class="relative mb-3 flex h-36 items-center justify-center overflow-hidden rounded bg-gray-200 md:h-48">
                                    <img
                                        :src="pkg.image"
                                        :alt="pkg.title"
                                        class="h-full w-full object-cover"
                                        @error="
                                            (event) => {
                                                const target = event.target as HTMLImageElement;
                                                if (target) target.src = '/images/logo_blue.png';
                                            }
                                        "
                                    />
                                    <div class="absolute top-2 left-2 rounded bg-blue-600 px-2 py-1 text-xs font-semibold text-white">
                                        Special Offer
                                    </div>
                                </div>
                                <div class="mb-1 line-clamp-2 text-sm font-semibold text-gray-800 md:text-base">{{ pkg.title }}</div>
                                <div class="mb-2 flex items-center gap-1 text-xs text-gray-500">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke-width="1.5"
                                        stroke="currentColor"
                                        class="h-3 w-3 text-gray-700 md:h-4 md:w-4"
                                    >
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                        <path
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                            d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                                        />
                                    </svg>
                                    <span class="line-clamp-1">{{ pkg.location }}</span>
                                </div>
                                <div class="mb-2 line-clamp-2 text-xs text-gray-600">{{ pkg.description }}</div>
                                <div class="mb-2 flex items-center gap-2 text-xs">
                                    <span :class="['flex items-center gap-0.5', isZeroRating(pkg.rating) ? 'text-black' : 'text-yellow-500']">
                                        <svg class="h-3 w-3 md:h-4 md:w-4" fill="currentColor" viewBox="0 0 20 20">
                                            <path
                                                d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z"
                                            />
                                        </svg>
                                        {{ pkg.rating }}
                                    </span>
                                    <span class="text-gray-400">|</span>
                                    <span class="text-gray-500">{{ pkg.booked }} Booked</span>
                                </div>
                                <div class="mt-auto text-base font-bold text-blue-700 md:text-lg">
                                    from ₱ {{ pkg.price.toLocaleString() }}
                                    <span class="text-xs font-normal text-gray-500 md:text-sm">per person</span>
                                </div>
                            </div>
                        </template>
                        <template v-else>
                            <div class="col-span-full text-center text-red-500">{{ packagesError }}</div>
                        </template>
                    </template>
                    <template v-else>
                        <Link
                            v-for="pkg in packages"
                            :key="pkg.id"
                            :href="route('packages.show', pkg.id)"
                            class="relative flex h-full min-h-[16rem] flex-col overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-lg md:min-h-[20rem]"
                        >
                            <div class="relative mb-3 flex h-36 items-center justify-center overflow-hidden rounded bg-gray-200 md:h-48">
                                <img
                                    :src="getPackageImage(pkg)"
            
                                    :alt="pkg.title || pkg.name"
                                    class="h-full w-full object-cover hover:transition-transform duration-[4500ms] ease-in-out hover:scale-110"
                                    @error="
                                        (event) => {
                                            const target = event.target as HTMLImageElement;
                                            if (target) target.src = '/images/logo_blue.png';
                                        }
                                    "
                                />
                                <!-- Social counters: likes, comments, shares -->
                                <div
                                    class="absolute top-2 right-2 flex items-center gap-3 rounded-full bg-white/95 px-3 py-1 text-[10px] font-medium text-gray-700 shadow"
                                >
                                    <span
                                        class="flex cursor-pointer items-center gap-1 transition-transform hover:scale-110"
                                        @click="toggleLike(pkg.id, $event)"
                                        :class="{ 'opacity-50': likingPackages.has(pkg.id) }"
                                    >
                                        <img
                                            :src="isLiked(pkg.id) ? '/images/heart.svg' : '/images/heart.svg'"
                                            alt="Vector"
                                            class="h-3 w-3"
                                            :class="{ 'filter-red': isLiked(pkg.id) }"
                                        />
                                        {{ pkg.likes_count ?? 0 }}
                                    </span>
                                    <!--<span class="flex items-center gap-1">
                                        <img src="/images/comment.svg" alt="Vector" class="h-3 w-3" />
                                        {{ pkg.comments_count ?? 0 }}
                                    </span>
                                    <span
                                        class="flex items-center gap-1 cursor-pointer hover:scale-110 transition-transform"
                                        @click="incrementShare(pkg.id, $event)"
                                        :class="{ 'opacity-50': sharingPackages.has(pkg.id) }"
                                    >
                                        <img src="/images/share.svg" alt="Vector" class="h-3 w-3" />
                                        {{ pkg.share_count ?? 0 }}
                                    </span>-->
                                </div>
                                <template
                                    v-if="pkg.status && ['special offer', 'discounted', 'discount', 'offer'].includes(pkg.status.toLowerCase())"
                                >
                                    <div class="absolute top-2 left-2 rounded bg-blue-600 px-2 py-1 text-xs font-semibold text-white capitalize">
                                        {{ pkg.status }}
                                    </div>
                                </template>
                            </div>
                            <div class="flex flex-1 flex-col p-3 md:p-4">
                                <div class="mb-1 line-clamp-2 text-sm font-semibold text-gray-800 md:text-base">{{ pkg.title || pkg.name }}</div>
                                <!-- Location layout -->
                                <div class="mb-2 flex items-center gap-1 text-xs text-gray-700">
                                    <img src="/images/location.svg" alt="Vector" class="h-3.5 w-3.5 md:h-4 md:w-4" />
                                    <span class="line-clamp-1">{{ pkg.location || pkg.address || pkg.destination_name || '' }}</span>
                                </div>
                                <div class="mb-2 line-clamp-3 text-xs text-gray-600">{{ pkg.description || pkg.summary || '' }}</div>
                                <!-- Rating and booked -->
                                <div class="mb-3 flex items-center gap-2 text-xs">
                                    <!-- <span :class="['flex items-center gap-1', isZeroRating(pkg.average_rating) ? 'text-black' : 'text-yellow-500']">
                                        <img src="/images/star.svg" alt="Vector" class="h-3 w-3" />

                                        <span class="font-bold text-amber-500">{{ formatRating(pkg.average_rating) }}</span>
                                        <span class="text-gray-500">({{ pkg.total_reviews ?? 0 }})</span>
                                    </span>
                                    <span class="text-gray-400">•</span> -->
                                    <span class="text-gray-600">{{ pkg.total_bookings ?? 0 }} Booked</span>
                                </div>
                                <!-- Price and promo tag badge -->
                                <div class="mt-auto flex items-center justify-between">
                                    <div class="flex flex-col leading-tight">
                                        <span class="text-base font-extrabold text-[var(--color-skyblue)] md:text-lg">{{
                                            formatPriceNoDecimals(getLowestPrice(pkg.pricing_tiers))
                                        }}</span>
                                        <span class="text-xs font-normal text-gray-500 md:text-sm">per person</span>
                                    </div>
                                    <template v-if="getFirstPromoTag(pkg)">
                                        <div
                                            :class="[
                                                'flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold',
                                                getFirstPromoTag(pkg)?.name === 'Discounted Price'
                                                    ? 'bg-green-100 text-[#4CAF50]'
                                                    : getFirstPromoTag(pkg)?.name === 'Promo Price'
                                                      ? 'bg-sky-100 text-[#00BCD4]'
                                                      : getFirstPromoTag(pkg)?.name === 'Exclusive Offer'
                                                        ? 'bg-amber-100 text-[#795548]'
                                                        : getFirstPromoTag(pkg)?.name === 'Save Now'
                                                          ? 'bg-blue-100 text-[#607D8B]'
                                                          : getFirstPromoTag(pkg)?.name === 'Special Offer'
                                                            ? 'bg-blue-100 text-[#2196F3]'
                                                            : getFirstPromoTag(pkg)?.name === 'Hot Deal'
                                                              ? 'bg-orange-100 text-[#FF5722]'
                                                              : getFirstPromoTag(pkg)?.name === 'Bundle Deal'
                                                                ? 'bg-lime-100 text-[#CDDC39]'
                                                                : getFirstPromoTag(pkg)?.name === 'Price Drop'
                                                                  ? 'bg-indigo-100 text-[#3F51B5]'
                                                                  : getFirstPromoTag(pkg)?.name === 'Flash Sale'
                                                                    ? 'bg-pink-100 text-[#E91E63]'
                                                                    : getFirstPromoTag(pkg)?.name === 'Member Price'
                                                                      ? 'bg-yellow-100 text-[#FFC107]'
                                                                      : getFirstPromoTag(pkg)?.name === 'Best Price'
                                                                        ? 'bg-cyan-100 text-[#009688]'
                                                                        : 'bg-gray-100 text-gray-700',
                                            ]"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="h-3.5 w-3.5">
                                                <path
                                                    fill-rule="evenodd"
                                                    d="M5.25 2.25a3 3 0 0 0-3 3v4.318a3 3 0 0 0 .879 2.121l9.58 9.581c.92.92 2.39 1.186 3.548.428a18.849 18.849 0 0 0 5.441-5.44c.758-1.16.492-2.629-.428-3.548l-9.58-9.581a3 3 0 0 0-2.122-.879H5.25ZM6.375 7.5a1.125 1.125 0 1 0 0-2.25 1.125 1.125 0 0 0 0 2.25Z"
                                                    clip-rule="evenodd"
                                                />
                                            </svg>

                                            {{ getFirstPromoTag(pkg)?.name }}
                                        </div>
                                    </template>
                                </div>
                            </div>
                        </Link>
                    </template>
                </div>
                <div class="col-span-full mt-6 flex justify-center gap-3 md:gap-4">
                    <button
                        class="rounded bg-gray-200 px-3 py-2 text-sm font-semibold text-gray-700 disabled:opacity-50 md:px-4"
                        :disabled="currentPage === 1 || loadingPackages"
                        @click="fetchPackages(currentPage - 1)"
                    >
                        Previous
                    </button>
                    <span class="flex items-center text-sm text-gray-600">Page {{ currentPage }} of {{ lastPage }}</span>
                    <button
                        class="rounded bg-gray-200 px-3 py-2 text-sm font-semibold text-gray-700 disabled:opacity-50 md:px-4"
                        :disabled="currentPage === lastPage || loadingPackages"
                        @click="fetchPackages(currentPage + 1)"
                    >
                        Next
                    </button>
                </div>
            </SectionCard>
        </section>

        <AppFooter />
    </div>
</template>

<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import SectionCard from '@/components/SectionCard.vue';
import Card from '@/components/ui/card/Card.vue';
import { Head, Link } from '@inertiajs/vue3';
// import { get } from '@vueuse/core';
import axios from 'axios';
import { onMounted, onUnmounted, ref, watch } from 'vue';

const packages = ref<any[]>([]);
const accomodation = ref<any[]>([]);
const loadingPackages = ref(true);
const packagesError = ref('');
const recRowRef = ref<HTMLElement | null>(null);
const loading = ref(true);
const error = ref('');
// Use Vite env base URL for external API
const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

// Like functionality state
const likedPackages = ref<Set<number>>(new Set());
const likingPackages = ref<Set<number>>(new Set());

// Share functionality state (removed unused sharingPackages ref)

// Winter packages state
const winterPackages = ref<any[]>([]);
const loadingWinterPackages = ref<boolean>(false);
const winterPackagesError = ref<string>('');

const demoPackages = [
    {
        id: 1,
        title: 'Nalatala Falls Day Tour Package',
        location: 'Bula, Camarines Sur',
        description: 'Cool off, unwind, and enjoy nature at its best.',
        rating: 4.9,
        booked: 100,
        price: 3500,
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
    },
    {
        id: 2,
        title: 'Caramoan Island Hopping',
        location: 'Caramoan, Camarines Sur',
        description: 'Explore the stunning islands and beaches of Caramoan.',
        rating: 4.8,
        booked: 85,
        price: 4200,
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80',
    },
    {
        id: 3,
        title: 'Mt. Isarog Adventure',
        location: 'Naga City, Camarines Sur',
        description: 'Hike and discover the beauty of Mt. Isarog National Park.',
        rating: 4.7,
        booked: 60,
        price: 3800,
        image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
    },
    {
        id: 4,
        title: 'CWC Wakeboarding Experience',
        location: 'Pili, Camarines Sur',
        description: 'Try wakeboarding at the world-class CWC park.',
        rating: 4.9,
        booked: 150,
        price: 5000,
        image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
    },
    {
        id: 5,
        title: 'Malabsay Falls Tour',
        location: 'Naga City, Camarines Sur',
        description: 'Refresh yourself at the scenic Malabsay Falls.',
        rating: 4.6,
        booked: 70,
        price: 3200,
        image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=400&q=80',
    },
    {
        id: 6,
        title: 'Lake Buhi Eco Tour',
        location: 'Buhi, Camarines Sur',
        description: 'Enjoy a relaxing boat tour and see the sinarapan fish.',
        rating: 4.5,
        booked: 55,
        price: 3100,
        image: 'https://images.unsplash.com/photo-1465101178521-c1a9136a3fd8?auto=format&fit=crop&w=400&q=80',
    },
    {
        id: 7,
        title: 'Mt. Iriga Trekking',
        location: 'Iriga City, Camarines Sur',
        description: 'Trek to the summit of Mt. Iriga for breathtaking views.',
        rating: 4.7,
        booked: 40,
        price: 3600,
        image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=400&q=80',
    },
    {
        id: 8,
        title: 'Sabang Beach Surfing',
        location: 'Calabanga, Camarines Sur',
        description: 'Catch the waves at Sabang Beach, a local surf spot.',
        rating: 4.8,
        booked: 90,
        price: 4000,
        image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=400&q=80',
    },
];

const currentPage = ref(1);
const lastPage = ref(1);
const isSortOpen = ref(false);
// Sorting state for dropdown (kept minimal per backend options)
type SortValue = 'recommended' | 'lowest_price' | 'recently_added' | 'top_rated' | 'most_booked' | 'activity';
const sortBy = ref<SortValue>('recommended');
const sortOptions: { value: SortValue; label: string }[] = [
    { value: 'recommended', label: 'Recommended' },
    { value: 'lowest_price', label: 'Lowest Price' },
    { value: 'recently_added', label: 'Recently Added' },
    { value: 'top_rated', label: 'Top Rated' },
    { value: 'most_booked', label: 'Most Booked' },
    { value: 'activity', label: 'Activity' },
];

function sortLabel(value: SortValue) {
    const found = sortOptions.find((o) => o.value === value);
    return found ? found.label : 'Recommended';
}

function changeSort(value: SortValue) {
    isSortOpen.value = false;
    if (sortBy.value === value) return;
    sortBy.value = value;
    currentPage.value = 1;
    fetchPackages(1, false);
}

async function fetchPackages(page = 1, useCache = true) {
    loadingPackages.value = true;
    packagesError.value = '';
    // Try cache first
    if (useCache) {
        // const cache = localStorage.getItem('packageList'); // old cache key (kept for reference)
        const cache = localStorage.getItem(`packageList:${sortBy.value}`);
        if (cache) {
            const parsed = JSON.parse(cache);
            if (parsed.timestamp && Date.now() - parsed.timestamp < 10 * 60 * 1000) {
                // 10 min
                packages.value = parsed.data;
                currentPage.value = parsed.currentPage;
                lastPage.value = parsed.lastPage;

                loadingPackages.value = false;
                // Fetch fresh in background
                fetchPackages(page, false);
                // Fetch user's liked packages
                await fetchUserLikedPackages();
                return;
            }
        }
    }
    try {
        // Old endpoint without sorting
        // const res = await fetch(`${API_BASE}/tour-packages?page=${page}`, {
        //     headers: { Accept: 'application/json' },
        // });
        const res = await fetch(`${API_BASE}/tour-packages?page=${page}&sort_by=${encodeURIComponent(sortBy.value)}`, {
            headers: {
                Accept: 'application/json',
            },
        });
        if (!res.ok) throw new Error('Failed to fetch tour packages');
        const data = await res.json();
        packages.value = Array.isArray(data.data) ? data.data : data;
        currentPage.value = data.current_page || 1;
        lastPage.value = data.last_page || 1;

        // Save to cache
        // localStorage.setItem('packageList', JSON.stringify({ ... })); // old cache key
        localStorage.setItem(
            `packageList:${sortBy.value}`,
            JSON.stringify({
                data: packages.value,
                currentPage: currentPage.value,
                lastPage: lastPage.value,
                timestamp: Date.now(),
            }),
        );

        // Fetch user's liked packages after loading packages
        await fetchUserLikedPackages();
    } catch (e: any) {
        packagesError.value = e.message || 'Error loading tour packages';
        // Try cache as fallback
        // const cache = localStorage.getItem('packageList'); // old cache key
        const cache = localStorage.getItem(`packageList:${sortBy.value}`);
        if (cache) {
            const parsed = JSON.parse(cache);
            packages.value = parsed.data;
            currentPage.value = parsed.currentPage;
            lastPage.value = parsed.lastPage;

            // Fetch user's liked packages for fallback cache
            await fetchUserLikedPackages();
        }
    } finally {
        loadingPackages.value = false;
    }
}
async function fetchAccomodationPackages(page = 1, useCache = true) {
    loadingPackages.value = true;
    packagesError.value = '';
    // Try cache first
    if (useCache) {
        const cache = localStorage.getItem('packageList');
        if (cache) {
            const parsed = JSON.parse(cache);
            if (parsed.timestamp && Date.now() - parsed.timestamp < 10 * 60 * 1000) {
                // 10 min
                packages.value = parsed.data;
                currentPage.value = parsed.currentPage;
                lastPage.value = parsed.lastPage;
                loadingPackages.value = false;
                // Fetch fresh in background
                fetchAccomodationPackages(page, false);
                return;
            }
        }
    }
    try {
        // const res = await fetch(`https://qa.admin.visitcamsur.com/api/tour-packages?page=${page}`, {
        //     headers: {
        //         Accept: 'application/json',
        //     },
        // });
        const res = await fetch(`${API_BASE}/accommodation-packages?page=${page}`, {
            headers: {
                Accept: 'application/json',
            },
        });
        if (!res.ok) throw new Error('Failed to fetch accomodation packages');
        const data = await res.json();
        accomodation.value = Array.isArray(data.data) ? data.data : data;
        currentPage.value = data.current_page || 1;
        lastPage.value = data.last_page || 1;
        // Save to cache
        localStorage.setItem(
            'packageList',
            JSON.stringify({
                data: accomodation.value,
                currentPage: currentPage.value,
                lastPage: lastPage.value,
                timestamp: Date.now(),
            }),
        );
    } catch (e: any) {
        packagesError.value = e.message || 'Error loading tour packages';
        // Try cache as fallback
        const cache = localStorage.getItem('packageList');
        if (cache) {
            const parsed = JSON.parse(cache);
            accomodation.value = parsed.data;
            currentPage.value = parsed.currentPage;
            lastPage.value = parsed.lastPage;
        }
    } finally {
        loadingPackages.value = false;
    }
}
onMounted(() => {
    fetchUser();
    fetchPackages();
    fetchAccomodationPackages();
    fetchWinterPackages();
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
        const res = await axios.get(`${API_BASE}/user`);
        user.value = res.data;
        console.log(user.value);

        // Fetch user's liked packages after successful login
        await fetchUserLikedPackages();
    } catch (err) {
        console.error('Invalid token or expired', err);
        // logout();
    } finally {
        isLoadingUser.value = false;
    }
};

function getPackageImage(pkg: any) {
    if (pkg.featured_image && pkg.featured_image.full_url) return pkg.featured_image.full_url;
    if (pkg.images && pkg.images.length > 0 && pkg.images[0].full_url) return pkg.images[0].full_url;
    if (pkg.images && pkg.images.length > 0 && pkg.images[0].url) return pkg.images[0].url;
    return '/images/logo_blue.png';
}

function getLowestPrice(pricingTiers: string | null | undefined) {
    // Make robust: handle array or JSON string
    if (pricingTiers == null) return 0;
    try {
        // If already an array of tiers
        if (Array.isArray(pricingTiers)) {
            const nums = pricingTiers.map((t: any) => Number(t?.price)).filter((n: number) => Number.isFinite(n));
            return nums.length ? Math.min(...nums) : 0;
        }
        // If it's a JSON string, parse then compute
        if (typeof pricingTiers === 'string') {
            const tiers = JSON.parse(pricingTiers);
            if (Array.isArray(tiers) && tiers.length > 0) {
                const nums = tiers.map((t: any) => Number(t?.price)).filter((n: number) => Number.isFinite(n));
                return nums.length ? Math.min(...nums) : 0;
            }
        }
    } catch {}
    return 0;
}

function formatPriceNoDecimals(value: number) {
    const amount = Math.floor(Number(value) || 0);
    return `₱ ${amount.toLocaleString('en-PH', { maximumFractionDigits: 0, minimumFractionDigits: 0 })}`;
}

function isZeroRating(value: number | null | undefined) {
    const n = Number(value);
    if (!Number.isFinite(n)) return true;
    return Number(n.toFixed(1)) === 0;
}

function getFirstPromoTag(pkg: any) {
    if (pkg && Array.isArray(pkg.promo_tags) && pkg.promo_tags.length > 0) {
        return pkg.promo_tags[0];
    }
    return null;
}

// function scrollRow(rowRef: any, dir: number) {
//     const el: HTMLElement | null = rowRef?.value ?? rowRef ?? null;
//     if (!el) return;
//     const card = el.querySelector('.w-64') as HTMLElement | null;
//     const amount = (card?.offsetWidth || 280) + 16; // width + gap
//     el.scrollBy({ left: amount * dir, behavior: 'smooth' });
// }

// Like functionality
async function toggleLike(packageId: number, event: Event) {
    event.preventDefault();
    event.stopPropagation();

    if (likingPackages.value.has(packageId)) return; // Prevent multiple clicks

    const token = localStorage.getItem('token');
    if (!token) {
        // Redirect to login or show login modal
        // alert('Please login to like packages');
        // return;
        window.location.href = '/login';
    }

    likingPackages.value.add(packageId);

    try {
        await axios.post(
            `${API_BASE}/likes/toggle`,
            {
                type: 'tour_package',
                id: packageId,
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            },
        );

        // Toggle the liked state
        if (likedPackages.value.has(packageId)) {
            likedPackages.value.delete(packageId);
            // Update the like count in the packages array
            const pkg = packages.value.find((p) => p.id === packageId);
            if (pkg) {
                pkg.likes_count = Math.max(0, (pkg.likes_count || 0) - 1);
            }
        } else {
            likedPackages.value.add(packageId);
            // Update the like count in the packages array
            const pkg = packages.value.find((p) => p.id === packageId);
            if (pkg) {
                pkg.likes_count = (pkg.likes_count || 0) + 1;
            }
        }
    } catch (error) {
        console.error('Error toggling like:', error);
        alert('Failed to update like. Please try again.');
    } finally {
        likingPackages.value.delete(packageId);
    }
}

function isLiked(packageId: number): boolean {
    return likedPackages.value.has(packageId);
}

// Fetch user's liked packages
async function fetchUserLikedPackages() {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
        const response = await axios.get(`${API_BASE}/likes/user/`, {
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: 'application/json',
            },
        });

        if (response.data && response.data.success && Array.isArray(response.data.data)) {
            // Clear existing liked packages
            likedPackages.value.clear();

            // Add tour packages that are liked
            response.data.data.forEach((like: any) => {
                if (like.type === 'tour_package' && like.resource_id) {
                    likedPackages.value.add(like.resource_id);
                }
            });
        }
    } catch (error) {
        console.error('Error fetching user liked packages:', error);
    }
}

// Share functionality (incrementShare removed because it's currently unused)

// Winter packages functionality
async function fetchWinterPackages() {
    loadingWinterPackages.value = true;
    winterPackagesError.value = '';

    try {
        const response = await axios.get(`${API_BASE}/accommodation-packages?seasonal=winter-package`, {
            headers: {
                Accept: 'application/json',
            },
        });

        if (response.data && Array.isArray(response.data.data)) {
            winterPackages.value = response.data.data;
        } else if (response.data && Array.isArray(response.data)) {
            winterPackages.value = response.data;
        }
    } catch (error) {
        console.error('Error fetching winter packages:', error);
        winterPackagesError.value = 'Failed to load winter packages';
    } finally {
        loadingWinterPackages.value = false;
    }
}

// Fallback icon for missing SVGs (white icon)
// const fallbackIcon = '/images/More.svg';

// function getCategoryIcon(icon: string) {
//     return icon || fallbackIcon;
// }

// CWC and Pili Grove banner images
// const cwcImages = ['/images/banners/CWC 1.png', '/images/banners/CWC 2.png', '/images/banners/CWC 3.png', '/images/banners/CWC 4.png'];
// const piliGroveImages = [
//     '/images/banners/Pili Grove 1.png',
//     '/images/banners/Pili Grove 2.png',
//     '/images/banners/Pili Grove 3.png',
//     '/images/banners/Pili Grove 4.png',
//     '/images/banners/Pili Grove 5.png',
//     '/images/banners/Pili Grove 6.png',
//     '/images/banners/Pili Grove 7.png',
// ];

// Banner images
const bannerImages = [
    '/images/banners/1.jpg',
    '/images/banners/2.jpg',
    '/images/banners/3.jpg',
    '/images/banners/4.jpg',
    '/images/banners/5.jpg',
    '/images/banners/6.jpg',
    '/images/banners/7.jpg',
    '/images/banners/8.jpg',
    '/images/banners/9.jpg',
    '/images/banners/10.jpg',
    '/images/banners/11.jpg',
    '/images/banners/12.jpg',
];

// const cwcIndex = ref(0);
// const piliGroveIndex = ref(0);
// let cwcInterval: any = null;
// let piliGroveInterval: any = null;
const bannerIndex = ref(0);
const isZoomed = ref(false);
let bannerInterval: any = null;
const banners = ref<string[]>([]);

async function getBannerImages() {
    const loadedBanners = ref(false);
    try {
        const response = await axios.get(`${API_BASE}/banners/active`, {
            headers: {
                Accept: 'application/json',
            },
        });

        if (response.data && Array.isArray(response.data.data)) {
            loading.value = loadedBanners.value;
            return response.data.data.map((banner: any) => banner.image_url);
        }
    } catch (error) {
        console.error('Error fetching banner images:', error);
    }
    return [];
}
onMounted(async () => {
    const images = await getBannerImages();
    if (images.length > 0) {
        banners.value = images;
    } else {
        // Fallback to default banners if API fails or returns empty
        banners.value = bannerImages;
    }
});


onMounted(() => {
    // cwcInterval = setInterval(() => {
    //     cwcIndex.value = (cwcIndex.value + 1) % cwcImages.length;
    // }, 6000); // 6 seconds
    // piliGroveInterval = setInterval(() => {
    //     piliGroveIndex.value = (piliGroveIndex.value + 1) % piliGroveImages.length;
    // }, 7000); // 7 seconds

    bannerInterval = setInterval(() => {
        if (bannerIndex.value === bannerImages.length - 1) {
            // last → first should play reverse animation
            bannerIndex.value = 0;
        } else {
            bannerIndex.value = (bannerIndex.value + 1) % bannerImages.length;
        }
    }, 5000);
    // Zoom effect interval
});
onUnmounted(() => {
    // clearInterval(cwcInterval);
    // clearInterval(piliGroveInterval);
    clearInterval(bannerInterval);
});

</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
    transition: opacity 1s ease;
}
.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}

/* -------- Forward (normal slide) -------- */
@keyframes zoom {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.1); }
}
.animate-zoom {
    animation: zoom 4.5s ease-in-out infinite;
  }
.slide-enter-active,
.slide-leave-active {
    transition:
        transform 0.6s ease,
        opacity 0.6s ease;
    position: absolute;
    inset: 0;
}

.no-scrollbar {
    -ms-overflow-style: none;
    /* IE and Edge */
    scrollbar-width: none;
    /* Firefox */
}

/* entering from right */
.slide-enter-from {
    transform: translateX(100%);
    opacity: 0.5;
}

.slide-enter-to {
    transform: translateX(0);
    opacity: 1;
}

/* leaving to left */
.slide-leave-from {
    transform: translateX(0);
    opacity: 1;
}

.slide-leave-to {
    transform: translateX(-100%);
    opacity: 0.5;
}

.feature-card {
    position: relative;
    display: flex;
    align-items: stretch;
    border-radius: 1rem;
    overflow: hidden;
}

.feature-card-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    position: absolute;
    inset: 0;
    z-index: 0;
}

.feature-card-overlay {
    position: relative;
    z-index: 1;
    width: 50%;
    min-width: 160px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: flex-start;
    height: 100%;
}

.feature-card-cwc {
    background: linear-gradient(120deg, #ffd600 70%, rgba(255, 214, 0, 0) 100%);
    clip-path: ellipse(90% 100% at 0% 50%);
}

.feature-card-pili {
    background: linear-gradient(120deg, #13704b 70%, rgba(19, 112, 75, 0) 100%);
    clip-path: ellipse(90% 100% at 0% 50%);
}

@media (max-width: 768px) {
    .feature-card-overlay {
        width: 70%;
        min-width: 120px;
        padding: 1.25rem;
    }

    .feature-card {
        min-height: 120px;
    }
}

/* Like functionality styles */
.filter-red {
    filter: invert(27%) sepia(51%) saturate(2878%) hue-rotate(346deg) brightness(104%) contrast(97%);
}
</style>
