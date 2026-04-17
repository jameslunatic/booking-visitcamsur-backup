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
                        <i class="mb-4 -mt-4 text-white md:text-md lg:text-md">Get ready. Get soaked. Get unstoppable.</i>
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
        <section class=" relative z-0 pt-2 bg-gradient-to-b from-white via-white to-[#d3dce4]">
           <CategoryIcons />
        </section>

        <section class="max-w-full mx-auto px-4 w-full bg-[#d3dce4]">
                <div class="flex flex-col mb-10 md:m-10 lg:flex-row gap-6">
                    <div class="flex flex-col w-full lg:w-1/2">
                    <p class="font-semibold mb-6 text-xl text-gray-700">Winter Packages</p>
                        <Link :href="route('winter-packages')">
                            <Card class="relative w-full rounded-xl overflow-hidden">
                                <div class="relative w-full">
                                    <img
                                    :src="banners[0]"
                                    alt="Winter Packages"
                                    class="w-full h-full object-cover transition-transform duration-[4500ms] ease-in-out"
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
                                <div class="relative w-full">
                                    <img
                                    src="/images/banners/ad2.png"
                                    alt="Tour Packages"
                                    class="w-full h-full object-cover transition-transform duration-[4500ms] ease-in-out"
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
        <section class="container mx-auto max-w-full bg-[#035095] flex-1 px-4 py-10">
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
                <p class="text-gray-500">Rest well. Explore more.</p>
            </div>
            
            <div class="relative h-full w-full gap-50 items-center">
                <button
                    @click="accommodationscrollLeft"
                    class="absolute left-1 sm:left-2 top-55 z-50 -translate-y-1/2 hidden h-8 w-8 items-center justify-center rounded-full border border-[#035095] lg:flex lg:h-10 lg:w-10"
                >
                    <svg class="h-3 w-2 md:h-4 md:w-2" viewBox="0 0 22 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.9497 3.5L4.94971 16.5L16.9497 28.5" stroke="#035095" stroke-width="7" stroke-linecap="round"/>
                    </svg>

                </button>

                <!-- RIGHT ARROW -->
                <button
                    @click="accommodationscrollRight"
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
                        
                        <div
                            v-for="pkg in accomodation"
                            :key="pkg.id"
                            class="relative flex min-h-[16rem] md:min-h-[20rem] flex-col overflow-hidden scroll-smooth rounded-xl bg-white shadow-sm transition hover:shadow-lg snap-start shrink-0 w-81 md:w-81"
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
                                <Link :href="route('accommodations.show', pkg.id)" class="hover:underline">
                                    <div class="mb-1 line-clamp-2 text-sm font-semibold text-gray-800 md:text-base">{{ pkg.title || pkg.name }}</div>
                                </Link>
                                <div class="mb-2 flex items-center gap-1 text-xs text-gray-700">
                                    <span class="line-clamp-1">{{ pkg.location || pkg.address || pkg.destination_name || '' }}</span>
                                </div>
                                <div class="flex flex-wrap gap-2 mb-3">
                                    <div class="flex gap-2 text-xs mb-1">
                                        <span>{{ pkg.description }}</span>
                                    </div>
                                    <div class="flex gap-2 text-xs text-gray-400 rounded-xl bg-gray-100 px-2 py-1 mb-1">
                                        <span class="pl-1">
                                            <svg width="12" height="14" viewBox="0 0 148 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <g clip-path="url(#clip0_663_331)">
                                            <path fill-rule="evenodd" clip-rule="evenodd" d="M118 150H30C22.0435 150 14.4129 146.839 8.78679 141.213C3.1607 135.587 0 127.956 0 120V44C0 36.0435 3.1607 28.4129 8.78679 22.7868C14.4129 17.1607 22.0435 14 30 14H36V5.5C36 4.04131 36.5795 2.64237 37.6109 1.61092C38.6424 0.579466 40.0413 0 41.5 0C42.9587 0 44.3576 0.579466 45.3891 1.61092C46.4205 2.64237 47 4.04131 47 5.5V14H103V5.5C103 4.04131 103.579 2.64237 104.611 1.61092C105.642 0.579466 107.041 0 108.5 0C109.959 0 111.358 0.579466 112.389 1.61092C113.421 2.64237 114 4.04131 114 5.5V14H118C125.956 14 133.587 17.1607 139.213 22.7868C144.839 28.4129 148 36.0435 148 44V120C148 127.956 144.839 135.587 139.213 141.213C133.587 146.839 125.956 150 118 150ZM137 47C137 44.1109 136.431 41.2501 135.325 38.581C134.22 35.9118 132.599 33.4865 130.556 31.4436C128.513 29.4008 126.088 27.7803 123.419 26.6747C120.75 25.569 117.889 25 115 25H114V35.5C114 36.9587 113.421 38.3576 112.389 39.3891C111.358 40.4205 109.959 41 108.5 41C107.041 41 105.642 40.4205 104.611 39.3891C103.579 38.3576 103 36.9587 103 35.5V25H47V35.5C47 36.9587 46.4205 38.3576 45.3891 39.3891C44.3576 40.4205 42.9587 41 41.5 41C40.0413 41 38.6424 40.4205 37.6109 39.3891C36.5795 38.3576 36 36.9587 36 35.5V25H33C27.1652 25 21.5695 27.3178 17.4436 31.4436C13.3178 35.5695 11 41.1652 11 47V50H137V47ZM137 61H11V117C11 122.835 13.3178 128.431 17.4436 132.556C21.5695 136.682 27.1652 139 33 139H115C117.889 139 120.75 138.431 123.419 137.325C126.088 136.22 128.513 134.599 130.556 132.556C132.599 130.513 134.22 128.088 135.325 125.419C136.431 122.75 137 119.889 137 117V61ZM113.5 119H99.5C98.0413 119 96.6423 118.421 95.6109 117.389C94.5795 116.358 94 114.959 94 113.5C94 112.041 94.5795 110.642 95.6109 109.611C96.6423 108.579 98.0413 108 99.5 108H113.5C114.959 108 116.358 108.579 117.389 109.611C118.421 110.642 119 112.041 119 113.5C119 114.959 118.421 116.358 117.389 117.389C116.358 118.421 114.959 119 113.5 119ZM113.5 89H99.5C98.0413 89 96.6423 88.4205 95.6109 87.3891C94.5795 86.3576 94 84.9587 94 83.5C94 82.0413 94.5795 80.6424 95.6109 79.6109C96.6423 78.5795 98.0413 78 99.5 78H113.5C114.959 78 116.358 78.5795 117.389 79.6109C118.421 80.6424 119 82.0413 119 83.5C119 84.9587 118.421 86.3576 117.389 87.3891C116.358 88.4205 114.959 89 113.5 89ZM80.5 119H66.5C65.0413 119 63.6424 118.421 62.6109 117.389C61.5795 116.358 61 114.959 61 113.5C61 112.041 61.5795 110.642 62.6109 109.611C63.6424 108.579 65.0413 108 66.5 108H80.5C81.9587 108 83.3577 108.579 84.3891 109.611C85.4205 110.642 86 112.041 86 113.5C86 114.959 85.4205 116.358 84.3891 117.389C83.3577 118.421 81.9587 119 80.5 119ZM80.5 89H66.5C65.0413 89 63.6424 88.4205 62.6109 87.3891C61.5795 86.3576 61 84.9587 61 83.5C61 82.0413 61.5795 80.6424 62.6109 79.6109C63.6424 78.5795 65.0413 78 66.5 78H80.5C81.9587 78 83.3577 78.5795 84.3891 79.6109C85.4205 80.6424 86 82.0413 86 83.5C86 84.9587 85.4205 86.3576 84.3891 87.3891C83.3577 88.4205 81.9587 89 80.5 89ZM47.5 119H33.5C32.0413 119 30.6424 118.421 29.6109 117.389C28.5795 116.358 28 114.959 28 113.5C28 112.041 28.5795 110.642 29.6109 109.611C30.6424 108.579 32.0413 108 33.5 108H47.5C48.9587 108 50.3576 108.579 51.3891 109.611C52.4205 110.642 53 112.041 53 113.5C53 114.959 52.4205 116.358 51.3891 117.389C50.3576 118.421 48.9587 119 47.5 119ZM47.5 89H33.5C32.0413 89 30.6424 88.4205 29.6109 87.3891C28.5795 86.3576 28 84.9587 28 83.5C28 82.0413 28.5795 80.6424 29.6109 79.6109C30.6424 78.5795 32.0413 78 33.5 78H47.5C48.9587 78 50.3576 78.5795 51.3891 79.6109C52.4205 80.6424 53 82.0413 53 83.5C53 84.9587 52.4205 86.3576 51.3891 87.3891C50.3576 88.4205 48.9587 89 47.5 89Z" fill="grey"/>
                                            </g>
                                            <defs>
                                            <clipPath id="clip0_663_331">
                                            <rect width="148" height="150" fill="white"/>
                                            </clipPath>
                                            </defs>
                                            </svg>
                                        </span>
                                        <span>{{ pkg.duration_text }}</span>
                                    </div>
                                    <div class="flex gap-2 text-xs text-gray-400 rounded-xl bg-gray-100 px-2 py-1 mb-1">
                                        <span class="pl-1">
                                            <svg width="12" height="14" viewBox="0 0 35 33" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <g clip-path="url(#clip0_663_38)">
                                            <path d="M1.5 31.2V26.8C1.5 26.8 1.62 21.3 7 21.3H19.1C19.1 21.3 24.6 21.98 24.6 26.8V31.2" stroke="gray" stroke-width="3" stroke-linecap="round"/>
                                            <path d="M29 21.3C29 21.3 33.4 22.37 33.4 26.8V31.2" stroke="gray" stroke-width="3" stroke-linecap="round"/>
                                            <path d="M23.5 1.5C23.5 1.5 29 2.8501 29 8.1001C29 13.3501 23.5 14.7 23.5 14.7" stroke="gray" stroke-width="3" stroke-linecap="round"/>
                                            <path d="M12.5 14.689C16.1418 14.689 19.094 11.7367 19.094 8.09498C19.094 4.45321 16.1418 1.50098 12.5 1.50098C8.85824 1.50098 5.90601 4.45321 5.90601 8.09498C5.90601 11.7367 8.85824 14.689 12.5 14.689Z" stroke="gray" stroke-width="3" stroke-linecap="round"/>
                                            </g>
                                            <defs>
                                            <clipPath id="clip0_663_38">
                                            <rect width="34.906" height="32.69" fill="black"/>
                                            </clipPath>
                                            </defs>
                                            </svg>
                                        </span>
                                        <span>Good for {{ pkg.number_of_pax }} Pax</span>
                                    </div>
                                    <div v-if="pkg.recommended_start_date !== null && pkg.recommended_end_date !== null" class="flex gap-2 text-xs text-gray-400 rounded-xl bg-gray-100 px-2 py-1 mb-1">
                                        <span class="pl-1">
                                            <svg width="12" height="14" viewBox="0 0 46 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill-rule="evenodd" clip-rule="evenodd" d="M20.2424 1.72417C20.488 1.20172 20.8773 0.759966 21.3647 0.450538C21.852 0.141111 22.4175 -0.0231934 22.9948 -0.0231934C23.5722 -0.0231934 24.1376 0.141111 24.625 0.450538C25.1124 0.759966 25.5016 1.20172 25.7472 1.72417L31.0209 12.9488L43.3275 14.4953C43.9005 14.5672 44.4411 14.8008 44.8862 15.1687C45.3312 15.5366 45.6623 16.0235 45.8408 16.5726C46.0192 17.1217 46.0377 17.7103 45.8939 18.2695C45.7502 18.8287 45.4503 19.3354 45.0292 19.7305L35.9828 28.2151L38.3139 40.3962C38.4225 40.9633 38.3674 41.5496 38.155 42.0865C37.9426 42.6235 37.5817 43.0889 37.1145 43.4282C36.6473 43.7676 36.0931 43.967 35.5168 44.0031C34.9405 44.0392 34.3658 43.9104 33.86 43.6319L22.9948 37.6501L12.1297 43.6319C11.6238 43.9104 11.0492 44.0392 10.4729 44.0031C9.89652 43.967 9.34234 43.7676 8.87516 43.4282C8.40798 43.0889 8.04704 42.6235 7.83463 42.0865C7.62222 41.5496 7.56716 40.9633 7.67573 40.3962L10.0068 28.2151L0.960467 19.7305C0.539352 19.3354 0.239435 18.8287 0.0957214 18.2695C-0.0479921 17.7103 -0.0295724 17.1217 0.148904 16.5726C0.32738 16.0235 0.65845 15.5366 1.10349 15.1687C1.54854 14.8008 2.0892 14.5672 2.66212 14.4953L14.9688 12.9488L20.2424 1.72417Z" stroke-width="4" stroke="gray"/>
                                            <defs>
                                            <!-- <linearGradient id="paint0_linear_663_84" x1="44.9957" y1="43.9999" x2="0.997269" y2="-0.00344669" gradientUnits="userSpaceOnUse"> -->
                                            <!-- <stop stop-color="#FB9928"/>
                                            <stop offset="0.628" stop-color="#FFD800"/>
                                            <stop offset="1" stop-color="#FFD800"/> -->
                                            <!-- </linearGradient> -->
                                            </defs>
                                            </svg>
                                        </span>

                                        <span>{{ 
                                            new Date(pkg.recommended_start_date).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'short',
                                            day: '2-digit'
                                            })  
                                        }} - 
                                        {{ 
                                            new Date(pkg.recommended_end_date).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'short',
                                            day: '2-digit'
                                            }) 
                                        }}</span>
                                    </div>
                                </div>
                                <!-- <div class="mb-2 line-clamp-3 text-xs text-gray-600">{{ pkg.description || pkg.summary || '' }}</div>
                                <div class="mb-3 flex items-center gap-2 text-xs">
                                    <span class="text-gray-600">{{ pkg.total_bookings ?? 0 }} Booked</span>
                                </div> -->
                                <div class="mt-auto flex items-center">
                                    <div class="flex flex-wrap items-center">
                                        <div v-if="pkg.seasonal_tags?.some(tag => tag.name === 'Winter Package')" class="flex flex-col leading-tight justify-start">
                                            <div>
                                                <span class="text-base text-skyblue font-extrabold  md:text-lg">$ {{
                                                ((pkg.amount_per_pax_usd).toLocaleString())
                                                }}</span>
                                            </div>
                                            <div class="text-xs font-normal text-gray-400">
                                                /per night
                                            </div>
                                            
                                            <!-- <span class="text-xs font-normal text-gray-500 md:text-sm">{{pkg.room_type}} Stay, good for {{ pkg.number_of_pax }} pax</span> -->
                                        </div>
                                        <div v-else class="flex flex-col leading-tight">
                                            <div>
                                                <span class="text-base text-skyblue font-extrabold  md:text-lg">₱ {{
                                                (pkg.amount_per_pax)
                                                }}</span>
                                                
                                            </div>
                                            <div class="text-xs font-normal text-gray-400">
                                                per night
                                            </div>
                                            <!-- <span class="text-xs font-normal text-gray-500 md:text-sm">{{pkg.room_type}} Stay, good for {{ pkg.number_of_pax }} pax</span> -->
                                        </div>
                                    </div>
                                    <div class="flex flex-wrap items-center justify-end ml-auto">
                                        <button 
                                            @click.stop.prevent="addToTripCart(pkg)"
                                            :disabled="isInCart"
                                            class="border-gray-300 hover:bg-slate-50 border-2 rounded-xl p-2 text-xs text-gray-500 transition disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400">
                                            <svg width="20" height="20" viewBox="0 0 145 131" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill-rule="evenodd" clip-rule="evenodd" d="M144.33 30.792L131.842 83.975C131.677 84.6785 131.375 85.3425 130.954 85.9293C130.532 86.5161 129.999 87.0141 129.385 87.3948C128.771 87.7756 128.088 88.0316 127.375 88.1483C126.662 88.265 125.933 88.2401 125.23 88.075C125.115 88.048 125.014 87.996 124.903 87.962C124.768 87.972 124.638 88.003 124.503 88.003H42.503C41.8822 87.9965 41.2671 87.8842 40.684 87.671C39.4187 87.6899 38.1856 87.2719 37.1927 86.4875C36.1997 85.7031 35.5076 84.6003 35.233 83.365L19.131 11H5.5C4.04131 11 2.64237 10.4205 1.61092 9.38908C0.579466 8.35763 0 6.95869 0 5.5C0 4.04131 0.579466 2.64237 1.61092 1.61092C2.64237 0.579466 4.04131 0 5.5 0H22.5C23.9267 0.123663 25.2914 0.639655 26.443 1.49088C27.5946 2.3421 28.4882 3.49535 29.025 4.823L33.292 24H138.5C138.661 24 138.812 24.034 138.969 24.047C139.8 24.0377 140.623 24.2186 141.373 24.5757C142.124 24.9328 142.783 25.4567 143.3 26.1075C143.817 26.7582 144.179 27.5186 144.358 28.3305C144.536 29.1424 144.527 29.9843 144.33 30.792ZM35.739 35L45.084 77H122.184L132.047 35H35.747H35.739ZM49 95C52.5601 95 56.0402 96.0557 59.0003 98.0335C61.9603 100.011 64.2675 102.823 65.6298 106.112C66.9922 109.401 67.3487 113.02 66.6541 116.512C65.9596 120.003 64.2453 123.211 61.7279 125.728C59.2106 128.245 56.0033 129.96 52.5116 130.654C49.02 131.349 45.4008 130.992 42.1117 129.63C38.8226 128.267 36.0114 125.96 34.0336 123C32.0557 120.04 31 116.56 31 113C31 108.226 32.8964 103.648 36.2721 100.272C39.6477 96.8964 44.2261 95 49 95ZM49 120.02C50.3884 120.02 51.7457 119.608 52.9001 118.837C54.0545 118.066 54.9543 116.969 55.4856 115.686C56.017 114.404 56.156 112.992 55.8851 111.63C55.6143 110.269 54.9456 109.018 53.9639 108.036C52.9821 107.054 51.7313 106.386 50.3695 106.115C49.0078 105.844 47.5963 105.983 46.3136 106.514C45.0308 107.046 43.9345 107.945 43.1631 109.1C42.3917 110.254 41.98 111.612 41.98 113C41.98 114.862 42.7196 116.647 44.0361 117.964C45.3526 119.28 47.1382 120.02 49 120.02ZM114 95C117.56 95 121.04 96.0557 124 98.0335C126.96 100.011 129.267 102.823 130.63 106.112C131.992 109.401 132.349 113.02 131.654 116.512C130.96 120.003 129.245 123.211 126.728 125.728C124.211 128.245 121.003 129.96 117.512 130.654C114.02 131.349 110.401 130.992 107.112 129.63C103.823 128.267 101.011 125.96 99.0336 123C97.0557 120.04 96 116.56 96 113C96 108.226 97.8964 103.648 101.272 100.272C104.648 96.8964 109.226 95 114 95ZM114 120.02C115.388 120.02 116.746 119.608 117.9 118.837C119.055 118.066 119.954 116.969 120.486 115.686C121.017 114.404 121.156 112.992 120.885 111.63C120.614 110.269 119.946 109.018 118.964 108.036C117.982 107.054 116.731 106.386 115.37 106.115C114.008 105.844 112.596 105.983 111.314 106.514C110.031 107.046 108.934 107.945 108.163 109.1C107.392 110.254 106.98 111.612 106.98 113C106.98 114.862 107.72 116.647 109.036 117.964C110.353 119.28 112.138 120.02 114 120.02Z" fill="gray" stroke-width="3"/>
                                            </svg>
                                        </button>
                                        <div class="">
                                            
                                        </div>
                                        <button @click.stop.prevent="router.visit(`${route('packages.book', pkg.id)}?type=accommodation`)" class="items-center px-6 py-2 bg-skyblue hover:bg-[var(--color-skyblue-dark)]/90 font-semibold rounded-xl text-md text-white ml-2">
                                            <span>Book Now</span> 
                                        </button>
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
                        </div>
                    </template>
                </div>
                <Link :href="route('accommodations')" class="col-span-full mt-6 flex justify-center gap-3 md:gap-4">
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
                <p class="font-semibold text-xl text-gray-700">Discover CamSur</p>
                <p>Explore the Philippines’ best kept secret.</p>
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
import { Head, Link, usePage, router } from '@inertiajs/vue3';
// import { get } from '@vueuse/core';
import axios from 'axios';
import { onMounted, onUnmounted, ref, watch, computed } from 'vue';
import { useCart } from '@/composables/useCart';
import { useToast } from '@/composables/useToast';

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

const pkg = ref<any | null>();
const { addToCart, getCartItems } = useCart();
const isInCart = computed(() => {
    if (!pkg.value) return false;
    return !!getCartItems.value.find((item) => item.id === String(pkg.value.id) && item.type === 'accommodation');
});
const { showSuccess } = useToast();

function addToTripCart(item: any) {
    // Resolve image
    const image = (item?.images?.[0]?.url || item?.images?.[0]) ?? '/images/logo_blue.png';

    // Resolve price per person and pax similar to tour packages page
    const pricePerPerson = Number(item?.amount_per_pax ?? item?.price_per_person ?? item?.total_amount ?? 0);
    const pax = Number(item?.number_of_pax ?? 1) || 1;

    // Booking must be made at least 1 day in advance → use day after tomorrow
    const dayAfterTomorrow = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

    const cartItem = {
        id: String(item.id),
        title: item.title || item.description || 'Accommodation Package',
        image,
        price: pricePerPerson,
        pax,
        // date: new Date().toISOString().slice(0, 10), // today
        date: dayAfterTomorrow,
        adult: pax,
        child: 0,
        senior: 0,
        type: 'accommodation' as const,
    };

    addToCart(cartItem);
    showSuccess(`"${cartItem.title}" added to your trip cart!`, 'Added to Cart');
}

function bookNow(accommodation: any) {
    if (!accommodation) return;
    // Navigate to booking page similar to tour packages
    router.visit(`/accommodations/${accommodation.id}/book`);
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

const accommodationscrollLeft = () => {
  const el = document.querySelector(".carousel-accommodation");
  el?.scrollBy({ left: -300, behavior: "smooth" });
};

const accommodationscrollRight = () => {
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
