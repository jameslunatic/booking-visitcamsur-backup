<template>
    <div class="flex min-h-screen flex-col bg-white">
        <Head :key="props.fallback.id" :title="props.fallback.title" />
        <AppHeader :user="user" :isLoading="isLoadingUser" />
        <CategoryIcons />

        <!-- <CategoryIcons /> -->
        <main class="flex-1">
            <div v-if="loading" class="flex h-96 items-center justify-center">Loading...</div>
            <div v-else-if="error" class="flex h-96 items-center justify-center text-red-500">{{ error }}</div>
            <div v-else class="mx-auto max-w-4xl px-4 py-4 md:p-4">
                <!-- Breadcrumb -->
                <Breadcrumbs :breadcrumbs="breadcrumbItems" class="mb-4" />
                <!-- Title -->
                <h1 class="mb-2 text-xl md:text-2xl font-bold text-gray-900">{{ pkg.title }}</h1>
                <!-- Info Row: Location, Heart, Comment, Share -->
                <div class="mb-4 flex flex-wrap items-center gap-3 md:gap-6 text-gray-500">
                    <div class="flex items-center gap-1">
                        <LocationIcon class="h-4 w-4 md:h-5 md:w-5 text-blue-500" />
                        <span class="text-xs md:text-sm text-gray-600">{{ pkg.location }}</span>
                    </div>
                    <div class="flex items-center gap-1">
                        <HeartIcon class="h-4 w-4 md:h-5 md:w-5" />
                        <span class="text-xs md:text-sm">6.5k</span>
                    </div>
                    <div class="flex items-center gap-1">
                        <CommentIcon class="h-4 w-4 md:h-5 md:w-5" />
                        <span class="text-xs md:text-sm">1.1k</span>
                    </div>
                    <div class="flex items-center gap-1">
                        <ShareIcon class="h-4 w-4 md:h-5 md:w-5" />
                        <span class="text-xs md:text-sm">974</span>
                    </div>
                </div>
                <!-- Image Gallery -->
                <div class="mb-6 flex flex-col md:flex-row gap-3 md:gap-4">
                    <div class="flex-1">
                        <img
                            :src="getImageUrl(pkg.images[0])"
                            :alt="pkg.images[0]?.alt_text || pkg.title"
                            class="h-48 md:h-72 lg:h-96 w-full rounded-lg md:rounded-xl object-cover"
                            @error="onImageError($event)"
                        />
                    </div>
                    <div class="flex flex-row md:flex-col gap-3 md:gap-4 w-full md:w-48">
                        <img
                            v-if="pkg.images[1]"
                            :src="getImageUrl(pkg.images[1])"
                            :alt="pkg.images[1]?.alt_text || pkg.title"
                            class="h-24 md:h-32 w-1/2 md:w-full rounded-lg md:rounded-xl object-cover"
                            @error="onImageError($event)"
                        />
                        <img
                            v-if="pkg.images[2]"
                            :src="getImageUrl(pkg.images[2])"
                            :alt="pkg.images[2]?.alt_text || pkg.title"
                            class="h-24 md:h-32 w-1/2 md:w-full rounded-lg md:rounded-xl object-cover"
                            @error="onImageError($event)"
                        />
                    </div>
                </div>
                <!-- Info Row: Rating, Duration, Max -->
                <div class="mb-4 flex flex-wrap items-center gap-3 md:gap-6 text-gray-700">
                    <div class="flex items-center gap-1">
                        <svg class="h-4 w-4 md:h-5 md:w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z" />
                        </svg>
                        <span class="text-sm md:text-base font-semibold">{{ pkg.average_rating || '4.9' }}</span>
                        <span class="text-xs md:text-sm text-gray-400">/ 5</span>
                    </div>
                    <div class="flex items-center gap-1">
                        <svg class="h-4 w-4 md:h-5 md:w-5 text-gray-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span class="text-sm md:text-base">1 Day</span>
                    </div>
                    <div class="flex items-center gap-1">
                        <svg class="h-4 w-4 md:h-5 md:w-5 text-gray-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m9-4a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                        <span class="text-sm md:text-base">Max {{ pkg.max_people || 8 }}</span>
                    </div>
                </div>
                <!-- Description Box -->
                <div class="mb-6 rounded-lg md:rounded-xl bg-blue-50 p-3 md:p-4 text-gray-700">
                    <div class="text-sm md:text-base">
                        <span v-if="!showFullDescription">
                            {{ shortDescription }}
                            <button v-if="isDescriptionLong" @click="showFullDescription = true" class="ml-2 text-blue-600 font-semibold text-sm md:text-base">See More</button>
                        </span>
                        <span v-else>
                            {{ pkg.description }}
                            <button @click="showFullDescription = false" class="ml-2 text-blue-600 font-semibold text-sm md:text-base">See Less</button>
                        </span>
                    </div>
                </div>
                <!-- Package Selection -->
                <div class="my-0 md:my-2">
                    <div class="rounded-lg md:rounded-xl bg-white p-4 md:p-6 shadow-lg border border-gray-100">
                        <div class="font-semibold text-gray-900 mb-4 text-base md:text-lg">Package Selection</div>
                        <!-- Date Picker -->
                        <div class="mb-4">
                            <label for="tour-date" class="block text-sm font-medium text-gray-700 mb-2">Please select a tour date</label>
                            <div class="relative py-2 border border-blue-300 rounded shadow-sm hover:bg-blue-50">
                                <div class="absolute inset-y-0 left-0 px-3 flex items-center pointer-events-none bg-blue-100 rounded-l-xs">
                                    <svg class="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div class="focus:outline-none focus:ring-2 focus:ring-blue-500">
                                    <input
                                        id="tour-date"
                                        type="date"
                                        v-model="selectedDate"
                                        :min="availableDates[0]"
                                        :max="availableDates[availableDates.length - 1]"
                                        :class="['custom-date custom-placeholder ml-15', !availableDates.length ? 'opacity-50 cursor-not-allowed' : '']"
                                        :placeholder="availableDates.length ? 'Day - Month - Year' : 'No available dates'"
                                        @change="validateDate"
                                    />
                                    <div v-if="selectedDate && blackoutDates.includes(selectedDate)" class="text-red-500 text-xs mt-1">
                                        This date is not available for booking.
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- Package Tiers -->
                        <div class="mb-4">
                            <div class="text-sm font-medium text-gray-700 mb-3">Please select a package type</div>
                            <div class="space-y-2">
                                <div class="text-xs text-gray-500 mb-2">
                                    Debug: {{ pricingTiers.length }} tiers available, selected: {{ selectedTier }}
                                </div>
                                <label v-for="tier in pricingTiers" :key="tier.pax" class="flex items-center gap-3 cursor-pointer p-3 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors">
                                    <input
                                        type="radio"
                                        :value="tier.pax"
                                        v-model="selectedTier"
                                        class="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500 focus:border-blue-500 hidden peer"
                                    />
                                    <div class="w-6 h-6 rounded-full border border-gray-400 flex items-center justify-center peer-checked:border-blue-500 peer-checked:bg-blue-500">
                                        <svg class="w-4 h-4 transition-opacity duration-200" fill="white" stroke="gray" stroke-width="6" viewBox="0 0 24 24">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z"/></svg>
                                        </svg>
                                    </div>
                                    <span class="font-medium text-sm md:text-base text-gray-900">
                                        {{ tier.pax === 1 ? 'Solo' : `Group of ${tier.pax}` }}
                                    </span>
                                    <span class="ml-auto text-gray-600 text-sm font-medium">
                                        ₱ {{ tier.price?.toLocaleString() }} <span class="text-xs text-gray-500">per person</span>
                                    </span>
                                </label>
                                <div v-if="pricingTiers.length === 0" class="text-gray-500 text-sm p-3 border border-gray-200 rounded-lg">
                                    No package options available
                                </div>
                            </div>
                        </div>
                    </div>
                    <!-- Quantity (hidden, default 1) -->
                    <input type="hidden" v-model="quantity" />
                    <!-- Total Price -->
                    <div class="flex items-center justify-between py-3 border-t border-gray-200">
                        <span class="font-semibold text-gray-900 text-base">Total Amount</span>
                        <span class="text-xl font-bold text-blue-700">₱ {{ totalPrice.toLocaleString() }}</span>
                    </div>
                    <!-- Action Buttons -->
                    <div class="flex flex-col sm:flex-row gap-3 mt-4">
                        <button class="flex-1 bg-white hover:bg-gray-50 text-gray-700 font-semibold py-3 rounded-lg text-sm border border-gray-300 transition-colors">
                            Add to cart
                        </button>
                        <button
                            @click="navigateToBooking"
                            class="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg text-sm transition-colors"
                        >
                            Book Now
                        </button>
                    </div>
                </div>
                <!-- Availability Status -->
                <div class="mx-auto max-w-4xl px-4 py-2 md:p-4">
                    <div class="mb-2">
                        <h2 class="text-lg md:text-xl font-bold text-black-700 tracking-tight mb-1">
                            Availability Status
                        </h2>
                        <p class="text-gray-500 text-sm md:text-base">
                            Check if your selected date is available for booking.
                        </p>
                    </div>
                    <div
                        class="flex items-center font-semibold gap-3 p-4 rounded-lg shadow bg-blue-50 border border-blue-100"
                        :class="availabilityStatusClass"
                    >
                        <div
                            class="w-7 h-7 rounded-full flex items-center justify-center shadow"
                            :class="availabilityDotClass"
                        >
                            <svg class="w-4 h-4" fill="none" stroke="white" stroke-width="6" viewBox="0 0 24 24">
                                <path v-if="availabilityStatus === 'Available'" d="M5 13l4 4L19 7" />
                                <path v-else d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </div>
                        <span
                            class="ml-2 px-2 py-1 rounded text-xs font-medium"
                            :class="{
                                'bg-green-100 text-green-700': availabilityStatus === 'Available',
                                'bg-red-100 text-red-700': availabilityStatus === 'Unavailable',
                                'bg-gray-100 text-gray-700': availabilityStatus !== 'Available' && availabilityStatus !== 'Unavailable'
                            }"
                        >
                            {{ availabilityStatusDisplay }}
                        </span>
                    </div>
                    <!-- Age Selection -->
                    <div class="mb-2 text-sm text-gray-700">
                        <h2 class="text-lg md:text-xl font-bold text-black-700 tracking-tight mb-1 md:my-2">
                            Age Selection
                        </h2>
                        Selected:
                        <span class="font-bold text-blue-700">
                            {{ selectedTier === 1 ? 'Solo' : selectedTier ? `Group of ${selectedTier}` : 'None' }}
                        </span>
                        <span v-if="selectedTier">| Max guests: {{ maxGuests }}</span>
                    </div>
                    <div class="flex flex-col gap-4 p-6 rounded-xl shadow-lg bg-white border border-blue-100">
                        <div class="flex items-center justify-between">
                            <div>
                                <span class="font-bold text-black text-base md:text-lg">Adult</span>
                                <span class="block text-xs text-gray-500">(Age 13+)</span>
                            </div>
                            <div class="flex items-center gap-2">
                                <button
                                    @click="decrement('adult')"
                                    class="px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-bold text-lg hover:bg-blue-200 transition"
                                    :disabled="guestCounts.adult === 0"
                                >-</button>
                                <span class="w-8 text-center font-bold text-black text-lg">{{ guestCounts.adult }}</span>
                                <button
                                    @click="increment('adult')"
                                    class="px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-bold text-lg hover:bg-blue-200 transition"
                                    :disabled="totalGuests >= maxGuests"
                                >+</button>
                            </div>
                        </div>
                        <div class="flex items-center justify-between">
                            <div>
                                <span class="font-bold text-black text-base md:text-lg">Children</span>
                                <span class="block text-xs text-gray-500">(Age 12 Below)</span>
                            </div>
                            <div class="flex items-center gap-2">
                                <button
                                    @click="decrement('child')"
                                    class="px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-bold text-lg hover:bg-blue-200 transition"
                                    :disabled="guestCounts.child === 0"
                                >-</button>
                                <span class="w-8 text-center font-bold text-black text-lg">{{ guestCounts.child }}</span>
                                <button
                                    @click="increment('child')"
                                    class="px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-bold text-lg hover:bg-blue-200 transition"
                                    :disabled="totalGuests >= maxGuests"
                                >+</button>
                            </div>
                        </div>
                        <div class="flex items-center justify-between">
                            <div>
                                <span class="font-bold text-black text-base md:text-lg">Senior</span>
                                <span class="block text-xs text-gray-500">(Age 60+)</span>
                            </div>
                            <div class="flex items-center gap-2">
                                <button
                                    @click="decrement('senior')"
                                    class="px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-bold text-lg hover:bg-blue-200 transition"
                                    :disabled="guestCounts.senior === 0"
                                >-</button>
                                <span class="w-8 text-center font-bold text-black text-lg">{{ guestCounts.senior }}</span>
                                <button
                                    @click="increment('senior')"
                                    class="px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-bold text-lg hover:bg-blue-200 transition"
                                    :disabled="totalGuests >= maxGuests"
                                >+</button>
                            </div>
                        </div>
                        <div v-if="guestError" class="text-red-600 text-xs mt-2 font-semibold">{{ guestError }}</div>
                    </div>
                </div>
                <!-- Inclusions -->
                <div class="my-6 md:my-8">
                    <div v-if="(pkg.included_items && pkg.included_items.length) || (pkg.inclusions && pkg.inclusions.length)">
                        <div class="mb-3 md:mb-4 font-semibold text-gray-900 text-base md:text-lg">Includes</div>
                        <ul class="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                            <li
                                v-for="inc in pkg.value?.included_items ?? []"
                                :key="inc.id"
                                class="flex items-center gap-3 bg-gray-50 rounded-lg px-3 py-2 shadow-sm"
                            >
                                <span class="inline-flex items-center justify-center h-6 w-6 md:h-7 md:w-7 rounded-full bg-blue-100 flex-shrink-0">
                                    <svg class="h-4 w-4 md:h-5 md:w-5 text-blue-600" fill="none" viewBox="0 0 24 24">
                                        <circle cx="12" cy="12" r="10" stroke="#2563eb" stroke-width="2" fill="white" />
                                        <path stroke="#2563eb" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4" />
                                    </svg>
                                </span>
                                <span class="font-semibold text-gray-800 text-sm md:text-base">{{ inc.title }}</span>
                            </li>
                        </ul>
                    </div>
                    <div v-else class="text-gray-400 text-sm md:text-base">No inclusions listed.</div>
                </div>
                <!-- Itinerary -->
                <div class="my-6 md:my-8">
                    <div v-if="pkg.itinerary_items">
                        <div class="mb-3 md:mb-4 font-semibold text-gray-900 text-base md:text-lg">Itinerary</div>
                        <ul>
                            <li
                                v-for="(item, idx) in parseItinerary(pkg.itinerary_items)"
                                :key="item.time + item.activity"
                                class="relative flex items-baseline gap-4 md:gap-6 pb-4 md:pb-5"
                            >
                                <div
                                    :class="[
                                        'relative',
                                        idx !== parseItinerary(pkg.itinerary_items).length - 1
                                            ? 'before:absolute before:left-[5.5px] top-[40px] right-[-12px] before:h-full before:w-[1px] before:bg-gray-400'
                                            : ''
                                    ]"
                                >
                                    <br />
                                </div>
                                <div :class="[
                                    'relative',
                                    item.activity.toLowerCase().includes('activity') || item.activity.toLowerCase().includes('end')
                                        ? 'custom-activity-icon'
                                        : '',
                                    item.activity.toLowerCase().includes('assembly') || item.activity.toLowerCase().includes('arrival') || item.activity.toLowerCase().includes('cwc')
                                        ? 'custom-assembly-icon'
                                        : '',
                                    item.activity.toLowerCase().includes('lunch') || item.activity.toLowerCase().includes('dinner')
                                        ? 'custom-eat-icon'
                                        : '',
                                    item.activity.toLowerCase().includes('departure') || item.activity.toLowerCase().includes('travel') || item.activity.toLowerCase().includes('return') || item.activity.toLowerCase().includes('pack')
                                        ? 'custom-departure-icon'
                                        : '',
                                    item.activity.toLowerCase().includes('wakeboarding')
                                        ? 'custom-wakeboard-icon'
                                        : '',
                                    item.activity.toLowerCase().includes('sightseeing') || item.activity.toLowerCase().includes('watching')
                                        ? 'custom-picture-icon'
                                        : '',
                                    item.activity.toLowerCase().includes('trekking') || item.activity.toLowerCase().includes('trek')
                                        ? 'custom-trekking-icon'
                                        : '',
                                    item.activity.toLowerCase().includes('snorkeling')
                                        ? 'custom-diving-icon'
                                        : '',
                                    item.activity.toLowerCase().includes('pot making')
                                        ? 'custom-potmaking-icon'
                                        : ''
                                ]">
                                </div>
                                <div class="flex-1">
                                    <p class="text-xs md:text-sm text-gray-600">{{ item.time }}</p>
                                    <p class="mt-1 md:mt-2 text-gray-600 text-xs md:text-sm">{{ item.activity }}</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                    <div v-else class="text-gray-400 text-sm md:text-base">No itinerary available.</div>
                </div>
                <!-- Accordion -->
                <div class="my-6 md:my-8">
                    <div class="rounded-lg md:rounded-xl bg-white p-3 md:p-4 shadow">
                        <div class="font-semibold text-gray-900 text-base md:text-lg mb-3 md:mb-4">Important Information</div>
                        <div>
                            <div v-for="(item, idx) in accordionItems" :key="item.title" class="mb-2 border-gray-300 border-b last:border-b-0">
                                <button @click="openAccordion = openAccordion === idx ? null : idx" class="w-full flex justify-between items-center py-2 md:py-3 text-left focus:outline-none">
                                    <span class="font-medium text-gray-800 text-sm md:text-base">{{ item.title }}</span>
                                    <svg :class="[openAccordion === idx ? 'rotate-180' : '', 'transition-transform h-4 w-4 md:h-5 md:w-5 text-gray-400']" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>
                                <div v-if="openAccordion === idx" class="pb-3 text-gray-600 text-xs md:text-sm">
                                    {{ item.content }}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <!-- Here's what's ahead -->
                <div class="my-6 md:my-8">
                    <div class="rounded-lg md:rounded-xl bg-white p-3 md:p-4 shadow">
                        <div class="font-semibold text-gray-900 text-base md:text-lg mb-3 md:mb-4">Here's what's ahead</div>
                        <div v-if="previewImages.length" class="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                            <div v-for="(img, idx) in previewImages" :key="idx" class="aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden border-gray-300">
                                <img :src="getImageUrl(img)" alt="Preview image" class="w-full h-full object-cover" @error="onImageError($event)" />
                            </div>
                        </div>
                        <div v-else class="text-gray-400 text-sm md:text-base">No preview images available.</div>
                    </div>
                </div>
                <!-- Reviews -->
                <div class="my-6 md:my-8">
                    <div class="rounded-lg md:rounded-xl bg-white p-3 md:p-4 shadow">
                        <div class="font-semibold text-gray-900 text-base md:text-lg mb-3 md:mb-4">Rating & Reviews</div>
                        <div class="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
                            <div class="flex items-center gap-2">
                                <span class="text-2xl md:text-3xl font-bold text-yellow-500">{{ pkg.value?.average_rating || '4.9' }}</span>
                                <svg v-for="i in 5" :key="i" class="h-5 w-5 md:h-6 md:w-6" :class="[(pkg.value?.average_rating || 4.9) >= i ? 'text-yellow-400' : 'text-gray-200']" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z" />
                                </svg>
                            </div>
                            <div class="text-gray-500 text-xs md:text-sm">({{ pkg.value?.total_reviews || reviews.length }} reviews)</div>
                        </div>
                        <!-- Rating distribution (placeholder) -->
                        <div class="mb-3 md:mb-4">
                            <div v-for="i in 5" :key="i" class="flex items-center gap-2 mb-1">
                                <span class="text-xs md:text-sm text-gray-600">{{ 6 - i }}</span>
                                <div class="flex-1 h-2 bg-gray-200 rounded">
                                    <div class="h-2 bg-yellow-400 rounded" :style="{ width: (Math.random() * 80 + 10) + '%' }"></div>
                                </div>
                            </div>
                        </div>
                        <!-- User reviews -->
                        <div v-if="reviews.length">
                            <div v-for="(review, idx) in reviews" :key="idx" class="flex gap-3 py-3 md:py-4 border-gray-300 border-b last:border-b-0">
                                <div class="flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm md:text-lg">
                                    <span v-if="review.avatar">
                                        <img :src="review.avatar" alt="avatar" class="w-full h-full object-cover rounded-full" @error="onImageError($event)" />
                                    </span>
                                    <span v-else>{{ getInitials(review.name) }}</span>
                                </div>
                                <div class="flex-1">
                                    <div class="flex items-center gap-2">
                                        <span class="font-semibold text-gray-900 text-sm md:text-base">{{ review.name }}</span>
                                        <span class="text-xs text-gray-400">{{ review.date }}</span>
                                    </div>
                                    <div class="flex items-center gap-1 mb-1">
                                        <svg v-for="i in 5" :key="i" class="h-3 w-3 md:h-4 md:w-4" :class="[review.rating >= i ? 'text-yellow-400' : 'text-gray-200']" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z" />
                                        </svg>
                                    </div>
                                    <div class="text-gray-700 text-xs md:text-sm">{{ review.comment }}</div>
                                </div>
                            </div>
                        </div>
                        <div v-else class="text-gray-400 text-sm md:text-base">No reviews yet.</div>
                    </div>
                </div>
                <!-- Recommendations -->
                <div v-if="recommendations.length" class="mt-8 md:mt-10">
                    <h2 class="mb-3 md:mb-4 text-base md:text-lg font-bold text-gray-900">Don't miss these</h2>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                        <div v-for="rec in recommendations" :key="rec.id" class="flex items-center gap-3 md:gap-4 rounded-lg md:rounded-xl bg-white p-3 shadow-sm">
                            <img :src="getRecommendationImage(rec)" :alt="rec.title" class="h-12 w-12 md:h-16 md:w-16 rounded-lg object-cover flex-shrink-0" @error="onImageError($event)" />
                            <div class="min-w-0 flex-1">
                                <div class="truncate font-semibold text-gray-900 text-sm md:text-base">{{ rec.title }}</div>
                                <div class="mt-1 flex items-center gap-2 text-xs md:text-sm text-gray-500">
                                    <svg class="h-3 w-3 md:h-4 md:w-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path
                                            d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z"
                                        />
                                    </svg>
                                    <span>{{ rec.average_rating || '4.9' }}</span>
                                    <span class="text-gray-400">|</span>
                                    <span>₱ {{ getRecLowestPrice(rec.pricing_tiers).toLocaleString() }}</span>
                                    <span class="text-xs text-gray-400">per person</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
        <AppFooter />
    </div>
</template>

<script setup lang="ts">


import { Head, useForm } from '@inertiajs/vue3';
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import Breadcrumbs from '@/components/Breadcrumbs.vue';
import CategoryIcons from '../components/CategoryIcons.vue';
import LocationIcon from '../components/icons/LocationIcon.vue';
import HeartIcon from '../components/icons/HeartIcon.vue';
import CommentIcon from '../components/icons/CommentIcon.vue';
import ShareIcon from '../components/icons/ShareIcon.vue';
import { computed, onMounted, ref, watch} from 'vue';
import { router } from '@inertiajs/vue3';
import axios from 'axios';
import { defineEmits } from 'vue';
const props = defineProps<{ id: string; fallback?: any }>();
const pkg = ref<any | null>(props.fallback || null);const loading = ref(true);
const error = ref('');
const galleryIndex = ref(0);
const showFullDescription = ref(false);
const searchQuery = ref('');
const recommendations = ref<any[]>([]);
const cacheKey = `packageDetails_${props.id}`;
const emit = defineEmits(['package-type-selected']);



// Use Vite env base URL for external API calls
const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;


const selectPackageType = (tier: { pax: number }) => {
  selectedTier.value = tier.pax
  emit('package-type-selected', tier)
}

const guestCounts = ref({
  adult: 0,
  child: 0,
  senior: 0,
});

const minGuests = 1;
const maxGuests = computed(() => selectedTier.value || 1);

const totalGuests = computed(() =>
  guestCounts.value.adult + guestCounts.value.child + guestCounts.value.senior
);

const guestError = computed(() => {
  if (totalGuests.value > maxGuests.value) return `No more than ${maxGuests.value} guests allowed for this package.`;
  if (totalGuests.value < maxGuests.value) return `Please select ${maxGuests.value} guests for this package.`;
  return '';
});

function increment(type: 'adult' | 'child' | 'senior') {
  if (totalGuests.value < maxGuests.value) {
    guestCounts.value[type]++;
  }
}
function decrement(type: 'adult' | 'child' | 'senior') {
  if (guestCounts.value[type] > 0) {
    guestCounts.value[type]--;
  }
}

const availabilityStatusDisplay = computed(() => {
  if (availabilityStatus.value === 'Available') return 'Good to go!';
  if (availabilityStatus.value === 'Unavailable') {
    if (selectedDate.value && blackoutDates.value.includes(selectedDate.value)) {
      return 'Please select another date.';
    }
    if (selectedDate.value && !availableDates.value.includes(selectedDate.value)) {
      return 'No dates open for booking';
    }
    return 'Please select another date.';
  }
  if (availabilityStatus.value === 'No available dates') return 'No dates open for booking.';
  return 'Please select a date.';
});

const availableDates = ref([

    '2025-08-30',
    '2025-08-31',
    '2025-09-01',
    '2025-09-02',
    '2025-09-03',
    '2025-09-04',
    '2025-09-05',
    '2025-09-06',
    '2025-09-07',
    '2025-09-08',
    '2025-09-09',
    '2025-09-10',
]);
const blackoutDates = ref([
  '2025-08-21',
]);
const selectedDate = ref<string>('');

const availabilityStatus = computed(() => {
  if (!availableDates.value.length) return 'No available dates';
  if (!selectedDate.value) return 'Select a date';
  if (blackoutDates.value.includes(selectedDate.value)) return 'Unavailable';
  if (!availableDates.value.includes(selectedDate.value)) return 'Unavailable';
  return 'Available';
});

const availabilityStatusClass = computed(() => {
  switch (availabilityStatus.value) {
    case 'Available': return 'text-green-500';
    case 'Unavailable': return 'text-red-500';
    case 'No available dates': return 'text-gray-400';
    default: return 'text-gray-500';
  }
});
const availabilityDotClass = computed(() => {
  switch (availabilityStatus.value) {
    case 'Available': return 'bg-green-500';
    case 'Unavailable': return 'bg-red-500';
    case 'No available dates': return 'bg-gray-400';
    default: return 'bg-gray-300';
  }
});

// Fetch available dates
async function fetchAvailableDates() {
  try {
    const res = await fetch(`${API_BASE}/tour-packages/${props.id}/availability/dates`);
    if (!res.ok) throw new Error('Failed to fetch available dates');
    const data = await res.json();
    availableDates.value = data.data || [];
  } catch (e) {
    availableDates.value = [];
  }
}

// Fetch blackout dates
async function fetchBlackoutDates() {
  try {
    const res = await fetch(`${API_BASE}/tour-packages/${props.id}/availability/blackout-dates`);
    if (!res.ok) throw new Error('Failed to fetch blackout dates');
    const data = await res.json();
    blackoutDates.value = data.data || [];
  } catch (e) {
    blackoutDates.value = [];
  }
}

// Call these on mount
// onMounted(() => {
//   fetchAvailableDates();
//   fetchBlackoutDates();
// });

function validateDate() {
  if (!selectedDate.value) return;
  if (blackoutDates.value.includes(selectedDate.value)) {
    alert('Selected date is a blackout date.');
    selectedDate.value = '';
    return;
  }
  if (!availableDates.value.includes(selectedDate.value)) {
    alert('Selected date is not available.');
    selectedDate.value = '';
    return;
  }
}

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
        const res = await axios.get(`${API_BASE}/user`);
        user.value = res.data;
        console.log(user.value)
    } catch (err) {
        console.error('Invalid token or expired', err);
        // logout();
    } finally {
        isLoadingUser.value = false;
    }
};




function handleSearch() {
    if (searchQuery.value.trim()) {
        alert('Searching for: ' + searchQuery.value);
    }
}



function parsePricing(pricing: string) {
    if (!pricing) return [];

    try {
        // Handle both regular JSON and escaped JSON strings
        let cleanPricing = pricing;

        // If it's already a string with escaped quotes, parse it directly
        if (typeof pricing === 'string' && pricing.includes('\\"')) {
            const arr = JSON.parse(pricing);
            if (Array.isArray(arr)) return arr;
        }

        // If it's a regular JSON string
        const arr = JSON.parse(pricing);
        if (Array.isArray(arr)) return arr;
    } catch (error) {
        console.error('Error parsing pricing tiers:', error, 'Raw data:', pricing);
    }
    return [];
}
function parseItinerary(itinerary: string) {
    try {
        const items = JSON.parse(itinerary);
        if (Array.isArray(items)) return items;
    } catch {}
    return [];
}

function getImageUrl(img: any) {
    if (!img) return '/images/logo_blue.png';
    if (img.full_url) return img.full_url;
    if (img.url) return img.url;
    return '/images/logo_blue.png';
}

function onImageError(event: Event) {
    const t = event.target as HTMLImageElement;
    if (t) t.src = '/images/logo_blue.png';
}

function getRecommendationImage(rec: any) {
    if (rec.images && rec.images.length && rec.images[0].url) return rec.images[0].url;
    return '/images/logo_blue.png';
}
function getRecLowestPrice(pricingTiers: string | null | undefined) {
    if (!pricingTiers) return 0;
    try {
        const tiers = JSON.parse(pricingTiers);
        if (Array.isArray(tiers) && tiers.length > 0) {
            return Math.min(...tiers.map((t: any) => t.price));
        }
    } catch {}
    return 0;
}

function prevImage() {
    if (!pkg.value?.images?.length) return;
    galleryIndex.value = (galleryIndex.value - 1 + pkg.value.images.length) % pkg.value.images.length;
}
function nextImage() {
    if (!pkg.value?.images?.length) return;
    galleryIndex.value = (galleryIndex.value + 1) % pkg.value.images.length;
}

const shortDescription = computed(() => {
    if (!pkg.value?.description) return '';
    return pkg.value.description.length > 180 ? pkg.value.description.slice(0, 180) + '...' : pkg.value.description;
});
const isDescriptionLong = computed(() => {
    return !!pkg.value?.description && pkg.value.description.length > 180;
});

const breadcrumbItems = computed(() => [
    { title: 'Tour Packages', href: '/' },
    { title: pkg.value?.activity || 'Adventure', href: '#' },
    { title: pkg.value?.title || 'Package Details', href: '#' }
]);

const tabs = [
    { key: 'inclusions', label: 'Inclusions' },
    { key: 'itinerary', label: 'Itinerary' },
    { key: 'reviews', label: 'Ratings & Reviews' },
];
const activeTab = ref('inclusions');

async function fetchRecommendations() {
    try {
        const res = await fetch(`${API_BASE}/tour-packages`, { headers: { Accept: 'application/json' } });
        if (!res.ok) return;
        const data = await res.json();
        let recs = Array.isArray(data.data) ? data.data : data;
        recs = recs.filter((p: any) => p.id !== pkg.value?.id).slice(0, 5);
        recommendations.value = recs;
    } catch {}
}

// Package Selection state

const quantity = ref<number>(1); // default 1 group
const storedPricingTiers = ref<any[]>([]);

const pricingTiers = computed(() => {
    // Use stored pricing tiers if available, otherwise parse from pkg.value
    if (storedPricingTiers.value.length > 0) {
        return storedPricingTiers.value;
    }

    if (!pkg.value) {
        console.log('pkg.value is null/undefined');
        return [];
    }

    console.log('pkg.value keys:', Object.keys(pkg.value), 'pricing_tiers field:', pkg.value.pricing_tiers);

    const tiers = parsePricing(pkg.value.pricing_tiers || '[]');
    console.log('Pricing tiers parsed:', tiers, 'Raw data:', pkg.value.pricing_tiers, 'pkg.value exists:', !!pkg.value);

    // Store the tiers for future use
    if (tiers.length > 0) {
        storedPricingTiers.value = tiers;
    }

    return tiers;
});



// Watch for changes in pricingTiers and set selectedTier
const selectedTier = ref<number | null>(null);



// Watch for changes in pricingTiers
watch(pricingTiers, (newTiers) => {
    if (newTiers.length > 0 && !selectedTier.value) {
        selectedTier.value = newTiers[0].pax;
        console.log('Selected tier set to:', selectedTier.value);
    }
}, { immediate: true });

watch(selectedTier, (newTier) => {
  if (totalGuests.value > (newTier || 0)) {
    guestCounts.value.adult = 0;
    guestCounts.value.child = 0;
    guestCounts.value.senior = 0;
  }
});


const totalPrice = computed(() => {
    const tier = pricingTiers.value.find((t: any) => t.pax === selectedTier.value);
    if (!tier) return 0;
    return tier.price * quantity.value;
});

// Accordion state and items
const openAccordion = ref<number|null>(null);
const accordionItems = [
    {
        title: 'Pick-up & meet-up information',
        content: 'Details about pick-up and meet-up locations will be provided after booking. Please check your email for confirmation and instructions.'
    },
    {
        title: 'Before you book',
        content: 'Please review all package details, inclusions, and exclusions before booking. Contact support for any questions.'
    },
    {
        title: 'Terms & Conditions',
        content: 'By booking, you agree to our terms and conditions. Cancellations and changes are subject to our policy.'
    },
    {
        title: 'How to use',
        content: 'Show your booking confirmation at the venue. Follow the instructions provided in your confirmation email.'
    },
];

// Preview images for 'Here's what's ahead'
const previewImages = computed(() => {
    if (pkg.value?.preview_images && pkg.value.preview_images.length) return pkg.value.preview_images;
    if (pkg.value?.images && pkg.value.images.length) return pkg.value.images;
    return [];
});

// Reviews for the section
const reviews = computed(() => {
    if (pkg.value?.reviews && pkg.value.reviews.length) return pkg.value.reviews;
    // Example fallback reviews
    return [
        {
            name: 'Juan D.',
            date: '6 June 2023',
            rating: 5,
            comment: 'Hidden gem! The tour was worth it: refreshing waters and peaceful vibes all around.'
        },
        {
            name: 'Jane S.',
            date: '4 June 2023',
            rating: 4,
            comment: 'Great experience, but the hike was a bit challenging for beginners.'
        }
    ];
});
// Helper to get initials for avatar fallback
function getInitials(name: string) {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
}

function navigateToBooking() {
  if (!selectedDate.value || !selectedTier.value) {
    alert('Please select a valid date and package type before booking.');
    return;
  }
  router.visit(route('packages.book', {
    id: pkg.value?.id,
    date: selectedDate.value,
    pax: selectedTier.value,
    booking_type: pkg.value?.booking_type || 'day_tour',
    bookable_type: 'TourPackage',
    adult: guestCounts.value.adult,
    child: guestCounts.value.child,
    senior: guestCounts.value.senior
  }));
}

onMounted(async () => {
    loading.value = true;
    error.value = '';
    // Try cache first
    const cache = localStorage.getItem(cacheKey);
    if (cache) {
        const parsed = JSON.parse(cache);
        if (parsed.timestamp && Date.now() - parsed.timestamp < 10 * 60 * 1000) {
            // 10 min
            pkg.value = parsed.data;
            loading.value = false;
            // Fetch fresh in background but don't overwrite current data
            fetchPackageDetails(false);
            return;
        }
    }
    await fetchPackageDetails(true);
});

async function fetchPackageDetails(updateCache = true) {
    try {
        const res = await fetch(`${API_BASE}/tour-packages/${props.id}`, {
            headers: { Accept: 'application/json' },
        });
        if (!res.ok) throw new Error('Failed to fetch package details');
        const data = await res.json();

        // Only update pkg.value if we're not in background refresh mode
        if (updateCache) {
            pkg.value = data.data || data;
        }
        // Fallback for missing fields
        if (props.fallback) {
        if (pkg.value && props.fallback) {
        if (!pkg.value.itinerary_items && props.fallback.itinerary_items) {
            pkg.value.itinerary_items = props.fallback.itinerary_items;
        }
        if ((!pkg.value.included_items || !pkg.value.included_items.length) && props.fallback.included_items) {
            pkg.value.included_items = props.fallback.included_items;
        }
        if ((!pkg.value.inclusions || !pkg.value.inclusions.length) && props.fallback.inclusions) {
            pkg.value.inclusions = props.fallback.inclusions;
        }
        if (!pkg.value.average_rating && props.fallback.average_rating) {
            pkg.value.average_rating = props.fallback.average_rating;
        }
        if (!pkg.value.total_reviews && props.fallback.total_reviews) {
            pkg.value.total_reviews = props.fallback.total_reviews;
        }
        }
        }
                // Pricing tiers will be handled by the watcher
        await fetchRecommendations();
        // Save to cache
        if (updateCache) {
            localStorage.setItem(
                cacheKey,
                JSON.stringify({
                    data: pkg.value,
                    timestamp: Date.now(),
                }),
            );
        }
    } catch (e: any) {
        // If fetch fails, use fallback if available
        if (props.fallback) {
            pkg.value = props.fallback;
        }
        error.value = e.message || 'Error loading package';
    } finally {
        loading.value = false;
    }
}



</script>

<style scoped></style>
