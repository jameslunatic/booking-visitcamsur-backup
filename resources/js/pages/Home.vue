<template>
    <div
        class="relative flex min-h-screen flex-col"
    >
        <!-- Hero -->
        <div class="relative max-w-full bg-[#65cec8] h-[40rem]">
            <AppHeader :user="user" :isLoading="isLoadingUser" class="" />

            <div class="absolute inset-0">
                <img
                    :src="bgImages[heroAIndex]"
                    alt="Camsur Landscape"
                    class="absolute hero-bg feature-card-img inset-0 h-full w-full object-cover"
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
                    class="absolute hero-bg feature-card-img inset-0 h-full w-full object-cover"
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
            <div class="flex flex-col items-center justify-center max-w-full">
                <div class="relative w-full">
                    <img 
                    src="/images/logo_white.png" 
                    alt="Camsur Logo"  
                    class="absolute left-1/2 -translate-x-1/2 h-72 w-auto"
                    />
                </div>
                
                <div class="z-10 flex flex-col mx-auto h-[700px] items-center justify-center px-4 text-center">
                    <div class="flex flex-col gap-6 justify-center">
                        <i class="text-xl text-yellow-400 font-extrabold md:text-xl lg:text-xl">Home of Survivor, Home of Adventure.</i>
                        <i class="mb-4 -mt-4 text-white md:text-md lg:text-md">Get ready, Get soaked, Get unstoppable.</i>
                        <div class="w-auto mx-10 items-center justify-center">
                            <p class="text-white text-xl mb-6">Let's get Started!</p>
                            <div class="w-auto flex border border-gray-200 bg-gray-100 rounded-full">
                                <input
                                    v-model="searchQuery"
                                    @keyup.enter="handleSearch"
                                    @keydown="handleSearchKeydown"
                                    type="text"
                                    placeholder="Where to go"
                                    class="w-full rounded-full border text-center py-2.5  text-sm text-black placeholder-gray-400 placeholder:text-center focus:outline-none"
                                />
                                <button @click="handleSearch" class="h-full w-auto items-center p-3 justify-center">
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
                                    class="absolute left-0 right-0 z-1000 w-auto max-h-60 overflow-visible overflow-y-auto
                                        rounded-2xl border border-gray-200 bg-white shadow-lg focus:z-50"
                                >
                                    <li
                                    v-for="item in searchResults.results"
                                    :key="item.id"
                                    class="cursor-pointer px-4 py-3 hover:bg-gray-100"
                                    >
                                    <Link :href="item.type == 'tour_package' ? route('packages.show', item.id) : 
                                                 item.type == 'accommodation_package' ? route('packages.show', item.id) :
                                                 item.type == 'articles' ? route('packages.show', item.id) : ''">
                                    {{ item.type }}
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
        <section class="relative mt-10 mb-6 z-0">
           <CategoryIcons />
        </section>

        <section class="max-w-11/12 mx-auto mb-10 px-4 w-full">
                <div class="flex flex-col lg:flex-row gap-6">
                    <div class="flex flex-col w-full lg:w-1/2">
                    <p class="font-semibold mb-6 text-xl text-gray-700">Winter Packages</p>
                        <Link :href="route('winter-packages')">
                            <Card class="relative w-full rounded-xl overflow-hidden">
                                <div class="relative w-full aspect-[16/6]">
                                    <img
                                    :src="banners[0]"
                                    alt="Winter Packages"
                                    class="w-full h-full object-contain transition-transform duration-[4500ms] ease-in-out"
                                    :class="isZoomed ? 'scale-105' : 'scale-100'"
                                    @error="(event) => event.target.src = '/images/logo_blue.png'"
                                    />
                                </div>
                            </Card>
                        </Link>
                    </div>
                    <div class="flex flex-col w-full lg:w-1/2">
                        <p class="font-semibold mb-6 text-xl text-gray-700">Tour Packages</p>
                        <Link :href="route('tour-package')">
                            <Card class="relative w-full rounded-xl overflow-hidden">
                                <div class="relative w-full aspect-[16/6]">
                                    <img
                                    src="/images/banners/ad2.png"
                                    alt="Tour Packages"
                                    class="w-full h-full object-contain transition-transform duration-[4500ms] ease-in-out"
                                    :class="isZoomed ? 'scale-105' : 'scale-100'"
                                    @error="(event) => event.target.src = '/images/logo_blue.png'"
                                    />
                                </div>
                            </Card>
                        </Link>
                    </div> 
                </div>
        </section>

        <!-- Tour Packages Carousel -->
        <section class="container mx-auto max-w-full bg-[#035095] flex-1 px-4 py-10 md:mt-10">
            <div class="mx-4 sm:mx-8 lg:mx-18">
                <p class="font-semibold text-xl text-white">Tour Packages</p>
                <p class="text-white">Curated experiences for the perfect CamSur adventure</p>
            </div>
            
            <div class="relative h-full w-full gap-50 items-center">
                <button
                    @click="scrollLeft"
                    class="absolute left-1 sm:left-2 top-55 z-50 -translate-y-1/2 hover:bg-white hidden h-8 w-8 items-center justify-center rounded-full border border-white lg:flex lg:h-10 lg:w-10"
                >
                    <svg class="h-3 w-2 md:h-4 md:w-2" viewBox="0 0 22 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.9497 3.5L4.94971 16.5L16.9497 28.5" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
                    </svg>
                </button>

                <!-- RIGHT ARROW -->
                <button
                    @click="scrollRight"
                    class="absolute right-1 sm:right-4 top-55 z-50 -translate-y-1/2 hidden h-8 w-8 items-center justify-center rounded-full border border-white lg:flex lg:h-10 lg:w-10"
                >
                    <svg class="scale-x-[-1] h-3 w-2 md:h-4 md:w-2" viewBox="0 0 22 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.9497 3.5L4.94971 16.5L16.9497 28.5" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
                    </svg>
                </button>
            </div>
                <div class="carousel mt-4 mx-4 sm:mx-8 lg:mx-18 flex gap-3.5 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth py-2">

                        <template v-if="loadingPackages">
                            <div v-for="n in 4" :key="n" class="h-48 animate-pulse rounded-xl bg-gray-100 md:h-56"></div>
                        </template>
                        <template v-else-if="packagesError">
                            <template v-if="demoPackages.length">
                                <div v-for="pkg in demoPackages" :key="pkg.id" class="relative flex flex-col rounded-xl bg-white p-3 md:p-4">
                                    <div class="relative flex flex-col rounded-xl bg-white p-3 md:p-4 snap-start shrink-0 w-64 md:w-72">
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
                                class="relative flex min-h-[16rem] md:min-h-[20rem] flex-col overflow-hidden scroll-smooth rounded-xl bg-white shadow-sm transition hover:shadow-lg snap-start shrink-0 w-64 md:w-64"
                            >
                                <div class="relative mb-3 flex h-36 items-center justify-center overflow-hidden rounded-t bg-gray-200 md:h-48">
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

                                    <div class="mb-2 flex items-center gap-1 text-xs text-gray-700">
                                        <img src="/images/location.svg" alt="Vector" class="h-3.5 w-3.5 md:h-4 md:w-4" />
                                        <span class="line-clamp-1">{{ pkg.location || pkg.address || pkg.destination_name || '' }}</span>
                                    </div>
                                    <div class="mb-2 line-clamp-3 text-xs text-gray-600">{{ pkg.description || pkg.summary || '' }}</div>
                                    <div class="mb-3 flex items-center gap-2 text-xs">
                                        <span class="text-gray-600">{{ pkg.total_bookings ?? 0 }} Booked</span>
                                    </div>
                                    <div class="mt-auto flex items-center justify-between">
                                        <div class="flex flex-col leading-tight">
                                            <span class="text-base font-extrabold md:text-lg">{{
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
                <Link :href="route('tour-package')" class="col-span-full mt-6 flex justify-center gap-3 md:gap-4">
                    <div class="px-6 py-3 flex gap-3 items-center border rounded-3xl border-white text-white">
                        See More
                        <svg width="8" class="scale-x-[-1]" height="16" viewBox="0 0 22 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M17.9497 3.5L4.94971 16.5L16.9497 28.5" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
                        </svg>
                    </div>
                </Link>
        </section>
        
        <section class="container mx-auto max-w-full py-10 flex-1 px-4 bg-[#E5EDF4]">
            <div class="mx-4 sm:mx-8 lg:mx-18">
                <p class="font-semibold text-xl text-[#035095]">Accommodation Packages</p>
                <p class="text-gray-500">Comfortable stays for your CamSur Adventure</p>
            </div>
            
            <div class="relative h-full w-full gap-50 items-center">
                <button
                    @click="accomodationScrollLeft"
                    class="absolute left-1 sm:left-2 top-55 z-50 -translate-y-1/2 hidden h-8 w-8 items-center justify-center rounded-full border border-[#035095] lg:flex lg:h-10 lg:w-10"
                >
                    <svg class="h-3 w-2 md:h-4 md:w-2" viewBox="0 0 22 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.9497 3.5L4.94971 16.5L16.9497 28.5" stroke="#035095" stroke-width="7" stroke-linecap="round"/>
                    </svg>

                </button>

                <!-- RIGHT ARROW -->
                <button
                    @click="accomodationScrollRight"
                    class="absolute right-1 sm:right-4 top-55 z-50 -translate-y-1/2 hidden h-8 w-8 items-center justify-center rounded-full border border-[#035095] lg:flex lg:h-10 lg:w-10"
                >
                    <svg class="scale-x-[-1] h-3 w-2 md:h-4 md:w-2" viewBox="0 0 22 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.9497 3.5L4.94971 16.5L16.9497 28.5" stroke="#035095" stroke-width="7" stroke-linecap="round"/>
                    </svg>
                </button>
            </div>

                <div class="carousel-accommodation mt-4 mx-4 sm:mx-8 lg:mx-18 flex gap-3.5 overflow-x-auto no-scrollbar  snap-x snap-mandatory scroll-smooth py-2">
                    <template v-if="loadingPackages">
                        <div v-for="n in 4" :key="n" class="h-48 animate-pulse rounded-xl bg-gray-100 md:h-56"></div>
                    </template>
                    <template v-else-if="packagesError">
                        <template v-if="demoPackages.length">
                            <div v-for="pkg in demoPackages" :key="pkg.id" class="relative flex flex-col rounded-xl bg-white p-3 md:p-4">
                                <div class="relative flex flex-col rounded-xl bg-white p-3 md:p-4 snap-start shrink-0 w-64 md:w-72">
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
                                <div class="mt-auto text-base font-bold md:text-lg">
                                    from ₱ {{ pkg.price }}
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
                            v-for="pkg in accomodation"
                            :key="pkg.id"
                            :href="route('accomodations.show', pkg.id)"
                            class="relative flex min-h-[16rem] md:min-h-[20rem] flex-col overflow-hidden scroll-smooth rounded-xl bg-white shadow-sm transition hover:shadow-lg snap-start shrink-0 w-64 md:w-64"
                        >
                            <div class="relative mb-3 flex h-36 items-center justify-center overflow-hidden rounded-t bg-gray-200 md:h-48">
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

                                <div class="mb-2 flex items-center gap-1 text-xs text-gray-700">
                                    <span class="line-clamp-1">{{ pkg.location || pkg.address || pkg.destination_name || '' }}</span>
                                </div>
                                <div class="mb-2 line-clamp-3 text-xs text-gray-600">{{ pkg.description || pkg.summary || '' }}</div>
                                <div class="mb-3 flex items-center gap-2 text-xs">
                                    <span class="text-gray-600">{{ pkg.total_bookings ?? 0 }} Booked</span>
                                </div>
                                <div class="mt-auto flex items-center justify-between">
                                    <div v-if="pkg.id === 9 || pkg.id === 10" class="flex flex-col leading-tight">
                                        <span class="text-base font-extrabold  md:text-lg">₱ {{
                                            (pkg.total_amount/pkg.number_of_nights).toFixed(2)
                                        }}</span>
                                        <span class="text-xs font-normal text-gray-500 md:text-sm">{{pkg.room_type}} Stay, good for {{ pkg.number_of_pax }} pax</span>
                                    </div>
                                    <div v-else class="flex flex-col leading-tight">
                                        <span class="text-base font-extrabold  md:text-lg">₱ {{
                                            (pkg.total_amount/pkg.number_of_nights/2).toFixed(2)
                                        }}</span>
                                        <span class="text-xs font-normal text-gray-500 md:text-sm">{{pkg.room_type}} Stay, good for {{ pkg.number_of_pax }} pax</span>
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
                <Link :href="route('accomodations')" class="col-span-full mt-6 flex justify-center gap-3 md:gap-4">
                    <div class="px-6 py-3 flex gap-3 items-center bg-gray-50 hover:bg-gray-200 rounded-3xl border border-[#035095] text-[#035095]">
                        See More
                        <svg width="8" class="scale-x-[-1]" height="16" viewBox="0 0 22 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M17.9497 3.5L4.94971 16.5L16.9497 28.5" stroke="#035095" stroke-width="7" stroke-linecap="round"/>
                        </svg>
                    </div>
                </Link>
        </section>
       <section class="container mx-auto mt-8 max-w-full flex-1 px-4 md:my-10">
            <div class="mx-4 sm:mx-8 lg:mx-18">
                <p class="font-semibold text-xl text-gray-700">Experience CamSur</p>
                <p>Explore, Enjoy, and Have Fun with CamSur</p>
            </div>
            
            <div class="relative h-full w-full gap-50 items-center">
                <button
                    @click="experienceScrollLeft"
                    class="absolute left-1 sm:left-2 top-55 z-50 -translate-y-1/2 bg-white/80 hover:bg-white hidden h-8 w-8 items-center justify-center rounded-full border border-[#035095] lg:flex lg:h-10 lg:w-10"
                >
                    <svg class="h-3 w-2 md:h-4 md:w-2" viewBox="0 0 22 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.9497 3.5L4.94971 16.5L16.9497 28.5" stroke="#035095" stroke-width="7" stroke-linecap="round"/>
                    </svg>
                </button>

                <!-- RIGHT ARROW -->
                <button
                    @click="experienceScrollRight"
                    class="absolute right-1 sm:right-4 top-55 z-50 -translate-y-1/2 bg-white/80 hover:bg-white hidden h-8 w-8 items-center justify-center rounded-full border border-[#035095] lg:flex lg:h-10 lg:w-10"
                >
                    <svg class="scale-x-[-1] h-3 w-2 md:h-4 md:w-2" viewBox="0 0 22 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.9497 3.5L4.94971 16.5L16.9497 28.5" stroke="#035095" stroke-width="7" stroke-linecap="round"/>
                    </svg>
                </button>
            </div>
                <div class="carousel-experience my-4 mx-4 sm:mx-8 lg:mx-18 flex gap-3.5 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth py-2">
                    <template v-if="loadingPackages">
                        <div v-for="n in 4" :key="n" class="h-48 animate-pulse rounded-xl bg-gray-100 md:h-56"></div>
                    </template>
                    <template v-else-if="packagesError">
                        <template v-if="demoPackages.length">
                            <div v-for="pkg in demoPackages" :key="pkg.id" class="relative flex flex-col rounded-xl bg-white p-3 md:p-4">
                                <div class="relative flex flex-col rounded-xl bg-white p-3 md:p-4 snap-start shrink-0 w-64 md:w-72">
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
                            v-for="pkg in experiences"
                            :key="pkg.id"
                            :href="route('experiences.show', { id: pkg.id, articleID: pkg.articles[0].id })"
                            class="relative flex min-h-[16rem] md:min-h-[20rem] flex-col overflow-hidden rounded-xl bg-black shadow-sm transition hover:shadow-lg snap-start shrink-0 w-64 md:w-64"
                        >
                            <div class="relative flex h-[24rem] items-center justify-center overflow-hidden rounded">
                                <img
                                    :src="getPackageImage(pkg.articles[0])"
            
                                    :alt="pkg.title || pkg.name"
                                    class="h-full w-full object-cover hover:transition-transform duration-[4500ms] ease-in-out hover:scale-110"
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
                                        {{ pkg.likes_count ?? 0 }}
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
        <section>
            <AppFooter />
        </section>
    </div>
</template>

<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import Card from '@/components/ui/card/Card.vue';
import CategoryIcons from '@/components/CategoryIcons.vue';
import { Head, Link, usePage } from '@inertiajs/vue3';
// import { get } from '@vueuse/core';
import axios from 'axios';
import { onMounted, onUnmounted, ref, watch } from 'vue';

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
    searchResults.value = []
    return
  }

  loading.value = true
  try {
    const response = await fetch(
      `${API_BASE}/search?q=${encodeURIComponent(searchQuery.value)}`
    )
    const data = await response.json();
    searchResults.value = data;
    console.log(searchResults);
    
  } catch (err) {
    console.error(err);
  } finally {
    loading.value = false;
  }
}

let timeout;

watch(searchQuery, () => {
  clearTimeout(timeout)
  timeout = setTimeout(fetchSearch, 400)
})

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
  const el = document.querySelector(".carousel");
  el?.scrollBy({ left: -300, behavior: "smooth" });
};

const scrollRight = () => {
  const el = document.querySelector(".carousel");
  el?.scrollBy({ left: 300, behavior: "smooth" });
};

const accomodationScrollLeft = () => {
  const el = document.querySelector(".carousel-accommodation");
  el?.scrollBy({ left: -300, behavior: "smooth" });
};

const accomodationScrollRight = () => {
  const el = document.querySelector(".carousel-accommodation");
  el?.scrollBy({ left: 300, behavior: "smooth" });
};

const experienceScrollLeft = () => {
  const el = document.querySelector(".carousel-experience");
  el?.scrollBy({ left: -300, behavior: "smooth" });
};

const experienceScrollRight = () => {
  const el = document.querySelector(".carousel-experience");
  el?.scrollBy({ left: 300, behavior: "smooth" });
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
    'https://d39671ltvq7nin.cloudfront.net/front_page/Copy%20of%20DJI_20250311142204_0500_D.jpg',
    'https://d39671ltvq7nin.cloudfront.net/front_page/Copy%20of%20DJI_20250331053343_0174_D.jpg',
    'https://d39671ltvq7nin.cloudfront.net/front_page/Copy%20of%20DJI_20250402104717_0431_D.jpg',
    'https://d39671ltvq7nin.cloudfront.net/front_page/Copy%20of%20DJI_20250401081612_0341_D.jpg',
    'https://d39671ltvq7nin.cloudfront.net/front_page/Copy%20of%20DJI_20250401082548_0358_D.jpg',
    'https://d39671ltvq7nin.cloudfront.net/front_page/Copy%20of%20DJI_20250403181516_0549_D-Enhanced-NR.jpg',
    'https://d39671ltvq7nin.cloudfront.net/front_page/Copy%20of%20DJI_20250311151932_0544_D.jpg',
    'https://d39671ltvq7nin.cloudfront.net/front_page/Copy%20of%20DJI_20250331080140_0240_D.jpg',
    'https://d39671ltvq7nin.cloudfront.net/front_page/DJI_0123.jpg',
]


const bannerIndex = ref(0);
const heroTopIsA = ref(true);
const heroAIndex = ref(0);
const heroBIndex = ref(1);
const isZoomed = ref(false);
let bannerInterval: any = null;
let heroInterval: any = null;
const bg = ref<string[]>([]);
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
    preloadImage(bgImages[0]);
    preloadImage(bgImages[1] ?? bgImages[0]);

    heroInterval = setInterval(() => {
        advanceHeroBackground();
    }, 5000);
    // Zoom effect interval
});
onUnmounted(() => {
    clearInterval(bannerInterval);
    clearInterval(heroInterval);
});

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
