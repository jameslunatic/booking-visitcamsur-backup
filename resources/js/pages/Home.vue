<template>
    <Head>
        <title>VisitCamSur — Home of Survivor, Home of Adventure | Camarines Sur Tour Packages, Hotels & Experiences</title>
        <meta
            name="description"
            content="VisitCamSur is the official tourism and booking platform for Camarines Sur. Book tour packages, accommodations, and experiences across CWC, Pili Grove, Pickleball, Villa Del Rey, and Gota Village Resort."
        />
        <meta
            name="keywords"
            content="VisitCamSur, Camarines Sur tourism, CamSur tour packages, CWC wakeboarding, Pili Grove Golf, CamSur Pickleball, Villa Del Rey, Gota Village Resort, Caramoan island hopping, Mt. Isarog, Bicol travel, Home of Survivor"
        />
        <link rel="canonical" href="https://qa.book.visitcamsur.com/" />

        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://qa.book.visitcamsur.com/" />
        <meta property="og:title" content="VisitCamSur — Home of Survivor, Home of Adventure" />
        <meta
            property="og:description"
            content="The official tourism and booking platform for Camarines Sur. Tour packages, accommodations, and adventures across CWC, Pili Grove, Pickleball, Villa Del Rey, and Gota."
        />
        <meta property="og:image" content="https://qa.book.visitcamsur.com/images/logo_blue.png" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="VisitCamSur — Home of Survivor, Home of Adventure" />
        <meta name="twitter:description" content="Book tour packages, accommodations, and experiences across Camarines Sur." />
        <meta name="twitter:image" content="https://qa.book.visitcamsur.com/images/logo_blue.png" />

        <component
            :is="'script'"
            type="application/ld+json"
            v-html="
                JSON.stringify({
                    '@context': 'https://schema.org',
                    '@type': 'WebSite',
                    name: 'VisitCamSur',
                    alternateName: 'Visit Camarines Sur',
                    url: 'https://qa.book.visitcamsur.com/',
                    description: 'Official tourism and booking platform for Camarines Sur — Home of Survivor, Home of Adventure.',
                    inLanguage: 'en-PH',
                    publisher: {
                        '@type': 'Organization',
                        name: 'VisitCamSur',
                        logo: {
                            '@type': 'ImageObject',
                            url: 'https://qa.book.visitcamsur.com/images/logo_blue.png',
                        },
                    },
                })
            "
        ></component>
    </Head>

    <div class="relative flex min-h-screen flex-col">
        <!-- Hero -->

        <div class="relative h-[40rem] max-w-full bg-[#65cec8]">
            <div v-if="introBanner" class="fixed inset-0 top-0 left-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                <div class="relative flex h-screen w-full items-center justify-center">
                    <div class="h-auto w-full max-w-7xl">
                        <div v-if="upcomingWithCart && upcomingWithCart.length > 0">
                            <Swiper
                                v-if="upcomingWithCart.length > 0"
                                :modules="[Autoplay, Pagination, Navigation]"
                                :slides-per-view="1"
                                :loop="true"
                                :pagination="{ clickable: true }"
                                :autoplay="{ delay: 1000000000, disableOnInteraction: false }"
                                :speed="500"
                                :navigation="true"
                                class="h-auto w-full overflow-hidden rounded-lg"
                            >
                                <SwiperSlide v-for="(item, index) in upcomingWithCart" :key="`banner-${index}`">
                                    <Link :href="route('upcoming-events')" @click="introBanner = false">
                                        <div class="relative flex h-80 w-full flex-col items-center justify-between bg-gray-900 p-6 md:h-200">
                                            <img
                                                :src="getPackageImage(item)"
                                                :alt="`Banner ${index + 1}`"
                                                class="absolute inset-0 h-full w-full object-contain"
                                                @error="
                                                    (e) => {
                                                        e.target.src = '/images/logo_blue.png';
                                                    }
                                                "
                                            />
                                            <div
                                                class="text-md absolute top-3 left-6 mt-2 mr-2 mb-1 flex items-center gap-2 rounded-full bg-white px-6 py-2 text-slate-700"
                                            >
                                                <span class="pl-1">
                                                    <svg width="20" height="20" viewBox="0 0 65 57" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path
                                                            fill-rule="evenodd"
                                                            clip-rule="evenodd"
                                                            d="M61.4622 30.0819H55.7402C54.9623 30.0905 54.2128 29.7898 53.6565 29.246C53.1002 28.7022 52.7825 27.9594 52.7732 27.1815V26.0819C52.7783 25.2935 53.0915 24.538 53.6459 23.9774C54.2003 23.4169 54.9519 23.0958 55.7402 23.0819H61.4622C62.2505 23.0958 63.0021 23.4169 63.5565 23.9774C64.1109 24.538 64.4241 25.2935 64.4292 26.0819V27.1815C64.42 27.9594 64.1023 28.7022 63.546 29.246C62.9896 29.7898 62.2401 30.0905 61.4622 30.0819ZM59.4292 16.2821L54.6752 19.4823C54.0183 19.9051 53.2235 20.0572 52.4566 19.9081C51.6897 19.7591 51.01 19.3196 50.5592 18.6815L49.9692 17.7821C49.7512 17.4603 49.5991 17.0987 49.5219 16.7177C49.4447 16.3367 49.4438 15.9437 49.5193 15.5624C49.5949 15.1811 49.7453 14.8188 49.9619 14.496C50.1785 14.1732 50.457 13.896 50.7812 13.6815L55.5352 10.4823C55.8569 10.2613 56.2194 10.1057 56.6015 10.0263C56.9837 9.94683 57.3778 9.94497 57.7609 10.0194C58.144 10.0939 58.5085 10.244 58.833 10.4608C59.1576 10.6776 59.4357 10.9567 59.6512 11.2821L60.2412 12.1815C60.4572 12.5041 60.6075 12.8664 60.6835 13.247C60.7596 13.6276 60.7599 14.0196 60.6845 14.4003C60.6091 14.781 60.4595 15.1428 60.2441 15.4657C60.0287 15.7886 59.7518 16.0663 59.4292 16.2821ZM48.2352 9.98233C47.7831 10.6199 47.1028 11.058 46.3355 11.2069C45.5682 11.3559 44.7731 11.2042 44.1152 10.7821L43.2382 10.1815C42.9167 9.96459 42.6411 9.6868 42.4273 9.36318C42.2135 9.03957 42.0656 8.67665 41.9921 8.2958C41.9186 7.91495 41.921 7.52339 41.9991 7.14346C42.0772 6.76353 42.2295 6.40293 42.4472 6.08194L45.6582 1.28213C46.1103 0.644291 46.7909 0.204561 47.5584 0.0555681C48.3259 -0.0934247 49.1213 0.0599784 49.7792 0.482326L50.6562 1.08194C50.9777 1.29889 51.2533 1.57668 51.4671 1.90029C51.681 2.22391 51.8289 2.58683 51.9023 2.96768C51.9758 3.34853 51.9734 3.74009 51.8953 4.12002C51.8172 4.49995 51.665 4.86055 51.4472 5.18154L48.2352 9.98233ZM47.7812 39.1815C45.9692 39.5815 41.2972 40.4819 35.8422 41.5819C35.4492 45.6819 33.3612 56.4823 22.2632 56.4823C14.9172 56.4823 10.9952 51.4817 8.93622 46.8817C7.00622 47.1817 3.38322 47.0821 1.30222 43.7821C-1.62778 38.9821 1.30222 35.5819 1.30222 35.5819L26.8192 7.28213C26.8192 7.28213 30.9842 3.08213 34.1102 7.28213L49.6032 32.7821C49.6032 32.7821 53.4292 37.9815 47.7792 39.1815H47.7812ZM15.0172 45.6815C15.2832 46.6815 16.9932 52.0823 22.2642 51.9823C28.8792 51.6823 30.7312 46.8819 31.0432 42.5819C25.1602 43.7819 19.0802 44.9815 15.0152 45.6815H15.0172Z"
                                                            fill="#202020"
                                                        />
                                                    </svg>
                                                </span>
                                                <span>Limited-time Festival</span>
                                            </div>
                                            <div class="absolute inset-0 bg-black/20"></div>
                                            <div class="relative z-10 flex h-full w-full flex-col justify-end gap-4 text-white">
                                                <div class="flex flex-col gap-2">
                                                    <div
                                                        class="mt-2 mr-2 mb-1 flex w-40 items-center gap-2 rounded-full bg-[#222222] px-8 py-2 text-xs text-[#EFF4F8]"
                                                    >
                                                        <span class="">
                                                            <svg
                                                                width="20"
                                                                height="20"
                                                                viewBox="0 0 24 24"
                                                                fill="none"
                                                                xmlns="http://www.w3.org/2000/svg"
                                                            >
                                                                <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                                                                <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
                                                                <g id="SVGRepo_iconCarrier">
                                                                    <path
                                                                        d="M12 7V12H15M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
                                                                        stroke="#FFFFFF"
                                                                        stroke-width="2"
                                                                        stroke-linecap="round"
                                                                        stroke-linejoin="round"
                                                                    ></path>
                                                                </g>
                                                            </svg>
                                                        </span>
                                                        <span
                                                            >{{
                                                                (() => {
                                                                    const today = new Date();
                                                                    const start = new Date(item.recommended_start_date);

                                                                    today.setHours(0, 0, 0, 0);
                                                                    start.setHours(0, 0, 0, 0);

                                                                    const diff = (start - today) / (1000 * 60 * 60 * 24);

                                                                    return diff > 0 ? diff + ' days left' : 'Started';
                                                                })()
                                                            }}
                                                        </span>
                                                    </div>
                                                    <div class="flex w-300 flex-row items-center gap-2 text-sm font-semibold md:text-xl">
                                                        <p>
                                                            <span
                                                                >{{
                                                                    new Date(item.recommended_start_date).toLocaleDateString('en-US', {
                                                                        month: 'short',
                                                                        day: '2-digit',
                                                                    })
                                                                }}
                                                                -
                                                                {{
                                                                    new Date(item.recommended_end_date).toLocaleDateString('en-US', {
                                                                        day: '2-digit',
                                                                    })
                                                                }}
                                                            </span>
                                                        </p>
                                                    </div>
                                                    <h2 class="text-2xl font-bold md:text-3xl">{{ item.slug || item.name }}</h2>

                                                    <p class="line-clamp-2 text-xs md:text-sm">{{ item.description || item.summary || '' }}</p>
                                                </div>
                                                <!-- <div class="flex items-center justify-between">
                                            <div class="flex flex-col">
                                                <span class="text-lg md:text-2xl font-bold">{{ formatPriceNoDecimals(item.amount_per_pax || item.price_per_person || item.total_amount || 0) }}</span>
                                                <span class="text-xs md:text-sm text-gray-300">per person</span>
                                            </div>
                                             <div class="flex flex-col items-center gap-2">
                                                <p class="text-2xl font-bold">BOOK NOW</p>
                                                <div id="countdown"></div>
                                            </div>
                                        </div> -->
                                            </div>
                                        </div>
                                    </Link>
                                </SwiperSlide>
                            </Swiper>
                        </div>
                    </div>
                    <button
                        @click="introBanner = false"
                        aria-label="Close intro banner"
                        class="absolute top-6 right-6 z-20 rounded-full bg-black/60 p-3 text-white transition-all hover:bg-black/80"
                    >
                        <svg width="24" height="24" viewBox="0 0 36 35" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                fill-rule="evenodd"
                                clip-rule="evenodd"
                                d="M24.91 17.485L35.1029 27.3947C35.3865 27.6699 35.6115 27.9968 35.765 28.3566C35.9185 28.7165 35.9975 29.1022 35.9975 29.4918C35.9975 29.8813 35.9185 30.267 35.765 30.6269C35.6115 30.9867 35.3865 31.3136 35.1029 31.5888L32.4914 34.1278C32.2083 34.4035 31.8721 34.6222 31.502 34.7715C31.1319 34.9207 30.7351 34.9976 30.3344 34.9976C29.9337 34.9976 29.537 34.9207 29.1669 34.7715C28.7967 34.6222 28.4605 34.4035 28.1774 34.1278L17.9846 24.218L7.85271 34.0684C7.56937 34.3442 7.23289 34.563 6.86253 34.7123C6.49216 34.8616 6.09518 34.9384 5.69425 34.9384C5.29332 34.9384 4.89627 34.8616 4.5259 34.7123C4.15554 34.563 3.81913 34.3442 3.53579 34.0684L0.948605 31.5532C0.664948 31.2777 0.439978 30.9506 0.286446 30.5905C0.132915 30.2304 0.053834 29.8445 0.053834 29.4547C0.053834 29.0649 0.132915 28.6789 0.286446 28.3188C0.439978 27.9588 0.664948 27.6316 0.948605 27.3562L11.0805 17.5057L0.887603 7.59599C0.604004 7.32079 0.379032 6.99394 0.225519 6.63411C0.0720055 6.27427 -0.00701904 5.88851 -0.00701904 5.49895C-0.00701904 5.10939 0.0720055 4.72367 0.225519 4.36384C0.379032 4.004 0.604004 3.67712 0.887603 3.40192L3.49915 0.862936C3.78221 0.587214 4.1184 0.368473 4.48851 0.219224C4.85863 0.0699753 5.25543 -0.00683594 5.65612 -0.00683594C6.05681 -0.00683594 6.45353 0.0699753 6.82365 0.219224C7.19376 0.368473 7.52995 0.587214 7.81301 0.862936L18.0059 10.7727L28.1286 0.931168C28.412 0.655391 28.7484 0.436615 29.1188 0.287348C29.4892 0.138081 29.8862 0.0612519 30.2871 0.0612519C30.688 0.0612519 31.0851 0.138081 31.4554 0.287348C31.8258 0.436615 32.1622 0.655391 32.4455 0.931168L35.0327 3.44642C35.3164 3.72189 35.5414 4.04902 35.6949 4.4091C35.8484 4.76918 35.9275 5.15515 35.9275 5.54494C35.9275 5.93473 35.8484 6.3207 35.6949 6.68078C35.5414 7.04086 35.3164 7.36799 35.0327 7.64346L24.91 17.485Z"
                                fill="white"
                            />
                        </svg>
                    </button>
                </div>
            </div>
            <AppHeader :user="user" :isLoading="isLoadingUser" class="" />
            <!-- !is-static in AppHeader removed for Safari testing-->
            <div class="fixed top-5 right-5 z-[9999] space-y-3">
                <ToastContainer />
            </div>
            <div class="absolute inset-0">
                <img
                    :src="bgImages[heroAIndex]"
                    alt="Camsur Landscape"
                    class="hero-bg feature-card-img absolute inset-0 h-full w-full object-cover"
                    :class="heroTopIsA ? 'opacity-100' : 'opacity-0'"
                    loading="eager"
                    fetchpriority="high"
                    @error="
                        (event) => {
                            const target = event.target as HTMLImageElement;
                            if (target) target.src = '/images/logo_blue.png';
                        }
                    "
                />
                <img
                    :src="bgImages[heroBIndex]"
                    alt="Camsur Landscape"
                    class="hero-bg feature-card-img absolute inset-0 h-full w-full object-cover"
                    :class="heroTopIsA ? 'opacity-0' : 'opacity-100'"
                    loading="eager"
                    @error="
                        (event) => {
                            const target = event.target as HTMLImageElement;
                            if (target) target.src = '/images/logo_blue.png';
                        }
                    "
                />
            </div>
            <div class="absolute inset-0 bg-black/10"></div>
            <div class="flex max-w-full flex-col items-center justify-center">
                <div class="relative w-full">
                    <img src="/images/logo_white.png" alt="Camsur Logo" class="absolute left-1/2 h-72 w-auto -translate-x-1/2" />
                </div>

                <div class="z-10 mx-auto flex h-[700px] flex-col items-center justify-center px-4 text-center">
                    <div class="flex flex-col justify-center gap-6">
                        <i class="text-xl font-extrabold text-yellow-400 md:text-xl lg:text-xl">Home of Survivor, Home of Adventure.</i>
                        <i class="md:text-md lg:text-md -mt-4 mb-4 text-white">Get ready. Get soaked. Get unstoppable.</i>
                        <div class="mx-10 w-auto items-center justify-center">
                            <p class="mb-6 text-xl text-white">Let's get Started!</p>
                            <div class="flex w-auto rounded-full border border-gray-200 bg-gray-100">
                                <input
                                    v-model="searchQuery"
                                    @keyup.enter="handleSearch"
                                    @keydown="handleSearchKeydown"
                                    type="text"
                                    placeholder="Where to go"
                                    class="w-full rounded-full border py-2.5 text-center text-sm text-black placeholder-gray-400 placeholder:text-center focus:outline-none"
                                />
                                <button @click="handleSearch" aria-label="Search destinations" class="h-full w-auto items-center justify-center p-3">
                                    <svg class="h-4 w-4 text-black" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                        <path
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                            d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
                                        />
                                    </svg>
                                </button>
                            </div>
                            <div v-if="searchResults.success" class="relative mt-3">
                                <ul
                                    class="absolute right-0 left-0 z-1000 max-h-60 w-auto overflow-visible overflow-y-auto rounded-2xl border border-gray-200 bg-white shadow-lg focus:z-50"
                                >
                                    <li v-for="item in searchResults.results" :key="item.id" class="cursor-pointer px-4 py-3 hover:bg-gray-100">
                                        <Link
                                            :href="
                                                item.type == 'tour_package'
                                                    ? route('packages.show', item.id)
                                                    : item.type == 'accommodation_package'
                                                      ? route('packages.show', item.id)
                                                      : item.type == 'articles'
                                                        ? route('packages.show', item.id)
                                                        : ''
                                            "
                                        >
                                            {{ item.title }}
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="absolute inset-x-0 bottom-0 z-0 h-[240px] overflow-hidden">
                    <img src="/images/Home Assets/Home Line.png" alt="Waves" class="h-full w-full object-cover" />
                </div>
            </div>
        </div>
        <section class="relative z-0 bg-gradient-to-b from-white via-white to-[#d3dce4] pt-2">
            <CategoryIcons />
        </section>

        <!-- Upcoming Events -->
        <section
            v-if="upcomingWithCart && upcomingWithCart.length > 0"
            class="mx-auto h-1/2 w-full max-w-full bg-gradient-to-b from-[#d3dce4] via-white to-[#d3dce4] px-4"
        >
            <div class="mb-10 flex flex-col gap-6 md:m-10">
                <div class="flex justify-between text-xl font-semibold text-gray-700">
                    <p>Upcoming Events</p>
                    <Link :href="route('upcoming-events')"> View All </Link>
                </div>
                <div class="relative h-200 w-full overflow-hidden rounded-xl">
                    <!-- <div v-if="upcomingWithCart && upcomingWithCart.length > 0"> -->
                    <!-- <Link :href="route('upcoming-events')"> -->
                    <Swiper
                        :modules="[Autoplay, Navigation, Pagination]"
                        :slides-per-view="1"
                        :loop="true"
                        :pagination="{ clickable: true }"
                        :autoplay="{ delay: 500000, disableOnInteraction: false }"
                        :navigation="true"
                        class="h-auto w-full overflow-hidden rounded-lg"
                    >
                        <SwiperSlide v-for="(item, index) in upcomingWithCart" :key="`banner-${index}`">
                            <Link :href="route('accommodations.show', item.id)">
                                <div class="relative flex h-200 w-full flex-col items-center justify-between bg-gray-900/20 p-6">
                                    <img
                                        :src="getPackageImage(item)"
                                        :alt="`Banner ${index + 1}`"
                                        class="absolute inset-0 h-full w-full object-contain"
                                        loading="lazy"
                                        decoding="async"
                                        @error="
                                            (e) => {
                                                e.target.src = '/images/logo_blue.png';
                                            }
                                        "
                                    />
                                    <div class="absolute inset-0 bg-black/30"></div>
                                    <div class="relative z-10 flex h-full w-full flex-col justify-end gap-4 text-white">
                                        <div class="absolute top-0">
                                            <p class="flex items-center gap-2 text-lg">
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1 1 18 0z" />
                                                    <circle cx="12" cy="10" r="3" />
                                                </svg>
                                                {{ item.location || item.address || item.destination_name || 'Location' }}
                                            </p>
                                        </div>
                                        <div class="flex justify-between">
                                            <div class="flex flex-col gap-2">
                                                <h3 class="text-xl font-bold md:text-2xl">{{ item.title || item.name }}</h3>
                                                <p class="text-md line-clamp-2 w-4/5">
                                                    {{ item.description || item.summary || 'This is a description' }}
                                                </p>
                                            </div>
                                            <div class="mr-3 flex items-center justify-end gap-1 pt-2 whitespace-nowrap">
                                                <span class="text-lg md:text-xl"></span>
                                                <span
                                                    v-if="!item.seasonal_tags?.some((tag) => tag.slug === 'featured-event')"
                                                    class="text-2xl font-bold md:text-4xl"
                                                >
                                                    {{
                                                        formatPriceNoDecimals(item.amount_per_pax || item.price_per_person || item.total_amount || 0)
                                                    }}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </SwiperSlide>
                    </Swiper>
                    <!-- </Link> -->
                </div>
                <!-- <div v-else class="relative flex h-full w-full items-center justify-center overflow-hidden rounded-lg">
                        <div
                            class="absolute inset-0"
                            style="
                                background-image: url('/images/banners/placeholder.jpg');
                                background-size: cover;
                                background-position: center;
                                filter: blur(8px);
                            "
                        ></div>
                        <div class="absolute inset-0 bg-black opacity-30"></div>
                        <div class="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3">
                            <p class="text-3xl text-white">Coming Soon</p>
                            <p class="text-lg text-white">No upcoming events at the moment. Check out other packages available.</p>
                        </div>
                        <div class="absolute inset-0 bg-black opacity-50"></div>
                    </div> -->
                <!-- <div class="relative w-full">
                            <img src="\images\banners\placeholder.jpg" alt="" class="absolute h-full w-full flex items-center justify-center">
                        </div>
                        <div class="absolute inset-0 flex flex-col items-center justify-center gap-4">
                            <svg width="453" height="90" viewBox="0 0 453 381" fill="none" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
                                <rect width="453" height="381" fill="url(#pattern0_663_460)"/>
                                <defs>
                                <pattern id="pattern0_663_460" patternContentUnits="objectBoundingBox" width="1" height="1">
                                <use xlink:href="#image0_663_460" transform="scale(0.00220751 0.00262467)"/>
                                </pattern>
                                <image id="image0_663_460" width="453" height="381" preserveAspectRatio="none" xlink:href="data:image/png;base64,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"/>
                                </defs>
                            </svg>
                            <p class="text-gray-500 text-lg">No upcoming events at the moment.</p>
                             <Link href="/packages/upcoming-events" class="text-blue-600 hover:text-blue-800 font-semibold">See all upcoming events</Link> -->
            </div>
        </section>
        <section class="mx-auto w-full max-w-full bg-[#d3dce4] px-4">
            <div class="mb-10 flex flex-col gap-6 md:m-10 lg:flex-row">
                <div class="flex w-full flex-col lg:w-1/2">
                    <!-- <p class="font-semibold mb-6 text-xl text-gray-700">Winter Packages</p> -->
                    <Link :href="route('accommodations', { tag: 'winter-package' })">
                        <Card class="relative w-full overflow-hidden rounded-xl">
                            <div class="relative w-full">
                                <img
                                    src="/images/banners/cwc-winter-packages.jpg"
                                    alt="Winter Packages"
                                    class="h-full w-full object-cover transition-transform duration-[4500ms] ease-in-out"
                                    :class="isZoomed ? 'scale-105' : 'scale-100'"
                                    loading="lazy"
                                    decoding="async"
                                    @error="(event) => (event.target.src = '/images/logo_blue.png')"
                                />
                            </div>
                        </Card>
                    </Link>
                </div>
                <div class="flex w-full flex-col lg:w-1/2">
                    <!-- <p class="font-semibold mb-6 text-xl text-gray-700">Tour Packages</p> -->
                    <Link :href="route('tour-package')">
                        <Card class="relative w-full overflow-hidden rounded-xl">
                            <div class="relative w-full">
                                <img
                                    src="/images/banners/ad2.png"
                                    alt="Tour Packages"
                                    class="h-full w-full object-cover transition-transform duration-[4500ms] ease-in-out"
                                    :class="isZoomed ? 'scale-105' : 'scale-100'"
                                    loading="lazy"
                                    decoding="async"
                                    @error="(event) => (event.target.src = '/images/logo_blue.png')"
                                />
                            </div>
                        </Card>
                    </Link>
                </div>
            </div>
        </section>

        <section class="container mx-auto max-w-full flex-1 bg-[#E5EDF4] px-4 py-10">
            <div class="mx-4 sm:mx-8 lg:mx-18">
                <p class="text-xl font-semibold text-[#035095]">Accommodation Packages</p>
                <p class="text-gray-500">Rest well. Explore more.</p>
            </div>

            <div class="relative h-full w-full items-center gap-50">
                <button
                    @click="accommodationscrollLeft"
                    aria-label="Scroll accommodations left"
                    class="absolute top-55 left-1 z-50 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#035095] sm:left-2 lg:flex lg:h-10 lg:w-10"
                >
                    <svg class="h-3 w-2 md:h-4 md:w-2" viewBox="0 0 22 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.9497 3.5L4.94971 16.5L16.9497 28.5" stroke="#035095" stroke-width="7" stroke-linecap="round" />
                    </svg>
                </button>

                <!-- RIGHT ARROW -->
                <button
                    @click="accommodationscrollRight"
                    aria-label="Scroll accommodations right"
                    class="absolute top-55 right-1 z-50 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#035095] sm:right-4 lg:flex lg:h-10 lg:w-10"
                >
                    <svg class="h-3 w-2 scale-x-[-1] md:h-4 md:w-2" viewBox="0 0 22 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.9497 3.5L4.94971 16.5L16.9497 28.5" stroke="#035095" stroke-width="7" stroke-linecap="round" />
                    </svg>
                </button>
            </div>

            <div
                class="carousel-accommodation no-scrollbar mx-4 mt-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto scroll-smooth py-2 sm:mx-8 lg:mx-18"
            >
                <template v-if="loadingPackages">
                    <div v-for="n in 4" :key="n" class="h-48 animate-pulse rounded-xl bg-gray-100 md:h-56"></div>
                </template>
                <template v-else-if="packagesError">
                    <template v-if="demoPackages.length">
                        <div v-for="pkg in demoPackages" :key="pkg.id" class="relative flex flex-col rounded-xl bg-white p-3 md:p-4">
                            <div class="relative flex w-64 shrink-0 snap-start flex-col rounded-xl bg-white p-3 md:w-72 md:p-4">
                                <img
                                    :src="pkg.image"
                                    :alt="pkg.title"
                                    class="h-full w-full object-cover"
                                    loading="lazy"
                                    decoding="async"
                                    @error="
                                        (event) => {
                                            const target = event.target as HTMLImageElement;
                                            if (target) target.src = '/images/logo_blue.png';
                                        }
                                    "
                                />
                                <div class="absolute top-2 left-2 rounded bg-blue-600 px-2 py-1 text-xs font-semibold text-white">Special Offer</div>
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
                            <div class="mt-auto text-base font-bold md:text-lg">
                                from ₱ {{ pkg.total_amount }}
                                <span class="text-xs font-normal text-gray-500 md:text-sm">Package Price</span>
                            </div>
                        </div>
                    </template>
                    <template v-else>
                        <div class="col-span-full text-center text-red-500">{{ packagesError }}</div>
                    </template>
                </template>
                <template v-else>
                    <div
                        v-for="pkg in accomodationWithCart"
                        :key="pkg.id"
                        class="relative flex min-h-[20rem] w-64 shrink-0 snap-start flex-col overflow-hidden rounded-xl bg-white shadow-sm transition-shadow duration-200 hover:shadow-lg md:min-h-[20rem] md:w-72"
                    >
                        <!-- Image -->
                        <div
                            class="relative flex h-32 shrink-0 items-center justify-center overflow-hidden rounded-t bg-gray-200 md:h-40"
                        >
                            <img
                                :src="getPackageImage(pkg)"
                                :alt="pkg.title || pkg.name"
                                class="h-full w-full object-cover duration-[4500ms] ease-in-out hover:scale-110 hover:transition-transform"
                                loading="lazy"
                                decoding="async"
                                @error="
                                    (event) => {
                                        const target = event.target as HTMLImageElement;
                                        if (target) target.src = '/images/logo_blue.png';
                                    }
                                "
                            />

                            <!-- Like -->
                            <div
                                class="absolute top-2 right-2 flex items-center rounded-full bg-white/95 px-2.5 py-1.5 shadow"
                            >
                                <span
                                    class="flex cursor-pointer items-center transition-transform hover:scale-110"
                                    @click="toggleLike(pkg.id, $event)"
                                    :class="{ 'opacity-50': likingPackages.has(pkg.id) }"
                                >
                                    <img
                                        :src="isLiked(pkg.id) ? '/images/heart.svg' : '/images/heart.svg'"
                                        alt="Vector"
                                        class="h-3.5 w-3.5"
                                        :class="{ 'filter-red': isLiked(pkg.id) }"
                                    />
                                </span>
                            </div>

                            <!-- Status -->
                            <template
                                v-if="
                                    pkg.status &&
                                    ['special offer', 'discounted', 'discount', 'offer'].includes(
                                        pkg.status.toLowerCase(),
                                    )
                                "
                            >
                                <div
                                    class="absolute top-2 left-2 rounded-md bg-[var(--color-skyblue)] px-2 py-1 text-[11px] font-semibold text-white capitalize shadow-sm"
                                >
                                    {{ pkg.status }}
                                </div>
                            </template>
                            </div>
                            
                        <!-- Card Content -->
                        <div class="flex flex-1 flex-col p-2.5">

                            <!-- Title -->
                            <Link
                                :href="route('accommodations.show', pkg.id)"
                                class="min-w-0 hover:underline"
                            >
                                <div
                                    class="mb-1 line-clamp-2 min-h-[2.5rem] text-[13px] font-semibold leading-5 md:text-sm md:leading-5"
                                >
                                    <div v-if="pkg.slug !== 'N/A'">
                                        {{ pkg.slug }}
                                    </div>
                                    <div v-else>
                                        {{ pkg.title }}
                                    </div>
                                </div>
                            </Link>

                            <!-- Description -->
                            <div
                                class="mb-1.5 h-[2.25rem] overflow-hidden text-[11px] leading-4 text-gray-600"
                            >
                                <span class="line-clamp-2">
                                    {{ pkg.description }}
                                </span>
                            </div>

                            <!-- Package Details -->
                            <div class="mb-1.5 flex flex-wrap items-center gap-1">

                                <!-- Duration -->
                                <div
                                    class="inline-flex h-6 items-center gap-1 rounded-md bg-gray-100 px-1.5 text-[10px] font-medium text-gray-500"
                                >
                                    <span class="pl-1">
                                        <svg width="12" height="14" viewBox="0 0 148 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <g clip-path="url(#clip0_663_331)">
                                                <path
                                                    fill-rule="evenodd"
                                                    clip-rule="evenodd"
                                                    d="M118 150H30C22.0435 150 14.4129 146.839 8.78679 141.213C3.1607 135.587 0 127.956 0 120V44C0 36.0435 3.1607 28.4129 8.78679 22.7868C14.4129 17.1607 22.0435 14 30 14H36V5.5C36 4.04131 36.5795 2.64237 37.6109 1.61092C38.6424 0.579466 40.0413 0 41.5 0C42.9587 0 44.3576 0.579466 45.3891 1.61092C46.4205 2.64237 47 4.04131 47 5.5V14H103V5.5C103 4.04131 103.579 2.64237 104.611 1.61092C105.642 0.579466 107.041 0 108.5 0C109.959 0 111.358 0.579466 112.389 1.61092C113.421 2.64237 114 4.04131 114 5.5V14H118C125.956 14 133.587 17.1607 139.213 22.7868C144.839 28.4129 148 36.0435 148 44V120C148 127.956 144.839 135.587 139.213 141.213C133.587 146.839 125.956 150 118 150ZM137 47C137 44.1109 136.431 41.2501 135.325 38.581C134.22 35.9118 132.599 33.4865 130.556 31.4436C128.513 29.4008 126.088 27.7803 123.419 26.6747C120.75 25.569 117.889 25 115 25H114V35.5C114 36.9587 113.421 38.3576 112.389 39.3891C111.358 40.4205 109.959 41 108.5 41C107.041 41 105.642 40.4205 104.611 39.3891C103.579 38.3576 103 36.9587 103 35.5V25H47V35.5C47 36.9587 46.4205 38.3576 45.3891 39.3891C44.3576 40.4205 42.9587 41 41.5 41C40.0413 41 38.6424 40.4205 37.6109 39.3891C36.5795 38.3576 36 36.9587 36 35.5V25H33C27.1652 25 21.5695 27.3178 17.4436 31.4436C13.3178 35.5695 11 41.1652 11 47V50H137V47ZM137 61H11V117C11 122.835 13.3178 128.431 17.4436 132.556C21.5695 136.682 27.1652 139 33 139H115C117.889 139 120.75 138.431 123.419 137.325C126.088 136.22 128.513 134.599 130.556 132.556C132.599 130.513 134.22 128.088 135.325 125.419C136.431 122.75 137 119.889 137 117V61ZM113.5 119H99.5C98.0413 119 96.6423 118.421 95.6109 117.389C94.5795 116.358 94 114.959 94 113.5C94 112.041 94.5795 110.642 95.6109 109.611C96.6423 108.579 98.0413 108 99.5 108H113.5C114.959 108 116.358 108.579 117.389 109.611C118.421 110.642 119 112.041 119 113.5C119 114.959 118.421 116.358 117.389 117.389C116.358 118.421 114.959 119 113.5 119ZM113.5 89H99.5C98.0413 89 96.6423 88.4205 95.6109 87.3891C94.5795 86.3576 94 84.9587 94 83.5C94 82.0413 94.5795 80.6424 95.6109 79.6109C96.6423 78.5795 98.0413 78 99.5 78H113.5C114.959 78 116.358 78.5795 117.389 79.6109C118.421 80.6424 119 82.0413 119 83.5C119 84.9587 118.421 86.3576 117.389 87.3891C116.358 88.4205 114.959 89 113.5 89ZM80.5 119H66.5C65.0413 119 63.6424 118.421 62.6109 117.389C61.5795 116.358 61 114.959 61 113.5C61 112.041 61.5795 110.642 62.6109 109.611C63.6424 108.579 65.0413 108 66.5 108H80.5C81.9587 108 83.3577 108.579 84.3891 109.611C85.4205 110.642 86 112.041 86 113.5C86 114.959 85.4205 116.358 84.3891 117.389C83.3577 118.421 81.9587 119 80.5 119ZM80.5 89H66.5C65.0413 89 63.6424 88.4205 62.6109 87.3891C61.5795 86.3576 61 84.9587 61 83.5C61 82.0413 61.5795 80.6424 62.6109 79.6109C63.6424 78.5795 65.0413 78 66.5 78H80.5C81.9587 78 83.3577 78.5795 84.3891 79.6109C85.4205 80.6424 86 82.0413 86 83.5C86 84.9587 85.4205 86.3576 84.3891 87.3891C83.3577 88.4205 81.9587 89 80.5 89ZM47.5 119H33.5C32.0413 119 30.6424 118.421 29.6109 117.389C28.5795 116.358 28 114.959 28 113.5C28 112.041 28.5795 110.642 29.6109 109.611C30.6424 108.579 32.0413 108 33.5 108H47.5C48.9587 108 50.3576 108.579 51.3891 109.611C52.4205 110.642 53 112.041 53 113.5C53 114.959 52.4205 116.358 51.3891 117.389C50.3576 118.421 48.9587 119 47.5 119ZM47.5 89H33.5C32.0413 89 30.6424 88.4205 29.6109 87.3891C28.5795 86.3576 28 84.9587 28 83.5C28 82.0413 28.5795 80.6424 29.6109 79.6109C30.6424 78.5795 32.0413 78 33.5 78H47.5C48.9587 78 50.3576 78.5795 51.3891 79.6109C52.4205 80.6424 53 82.0413 53 83.5C53 84.9587 52.4205 86.3576 51.3891 87.3891C50.3576 88.4205 48.9587 89 47.5 89Z"
                                                    fill="grey"
                                                />
                                            </g>
                                            <defs>
                                                <clipPath id="clip0_663_331">
                                                    <rect width="148" height="150" fill="white" />
                                                </clipPath>
                                            </defs>
                                        </svg>
                                    </span>
                                    <span class="truncate">
                                        {{ pkg.duration_text }}
                                    </span>
                                </div>

                                <!-- Recommended Date -->
                                <!-- <div
                                    v-if="
                                        pkg.recommended_start_date !== null &&
                                        pkg.recommended_end_date !== null
                                    "
                                    class="inline-flex h-6 items-center justify-center rounded-md bg-[#eff6ff] px-1.5 text-[#155dfc]"
                                > -->
                                    <!-- KEEP YOUR EXISTING RECOMMENDED DATE SVG -->
                                <!-- </div> -->

                                <!-- Shuttle -->
                                <!-- <div
                                    v-if="pkg.has_shuttle_service !== false"
                                    class="inline-flex h-6 items-center gap-1 rounded-md bg-green-50 px-1.5 text-[10px] font-medium text-green-700"
                                >
                                    <svg width="15" height="10" viewBox="0 0 88 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path fill-rule="evenodd" clip-rule="evenodd" d="M23.8836 43.6196H60.0423C60.0423 43.6196 59.0891 31.7906 70.1071 31.7906C81.125 31.7906 79.7991 43.6196 79.7991 43.6196H85.3906C85.3906 43.6196 88 42.8116 88 40.6624V24.7671L85.0178 5.54487C85.0178 5.54487 84.0047 0 78.6808 0H3.00852C3.00852 0 0.0263668 0.503104 0.0263668 4.06624V39.1837C0.0263668 39.1837 -0.589076 43.6196 4.12683 43.6196C4.12683 42.2711 3.43535 31.7906 13.8188 31.7906C24.8569 31.7906 23.8836 43.6196 23.8836 43.6196ZM23.8836 4.06624H39.9127V19.9615H23.8836V4.06624ZM44.0132 4.06624H60.0423V19.9615H44.0132V4.06624ZM64.1427 4.06624H77.1897C77.1897 4.06624 80.3769 4.39893 80.9174 7.0235C81.4579 9.64807 83.8995 25.876 83.8995 25.876H69.7343L64.1427 19.9615M5.99068 4.06624H20.1559V19.9615H4.12683V5.91453C4.12683 5.42433 4.3232 4.95421 4.67274 4.60759C5.02228 4.26097 5.49636 4.06624 5.99068 4.06624ZM14.0052 34.9123C15.4101 34.9123 16.7834 35.3254 17.9515 36.0994C19.1196 36.8734 20.03 37.9735 20.5677 39.2606C21.1053 40.5477 21.2459 41.964 20.9719 43.3304C20.6978 44.6967 20.0213 45.9518 19.0279 46.9369C18.0345 47.922 16.7689 48.5929 15.391 48.8646C14.0131 49.1364 12.5849 48.9969 11.287 48.4638C9.98905 47.9307 8.8797 47.0279 8.0992 45.8695C7.3187 44.7112 6.9021 43.3493 6.9021 41.9562C6.9021 40.088 7.65047 38.2964 8.98256 36.9754C10.3147 35.6544 12.1214 34.9123 14.0052 34.9123ZM69.9975 34.9123C71.4023 34.9123 72.7756 35.3254 73.9437 36.0994C75.1119 36.8734 76.0223 37.9735 76.5599 39.2606C77.0975 40.5477 77.2382 41.964 76.9641 43.3304C76.69 44.6967 76.0135 45.9518 75.0201 46.9369C74.0267 47.922 72.7611 48.5929 71.3832 48.8646C70.0053 49.1364 68.5771 48.9969 67.2792 48.4638C65.9813 47.9307 64.8719 47.0279 64.0914 45.8695C63.3109 44.7112 62.8943 43.3493 62.8943 41.9562C62.8943 40.088 63.6427 38.2964 64.9748 36.9754C66.3069 35.6544 68.1136 34.9123 69.9975 34.9123Z" fill="#008236"/>
                                    </svg>
                                    <span>Shuttle included</span>
                                </div> -->
                            </div>

                            <!-- Bottom Content -->
                            <div class="mt-auto w-full">

                                <!-- Promo Tag -->
                                <template v-if="getFirstPromoTag(pkg)">
                                    <div
                                        :class="[
                                            'mb-1 flex w-fit items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-semibold',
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
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 24 24"
                                            fill="currentColor"
                                            class="h-3.5 w-3.5"
                                        >
                                            <path
                                                fill-rule="evenodd"
                                                d="M5.25 2.25a3 3 0 0 0-3 3v4.318a3 3 0 0 0 .879 2.121l9.58 9.581c.92.92 2.39 1.186 3.548.428a18.849 18.849 0 0 0 5.441-5.44c.758-1.16.492-2.629-.428-3.548l-9.58-9.581a3 3 0 0 0-2.122-.879H5.25ZM6.375 7.5a1.125 1.125 0 1 0 0-2.25 1.125 1.125 0 0 0 0 2.25Z"
                                                clip-rule="evenodd"
                                            />
                                        </svg>
                                        {{ getFirstPromoTag(pkg)?.name }}
                                    </div>
                                </template>

                                <!-- Price -->
                                <div
                                    class="w-full rounded-lg border border-sky-100 bg-sky-50/60 px-2.5 py-1.5"
                                >
                                    <div class="flex flex-1 items-center justify-between gap-2">

                                        <!-- Price -->
                                        <div class="min-w-0">
                                            <div
                                                class="text-[9px] font-bold uppercase tracking-wide text-gray-400"
                                            >
                                                Total Package Price
                                            </div>
                                            

                                            <div class="mt-0.5 flex flex-wrap items-baseline gap-x-1">
                                                <span
                                                    class="text-lg font-extrabold leading-none text-skyblue"
                                                >
                                                    ${{ Number(pkg.total_amount_usd || 0).toLocaleString() }}
                                                </span>

                                                <span
                                                    class="text-[10px] font-medium text-gray-500"
                                                >
                                                    ≈ ₱{{ Number(pkg.total_amount || 0).toLocaleString() }} PHP
                                                </span>
                                            </div>
                                        </div>

                                        <!-- Guests -->
                                        <div
                                            class="shrink-0 rounded-md bg-white px-2 py-1 text-center shadow-sm"
                                        >
                                            <div
                                                class="text-[8px] uppercase tracking-wide text-gray-400"
                                            >
                                                Guests
                                            </div>

                                            <div class="text-xs font-bold text-gray-700">
                                                {{ pkg.number_of_pax }}
                                            </div>
                                        </div>
                                    </div>

                                    <div
                                        class="mt-1 border-t border-sky-100 pt-1 text-[9px] text-gray-400"
                                    >
                                        Package price for {{ pkg.number_of_pax }}
                                        {{ pkg.number_of_pax === 1 ? 'guest' : 'guests' }}
                                    </div>
                                </div>

                                <!-- Actions -->
                                <div class="mt-2 flex w-full items-center gap-1.5">

                                    <!-- Cart -->
                                    <button
                                        @click.stop.prevent="addToTripCart(pkg)"
                                        :disabled="pkg._isInCart"
                                        :class="[
                                            'flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-xs font-semibold transition-colors',
                                            pkg._isInCart
                                                ? 'cursor-not-allowed border border-green-300 bg-green-100 text-green-700'
                                                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50',
                                        ]"
                                    >
                                        <span v-if="pkg._isInCart" class="mx-auto flex items-center justify-center gap-1">
                                            <svg width="20" height="20" viewBox="0 0 67 67" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                    fill-rule="evenodd"
                                                    clip-rule="evenodd"
                                                    d="M33.5 67C26.8743 67 20.3975 65.0353 14.8884 61.3542C9.37937 57.6732 5.08559 52.4412 2.55005 46.3199C0.0145142 40.1986 -0.648896 33.4629 0.643708 26.9645C1.93631 20.4661 5.12688 14.497 9.81194 9.81194C14.497 5.12688 20.4661 1.93631 26.9645 0.643708C33.4629 -0.648896 40.1986 0.0145142 46.3199 2.55005C52.4412 5.08559 57.6732 9.37937 61.3542 14.8884C65.0353 20.3975 67 26.8743 67 33.5C67 42.3848 63.4706 50.9056 57.1881 57.1881C50.9056 63.4706 42.3848 67 33.5 67ZM52.733 21.856C52.3152 21.4382 51.8191 21.1067 51.2731 20.8805C50.7271 20.6544 50.142 20.538 49.551 20.538C48.9601 20.538 48.3749 20.6544 47.8289 20.8805C47.283 21.1067 46.7869 21.4382 46.369 21.856L27.341 40.886L19.116 32.661C18.6981 32.2432 18.2021 31.9117 17.6561 31.6855C17.1101 31.4594 16.525 31.343 15.934 31.343C15.3431 31.343 14.7579 31.4594 14.2119 31.6855C13.666 31.9117 13.1699 32.2432 12.752 32.661C12.3341 33.0789 12.0027 33.575 11.7765 34.1209C11.5504 34.6669 11.434 35.252 11.434 35.843C11.434 36.434 11.5504 37.0191 11.7765 37.5651C12.0027 38.1111 12.3341 38.6071 12.752 39.025L24.066 50.339C25.0161 51.1462 26.2318 51.5726 27.478 51.5357C28.7241 51.4987 29.9124 51.0011 30.813 50.139L52.733 28.219C53.576 27.3752 54.0496 26.2313 54.0496 25.0385C54.0496 23.8458 53.576 22.7018 52.733 21.858V21.856Z"
                                                    fill="green"
                                                />
                                            </svg>
                                        </span>
                                        <span v-else class="mx-auto flex items-center justify-center gap-1">
                                            <svg width="20" height="20" viewBox="0 0 145 131" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                    fill-rule="evenodd"
                                                    clip-rule="evenodd"
                                                    d="M144.33 30.792L131.842 83.975C131.677 84.6785 131.375 85.3425 130.954 85.9293C130.532 86.5161 129.999 87.0141 129.385 87.3948C128.771 87.7756 128.088 88.0316 127.375 88.1483C126.662 88.265 125.933 88.2401 125.23 88.075C125.115 88.048 125.014 87.996 124.903 87.962C124.768 87.972 124.638 88.003 124.503 88.003H42.503C41.8822 87.9965 41.2671 87.8842 40.684 87.671C39.4187 87.6899 38.1856 87.2719 37.1927 86.4875C36.1997 85.7031 35.5076 84.6003 35.233 83.365L19.131 11H5.5C4.04131 11 2.64237 10.4205 1.61092 9.38908C0.579466 8.35763 0 6.95869 0 5.5C0 4.04131 0.579466 2.64237 1.61092 1.61092C2.64237 0.579466 4.04131 0 5.5 0H22.5C23.9267 0.123663 25.2914 0.639655 26.443 1.49088C27.5946 2.3421 28.4882 3.49535 29.025 4.823L33.292 24H138.5C138.661 24 138.812 24.034 138.969 24.047C139.8 24.0377 140.623 24.2186 141.373 24.5757C142.124 24.9328 142.783 25.4567 143.3 26.1075C143.817 26.7582 144.179 27.5186 144.358 28.3305C144.536 29.1424 144.527 29.9843 144.33 30.792ZM35.739 35L45.084 77H122.184L132.047 35H35.747H35.739ZM49 95C52.5601 95 56.0402 96.0557 59.0003 98.0335C61.9603 100.011 64.2675 102.823 65.6298 106.112C66.9922 109.401 67.3487 113.02 66.6541 116.512C65.9596 120.003 64.2453 123.211 61.7279 125.728C59.2106 128.245 56.0033 129.96 52.5116 130.654C49.02 131.349 45.4008 130.992 42.1117 129.63C38.8226 128.267 36.0114 125.96 34.0336 123C32.0557 120.04 31 116.56 31 113C31 108.226 32.8964 103.648 36.2721 100.272C39.6477 96.8964 44.2261 95 49 95ZM49 120.02C50.3884 120.02 51.7457 119.608 52.9001 118.837C54.0545 118.066 54.9543 116.969 55.4856 115.686C56.017 114.404 56.156 112.992 55.8851 111.63C55.6143 110.269 54.9456 109.018 53.9639 108.036C52.9821 107.054 51.7313 106.386 50.3695 106.115C49.0078 105.844 47.5963 105.983 46.3136 106.514C45.0308 107.046 43.9345 107.945 43.1631 109.1C42.3917 110.254 41.98 111.612 41.98 113C41.98 114.862 42.7196 116.647 44.0361 117.964C45.3526 119.28 47.1382 120.02 49 120.02ZM114 95C117.56 95 121.04 96.0557 124 98.0335C126.96 100.011 129.267 102.823 130.63 106.112C131.992 109.401 132.349 113.02 131.654 116.512C130.96 120.003 129.245 123.211 126.728 125.728C124.211 128.245 121.003 129.96 117.512 130.654C114.02 131.349 110.401 130.992 107.112 129.63C103.823 128.267 101.011 125.96 99.0336 123C97.0557 120.04 96 116.56 96 113C96 108.226 97.8964 103.648 101.272 100.272C104.648 96.8964 109.226 95 114 95ZM114 120.02C115.388 120.02 116.746 119.608 117.9 118.837C119.055 118.066 119.954 116.969 120.486 115.686C121.017 114.404 121.156 112.992 120.885 111.63C120.614 110.269 119.946 109.018 118.964 108.036C117.982 107.054 116.731 106.386 115.37 106.115C114.008 105.844 112.596 105.983 111.314 106.514C110.031 107.046 108.934 107.945 108.163 109.1C107.392 110.254 106.98 111.612 106.98 113C106.98 114.862 107.72 116.647 109.036 117.964C110.353 119.28 112.138 120.02 114 120.02Z"
                                                    fill="#252618"
                                                />
                                            </svg>
                                        </span>
                                    </button>

                                    <!-- Book -->
                                    <button
                                        @click.stop.prevent="bookNow(pkg)"
                                        class="flex h-9 flex-1 cursor-pointer items-center justify-center rounded-lg bg-[var(--color-skyblue)] px-3 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-skyblue-dark)]/90"
                                    >
                                        Book Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </template>
            </div>
            <Link :href="route('accommodations')" class="col-span-full mt-6 flex justify-center gap-3 md:gap-4">
                <div class="flex items-center gap-3 rounded-3xl border border-[#035095] bg-gray-50 px-6 py-3 text-[#035095] hover:bg-gray-200">
                    See More
                    <svg width="8" class="scale-x-[-1]" height="16" viewBox="0 0 22 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.9497 3.5L4.94971 16.5L16.9497 28.5" stroke="#035095" stroke-width="7" stroke-linecap="round" />
                    </svg>
                </div>
            </Link>
        </section>

        <!-- Tour Packages Carousel -->
        <section class="container mx-auto max-w-full flex-1 bg-[#035095] px-4 py-10">
            <div class="mx-4 sm:mx-8 lg:mx-18">
                <p class="text-xl font-semibold text-white">Tour Packages</p>
                <p class="text-white">Curated experiences for the perfect CamSur adventure</p>
            </div>

            <div class="relative h-full w-full items-center gap-50">
                <button
                    @click="scrollLeft"
                    aria-label="Scroll tour packages left"
                    class="absolute top-55 left-1 z-50 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white hover:bg-white sm:left-2 lg:flex lg:h-10 lg:w-10"
                >
                    <svg class="h-3 w-2 md:h-4 md:w-2" viewBox="0 0 22 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.9497 3.5L4.94971 16.5L16.9497 28.5" stroke="#ffffff" stroke-width="7" stroke-linecap="round" />
                    </svg>
                </button>

                <!-- RIGHT ARROW -->
                <button
                    @click="scrollRight"
                    aria-label="Scroll tour packages right"
                    class="absolute top-55 right-1 z-50 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white sm:right-4 lg:flex lg:h-10 lg:w-10"
                >
                    <svg class="h-3 w-2 scale-x-[-1] md:h-4 md:w-2" viewBox="0 0 22 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.9497 3.5L4.94971 16.5L16.9497 28.5" stroke="#ffffff" stroke-width="7" stroke-linecap="round" />
                    </svg>
                </button>
            </div>
            <div class="carousel no-scrollbar mx-4 mt-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto scroll-smooth py-2 sm:mx-8 lg:mx-18">
                <template v-if="loadingPackages">
                    <div v-for="n in 4" :key="n" class="h-48 animate-pulse rounded-xl bg-gray-100 md:h-56"></div>
                </template>
                <template v-else-if="packagesError">
                    <template v-if="demoPackages.length">
                        <div v-for="pkg in demoPackages" :key="pkg.id" class="relative flex flex-col rounded-xl bg-white p-3 md:p-4">
                            <div class="relative flex w-64 shrink-0 snap-start flex-col rounded-xl bg-white p-3 md:w-72 md:p-4">
                                <img
                                    :src="pkg.image"
                                    :alt="pkg.title"
                                    class="h-full w-full object-cover"
                                    loading="lazy"
                                    decoding="async"
                                    @error="
                                        (event) => {
                                            const target = event.target as HTMLImageElement;
                                            if (target) target.src = '/images/logo_blue.png';
                                        }
                                    "
                                />
                                <div class="absolute top-2 left-2 rounded bg-blue-600 px-2 py-1 text-xs font-semibold text-white">Special Offer</div>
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
                                from ₱ {{ pkg.total_amount.toLocaleString() }}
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
                        v-for="pkg in tourWithCart"
                        :key="pkg.id"
                        :href="route('packages.show', pkg.id)"
                        class="relative flex min-h-[20rem] w-64 shrink-0 snap-start flex-col overflow-hidden rounded-xl bg-white shadow-sm transition-shadow duration-200 hover:shadow-lg md:min-h-[20rem] md:w-72"
                    >
                        <!-- Image -->
                        <div
                            class="relative flex h-32 shrink-0 items-center justify-center overflow-hidden bg-gray-200 md:h-44"
                        >
                            <img
                                :src="getPackageImage(pkg)"
                                :alt="pkg.title || pkg.name"
                                class="h-full w-full object-cover duration-[4500ms] ease-in-out hover:scale-110 hover:transition-transform"
                                loading="lazy"
                                decoding="async"
                                @error="
                                    (event) => {
                                        const target = event.target as HTMLImageElement;
                                        if (target) target.src = '/images/logo_blue.png';
                                    }
                                "
                            />

                            <!-- Social Stats -->
                            <div
                                class="absolute top-2 right-2 flex items-center gap-2 rounded-full bg-white/95 px-2 py-1 text-[10px] font-medium text-slate-700 shadow"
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
                                </span>
                            </div>

                            <!-- Status -->
                            <template
                                v-if="
                                    pkg.status &&
                                    ['special offer', 'discounted', 'discount', 'offer'].includes(
                                        pkg.status.toLowerCase(),
                                    )
                                "
                            >
                                <div
                                    class="absolute top-2 left-2 rounded-md bg-[var(--color-skyblue)] px-2 py-1 text-[10px] font-semibold capitalize text-white"
                                >
                                    {{ pkg.status }}
                                </div>
                            </template>
                        </div>

                        <!-- Content -->
                        <div class="flex flex-1 flex-col p-2.5">
                            <!-- Title + Rating -->
                            <div class="mb-1 flex min-h-[2.5 rem] items-start justify-between gap-2">
                                <!-- LEFT -->
                                <div
                                    class="min-w-0 flex-1 line-clamp-2 text-[13px] font-semibold leading-4.5 text-slate-800"
                                >
                                    {{ pkg.title || pkg.name }}
                                </div>

                                <!-- RIGHT -->
                                <div class="flex shrink-0 flex-col items-end gap-0">
                                    <span class="flex items-center gap-0.5 whitespace-nowrap">
                                        <svg
                                            class="-mt-0.5 h-3 w-3 text-yellow-500"
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                        >
                                            <path
                                                d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z"
                                            />
                                        </svg>
                                        <span class="text-[11px] text-yellow-500">
                                            {{ pkg.average_rating ? formatRating(pkg.average_rating) : '0.0' }}
                                        </span>
                                        <span class="text-[10px] text-slate-300">
                                            ({{ pkg.total_reviews ?? 0 }})
                                        </span>
                                    </span>

                                    <span class="text-[9px] text-slate-500">
                                        {{ pkg.booked ? pkg.booked.toLocaleString() : '0' }} Booked
                                    </span>
                                </div>
                            </div>

                            <!-- Description -->
                            <div
                                class="mb-1.5 h-[2.25rem] overflow-hidden text-[11px] leading-4 text-gray-600"
                            >
                                <span class="line-clamp-2">
                                    {{ pkg.description || pkg.summary || '' }}
                                </span>
                            </div>

                            <!-- Location -->
                            <div
                                class="mb-2 flex max-w-full items-center gap-1 self-start rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-700"
                            >
                                <img
                                    src="/images/location.svg"
                                    alt="Vector"
                                    class="ml-0.5 h-3 w-3 shrink-0"
                                />
                                <span class="min-w-0 truncate">
                                    {{ pkg.location || pkg.address || pkg.destination_name || '' }}
                                </span>
                            </div>

                            <!-- Price + Actions -->
                            <div class="mt-auto">
                                <!-- Price -->
                                <div
                                    class="rounded-lg border border-sky-100 bg-sky-50/60 px-2.5 py-1.5"
                                >
                                    <div class="flex items-center justify-between gap-2">
                                        <div class="min-w-0">
                                            <div
                                                class="text-[9px] font-bold uppercase tracking-wide text-gray-400"
                                            >
                                                Total Package Price
                                            </div>

                                            <div class="mt-0.5 flex flex-wrap items-baseline gap-x-1">
                                                <span
                                                    class="text-lg font-extrabold leading-none text-skyblue"
                                                >
                                                    ₱ {{ getSmallestPaxTier(pkg.pricing_tiers) }}
                                                </span>

                                                <span class="text-[10px] font-medium text-gray-500">
                                                </span>
                                            </div>
                                        </div>

                                        <div
                                            class="shrink-0 rounded-md bg-white px-2 py-1 text-center"
                                        >
                                            <div class="text-[8px] uppercase text-gray-400">
                                                {{ pkg.min_people === 1 ? 'guest' : 'guests' }}
                                            </div>

                                            <div class="text-xs font-bold text-gray-700">
                                                {{ pkg.min_people }}
                                            </div>
                                        </div>
                                    </div>

                                    <div
                                        class="mt-1 border-t border-sky-100 pt-1 text-[9px] text-gray-400"
                                    >
                                        Starting price for {{ pkg.min_people }}
                                        {{ pkg.min_people === 1 ? 'guest' : 'guests' }}
                                    </div>
                                </div>

                                <!-- Actions -->
                                <div class="flex items-center justify-end gap-1.5 py-1.5">
                                    <button
                                        @click.stop.prevent="addToTripCart(pkg)"
                                        :disabled="pkg._isInCart"
                                        :class="[
                                            'flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-xs font-semibold transition-colors',
                                            pkg._isInCart
                                                ? 'cursor-not-allowed border border-green-300 bg-green-100 text-green-700'
                                                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50',
                                        ]"
                                    >
                                        <span
                                            v-if="pkg._isInCart"
                                            class="mx-auto flex items-center justify-center gap-1"
                                        >
                                            <svg
                                                width="20"
                                                height="20"
                                                viewBox="0 0 67 67"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <path
                                                    fill-rule="evenodd"
                                                    clip-rule="evenodd"
                                                    d="M33.5 67C26.8743 67 20.3975 65.0353 14.8884 61.3542C9.37937 57.6732 5.08559 52.4412 2.55005 46.3199C0.0145142 40.1986 -0.648896 33.4629 0.643708 26.9645C1.93631 20.4661 5.12688 14.497 9.81194 9.81194C14.497 5.12688 20.4661 1.93631 26.9645 0.643708C33.4629 -0.648896 40.1986 0.014514 46.3199 2.55005C52.4412 5.08559 57.6732 9.37937 61.3542 14.8884C65.0353 20.3975 67 26.8743 67 33.5C67 42.3848 63.4706 50.9056 57.1881 57.1881C50.9056 63.4706 42.3848 67 33.5 67ZM52.733 21.856C52.3152 21.4382 51.8191 21.1067 51.2731 20.8805C50.7271 20.6544 50.142 20.538 49.551 20.538C48.9601 20.538 48.3749 20.6544 47.8289 20.8805C47.283 21.1067 46.7869 21.4382 46.369 21.856L27.341 40.886L19.116 32.661C18.6981 32.2432 18.2021 31.9117 17.6561 31.6855C17.1101 31.4594 16.525 31.343 15.934 31.343C15.3431 31.343 14.7579 31.4594 14.2119 31.6855C13.666 31.9117 13.1699 32.2432 12.752 32.661C12.3341 33.0789 12.0027 33.575 11.7765 34.1209C11.5504 34.6669 11.434 35.252 11.434 35.843C11.434 36.434 11.5504 37.0191 11.7765 37.5651C12.0027 38.1111 12.3341 38.6071 12.752 39.025L24.066 50.339C25.0161 51.1462 26.2318 51.5726 27.478 51.5357C28.7241 51.4987 29.9124 51.0011 30.813 50.139L52.733 28.219C53.576 27.3752 54.0496 26.2313 54.0496 25.0385C54.0496 23.8458 53.576 22.7018 52.733 21.858V21.856Z"
                                                    fill="green"
                                                />
                                            </svg>
                                        </span>

                                        <span
                                            v-else
                                            class="mx-auto flex items-center justify-center gap-1"
                                        >
                                            <svg
                                                width="20"
                                                height="20"
                                                viewBox="0 0 145 131"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <path
                                                    fill-rule="evenodd"
                                                    clip-rule="evenodd"
                                                    d="M144.33 30.792L131.842 83.975C131.677 84.6785 131.375 85.3425 130.954 85.9293C130.532 86.5161 129.999 87.0141 129.385 87.3948C128.771 87.7756 128.088 88.0316 127.375 88.1483C126.662 88.265 125.933 88.2401 125.23 88.075C125.115 88.048 125.014 87.996 124.903 87.962C124.768 87.972 124.638 88.003 124.503 88.003H42.503C41.8822 87.9965 41.2671 87.8842 40.684 87.671C39.4187 87.6899 38.1856 87.2719 37.1927 86.4875C36.1997 85.7031 35.5076 84.6003 35.233 83.365L19.131 11H5.5C4.04131 11 2.64237 10.4205 1.61092 9.38908C0.579466 8.35763 0 6.95869 0 5.5C0 4.04131 0.579466 2.64237 1.61092 1.61092 2.64237 0.579466 4.04131 0 5.5 0H22.5C23.9267 0.123663 25.2914 0.639655 26.443 1.49088C27.5946 2.3421 28.4882 3.49535 29.025 4.823L33.292 24H138.5C138.661 24 138.812 24.034 138.969 24.047C139.8 24.0377 140.623 24.2186 141.373 24.5757C142.124 24.9328 142.783 25.4567 143.3 26.1075C143.817 26.7582 144.179 27.5186 144.358 28.3305C144.536 29.1424 144.527 29.9843 144.33 30.792ZM35.739 35L45.084 77H122.184L132.047 35H35.747H35.739ZM49 95C52.5601 95 56.0402 96.0557 59.0003 98.0335C61.9603 100.011 64.2675 102.823 65.6298 106.112C66.9922 109.401 67.3487 113.02 66.6541 116.512C65.9596 120.003 64.2453 123.211 61.7279 125.728C59.2106 128.245 56.0033 129.96 52.5116 130.654C49.02 131.349 45.4008 130.992 42.1117 129.63C38.8226 128.267 36.0114 125.96 34.0336 123C32.0557 120.04 31 116.56 31 113C31 108.226 32.8964 103.648 36.2721 100.272C39.6477 96.8964 44.2261 95 49 95ZM49 120.02C50.3884 120.02 51.7457 119.608 52.9001 118.837C54.0545 118.066 54.9543 116.969 55.4856 115.686C56.017 114.404 56.156 112.992 55.8851 111.63C55.6143 110.269 54.9456 109.018 53.9639 108.036C52.9821 107.054 51.7313 106.386 50.3695 106.115C49.0078 105.844 47.5963 105.983 46.3136 106.514C45.0308 107.046 43.934 107.945 43.1631 109.1C42.3917 110.254 41.98 111.612 41.98 113C41.98 114.862 42.7196 116.647 44.0361 117.964C45.3526 119.28 47.1382 120.02 49 120.02ZM114 95C117.56 95 121.04 96.0557 124 98.0335C126.96 100.011 129.267 102.823 130.63 106.112C131.992 109.401 132.349 113.02 131.654 116.512C130.96 120.003 129.245 123.211 126.728 125.728C124.211 128.245 121.003 129.96 117.512 130.654C114.02 131.349 110.401 130.992 107.112 129.63C103.823 128.267 101.011 125.96 99.0336 123C97.0557 120.04 96 116.56 96 113C96 108.226 97.8964 103.648 101.272 100.272C104.648 96.8964 109.226 95 114 95ZM114 120.02C115.388 120.02 116.746 119.608 117.9 118.837C119.055 118.066 119.954 116.969 120.486 115.686C121.017 114.404 121.156 112.992 120.885 111.63C120.614 110.269 119.946 109.018 118.964 108.036C117.982 107.054 116.731 106.386 115.37 106.115C114.008 105.844 112.596 105.983 111.314 106.514C110.031 107.046 108.934 107.945 108.163 109.1C107.392 110.254 106.98 111.612 106.98 113C106.98 114.862 107.72 116.647 109.036 117.964C110.353 119.28 112.138 120.02 114 120.02Z"
                                                    fill="#252618"
                                                />
                                            </svg>
                                        </span>
                                    </button>

                                    <button
                                        @click.stop.prevent="bookNow(pkg)"
                                        class="flex h-9 flex-1 cursor-pointer items-center justify-center rounded-lg bg-[var(--color-skyblue)] px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-skyblue-dark)]/90"
                                    >
                                        Book Now
                                    </button>
                                </div>

                                <!-- Promo -->
                                <template v-if="getFirstPromoTag(pkg)">
                                    <div
                                        :class="[
                                            'flex w-fit items-center gap-1.5 rounded-full px-2 py-0.5 text-[9px] font-semibold',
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
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 24 24"
                                            fill="currentColor"
                                            class="h-3 w-3"
                                        >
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
            <Link :href="route('tour-package')" class="col-span-full mt-6 flex justify-center gap-3 md:gap-4">
                <div class="flex items-center gap-3 rounded-3xl border border-white px-6 py-3 text-white">
                    See More
                    <svg width="8" class="scale-x-[-1]" height="16" viewBox="0 0 22 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.9497 3.5L4.94971 16.5L16.9497 28.5" stroke="#ffffff" stroke-width="7" stroke-linecap="round" />
                    </svg>
                </div>
            </Link>
        </section>

        <section class="container mx-auto mt-8 max-w-full flex-1 px-4 md:my-10">
            <div class="mx-4 sm:mx-8 lg:mx-18">
                <p class="text-xl font-semibold text-gray-700">Discover CamSur</p>
                <p>Explore the Philippines’ best kept secret.</p>
            </div>

            <div class="relative h-full w-full items-center gap-50">
                <button
                    @click="experienceScrollLeft"
                    aria-label="Scroll experiences left"
                    class="absolute top-55 left-1 z-50 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#035095] bg-white/80 hover:bg-white sm:left-2 lg:flex lg:h-10 lg:w-10"
                >
                    <svg class="h-3 w-2 md:h-4 md:w-2" viewBox="0 0 22 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.9497 3.5L4.94971 16.5L16.9497 28.5" stroke="#035095" stroke-width="7" stroke-linecap="round" />
                    </svg>
                </button>

                <!-- RIGHT ARROW -->
                <button
                    @click="experienceScrollRight"
                    aria-label="Scroll experiences right"
                    class="absolute top-55 right-1 z-50 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#035095] bg-white/80 hover:bg-white sm:right-4 lg:flex lg:h-10 lg:w-10"
                >
                    <svg class="h-3 w-2 scale-x-[-1] md:h-4 md:w-2" viewBox="0 0 22 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.9497 3.5L4.94971 16.5L16.9497 28.5" stroke="#035095" stroke-width="7" stroke-linecap="round" />
                    </svg>
                </button>
            </div>
            <div
                class="carousel-experience no-scrollbar mx-4 my-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto scroll-smooth py-2 sm:mx-8 lg:mx-18"
            >
                <template v-if="loadingPackages">
                    <div v-for="n in 4" :key="n" class="h-48 animate-pulse rounded-xl bg-gray-100 md:h-56"></div>
                </template>
                <template v-else>
                    <Link
                        v-for="pkg in experiences"
                        :key="pkg.id"
                        :href="route('experiences.show', { id: pkg.id, articleID: pkg.articles[0].id })"
                        class="relative flex min-h-[16rem] w-64 shrink-0 snap-start flex-col overflow-hidden rounded-xl bg-black shadow-sm transition hover:shadow-lg md:min-h-[20rem] md:w-64"
                    >
                        <div class="relative flex h-[24rem] items-center justify-center overflow-hidden rounded">
                            <img
                                :src="getPackageImage(pkg.articles[0])"
                                :alt="pkg.title || pkg.name"
                                class="h-full w-full object-cover duration-[4500ms] ease-in-out hover:scale-110 hover:transition-transform"
                                loading="lazy"
                                decoding="async"
                                @error="
                                    (event) => {
                                        const target = event.target as HTMLImageElement;
                                        if (target) target.src = '/images/logo_blue.png';
                                    }
                                "
                            />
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
                                    <!-- {{ pkg.likes_count ?? 0 }} -->
                                </span>
                            </div>
                            <div>
                                <div class="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black via-transparent to-transparent p-4">
                                    <div class="text-white">
                                        <div class="mb-1 line-clamp-2 text-sm font-semibold md:text-base">{{ pkg.title || pkg.name }}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Link>
                </template>
            </div>
            <!-- <div class="col-span-full mt-6 flex justify-center gap-3 md:gap-4">
                    <div class="px-6 py-3 bg-gray-50 text-gray-400 hover:bg-gray-200 rounded-3xl">
                        See More
                        <img src="/images/Home Assets/Next.svg" alt="Vector" class="inline-block h-3 w-3 ml-2" />
                    </div>
                </div> -->
        </section>
        <section class="container mx-auto max-w-full flex-col bg-gray-100 px-4 py-10">
            <div class="mx-4 sm:mx-8 lg:mx-18">
                <p class="text-xl font-semibold text-gray-700">How to Get Here</p>
                <!-- <p>Explore the Philippines’ best kept secret.</p> -->
            </div>
            <div class="mx-4 mt-4 flex gap-6 sm:mx-8 md:flex-row lg:mx-18">
                <div class="flex w-full flex-col gap-4 md:flex-row">
                    <Link
                        :href="route('how-to-get-here.airplane')"
                        class="flex items-center justify-center gap-4 rounded-2xl bg-white p-4 shadow-md shadow-gray-200 md:w-1/3"
                    >
                        <div class="flex h-15 w-15 shrink-0 items-center justify-center rounded-full bg-blue-100">
                            <svg width="30" height="30" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clip-path="url(#clip0_30_55)">
                                    <g opacity="0.745098">
                                        <path
                                            d="M169 76H169.25H171.75H172V77H173V78H174V79H175V80H176V81H177V82H178V83H179V84H178V83H177V82H176V81H175V80H174V79H173V78H172V77H171.75H169.25H169V76Z"
                                            fill="#398CD2"
                                        />
                                        <path
                                            d="M172 77V76H171.75H169.25H169V77H169.25H171.75H172ZM172 77H173V78M172 77V78H173M173 78H174V79M173 78V79H174M174 79H175V80M174 79V80H175M175 80H176V81M175 80V81H176M176 81H177V82M176 81V82H177M177 82H178V83M177 82V83H178M178 83H179V84H178V83Z"
                                            stroke="#398CD2"
                                        />
                                    </g>
                                    <path opacity="0.745098" d="M166 77H167V78H166V77Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M162 78H164V79H162V78Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M158 79H160V80H158V79Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M154 80H156V81H154V80Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M151 81H152V82H151V81Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M147 82H149V83H147V82Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M143 83H145V84H143V83Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M139 84H141V85H139V84Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M135 85H137V86H135V85Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M132 86H133V87H132V86Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M130 87H131V88H130V87Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path
                                            d="M184 88H185V89H186V90H187V91H188V92H189V93H190V94H191V95H192V96H193V97H194V98H193V97H192V96H191V95H190V94H189V93H188V92H187V91H186V90H185V89H184V88Z"
                                            fill="#398CD2"
                                        />
                                        <path
                                            d="M185 89V88H184V89H185ZM185 89H186V90M185 89V90H186M186 90H187V91M186 90V91H187M187 91H188V92M187 91V92H188M188 92H189V93M188 92V93H189M189 93H190V94M189 93V94H190M190 94H191V95M190 94V95H191M191 95H192V96M191 95V96H192M192 96H193V97M192 96V97H193M193 97H194V98H193V97Z"
                                            stroke="#398CD2"
                                        />
                                    </g>
                                    <path opacity="0.745098" d="M131 89H132V90H131V89Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M132 91H133V92H132V91Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M134 94H135V95H134V94Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M135 96H136V97H135V96Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M136 98H137V99H138V100H137V99H136V98Z" fill="#398CD2" />
                                        <path d="M137 99V98H136V99H137ZM137 99H138V100H137V99Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M138 101H139V102H138V101Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path
                                            d="M199 102H200V103H201V104H202V105H203V106H204V107H205V108H206V109H207V110H208V111H207V110H206V109H205V108H204V107H203V106H202V105H201V104H200V103H199V102Z"
                                            fill="#398CD2"
                                        />
                                        <path
                                            d="M200 103V102H199V103H200ZM200 103H201V104M200 103V104H201M201 104H202V105M201 104V105H202M202 105H203V106M202 105V106H203M203 106H204V107M203 106V107H204M204 107H205V108M204 107V108H205M205 108H206V109M205 108V109H206M206 109H207V110M206 109V110H207M207 110H208V111H207V110Z"
                                            stroke="#398CD2"
                                        />
                                    </g>
                                    <path opacity="0.745098" d="M139 103H140V104H139V103Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M140 105H141V106H142V107H141V106H140V105Z" fill="#398CD2" />
                                        <path d="M141 106V105H140V106H141ZM141 106H142V107H141V106Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M142 108H143V109H142V108Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M143 110H144V111H143V110Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M144 112H145V113H146V114H145V113H144V112Z" fill="#398CD2" />
                                        <path d="M145 113V112H144V113H145ZM145 113H146V114H145V113Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M146 115H147V116H146V115Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path
                                            d="M214 116H215V117H216V118H217V119H218V120H219V121H220V122H221V123H222V124H223V125H222V124H221V123H220V122H219V121H218V120H217V119H216V118H215V117H214V116Z"
                                            fill="#398CD2"
                                        />
                                        <path
                                            d="M215 117V116H214V117H215ZM215 117H216V118M215 117V118H216M216 118H217V119M216 118V119H217M217 119H218V120M217 119V120H218M218 120H219V121M218 120V121H219M219 121H220V122M219 121V122H220M220 122H221V123M220 122V123H221M221 123H222V124M221 123V124H222M222 124H223V125H222V124Z"
                                            stroke="#398CD2"
                                        />
                                    </g>
                                    <path opacity="0.745098" d="M147 117H148V118H147V117Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M149 120H150V121H149V120Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M150 122H151V123H150V122Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M151 124H152V125H153V126H152V125H151V124Z" fill="#398CD2" />
                                        <path d="M152 125V124H151V125H152ZM152 125H153V126H152V125Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M153 127H154V128H153V127Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M154 129H155V130H154V129Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path
                                            d="M228 129H229V130H230V131H231V132H232V133H233V134H234V135H235V136H236V137H237V138H238V139H237V138H236V137H235V136H234V135H233V134H232V133H231V132H230V131H229V130H228V129Z"
                                            fill="#398CD2"
                                        />
                                        <path
                                            d="M229 130V129H228V130H229ZM229 130H230V131M229 130V131H230M230 131H231V132M230 131V132H231M231 132H232V133M231 132V133H232M232 133H233V134M232 133V134H233M233 134H234V135M233 134V135H234M234 135H235V136M234 135V136H235M235 136H236V137M235 136V137H236M236 137H237V138M236 137V138H237M237 138H238V139H237V138Z"
                                            stroke="#398CD2"
                                        />
                                    </g>
                                    <g opacity="0.745098">
                                        <path d="M155 131H156V132H157V133H156V132H155V131Z" fill="#398CD2" />
                                        <path d="M156 132V131H155V132H156ZM156 132H157V133H156V132Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M157 134H158V135H157V134Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M158 136H159V137H158V136Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M160 139H161V140H160V139Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M161 141H162V142H161V141Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M162 143H163V144H164V145H163V144H162V143Z" fill="#398CD2" />
                                        <path d="M163 144V143H162V144H163ZM163 144H164V145H163V144Z" stroke="#398CD2" />
                                    </g>
                                    <g opacity="0.745098">
                                        <path
                                            d="M243 143H244V144H245V145H246V146H247V147H248V148H249V149H250V150H251V151H252V152H251V151H250V150H249V149H248V148H247V147H246V146H245V145H244V144H243V143Z"
                                            fill="#398CD2"
                                        />
                                        <path
                                            d="M244 144V143H243V144H244ZM244 144H245V145M244 144V145H245M245 145H246V146M245 145V146H246M246 146H247V147M246 146V147H247M247 147H248V148M247 147V148H248M248 148H249V149M248 148V149H249M249 149H250V150M249 149V150H250M250 150H251V151M250 150V151H251M251 151H252V152H251V151Z"
                                            stroke="#398CD2"
                                        />
                                    </g>
                                    <path opacity="0.745098" d="M164 146H165V147H164V146Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M165 148H166V149H165V148Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M166 150H167V151H168V152H167V151H166V150Z" fill="#398CD2" />
                                        <path d="M167 151V150H166V151H167ZM167 151H168V152H167V151Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M168 153H169V154H168V153Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M169 155H170V156H169V155Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M170 157H171V158H172V159H171V158H170V157Z" fill="#398CD2" />
                                        <path d="M171 158V157H170V158H171ZM171 158H172V159H171V158Z" stroke="#398CD2" />
                                    </g>
                                    <g opacity="0.745098">
                                        <path
                                            d="M258 157H259V158H260V159H261V160H262V161H263V162H264V163H265V164H266V165H267V166H266V165H265V164H264V163H263V162H262V161H261V160H260V159H259V158H258V157Z"
                                            fill="#398CD2"
                                        />
                                        <path
                                            d="M259 158V157H258V158H259ZM259 158H260V159M259 158V159H260M260 159H261V160M260 159V160H261M261 160H262V161M261 160V161H262M262 161H263V162M262 161V162H263M263 162H264V163M263 162V163H264M264 163H265V164M264 163V164H265M265 164H266V165M265 164V165H266M266 165H267V166H266V165Z"
                                            stroke="#398CD2"
                                        />
                                    </g>
                                    <path opacity="0.745098" d="M172 160H173V161H172V160Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M173 162H174V163H173V162Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M175 165H176V166H175V165Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M176 167H177V168H176V167Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M177 169H178V170H179V171H178V170H177V169Z" fill="#398CD2" />
                                        <path d="M178 170V169H177V170H178ZM178 170H179V171H178V170Z" stroke="#398CD2" />
                                    </g>
                                    <g opacity="0.745098">
                                        <path
                                            d="M273 171H274V172H275V173H276V174H277V175H278V176H279V177H280V178H281V179H282V180H281V179H280V178H279V177H278V176H277V175H276V174H275V173H274V172H273V171Z"
                                            fill="#398CD2"
                                        />
                                        <path
                                            d="M274 172V171H273V172H274ZM274 172H275V173M274 172V173H275M275 173H276V174M275 173V174H276M276 174H277V175M276 174V175H277M277 175H278V176M277 175V176H278M278 176H279V177M278 176V177H279M279 177H280V178M279 177V178H280M280 178H281V179M280 178V179H281M281 179H282V180H281V179Z"
                                            stroke="#398CD2"
                                        />
                                    </g>
                                    <path opacity="0.745098" d="M179 172H180V173H179V172Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M180 174H181V175H180V174Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M181 176H182V177H183V178H182V177H181V176Z" fill="#398CD2" />
                                        <path d="M182 177V176H181V177H182ZM182 177H183V178H182V177Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M183 179H184V180H183V179Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M184 181H185V182H184V181Z" fill="#398CD2" stroke="#398CD2" />
                                    <path
                                        opacity="0.745098"
                                        d="M433 182H433.25H435.75H436V183H435.75H433.25H433V182Z"
                                        fill="#398CD2"
                                        stroke="#398CD2"
                                    />
                                    <path
                                        opacity="0.745098"
                                        d="M444 182H444.25H446.75H447V183H446.75H444.25H444V182Z"
                                        fill="#398CD2"
                                        stroke="#398CD2"
                                    />
                                    <g opacity="0.745098">
                                        <path d="M185 183H186V184H187V185H186V184H185V183Z" fill="#398CD2" />
                                        <path d="M186 184V183H185V184H186ZM186 184H187V185H186V184Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M429 183H431V184H429V183Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M449 183H450V184H449V183Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M426 184H428V185H426V184Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M452 184H453V185H452V184Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path
                                            d="M288 185H289V186H290V187H291V188H292V189H293V190H294V191H295V192H296V193H295V192H294V191H293V190H292V189H291V188H290V187H289V186H288V185Z"
                                            fill="#398CD2"
                                        />
                                        <path
                                            d="M289 186V185H288V186H289ZM289 186H290V187M289 186V187H290M290 187H291V188M290 187V188H291M291 188H292V189M291 188V189H292M292 189H293V190M292 189V190H293M293 190H294V191M293 190V191H294M294 191H295V192M294 191V192H295M295 192H296V193H295V192Z"
                                            stroke="#398CD2"
                                        />
                                    </g>
                                    <path opacity="0.745098" d="M422 185H424V186H422V185Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M454 185H455V186H454V185Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M187 186H188V187H187V186Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M418 186H420V187H418V186Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M456 186H457V187H458V188H457V187H456V186Z" fill="#398CD2" />
                                        <path d="M457 187V186H456V187H457ZM457 187H458V188H457V187Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M414 187H416V188H414V187Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M188 188H189V189H188V188Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M411 188H413V189H411V188Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path
                                            d="M459 188H460V189H461V190H462V191H463V192H464V193H465V194H464V193H463V192H462V191H461V190H460V189H459V188Z"
                                            fill="#398CD2"
                                        />
                                        <path
                                            d="M460 189V188H459V189H460ZM460 189H461V190M460 189V190H461M461 190H462V191M461 190V191H462M462 191H463V192M462 191V192H463M463 192H464V193M463 192V193H464M464 193H465V194H464V193Z"
                                            stroke="#398CD2"
                                        />
                                    </g>
                                    <path opacity="0.745098" d="M407 189H409V190H407V189Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M403 190H405V191H403V190Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M190 191H191V192H190V191Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M399 191H401V192H399V191Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M396 192H398V193H396V192Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M191 193H192V194H191V193Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M392 193H394V194H392V193Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M388 194H390V195H388V194Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M192 195H193V196H194V197H193V196H192V195Z" fill="#398CD2" />
                                        <path d="M193 196V195H192V196H193ZM193 196H194V197H193V196Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M385 195H386V196H385V195Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M381 196H383V197H381V196Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M466 196H467V197H468V198H467V197H466V196Z" fill="#398CD2" />
                                        <path d="M467 197V196H466V197H467ZM467 197H468V198H467V197Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M377 197H379V198H377V197Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M194 198H195V199H194V198Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path
                                            d="M302 198H303V199H304V200H305V201H306V202H307V203H308V204H309V205H310V206H311V207H310V206H309V205H308V204H307V203H306V202H305V201H304V200H303V199H302V198Z"
                                            fill="#398CD2"
                                        />
                                        <path
                                            d="M303 199V198H302V199H303ZM303 199H304V200M303 199V200H304M304 200H305V201M304 200V201H305M305 201H306V202M305 201V202H306M306 202H307V203M306 202V203H307M307 203H308V204M307 203V204H308M308 204H309V205M308 204V205H309M309 205H310V206M309 205V206H310M310 206H311V207H310V206Z"
                                            stroke="#398CD2"
                                        />
                                    </g>
                                    <path opacity="0.745098" d="M373 198H375V199H373V198Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M370 199H371V200H370V199Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M468 199H469V200H468V199Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M195 200H196V201H195V200Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M366 200H368V201H366V200Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M362 201H364V202H362V201Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M469 201H470V203H469V201Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M196 202H197V203H198V204H197V203H196V202Z" fill="#398CD2" />
                                        <path d="M197 203V202H196V203H197ZM197 203H198V204H197V203Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M358 202H360V203H358V202Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M355 203H356V204H355V203Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M351 204H353V205H351V204Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M470 204H471V206H470V204Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M198 205H199V206H198V205Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M347 205H349V206H347V205Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M343 206H345V207H343V206Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M199 207H200V208H199V207Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M340 207H342V208H340V207Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M336 208H338V209H336V208Z" fill="#398CD2" stroke="#398CD2" />
                                    <path
                                        opacity="0.745098"
                                        d="M471 208H472V208.25V218.75V219H471V218.75V208.25V208Z"
                                        fill="#398CD2"
                                        stroke="#398CD2"
                                    />
                                    <path opacity="0.745098" d="M332 209H334V210H332V209Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M201 210H202V211H201V210Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M329 210H330V211H329V210Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M325 211H327V212H325V211Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M202 212H203V213H202V212Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M317 212H318V213H319V214H318V213H317V212Z" fill="#398CD2" />
                                        <path d="M318 213V212H317V213H318ZM318 213H319V214H318V213Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M321 212H323V213H321V212Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M203 214H204V215H203V214Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M205 217H206V218H205V217Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M206 219H207V220H206V219Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M207 221H208V222H209V223H208V222H207V221Z" fill="#398CD2" />
                                        <path d="M208 222V221H207V222H208ZM208 222H209V223H208V222Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M470 222H471V223H470V222Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M209 224H210V225H209V224Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M469 225H470V226H469V225Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M210 226H211V227H210V226Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M468 227H469V228H468V227Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M211 228H212V229H213V230H212V229H211V228Z" fill="#398CD2" />
                                        <path d="M212 229V228H211V229H212ZM212 229H213V230H212V229Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M467 229H468V230H467V229Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M213 231H214V232H213V231Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M466 231H467V232H466V233H465V232H466V231Z" fill="#398CD2" />
                                        <path d="M466 232H467V231H466V232ZM466 232V233H465V232H466Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M214 233H215V234H214V233Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M463 235H464V236H463V237H462V238H461V239H460V238H461V237H462V236H463V235Z" fill="#398CD2" />
                                        <path
                                            d="M463 236H464V235H463V236ZM463 236V237H462M463 236H462V237M462 237V238H461M462 237H461V238M461 238V239H460V238H461Z"
                                            stroke="#398CD2"
                                        />
                                    </g>
                                    <path opacity="0.745098" d="M66 236H68V237H66V236Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M71 236H72V237H73V238H74V239H73V238H72V237H71V236Z" fill="#398CD2" />
                                        <path d="M72 237V236H71V237H72ZM72 237H73V238M72 237V238H73M73 238H74V239H73V238Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M216 236H217V237H216V236Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M62 237H64V238H62V237Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M59 238H61V239H59V238Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M217 238H218V239H217V238Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M55 239H57V240H55V239Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M51 240H53V241H51V240Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M76 240H77V241H78V242H77V241H76V240Z" fill="#398CD2" />
                                        <path d="M77 241V240H76V241H77ZM77 241H78V242H77V241Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M216 240H218V241H216V240Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M457 240H458V241H457V240Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M47 241H49V242H47V241Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M212 241H214V242H212V241Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M44 242H46V243H44V242Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M208 242H210V243H208V242Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M454 242H455V243H454V242Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M40 243H42V244H40V243Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M80 243H81V244H82V245H83V246H82V245H81V244H80V243Z" fill="#398CD2" />
                                        <path d="M81 244V243H80V244H81ZM81 244H82V245M81 244V245H82M82 245H83V246H82V245Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M205 243H207V244H205V243Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M452 243H453V244H452V243Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M201 244H203V245H201V244Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M449 244H450V245H449V244Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M40 245H41V246H40V245Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M197 245H199V246H197V245Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M445 245H447V246H445V245Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M194 246H195V247H194V246Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M441 246H443V247H441V246Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M41 247H42V248H41V247Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M85 247H86V248H87V249H86V248H85V247Z" fill="#398CD2" />
                                        <path d="M86 248V247H85V248H86ZM86 248H87V249H86V248Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M190 247H192V248H190V247Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M438 247H440V248H438V247Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M186 248H188V249H186V248Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M434 248H436V249H434V248Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M42 249H43V250H44V251H43V250H42V249Z" fill="#398CD2" />
                                        <path d="M43 250V249H42V250H43ZM43 250H44V251H43V250Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M182 249H184V250H182V249Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M430 249H432V250H430V249Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M89 250H90V251H91V252H92V253H91V252H90V251H89V250Z" fill="#398CD2" />
                                        <path d="M90 251V250H89V251H90ZM90 251H91V252M90 251V252H91M91 252H92V253H91V252Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M179 250H180V251H179V250Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M427 250H429V251H427V250Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M175 251H177V252H175V251Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M423 251H425V252H423V251Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M44 252H45V253H44V252Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M171 252H173V253H171V252Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M419 252H421V253H419V252Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M167 253H169V254H167V253Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M415 253H417V254H415V253Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M45 254H46V255H45V254Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M94 254H95V255H96V256H97V257H96V256H95V255H94V254Z" fill="#398CD2" />
                                        <path d="M95 255V254H94V255H95ZM95 255H96V256M95 255V256H96M96 256H97V257H96V256Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M164 254H165V255H164V254Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M412 254H414V255H412V254Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M160 255H162V256H160V255Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M408 255H410V256H408V255Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M46 256H47V257H48V258H47V257H46V256Z" fill="#398CD2" />
                                        <path d="M47 257V256H46V257H47ZM47 257H48V258H47V257Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M156 256H158V257H156V256Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M404 256H406V257H404V256Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M98 257H99V258H100V259H101V260H100V259H99V258H98V257Z" fill="#398CD2" />
                                        <path d="M99 258V257H98V258H99ZM99 258H100V259M99 258V259H100M100 259H101V260H100V259Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M152 257H154V258H152V257Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M400 257H402V258H400V257Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M149 258H151V259H149V258Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M397 258H399V259H397V258Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M48 259H49V260H48V259Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M145 259H147V260H145V259Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M393 259H395V260H393V259Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M141 260H143V261H141V260Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M389 260H391V261H389V260Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M49 261H50V262H49V261Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M103 261H104V262H105V263H106V264H105V263H104V262H103V261Z" fill="#398CD2" />
                                        <path
                                            d="M104 262V261H103V262H104ZM104 262H105V263M104 262V263H105M105 263H106V264H105V263Z"
                                            stroke="#398CD2"
                                        />
                                    </g>
                                    <path opacity="0.745098" d="M138 261H139V262H138V261Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M385 261H387V262H385V261Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M134 262H136V263H134V262Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M382 262H384V263H382V262Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M50 263H51V264H52V265H51V264H50V263Z" fill="#398CD2" />
                                        <path d="M51 264V263H50V264H51ZM51 264H52V265H51V264Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M130 263H132V264H130V263Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M378 263H380V264H378V263Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M126 264H128V265H126V264Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M374 264H376V265H374V264Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M108 265H109V266H110V267H109V266H108V265Z" fill="#398CD2" />
                                        <path d="M109 266V265H108V266H109ZM109 266H110V267H109V266Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M123 265H124V266H123V265Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M370 265H372V266H370V265Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M52 266H53V267H52V266Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M119 266H121V267H119V266Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M367 266H369V267H367V266Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M115 267H117V268H115V267Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M363 267H365V268H363V267Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M53 268H54V269H53V268Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M112 268H113V269H112V268Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M359 268H361V269H359V268Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M355 269H357V270H355V269Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M352 270H354V271H352V270Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M55 271H56V272H55V271Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M348 271H350V272H348V271Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M344 272H346V273H344V272Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M56 273H57V274H56V273Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M340 273H342V274H340V273Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M337 274H339V275H337V274Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M57 275H58V276H59V277H58V276H57V275Z" fill="#398CD2" />
                                        <path d="M58 276V275H57V276H58ZM58 276H59V277H58V276Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M333 275H335V276H333V275Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M329 276H331V277H329V276Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M326 277H328V278H326V277Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M59 278H60V279H59V278Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M322 278H324V279H322V278Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M318 279H320V280H318V279Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M60 280H61V281H60V280Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M314 280H316V281H314V280Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M311 281H313V282H311V281Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M61 282H62V283H63V284H62V283H61V282Z" fill="#398CD2" />
                                        <path d="M62 283V282H61V283H62ZM62 283H63V284H62V283Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M307 282H309V283H307V282Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M303 283H305V284H303V283Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M299 284H301V285H299V284Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M63 285H64V286H63V285Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M296 285H298V286H296V285Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M292 286H294V287H292V286Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M64 287H65V288H64V287Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M288 287H290V288H288V287Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M284 288H286V289H284V288Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M65 289H66V290H67V291H66V290H65V289Z" fill="#398CD2" />
                                        <path d="M66 290V289H65V290H66ZM66 290H67V291H66V290Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M281 289H283V290H281V289Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M277 290H279V291H277V290Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M273 291H275V292H273V291Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M67 292H68V293H67V292Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M269 292H271V293H269V292Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M266 293H268V294H266V293Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M68 294H69V295H68V294Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M262 294H264V295H262V294Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M258 295H260V296H258V295Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M254 296H256V297H254V296Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M70 297H71V298H70V297Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M251 297H253V298H251V297Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M247 298H249V299H247V298Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M71 299H72V300H71V299Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M243 299H245V300H243V299Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M239 300H241V301H239V300Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M72 301H73V302H72V301Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M236 301H238V302H236V301Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M232 302H234V303H232V302Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M228 303H230V304H228V303Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M74 304H75V305H74V304Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M225 304H227V305H225V304Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M221 305H223V306H221V305Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M75 306H76V307H75V306Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M217 306H219V307H217V306Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M213 307H215V308H213V307Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M76 308H77V309H78V310H77V309H76V308Z" fill="#398CD2" />
                                        <path d="M77 309V308H76V309H77ZM77 309H78V310H77V309Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M210 308H212V309H210V308Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M206 309H208V310H206V309Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M202 310H204V311H202V310Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M78 311H79V312H78V311Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M198 311H200V312H198V311Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M195 312H197V313H195V312Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M79 313H80V314H79V313Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M191 313H193V314H191V313Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M187 314H189V315H187V314Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M80 315H81V316H82V317H81V316H80V315Z" fill="#398CD2" />
                                        <path d="M81 316V315H80V316H81ZM81 316H82V317H81V316Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M183 315H185V316H183V315Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M180 316H182V317H180V316Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M176 317H178V318H176V317Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M82 318H83V319H82V318Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M172 318H174V319H172V318Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M168 319H170V320H168V319Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M83 320H84V321H83V320Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M165 320H167V321H165V320Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M161 321H163V322H161V321Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M157 322H159V323H157V322Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M85 323H86V324H85V323Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M153 323H155V324H153V323Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M150 324H152V325H150V324Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M86 325H87V326H86V325Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M146 325H148V326H146V325Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M142 326H144V327H142V326Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M87 327H88V328H87V327Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M138 327H140V328H138V327Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M135 328H137V329H135V328Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M131 329H133V330H131V329Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M89 330H90V331H89V330Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M127 330H129V331H127V330Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M124 331H126V332H124V331Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M90 332H91V333H90V332Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M120 332H122V333H120V332Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M116 333H118V334H116V333Z" fill="#398CD2" stroke="#398CD2" />
                                    <g opacity="0.745098">
                                        <path d="M91 334H92V335H93V336H92V335H91V334Z" fill="#398CD2" />
                                        <path d="M92 335V334H91V335H92ZM92 335H93V336H92V335Z" stroke="#398CD2" />
                                    </g>
                                    <path opacity="0.745098" d="M112 334H114V335H112V334Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M109 335H111V336H109V335Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M105 336H107V337H105V336Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M93 337H94V338H93V337Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M101 337H103V338H101V337Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M97 338H99V339H97V338Z" fill="#398CD2" stroke="#398CD2" />
                                    <path opacity="0.745098" d="M94 339H95V340H94V339Z" fill="#398CD2" stroke="#398CD2" />
                                    <path
                                        opacity="0.745098"
                                        d="M53 405H53.25H458.75C459 404.917 459.083 405 459 405.25V447.75V448H458V447.75V406.25C458.083 406 458 405.917 457.75 406H54.25H54V406.25V447.75V448H53V447.75V405.25V405Z"
                                        fill="#398CD2"
                                        stroke="#398CD2"
                                    />
                                    <path
                                        d="M167 77H167.25H171.75H172V78H173V79H174V80H175V81H176V82H177V83H178V84H180V85H181V86H182V87H183V88H184V89H185V90H186V91H187V92H188V93H189V94H190V95H191V96H192V97H193V98H195V99H196V100H197V101H198V102H199V103H200V104H201V105H202V106H203V107H204V108H205V109H206V110H207V111H209V112H210V113H211V114H212V115H213V116H214V117H215V118H216V119H217V120H218V121H219V122H220V123H221V124H222V125H224V126H225V127H226V128H227V129H228V130H229V131H230V132H231V133H232V134H233V135H234V136H235V137H236V138H237V139H239V140H240V141H241V142H242V143H243V144H244V145H245V146H246V147H247V148H248V149H249V150H250V151H251V152H253V153H254V154H255V155H256V156H257V157H258V158H259V159H260V160H261V161H262V162H263V163H264V164H265V165H266V166H268V167H269V168H270V169H271V170H272V171H273V172H274V173H275V174H276V175H277V176H278V177H279V178H280V179H281V180H283V181H284V182H285V183H286V184H287V185H288V186H289V187H290V188H291V189H292V190H293V191H294V192H295V193H297V194H298V195H299V196H300V197H301V198H302V199H303V200H304V201H305V202H306V203H307V204H308V205H309V206H310V207H312V208H313V209H314V210H315V211H316V212H317V213H318V214H319V213H319.25H322.75H323V212H323.25H326.75H327V211H327.25H329.75H330V210H330.25H333.75H334V209H334.25H337.75H338V208H338.25H341.75H342V207H342.25H344.75H345V206H345.25H348.75H349V205H349.25H352.75H353V204H353.25H355.75H356V203H356.25H359.75H360V202H360.25H363.75H364V201H364.25H367.75H368V200H368.25H370.75H371V199H371.25H374.75H375V198H375.25H378.75H379V197H379.25H382.75H383V196H383.25H385.75H386V195H386.25H389.75H390V194H390.25H393.75H394V193H394.25H397.75H398V192H398.25H400.75H401V191H401.25H404.75H405V190H405.25H408.75H409V189H409.25H412.75H413V188H413.25H415.75H416V187H416.25H419.75H420V186H420.25H423.75H424V185H424.25H427.75H428V184H428.25H430.75H431V183H431.25H435.75H436V182H436.25H443.75H444V183H444.25H448.75H449V184H449.25H451.75H452V185C452.25 185 452.833 185 453.75 185H454V186H456V187H457V188H459V189H460V190H461V191H462V192H463V193H464V194H465V195H466V197H467V198H468V200H469V200.25V202.75V203H470V203.25V205.75V206H471V206.25V221.75V222H470V222.25V224.75V225H469V227H468C468 227.25 468 227.833 468 228.75V229H467V231H466V232H465V234H464V235H463V236H462V237H461V238H460V239H459V240H457V241H456V242H454V243H452V244H451.75H449.25H449V245H448.75H445.25H445V246H444.75H441.25H441V247H440.75H438.25H438V248H437.75H434.25H434V249H433.75H430.25H430V250H429.75H427.25H427V251H426.75H423.25H423V252H422.75H419.25H419V253H418.75H415.25H415V254H414.75H412.25H412V255H411.75H408.25H408V256H407.75H404.25H404V257H403.75H400.25H400V258H399.75H397.25H397V259H396.75H393.25H393V260H392.75H389.25H389V261H388.75H385.25H385V262H384.75H382.25H382V263H381.75H378.25H378V264H377.75H374.25H374V265H373.75H370.25H370V266H369.75H367.25H367V267H366.75H363.25H363V268H362.75H359.25H359V269H358.75H355.25H355V270H354.75H352.25H352V271H351.75H348.25H348V272H347.75H344.25H344V273H343.75H340.25H340V274H339.75H337.25H337V275H336.75H333.25H333V276H332.75H329.25H329V277H328.75H326.25H326V278H325.75H322.25H322V279H321.75H318.25H318V280H317.75H314.25H314V281H313.75H311.25H311V282H310.75H307.25H307V283H306.75H303.25H303V284H302.75H299.25H299V285H298.75H296.25H296V286H295.75H292.25H292V287H291.75H288.25H288V288H287.75H284.25H284V289H283.75H281.25H281V290H280.75H277.25H277V291H276.75H273.25H273V292H272.75H269.25H269V293H268.75H266.25H266V294H265.75H262.25H262V295H261.75H258.25H258V296H257.75H254.25H254V297H253.75H251.25H251V298H250.75H247.25H247V299H246.75H243.25H243V300H242.75H239.25H239V301H238.75H236.25H236V302H235.75H232.25H232V303H231.75H228.25H228V304H227.75H225.25H225V305H224.75H221.25H221V306H220.75H217.25H217V307H216.75H213.25H213V308H212.75H210.25H210V309H209.75H206.25H206V310H205.75H202.25H202V311H201.75H198.25H198V312H197.75H195.25H195V313H194.75H191.25H191V314H190.75H187.25H187V315H186.75H183.25H183V316H182.75H180.25H180V317H179.75H176.25H176V318H175.75H172.25H172V319H171.75H168.25H168V320H167.75H165.25H165V321H164.75H161.25H161V322H160.75H157.25H157V323H156.75H153.25H153V324H152.75H150.25H150V325H149.75H146.25H146V326H145.75H142.25H142V327H141.75H138.25H138V328H137.75H135.25H135V329H134.75H131.25H131V330H130.75H127.25H127V331H126.75H124.25H124V332H123.75H120.25H120V333H119.75H116.25H116V334H115.75H112.25H112V335H111.75H109.25H109V336H108.75H105.25H105V337H104.75H101.25H101V338H100.75H97.25H97V339H96.75H94.25H94C94 338.75 94 338.167 94 337.25V337H93V335H92V334H91C91 333.75 91 333.167 91 332.25V332H90V330H89V329H88V327H87C87 326.75 87 326.167 87 325.25V325H86V323H85V322H84V320H83C83 319.75 83 319.167 83 318.25V318H82V316H81V315H80V313H79C79 312.75 79 312.167 79 311.25V311H78V309H77V308H76C76 307.75 76 307.167 76 306.25V306H75V304H74V303H73V301H72C72 300.75 72 300.167 72 299.25V299H71V297H70V296H69V294H68C68 293.75 68 293.167 68 292.25V292H67V290H66V289H65V287H64C64 286.75 64 286.167 64 285.25V285H63V283H62V282H61V280H60C60 279.75 60 279.167 60 278.25V278H59V276H58V275H57C57 274.75 57 274.167 57 273.25V273H56V271H55V270H54V268H53C53 267.75 53 267.167 53 266.25V266H52V264H51V263H50V261H49C49 260.75 49 260.167 49 259.25V259H48V257H47V256H46V254H45C45 253.75 45 253.167 45 252.25V252H44V250H43V249H42V247H41V245H40V244H42V243H42.25H45.75H46V242H46.25H48.75H49V241H49.25H52.75H53V240H53.25H56.75H57V239H57.25H60.75H61V238H61.25H63.75H64V237H64.25H67.75H68V236H68.25H70.75H71V237H72V238H73V239H75V240H76V241H77V242H79V243H80V244H81V245H82V246H84V247H85V248H86V249H88V250H89V251H90V252H91V253H93V254H94V255H95V256H96V257H98V258H99V259H100V260H102V261H103V262H104V263H105V264H107V265H108V266H109V267H111V268H112V269H113V268H113.25H116.75H117V267H117.25H120.75H121V266H121.25H123.75H124V265H124.25H127.75H128V264H128.25H131.75H132V263H132.25H135.75H136V262H136.25H138.75H139V261H139.25H142.75H143V260H143.25H146.75H147V259H147.25H150.75H151V258H151.25H153.75H154V257H154.25H157.75H158V256H158.25H161.75H162V255H162.25H164.75H165V254H165.25H168.75H169V253H169.25H172.75H173V252H173.25H176.75H177V251H177.25H179.75H180V250H180.25H183.75H184V249H184.25H187.75H188V248H188.25H191.75H192V247H192.25H194.75H195V246H195.25H198.75H199V245H199.25H202.75H203V244H203.25H206.75H207V243H207.25H209.75H210V242H210.25H213.75H214V241H214.25H217.75H218V240.75V238.25V238H217V236H216V235H215V233H214C214 232.75 214 232.167 214 231.25V231H213V229H212V228H211V226H210C210 225.75 210 225.167 210 224.25V224H209V222H208V221H207C207 220.75 207 220.167 207 219.25V219H206V217H205V216H204V214H203C203 213.75 203 213.167 203 212.25V212H202V210H201V209H200V207H199C199 206.75 199 206.167 199 205.25V205H198V203H197V202H196V200H195C195 199.75 195 199.167 195 198.25V198H194V196H193V195H192C192 194.75 192 194.167 192 193.25V193H191V191H190V190H189V188H188C188 187.75 188 187.167 188 186.25V186H187V184H186V183H185V181H184C184 180.75 184 180.167 184 179.25V179H183V177H182V176H181V174H180C180 173.75 180 173.167 180 172.25V172H179V170H178V169H177C177 168.75 177 168.167 177 167.25V167H176V165H175V164H174V162H173C173 161.75 173 161.167 173 160.25V160H172V158H171V157H170V155H169C169 154.75 169 154.167 169 153.25V153H168V151H167V150H166V148H165C165 147.75 165 147.167 165 146.25V146H164V144H163V143H162C162 142.75 162 142.167 162 141.25V141H161V139H160V138H159V136H158C158 135.75 158 135.167 158 134.25V134H157V132H156V131H155V129H154C154 128.75 154 128.167 154 127.25V127H153V125H152V124H151C151 123.75 151 123.167 151 122.25V122H150V120H149V119H148V117H147C147 116.75 147 116.167 147 115.25V115H146V113H145V112H144V110H143C143 109.75 143 109.167 143 108.25V108H142V106H141V105H140V103H139C139 102.75 139 102.167 139 101.25V101H138V99H137V98H136C136 97.75 136 97.1667 136 96.25V96H135V94H134V93H133V91H132C132 90.75 132 90.1667 132 89.25V89H131V87H133V86H133.25H136.75H137V85H137.25H140.75H141V84H141.25H144.75H145V83H145.25H148.75H149V82H149.25H151.75H152V81H152.25H155.75H156V80H156.25H159.75H160V79H160.25H163.75H164V78H164.25H166.75H167V77Z"
                                        fill="#398CD2"
                                        stroke="#398CD2"
                                    />
                                    <path
                                        d="M54 406H54.25H457.75C458 405.917 458.083 406 458 406.25V447.75V448H457.75H54.25C54 448.083 53.9167 448 54 447.75V406.25V406Z"
                                        fill="#398CD2"
                                        stroke="#398CD2"
                                    />
                                </g>
                                <defs>
                                    <clipPath id="clip0_30_55">
                                        <rect width="512" height="512" fill="white" />
                                    </clipPath>
                                </defs>
                            </svg>
                        </div>
                        <div class="flex flex-col">
                            <p class="font-semibold text-gray-700">By Air</p>
                            <p class="text-sm text-gray-500">45 mins flight from Manila to Daraga Airport (DRP).</p>
                        </div>
                    </Link>

                    <Link
                        :href="route('how-to-get-here.bus')"
                        class="flex items-center justify-center gap-4 rounded-2xl bg-white p-4 shadow-md shadow-gray-200 md:w-1/3"
                    >
                        <div class="flex h-15 w-15 shrink-0 items-center justify-center rounded-full bg-blue-100">
                            <svg width="30" height="30" viewBox="0 0 431 512" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M207.5 0H207.75H223.25H223.5V1H223.75H266.25H266.5V2H266.75H282.25H282.5V3H282.75H294.25H294.5V4H294.75H303.25H303.5V5H303.75H311.25H311.5V6H311.75H319.25H319.5V7H319.75H324.25H324.5V8H324.75H329.25H329.5V9H329.75H335.25H335.5V10H335.75H339.25H339.5V11H339.75H343.25H343.5V12H343.75H347.25H347.5V13H347.75H351.25H351.5V14H351.75H354.25H354.5V15H354.75H357.25H357.5V16H357.75H360.25H360.5V17H360.75H363.25H363.5V18H363.75H366.25H366.5V19H366.75H369.25H369.5V20H371.5V21H373.5V22H375.5V23H375.75H378.25H378.5V24H380.5V25C380.75 25 381.333 25 382.25 25H382.5V26H384.5V27H385.5V28C385.75 28 386.333 28 387.25 28H387.5V29H389.5V30H390.5V31C390.75 31 391.333 31 392.25 31H392.5V32H394.5V33H395.5V34H396.5V35H398.5V36H399.5V37H400.5V38H401.5V39H402.5V40H403.5V41H405.5V42H406.5V43H407.5V45H408.5V46H409.5V47H410.5V48H411.5V49H412.5V50H413.5V52H414.5V53H415.5V54H416.5V56H417.5V57H418.5V59H419.5V61H420.5V63H421.5V65H422.5C422.5 65.25 422.5 65.8333 422.5 66.75V67H423.5V69H424.5V69.25V71.75V72H425.5V72.25V74.75V75H426.5V75.25V78.75V79H427.5V79.25V81.75V82H428.5V82.25V87.75V88H429.5V88.25V94.75V95H430.5V95.25V386.75V387H429.5V387.25V393.75V394H428.5V394.25V397.75V398H427.5V398.25V400.75V401H426.5V401.25V403.75V404H425.5V404.25V406.75V407H424.5V409H423.5V411H422.5V413H421.5V415H420.5C420.5 415.25 420.5 415.833 420.5 416.75V417H419.5V419H418.5V420H417.5V422H416.5V423H415.5V425H414.5V426H413.5V427H412.5V428H411.5V430H410.5V431H409.5V432H408.5V433H407.5V434H406.5V435H405.5V436H404.5V437H403.5V437.25V490.75V491H402.5V491.25V493.75V494H401.5V494.25V496.75V497H400.5V498H399.5V500H398.5V501H397.5V503H396.5V504H395.5V505H393.5V506H392.5V507H391.5V508H389.5V509H387.5V510H387.25H384.75H384.5V511H384.25H378.75H378.5V512H378.25H348.75H348.5V511H348.25H342.75H342.5V510H342.25H339.75H339.5V509H337.5V508H336.5V507H334.5V506H333.5V505H332.5V504H331.5V503H330.5V502H329.5V501H328.5V500H327.5V498H326.5V496H325.5V495.75V493.25V493H324.5V492.75V489.25V489H323.5V488.75V458.25C323.583 458 323.5 457.917 323.25 458H107.75H107.5V458.25V488.75V489H106.5V489.25V492.75V493H105.5V493.25V495.75V496H104.5C104.5 496.25 104.5 496.833 104.5 497.75V498H103.5V500H102.5V501H101.5V502H100.5V503H99.5V504H98.5V505H97.5V506H96.5V507H94.5V508H93.5V509H91.5V510H91.25H88.75H88.5V511H88.25H82.75H82.5V512H82.25H52.75H52.5V511H52.25H46.75H46.5V510H46.25H43.75H43.5V509C43.25 509 42.6667 509 41.75 509H41.5V508H39.5V507H38.5V506H37.5V505H35.5V504H34.5V503H33.5V501H32.5V500H31.5V498H30.5V497H29.5V496.75V494.25V494H28.5V493.75V491.25V491H27.5V490.75V437.25V437H26.5V436H25.5V435H24.5V434H23.5V433H22.5V432H21.5V431H20.5V430H19.5V428H18.5V427H17.5V426H16.5V425H15.5V423H14.5V422H13.5V420H12.5V419H11.5V417H10.5V415H9.5V413H8.5V411H7.5V409H6.5V407H5.5V406.75V404.25V404H4.5V403.75V401.25V401H3.5V400.75V398.25V398H2.5V397.75V394.25V394H1.5V393.75V387.25V387H0.5V386.75V95.25V95H1.5V94.75V88.25V88H2.5V87.75V82.25V82H3.5V81.75V79.25V79H4.5V78.75V75.25V75H5.5V74.75V72.25V72H6.5V71.75V69.25V69H7.5V67H8.5V65H9.5V63H10.5V61H11.5C11.5 60.75 11.5 60.1667 11.5 59.25V59H12.5V57H13.5V56H14.5V54H15.5V53H16.5V52H17.5V50H18.5V49H19.5V48H20.5V47H21.5V46H22.5V44H23.5V43H24.5V42H25.5V41H27.5V40H28.5V39H29.5V38H30.5V37H31.5V36H32.5V35H34.5V34H35.5V33H36.5V32C36.75 32 37.3333 32 38.25 32H38.5V31H40.5V30H41.5V29C41.75 29 42.3333 29 43.25 29H43.5V28H45.5V27H46.5V26H48.5V25H50.5V24H52.5V23H52.75H55.25H55.5V22H57.5V21H59.5V20H61.5V19H61.75H64.25H64.5V18H64.75H67.25H67.5V17H67.75H70.25H70.5V16H70.75H73.25H73.5V15H73.75H76.25H76.5V14H76.75H79.25H79.5V13H79.75H83.25H83.5V12H83.75H87.25H87.5V11H87.75H91.25H91.5V10H91.75H95.25H95.5V9H95.75H101.25H101.5V8H101.75H106.25H106.5V7H106.75H111.25H111.5V6H111.75H119.25H119.5V5H119.75H127.25H127.5V4H127.75H136.25H136.5V3H136.75H148.25H148.5V2H148.75H164.25H164.5V1H164.75H207.25H207.5V0ZM53.5 107V107.5V243H54H377.5V107.5V107H54H53.5ZM89.5 323V324H84H83.5V325H81H80.5V326H78H77.5V327H76.5V328H74.5V329C73.5 329 72.8333 329 72.5 329V330H70.5V331H69.5V332H68.5V333H67.5V334H65.5V335H64.5V337H63.5V338H62.5V339H61.5V340H60.5V342H59.5V342.5C59.5 343.167 59.5 343.667 59.5 344H58.5V345H57.5V347H56.5V347.5V350H55.5V350.5V353H54.5V353.5V358H53.5V358.5V369H54.5V369.5V374H55.5V374.5V377H56.5V377.5V380H57.5V382H58.5V384H59.5V386H60.5V387H61.5V388H62.5V390H63.5V391H64.5V392H65.5V393H66.5V394H67.5V395H68.5V396H70.5V397H71.5V398H73.5V399H74.5V400H76.5V401H77C77.6667 401 78.1667 401 78.5 401V402H79H82.5V403H83H85.5V404H86H93.5V405H95.5V404H96H103.5V403H104H106.5V402H107H109.5V401H111.5V400H113.5V399H115.5V398H117.5V397H118.5V396H119.5V395H120.5V394H121.5V393H123.5V391H124.5V390H125.5V389H126.5V388H127.5V387H128.5V385H129.5C129.5 384 129.5 383.333 129.5 383H130.5V381H131.5V379H132.5V376.5V376H133.5V373.5V373H134.5V355.5V355H133.5V352.5V352H132.5V348.5V348H131.5V346H130.5V345H129.5V343H128.5C128.5 342 128.5 341.333 128.5 341H127.5V340H126.5V338H125.5V337H124.5V336H123.5V335H122.5V334H121.5V333H120.5V332H118.5V331H117.5V330H116.5V329H114.5V328C113.5 328 112.833 328 112.5 328V327H110.5V326H108H107.5V325H105H104.5V324H100H99.5V323H90H89.5ZM331.5 323V324H327H326.5V325H324H323.5V326H321H320.5V327H318.5V328H316.5V329H314.5V330H313.5V331H312.5V332H310.5V333H309.5V334H308.5V335H307.5V336H306.5V337H305.5V339H304.5V340H303.5V341H302.5V343H301.5V343.5C301.5 344.167 301.5 344.667 301.5 345H300.5V346H299.5V348H298.5V348.5V352H297.5V352.5V355H296.5V355.5V373H297.5V373.5V376H298.5V376.5V379H299.5V381H300.5V383H301.5V385H302.5V387H303.5V388H304.5V389H305.5V390H306.5V391H307.5V393H309.5V394H310.5V395H311.5V396H312.5V397H313.5V398H315.5V399H316C316.667 399 317.167 399 317.5 399V400H319.5V401H321.5V402H322H324.5V403H325H327.5V404H328H335.5V405H337.5V404H338H345.5V403H346H348.5V402H349H352.5V401H354.5V400H356.5V399H357.5V398H359.5V397H360.5V396H362.5V395H363.5V394H364.5V393H365.5V392H366.5V391H367.5V390H368.5V388H369.5V387H370.5V386H371.5V384H372.5C372.5 383 372.5 382.333 372.5 382H373.5V380H374.5V377.5V377H375.5V374.5V374H376.5V369.5V369H377.5V358.5V358H376.5V353.5V353H375.5V350.5V350H374.5V347.5V347H373.5V345H372.5V344H371.5V342H370.5C370.5 341 370.5 340.333 370.5 340H369.5V339H368.5V338H367.5V337H366.5V335H365.5V334H363.5V333H362.5V332H361.5V331H360.5V330H358.5V329C357.5 329 356.833 329 356.5 329V328H355.5V327H353.5V326H351H350.5V325H348H347.5V324H342H341.5V323H332H331.5Z"
                                    fill="#398CD2"
                                    stroke="#398CD2"
                                />
                            </svg>
                        </div>
                        <div class="flex flex-col">
                            <p class="font-semibold text-gray-700">By Bus</p>
                            <p class="text-sm text-gray-500">8-10 hours bus ride from Cubao or Pasay terminals.</p>
                        </div>
                    </Link>

                    <Link
                        :href="route('how-to-get-here.private-vehicle')"
                        class="flex items-center justify-center gap-4 rounded-2xl bg-white p-4 shadow-md shadow-gray-200 md:w-1/3"
                    >
                        <!-- <div class="flex gap-4 items-center justify-center bg-white shadow-md shadow-gray-200 md:w-1/3 rounded-2xl p-4"> -->

                        <div class="flex h-15 w-15 shrink-0 items-center justify-center rounded-full bg-blue-100">
                            <svg width="30" height="30" viewBox="0 0 512 455" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M92 0.5H92.25H419.75H420V1.5H420.25H423.75H424V2.5H424.25H426.75H427V3.5H427.25H429.75H430V4.5H432V5.5H433V6.5C433.25 6.5 433.833 6.5 434.75 6.5H435V7.5H437V8.5H438V9.5H439V10.5H440V11.5H442V12.5H443V13.5H444V15.5H445V16.5H446V17.5H447V19.5H448V20.5H449V22.5H450V24.5H451C451 24.75 451 25.3333 451 26.25V26.5H452V28.5H453V28.75V31.25V31.5H454V31.75V34.25V34.5H455V34.75V37.25V37.5H456V37.75V40.25V40.5H457V40.75V43.25V43.5H458V43.75V46.25V46.5H459V48.5H460V48.75V51.25V51.5H461V51.75V54.25V54.5H462V54.75V57.25V57.5H463V57.75V60.25V60.5H464V60.75V63.25V63.5H465V63.75V66.25V66.5H466V66.75V69.25V69.5H467V71.5H468V71.75V74.25V74.5H469V74.75V77.25V77.5H470V77.75V80.25V80.5H471V80.75V83.25V83.5H472V83.75V86.25V86.5H473V86.75V89.25V89.5H474V89.75V92.25V92.5H475V92.75V95.25V95.5H476V97.5H477V97.75V100.25V100.5H478V100.75V103.25V103.5H479V103.75V106.25V106.5H480V106.75V109.25V109.5H481V109.75V112.25V112.5H482V112.75V115.25V115.5H483V115.75V118.25V118.5H484V120.5H485V120.75V123.25V123.5H486V123.75V126.25V126.5H487V126.75V129.25V129.5H488V129.75V132.25V132.5H489V132.75V135.25V135.5H490V135.75V138.25V138.5H491V138.75V141.25V141.5H492V143.5H493V143.75V146.25V146.5H494V146.75V149.25V149.5H495V149.75V152.25V152.5H496V152.75V155.25V155.5H497V155.75V158.25V158.5H498V158.75V161.25V161.5H499V161.75V164.25V164.5H500V164.75V167.25V167.5H501V169.5H502V169.75V172.25V172.5H503V172.75V175.25V175.5H504V175.75V178.25V178.5H505V178.75V181.25V181.5H506V181.75V184.25V184.5H507V184.75V187.25V187.5H508V187.75V190.25V190.5H509V192.5H510V192.75V195.25V195.5H511V195.75V198.25V198.5H512V198.75V427.25V427.5H511V427.75V434.25V434.5H510V434.75V437.25V437.5H509C509 437.75 509 438.333 509 439.25V439.5H508V441.5H507V442.5H506V443.5H505V445.5H504V446.5H503V447.5H502V448.5H500V449.5H499V450.5H497V451.5H495V452.5H493V453.5H492.75H490.25H490V454.5H489.75H449.25H449V453.5H448.75H446.25H446V452.5H445.75H443.25H443V451.5H441V450.5H440V449.5H438V448.5H437V447.5H436V446.5H435V445.5H434V444.5H433V443.5H432C432 443.25 432 442.667 432 441.75V441.5H431V439.5H430V438.5H429V438.25V435.75V435.5H428V435.25V431.75V431.5H427V431.25V397.75C427.083 397.5 427 397.417 426.75 397.5H85.25H85V397.75V431.25V431.5H84V431.75V435.25V435.5H83V435.75V438.25V438.5H82V439.5H81C81 439.75 81 440.333 81 441.25V441.5H80V443.5H79V444.5H78V445.5H77V446.5H76V447.5H75V448.5H74V449.5H72V450.5H71V451.5H69V452.5H68.75H66.25H66V453.5H65.75H63.25H63V454.5H62.75H22.25H22V453.5H21.75H19.25H19V452.5H17V451.5C16.75 451.5 16.1667 451.5 15.25 451.5H15V450.5H13V449.5H12V448.5H10V447.5H9V446.5H8V445.5H7V443.5H6V442.5H5V441.5H4V439.5H3V437.5H2V437.25V434.75V434.5H1V434.25V427.75V427.5H0V427.25V198.75V198.5H1V198.25V195.75V195.5H2V195.25V192.75V192.5H3V190.5H4V190.25V187.75V187.5H5V187.25V184.75V184.5H6V184.25V181.75V181.5H7V181.25V178.75V178.5H8V178.25V175.75V175.5H9V175.25V172.75V172.5H10V172.25V169.75V169.5H11V167.5H12V167.25V164.75V164.5H13V164.25V161.75V161.5H14V161.25V158.75V158.5H15V158.25V155.75V155.5H16V155.25V152.75V152.5H17V152.25V149.75V149.5H18V149.25V146.75V146.5H19V146.25V143.75V143.5H20V141.5H21V141.25V138.75V138.5H22V138.25V135.75V135.5H23V135.25V132.75V132.5H24V132.25V129.75V129.5H25V129.25V126.75V126.5H26V126.25V123.75V123.5H27V123.25V120.75V120.5H28V118.5H29V118.25V115.75V115.5H30V115.25V112.75V112.5H31V112.25V109.75V109.5H32V109.25V106.75V106.5H33V106.25V103.75V103.5H34V103.25V100.75V100.5H35V100.25V97.75V97.5H36V95.5H37V95.25V92.75V92.5H38V92.25V89.75V89.5H39V89.25V86.75V86.5H40V86.25V83.75V83.5H41V83.25V80.75V80.5H42V80.25V77.75V77.5H43V77.25V74.75V74.5H44V74.25V71.75V71.5H45V69.5H46V69.25V66.75V66.5H47V66.25V63.75V63.5H48V63.25V60.75V60.5H49V60.25V57.75V57.5H50V57.25V54.75V54.5H51V54.25V51.75V51.5H52V51.25V48.75V48.5H53V46.5H54V46.25V43.75V43.5H55V43.25V40.75V40.5H56V40.25V37.75V37.5H57V37.25V34.75V34.5H58V34.25V31.75V31.5H59V31.25V28.75V28.5H60V26.5H61V24.5H62C62 24.25 62 23.6667 62 22.75V22.5H63V20.5H64V19.5H65V17.5H66V16.5H67V15.5H68V13.5H69V12.5H70V11.5H72V10.5H73V9.5H74V8.5H75V7.5C75.25 7.5 75.8333 7.5 76.75 7.5H77V6.5H79V5.5H80V4.5H82V3.5H82.25H84.75H85V2.5H85.25H87.75H88V1.5H88.25H91.75H92V0.5ZM99 42.5V44.5H98V45V47.5H97V48V50.5H96V51V53.5H95V54V56.5H94V57V59.5H93V60V62.5H92V63V65.5H91V66V68.5H90V69V71.5H89V72V74.5H88V75V77.5H87V78V80.5H86V81V83.5H85V84V86.5H84V87V89.5H83V90V92.5H82V93V95.5H81V96V98.5H80V99V101.5H79V102V104.5H78V105V107.5H77V108V110.5H76V111V113.5H75V114V116.5H74V117V119.5H73V120V122.5H72V123V125.5H71V126V128.5H70V129V131.5H69V132V134.5H68V135V137.5H67V138V140.5H66V141V143.5H65V144V146.5H64V147V149.5H63V150V152.5H62V153V155.5H61V156V158.5H60V159V161.5H59V162V164.5H58V165V167.5H57V168V170.5C57 170.5 57.1667 170.5 57.5 170.5H455V168V167.5H454V165V164.5H453V162V161.5H452V159V158.5H451V156V155.5H450V153V152.5H449V150V149.5H448V147V146.5H447V144V143.5H446V141V140.5H445V138V137.5H444V135V134.5H443V132V131.5H442V129V128.5H441V126V125.5H440V123V122.5H439V120V119.5H438V117V116.5H437V114V113.5H436V111V110.5H435V108V107.5H434V105V104.5H433V102V101.5H432V99V98.5H431V96V95.5H430V93V92.5H429V90V89.5H428V87V86.5H427V84V83.5H426V81V80.5H425V78V77.5H424V75V74.5H423V72V71.5H422V69V68.5H421V66V65.5H420V63V62.5H419V60V59.5H418V57V56.5H417V54V53.5H416V51V50.5H415V48V47.5H414V45V44.5H413V42.5H99.5H99ZM91 227.5V228.5H88.5H88V229.5H84.5H84V230.5H82V231.5H80V232.5H78V233.5H76V234.5H75V235.5H74V236.5H72V237.5H71V238.5H70V239.5H69V240.5H68V241.5H67V242.5H66V244.5H65V245.5H64V246.5H63V248.5H62V249C62 249.667 62 250.167 62 250.5H61V252.5H60V254.5H59V255V257.5H58V258V261.5H57V262V279.5H58V280V282.5H59V283V285.5H60V287.5H61V289.5H62V291.5H63V293.5H64V295.5H65V296.5H66V297.5H67V298.5H68V299.5H69V300.5H70V301.5H71V302.5H72V303.5H73V304.5H74V305.5H76V306.5H76.5C77.1667 306.5 77.6667 306.5 78 306.5V307.5H79V308.5H81V309.5H83V310.5H83.5H87V311.5H87.5H90V312.5H90.5H97V313.5H97.5H102V312.5H102.5H109V311.5H109.5H113V310.5H113.5H116V309.5H118V308.5H120V307.5H122V306.5H123V305.5H125V304.5H126V303.5H127V302.5H128V301.5H130V299.5H131V298.5H132V297.5H133V296.5H134V295.5H135V293.5H136C136 292.5 136 291.833 136 291.5H137V290.5H138V288.5H139V286V285.5H140V283V282.5H141V280V279.5H142V272V271.5H143V269.5H142V261V260.5H141V258V257.5H140V255V254.5H139V252.5H138V250.5H137V248.5H136V246.5H135V245.5H134V243.5H133V242.5H132V241.5H131V240.5H130V239.5H129V238.5H128V237.5H127V236.5H125V235.5H124V234.5H123V233.5H121V232.5C120 232.5 119.333 232.5 119 232.5V231.5H117V230.5H115V229.5H111.5H111V228.5H108.5H108V227.5H91.5H91ZM404 227.5V228.5H401.5H401V229.5H397.5H397V230.5H395V231.5H393V232.5H391V233.5H389V234.5H388V235.5H387V236.5H385V237.5H384V238.5H383V239.5H382V240.5H381V241.5H380V242.5H379V243.5H378V245.5H377V246.5H376V248.5H375V249C375 249.667 375 250.167 375 250.5H374V252.5H373V254.5H372V255V257.5H371V258V260.5H370V261V269.5H369V271.5H370V272V279.5H371V280V282.5H372V283V285.5H373V286V288.5H374V290.5H375V291.5H376V293.5H377V294C377 294.667 377 295.167 377 295.5H378V296.5H379V297.5H380V298.5H381V299.5H382V301.5H384V302.5H385V303.5H386V304.5H387V305.5H389V306.5H390V307.5H392V308.5H392.5C393.167 308.5 393.667 308.5 394 308.5V309.5H396V310.5H396.5H399V311.5H399.5H403V312.5H403.5H410V313.5H410.5H415V312.5H415.5H422V311.5H422.5H425V310.5H425.5H429V309.5H431V308.5H433V307.5H434V306.5H436V305.5H436.5C437.167 305.5 437.667 305.5 438 305.5V304.5H439V303.5H440V302.5H441V301.5H442V300.5H443V299.5H444V298.5H445V297.5H446V296.5H447V295.5H448V293.5H449C449 292.5 449 291.833 449 291.5H450V289.5H451V287.5H452V285.5H453V283V282.5H454V280V279.5H455V262V261.5H454V258V257.5H453V255V254.5H452V252.5H451V250.5H450V248.5H449V246.5H448V245.5H447V244.5H446V242.5H445V241.5H444V240.5H443V239.5H442V238.5H441V237.5H440V236.5H438V235.5H437V234.5H436V233.5H434V232.5C433 232.5 432.333 232.5 432 232.5V231.5H430V230.5H428V229.5H424.5H424V228.5H421.5H421V227.5H404.5H404Z"
                                    fill="#398CD2"
                                    stroke="black"
                                />
                            </svg>
                        </div>

                        <div class="flex flex-col">
                            <p class="font-semibold text-gray-700">Private Vehicle</p>
                            <p class="text-sm text-gray-500">Scenic drive via Pan-Philipine Highway</p>
                        </div>
                    </Link>
                </div>
            </div>
        </section>
        <section>
            <AppFooter />
        </section>

        <!-- Floating WhatsApp chat (extracted component) -->
        <WhatsAppChat />
    </div>
</template>

<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import CategoryIcons from '@/components/CategoryIcons.vue';
import ToastContainer from '@/components/ToastContainer.vue';
import Card from '@/components/ui/card/Card.vue';
// import WhatsAppChat from '@/components/WhatsAppChat.vue';
import { Head, Link, router, usePage } from '@inertiajs/vue3';
// import { get } from '@vueuse/core';
import { useCart } from '@/composables/useCart';
import { useToast } from '@/composables/useToast';
import axios from 'axios';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';

const packages = ref<any[]>([]);
const accomodation = ref<any[]>([]);
const experiences = ref<any[]>([]);
const loadingExperiences = ref(true);
const experiencesError = ref('');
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

// disable responsive

// Winter packages state
const winterPackages = ref<any[]>([]);
const loadingWinterPackages = ref<boolean>(false);
const winterPackagesError = ref<string>('');

// search
const searchQuery = ref('');
const suggestions = ref<{ title: string; id: string }[]>([]);
const selectedSuggestionIndex = ref(-1);
const homeButtonIdentifier = ref(false);
const page = usePage();
const searchResults = ref([]);
const searchError = ref(null);

const fetchSearch = async () => {
    if (!searchQuery.value.trim()) {
        searchResults.value = [];
        return;
    }

    loading.value = true;
    try {
        const response = await fetch(`${API_BASE}/search?q=${encodeURIComponent(searchQuery.value)}`);
        const data = await response.json();
        searchResults.value = data;
        console.log(searchResults);
    } catch (err) {
        console.error(err);
    } finally {
        loading.value = false;
    }
};

let timeout;

watch(searchQuery, () => {
    clearTimeout(timeout);
    timeout = setTimeout(fetchSearch, 400);
});

function handleSearch() {
    if (!searchQuery.value.trim()) return;

    // If a suggestion is selected, go to its page
    if (suggestions.value.length && selectedSuggestionIndex.value >= 0) {
        const selected = suggestions.value[selectedSuggestionIndex.value];
        if (selected) {
            window.location.href = route('packages.show', selected.id);
            return;
        }
    }

    // Check current component/page
    switch (page.component) {
        case 'Home':
            // Home page search logic
            // e.g., emit event to parent or call API for packages
            homeButtonIdentifier.value = true;
            fetchSearch(searchQuery.value);
            break;
        case 'Destinations':
            // Destinations page search logic
            fetchSearch(searchQuery.value);
            break;
        case 'Articles':
            // Articles page search logic
            fetchSearch(searchQuery.value);
            break;
        default:
            fetchSearch(searchQuery.value);
            break;
    }
}

function handleSearchKeydown(e: KeyboardEvent) {
    if (!suggestions.value.length) return;

    if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedSuggestionIndex.value = (selectedSuggestionIndex.value + 1) % suggestions.value.length;
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedSuggestionIndex.value = (selectedSuggestionIndex.value - 1 + suggestions.value.length) % suggestions.value.length;
    } else if (e.key === 'Enter') {
        if (selectedSuggestionIndex.value >= 0 && suggestions.value[selectedSuggestionIndex.value]) {
            handleSearch();
        }
    } else if (e.key === 'Escape') {
        selectedSuggestionIndex.value = -1;
    }
}

const pkg = ref<any | null>();
const { addToCart, getCartItems } = useCart();
const isInCart = computed(() => {
    if (!pkg.value) return false;
    return !!getCartItems.value.find((item) => item.id === String(pkg.value.id) && item.type === 'accommodation');
});

// Computed property to add _isInCart to each accommodation
const tourWithCart = computed(() => {
    return packageData.value.map((item) => ({
        ...item,
        _isInCart: !!getCartItems.value.find((cartItem) => cartItem.id === String(item.id) && cartItem.type === 'tour_package'),
    }));
});

const accomodationWithCart = computed(() => {
    return accomodation.value
        .filter((item) => !item.seasonal_tags?.some((tag) => tag.slug === 'featured-event'))
        .map((item) => ({
            ...item,
            _isInCart: !!getCartItems.value.find((cartItem) => cartItem.id === String(item.id) && cartItem.type === 'accommodation'),
        }));
});

const { showSuccess } = useToast();

const upcomingWithCart = computed(() => {
    return accomodation.value
        .filter(
            (item) =>
                item.seasonal_tags?.some((tag) => tag.slug === 'cwc-wakefest') || item.seasonal_tags?.some((tag) => tag.slug === 'featured-event'),
        ) //Replace this feature-package as feature-event
        .sort((a, b) => new Date(a.available_from) - new Date(b.available_from))
        .map((item) => ({
            ...item,
            _isInCart: !!getCartItems.value.find(
                (cartItem) =>
                    (cartItem.id === String(item.id) &&
                        cartItem.type === 'accommodation' &&
                        cartItem.seasonal_tags?.some((tag) => tag.slug === 'cwc-wakefest')) ||
                    cartItem.seasonal_tags?.some((tag) => tag.slug === 'featured-event'),
            ),
        }));
});

function addToTripCart(item: any) {
    // Resolve image
    const image = (item?.images?.[0]?.url || item?.images?.[0]) ?? '/images/logo_blue.png';

    // Determine if it's a tour package or accommodation
    const isTourPackage = item?.pricing_tiers || item?.type === 'tour_package';

    // Resolve price per person and pax
    let pricePerPerson: number;
    let pax: number;

    if (isTourPackage) {
        // For tour packages, get the lowest pricing tier
        const lowestPrice = item?.pricing_tiers?.[0]?.price_per_person || 0;
        pricePerPerson = Number(lowestPrice) || 0;
        pax = Number(item?.min_pax ?? item?.number_of_pax ?? 1) || 1;
    } else {
        // For accommodations
        pricePerPerson = Number(item?.amount_per_pax ?? item?.price_per_person ?? item?.total_amount ?? 0);
        pax = Number(item?.number_of_pax ?? 1) || 1;
    }

    // Booking must be made at least 1 day in advance → use day after tomorrow
    const dayAfterTomorrow = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

    const cartItem = {
        id: String(item.id),
        title: item.title || item.name || item.description || (isTourPackage ? 'Tour Package' : 'Accommodation Package'),
        image,
        price: pricePerPerson,
        pax,
        // date: new Date().toISOString().slice(0, 10), // today
        date: dayAfterTomorrow,
        adult: pax,
        child: 0,
        senior: 0,
        type: isTourPackage ? 'tour_package' : 'accommodation',
    };

    addToCart(cartItem);
    showSuccess(`"${cartItem.title}" added to your trip cart!`, 'Added to Cart');
}

function bookNow(item: any) {
    if (!item) return;

    // Determine if it's a tour package or accommodation
    const isTourPackage = item?.pricing_tiers || item?.type === 'tour_package';

    // Navigate to the appropriate booking page
    if (isTourPackage) {
        router.visit(`/packages/${item.id}`);
    } else {
        router.visit(`/packages/${item.id}/book?type=accommodation`);
    }
}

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

const scrollLeft = () => {
    const el = document.querySelector('.carousel');
    el?.scrollBy({ left: -300, behavior: 'smooth' });
};

const scrollRight = () => {
    const el = document.querySelector('.carousel');
    el?.scrollBy({ left: 300, behavior: 'smooth' });
};

const accommodationscrollLeft = () => {
    const el = document.querySelector('.carousel-accommodation');
    el?.scrollBy({ left: -300, behavior: 'smooth' });
};

const accommodationscrollRight = () => {
    const el = document.querySelector('.carousel-accommodation');
    el?.scrollBy({ left: 300, behavior: 'smooth' });
};

const experienceScrollLeft = () => {
    const el = document.querySelector('.carousel-experience');
    el?.scrollBy({ left: -300, behavior: 'smooth' });
};

const experienceScrollRight = () => {
    const el = document.querySelector('.carousel-experience');
    el?.scrollBy({ left: 300, behavior: 'smooth' });
};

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
                accomodation.value = parsed.data;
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
        const res = await fetch(`${API_BASE}/accommodation-packages`, {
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
async function fetchExperiences(page = 1, useCache = true) {
    loadingExperiences.value = true;
    experiencesError.value = '';
    // Try cache first
    if (useCache) {
        const cache = localStorage.getItem('experienceList');
        if (cache) {
            const parsed = JSON.parse(cache);
            if (parsed.timestamp && Date.now() - parsed.timestamp < 10 * 60 * 1000) {
                // 10 min
                experiences.value = parsed.data;
                currentPage.value = parsed.currentPage;
                lastPage.value = parsed.lastPage;
                loadingExperiences.value = false;
                // Fetch fresh in background
                fetchExperiences(page, false);
                return;
            }
        }
    }
    try {
        const res = await fetch(`${API_BASE}/experiences`, {
            headers: {
                Accept: 'application/json',
            },
        });
        if (!res.ok) throw new Error('Failed to fetch experiences');
        const data = await res.json();
        experiences.value = Array.isArray(data.data) ? data.data : data;

        currentPage.value = data.current_page || 1;
        lastPage.value = data.last_page || 1;
        // Save to cache
        localStorage.setItem(
            'experienceList',
            JSON.stringify({
                data: experiences.value,
                currentPage: currentPage.value,
                lastPage: lastPage.value,
                timestamp: Date.now(),
            }),
        );
    } catch (e: any) {
        experiencesError.value = e.message || 'Error loading tour experiences';
        // Try cache as fallback
        const cache = localStorage.getItem('packageList');
        if (cache) {
            const parsed = JSON.parse(cache);
            experiences.value = parsed.data;
            currentPage.value = parsed.currentPage;
            lastPage.value = parsed.lastPage;
        }
    } finally {
        loadingExperiences.value = false;
    }
}
onMounted(() => {
    fetchUser();
    fetchPackages();
    fetchAccomodationPackages();
    fetchWinterPackages();
    fetchExperiences();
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


function getSmallestPaxTier(pricingTiers: string | null | undefined): string {
    if (!pricingTiers) return '0';

    try {
        const tiers = typeof pricingTiers === 'string'
            ? JSON.parse(pricingTiers)
            : pricingTiers;

        if (!Array.isArray(tiers) || !tiers.length) {
            return '0';
        }

        const smallest = tiers.reduce((smallest, current) =>
            Number(current.pax) < Number(smallest.pax)
                ? current
                : smallest
        );

        const total = Math.round(
            Number(smallest.price) * Number(smallest.pax)
        );

        return total.toLocaleString('en-PH', {
            maximumFractionDigits: 0,
        });
    } catch {
        return '0';
    }
}

function formatPriceNoDecimals(value: number) {
    const amount = Math.floor(Number(value) || 0);
    return `₱ ${amount.toLocaleString('en-PH', { maximumFractionDigits: 0, minimumFractionDigits: 0 })}`;
}
function formatRating(avg: number | null | undefined) {
    const n = Number(avg);
    const val = Number.isFinite(n) ? n : 0;
    return val.toFixed(1);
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

// Like functionality
async function toggleLike(packageId: number, event: Event) {
    event.preventDefault();
    event.stopPropagation();

    if (likingPackages.value.has(packageId)) return; // Prevent multiple clicks

    const token = localStorage.getItem('token');
    if (!token) {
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

const bgImages = [
    'https://d39671ltvq7nin.cloudfront.net/front_page/Copy%20of%20DJI_20250401081612_0341_D.jpg',
    'https://d39671ltvq7nin.cloudfront.net/front_page/Copy%20of%20DJI_20250401082548_0358_D.jpg',
    'https://d39671ltvq7nin.cloudfront.net/front_page/Copy%20of%20DJI_20250403181516_0549_D-Enhanced-NR.jpg',
    'https://d39671ltvq7nin.cloudfront.net/front_page/Copy%20of%20DJI_20250311151932_0544_D.jpg',
    'https://d39671ltvq7nin.cloudfront.net/front_page/Copy%20of%20DJI_20250331080140_0240_D.jpg',
    'https://d39671ltvq7nin.cloudfront.net/front_page/DJI_0123.jpg',
];

// const bannerIndex = ref(0);
const introBanner = ref(false);
const heroTopIsA = ref(true);
const heroAIndex = ref(0);
const heroBIndex = ref(1);
const isZoomed = ref(false);
let bannerInterval: any = null;
let heroInterval: any = null;
let introBannerTimeout: any = null;

// Disable scrolling when intro banner is shown
watch(introBanner, (newVal) => {
    if (newVal) {
        document.documentElement.style.overflow = 'hidden';
        // Auto-close intro banner after 30 seconds
        introBannerTimeout = setTimeout(() => {
            introBanner.value = false;
        }, 500000000000); //change this to 30000 for 30 seconds
    } else {
        document.documentElement.style.overflow = '';
        // Clear timeout if banner is closed manually
        if (introBannerTimeout) {
            clearTimeout(introBannerTimeout);
        }
    }
});
// const bg = ref<string[]>([]);
const banners = ref<string[]>([]);

function preloadImage(url: string) {
    return new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => resolve();
        img.src = url;
    });
}

async function advanceHeroBackground() {
    if (!bgImages.length) return;

    const currentIndex = heroTopIsA.value ? heroAIndex.value : heroBIndex.value;
    const nextIndex = (currentIndex + 1) % bgImages.length;
    const nextUrl = bgImages[nextIndex];

    await preloadImage(nextUrl);

    if (heroTopIsA.value) {
        heroBIndex.value = nextIndex;
        requestAnimationFrame(() => {
            heroTopIsA.value = false;
        });
    } else {
        heroAIndex.value = nextIndex;
        requestAnimationFrame(() => {
            heroTopIsA.value = true;
        });
    }
}

function isPackageInCart(pkg): boolean {
    const cartItems = getCartItems.value;
    return cartItems.some((item) => item.id === pkg.id.toString());
}

const packageData = computed(() => {
    return packages.value.map((pkg) => ({
        ...pkg,
        _isInCart: isPackageInCart(pkg),
    }));
});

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
    if (!upcomingWithCart.value.length) {
        introBanner.value = false;
    } else {
        introBanner.value = true;
    }

    const images = await getBannerImages();
    if (images.length > 0) {
        banners.value = images;
    } else {
        // Fallback to default banners if API fails or returns empty
        banners.value = bannerImages;
    }
});

onMounted(() => {
    preloadImage(bgImages[0]);
    preloadImage(bgImages[1] ?? bgImages[0]);

    heroInterval = setInterval(() => {
        advanceHeroBackground();
    }, 5000);
    // Zoom effect interval
});
onMounted(() => {
    // Test the seasonal events toast with image
    console.log('Testing seasonal events toast with image');

    // showSeasonalEvents('Welcome to CamSur! Discover amazing seasonal offers and packages.', 'Seasonal Event', '/images/logo_blue.png');
});
onUnmounted(() => {
    clearInterval(bannerInterval);
    clearInterval(heroInterval);
    // Clean up countdown intervals
});

// const targetDate = new Date("2026-04-22T00:00:00");

// function updateCountdown() {
//     const now = new Date();
//     const diff = targetDate - now;

//     if (diff <= 0) {
//         document.getElementById("countdown").innerText = "00:00:00";
//         return;
//     }

//     const hours = Math.floor(diff / (1000 * 60 * 60));
//     const minutes = Math.floor((diff / (1000 * 60)) % 60);
//     const seconds = Math.floor((diff / 1000) % 60);

//     document.getElementById("countdown").innerText =
//         String(hours).padStart(2, '0') + ":" +
//         String(minutes).padStart(2, '0') + ":" +
//         String(seconds).padStart(2, '0');
// }

// setInterval(updateCountdown, 1000);
// updateCountdown();
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
    transition: opacity 1s ease-in-out;
}

.fade-enter-from {
    opacity: 0;
}

.fade-enter-to {
    opacity: 1;
}

.fade-leave-from {
    opacity: 1;
}

.fade-leave-to {
    opacity: 0;
}

.hero-bg {
    transition: opacity 1s ease-in-out;
    will-change: opacity;
}

/* -------- Forward (normal slide) -------- */
@keyframes zoom {
    0%,
    100% {
        transform: scale(1);
    }
    50% {
        transform: scale(1.1);
    }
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

:deep(.swiper-button-next) {
    right: 2rem;
    color: #ffffff;
}
:deep(.swiper-button-prev) {
    left: 2rem;
    color: #ffffff;
}
:deep(.swiper-pagination-bullet) {
    width: 8px !important;
    height: 8px !important;
    border-radius: 9999px !important;
    background-color: rgba(255, 255, 255, 1) !important;
    transition: all 0.3s ease !important;
}
:deep(.swiper-pagination-bullet-active) {
    width: 20px !important;
    background-color: #ffffff !important;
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
