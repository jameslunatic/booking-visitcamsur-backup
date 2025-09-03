<template>
    <div class="flex min-h-screen flex-col bg-white">
        <Head :key="props.fallback.id" :title="props.fallback.title" />
        <AppHeader :user="user" :isLoading="isLoadingUser" />
        <!-- <CategoryIcons /> -->

        <!-- <CategoryIcons /> -->
        <main class="flex-1">
            <div v-if="loading" class="flex h-96 items-center justify-center">Loading...</div>
            <div v-else-if="error" class="flex h-96 items-center justify-center text-red-500">{{ error }}</div>
            <div v-else class="mx-auto max-w-4xl px-4 py-4 md:p-4">
                <!-- Breadcrumb -->
                <Breadcrumbs :breadcrumbs="breadcrumbItems" class="mb-4" />
                <!-- Title -->
                <h1 class="mb-2 text-xl font-bold text-gray-900 md:text-2xl">{{ pkg.title }}</h1>
                <!-- Info Row: Location, Heart, Comment, Share -->
                <div class="mb-4 flex flex-wrap items-center gap-3 text-gray-500 md:gap-6">
                    <div class="flex items-center gap-1">
                        <LocationIcon class="h-4 w-4 text-blue-500 md:h-5 md:w-5" />
                        <span class="text-xs text-gray-600 md:text-sm">{{ pkg.location }}</span>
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
                <div class="mb-6 flex flex-col gap-3 md:flex-row md:gap-4">
                    <div class="flex-1">
                        <img
                            :src="getImageUrl(pkg.images[0])"
                            :alt="pkg.images[0]?.alt_text || pkg.title"
                            class="h-48 w-full rounded-lg object-cover md:h-72 md:rounded-xl lg:h-96"
                            @error="onImageError($event)"
                        />
                    </div>
                    <div class="flex w-full flex-row gap-3 md:w-48 md:flex-col md:gap-4">
                        <img
                            v-if="pkg.images[1]"
                            :src="getImageUrl(pkg.images[1])"
                            :alt="pkg.images[1]?.alt_text || pkg.title"
                            class="h-24 w-1/2 rounded-lg object-cover md:h-32 md:w-full md:rounded-xl"
                            @error="onImageError($event)"
                        />
                        <img
                            v-if="pkg.images[2]"
                            :src="getImageUrl(pkg.images[2])"
                            :alt="pkg.images[2]?.alt_text || pkg.title"
                            class="h-24 w-1/2 rounded-lg object-cover md:h-32 md:w-full md:rounded-xl"
                            @error="onImageError($event)"
                        />
                    </div>
                </div>
                <!-- Info Row: Rating, Duration, Max -->
                <div class="mb-4 flex flex-wrap items-center gap-3 text-gray-700 md:gap-6">
                    <!-- Rating hidden as requested -->
                    <!-- <div class="flex items-center gap-1">
                        <svg class="h-4 w-4 md:h-5 md:w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z" />
                        </svg>
                        <span class="text-sm md:text-base font-semibold">{{ pkg.average_rating || '4.9' }}</span>
                        <span class="text-xs md:text-sm text-gray-400">/ 5</span>
                    </div> -->
                    <div class="flex items-center gap-1">
                        <svg class="h-4 w-4 text-gray-400 md:h-5 md:w-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                        </svg>
                        <span class="text-sm md:text-base">1 Day</span>
                    </div>
                    <div class="flex items-center gap-1">
                        <svg class="h-4 w-4 text-gray-400 md:h-5 md:w-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m9-4a4 4 0 11-8 0 4 4 0 018 0z"
                            />
                        </svg>
                        <span class="text-sm md:text-base">Max {{ pkg.max_people || 8 }}</span>
                    </div>
                </div>
                <!-- Description Box -->
                <div class="mb-6 rounded-lg bg-blue-50 p-3 text-gray-700 md:rounded-xl md:p-4">
                    <div class="text-sm md:text-base">
                        <span v-if="!showFullDescription">
                            {{ shortDescription }}
                            <button
                                v-if="isDescriptionLong"
                                @click="showFullDescription = true"
                                class="ml-2 text-sm font-semibold text-blue-600 md:text-base"
                            >
                                See More
                            </button>
                        </span>
                        <span v-else>
                            {{ pkg.description }}
                            <button @click="showFullDescription = false" class="ml-2 text-sm font-semibold text-blue-600 md:text-base">
                                See Less
                            </button>
                        </span>
                    </div>
                </div>
                <!-- Package Selection -->
                <div class="my-0 md:my-2">
                    <div class="rounded-lg border border-gray-100 bg-white p-4 shadow-lg md:rounded-xl md:p-6">
                        <div class="mb-4 text-base font-semibold text-gray-900 md:text-lg">Package Selection</div>
                        <!-- Date Picker -->
                        <div class="mb-4">
                            <label for="tour-date" class="mb-2 block text-sm font-medium text-gray-700">Please select a tour date</label>
                            <div class="relative rounded border border-blue-300 py-2 shadow-sm hover:bg-blue-50">
                                <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center rounded-l-xs bg-blue-100 px-3">
                                    <svg class="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                            stroke-width="2"
                                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                        />
                                    </svg>
                                </div>
                                <div class="focus:ring-2 focus:ring-blue-500 focus:outline-none">
                                    <input
                                        id="tour-date"
                                        type="date"
                                        v-model="selectedDate"
                                        :min="availableDates[0]"
                                        :max="availableDates[availableDates.length - 1]"
                                        :class="[
                                            'custom-date custom-placeholder ml-15',
                                            !availableDates.length ? 'cursor-not-allowed opacity-50' : '',
                                        ]"
                                        :placeholder="availableDates.length ? 'Day - Month - Year' : 'No available dates'"
                                        @change="validateDate"
                                    />
                                    <div v-if="selectedDate && blackoutDates.includes(selectedDate)" class="mt-1 text-xs text-red-500">
                                        This date is not available for booking.
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- Package Tiers -->
                        <div class="mb-4">
                            <div class="mb-3 text-sm font-medium text-gray-700">Please select a package type</div>
                            <div class="space-y-2">
                                <label
                                    v-for="tier in pricingTiers"
                                    :key="tier.pax"
                                    class="flex cursor-pointer items-center gap-3 rounded-lg border border-gray-200 p-3 transition-colors hover:border-blue-300 hover:bg-blue-50"
                                >
                                    <input
                                        type="radio"
                                        :value="Number(tier.pax)"
                                        v-model="selectedTier"
                                        class="peer hidden h-4 w-4 border-gray-300 text-blue-600 focus:border-blue-500 focus:ring-blue-500"
                                    />
                                    <div
                                        class="flex h-6 w-6 items-center justify-center rounded-full border border-gray-400 peer-checked:border-blue-500 peer-checked:bg-blue-500"
                                    >
                                        <svg
                                            class="h-4 w-4 transition-opacity duration-200"
                                            fill="white"
                                            stroke="gray"
                                            stroke-width="6"
                                            viewBox="0 0 24 24"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                                <path
                                                    d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z"
                                                />
                                            </svg>
                                        </svg>
                                    </div>
                                    <span class="text-sm font-medium text-gray-900 md:text-base">
                                        {{ tier.pax === 1 ? 'Solo' : `Group of ${tier.pax}` }}
                                    </span>
                                    <span class="ml-auto text-sm font-medium text-gray-600">
                                        ₱ {{ tier.price?.toLocaleString() }} <span class="text-xs text-gray-500">per person</span>
                                    </span>
                                </label>
                                <div v-if="pricingTiers.length === 0" class="rounded-lg border border-gray-200 p-3 text-sm text-gray-500">
                                    No package options available
                                </div>
                            </div>
                        </div>
                    </div>
                    <!-- Quantity (hidden, default 1) -->
                    <input type="hidden" v-model="quantity" />
                    <!-- Total Price -->
                    <div class="flex items-center justify-between border-t border-gray-200 py-3">
                        <span class="text-base font-semibold text-gray-900">Total Amount</span>
                        <span class="text-xl font-bold text-blue-700">₱ {{ totalPrice.toLocaleString() }}</span>
                    </div>
                    <!-- Action Buttons -->
                    <div class="mt-4 flex flex-col gap-3 sm:flex-row">
                        <button
                            @click="addToTripCart"
                            class="flex-1 rounded-lg border border-gray-300 bg-white py-3 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50"
                        >
                            Add to Trip Cart
                        </button>
                        <button
                            @click="navigateToBooking"
                            class="flex-1 rounded-lg bg-blue-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                        >
                            Book Now
                        </button>
                    </div>
                </div>
                <!-- Availability Status -->
                <div class="mx-auto max-w-4xl px-4 py-2 md:p-4">
                    <div class="mb-2">
                        <h2 class="text-black-700 mb-1 text-lg font-bold tracking-tight md:text-xl">Availability Status</h2>
                        <p class="text-sm text-gray-500 md:text-base">Check if your selected date is available for booking.</p>
                    </div>
                    <div
                        class="flex items-center gap-3 rounded-lg border border-blue-100 bg-blue-50 p-4 font-semibold shadow"
                        :class="availabilityStatusClass"
                    >
                        <div class="flex h-7 w-7 items-center justify-center rounded-full shadow" :class="availabilityDotClass">
                            <svg class="h-4 w-4" fill="none" stroke="white" stroke-width="6" viewBox="0 0 24 24">
                                <path v-if="availabilityStatus === 'Available'" d="M5 13l4 4L19 7" />
                                <path v-else d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </div>
                        <span
                            class="ml-2 rounded px-2 py-1 text-xs font-medium"
                            :class="{
                                'bg-green-100 text-green-700': availabilityStatus === 'Available',
                                'bg-red-100 text-red-700': availabilityStatus === 'Unavailable',
                                'bg-gray-100 text-gray-700': availabilityStatus !== 'Available' && availabilityStatus !== 'Unavailable',
                            }"
                        >
                            {{ availabilityStatusDisplay }}
                        </span>
                    </div>
                    <!-- Age Selection -->
                    <div class="mt-6 mb-2 text-sm text-gray-700">
                        <h2 class="text-black-700 mb-1 text-lg font-bold tracking-tight md:my-2 md:text-xl">Age Selection</h2>
                        Selected:
                        <span class="font-bold text-blue-700">
                            {{ selectedTier === 1 ? 'Solo' : selectedTier ? `Group of ${selectedTier}` : 'None' }}
                        </span>
                        <span v-if="selectedTier">| Max guests: {{ maxGuests }}</span>
                    </div>
                    <div class="flex flex-col gap-4 rounded-xl border border-blue-100 bg-white p-6 shadow-lg">
                        <div class="flex items-center justify-between">
                            <div>
                                <span class="text-base font-bold text-black md:text-lg">Adult</span>
                                <span class="block text-xs text-gray-500">(Age 13+)</span>
                            </div>
                            <div class="flex items-center gap-2">
                                <button
                                    @click="decrement('adult')"
                                    class="rounded-full bg-blue-100 px-3 py-1 text-lg font-bold text-blue-700 transition hover:bg-blue-200"
                                    :disabled="guestCounts.adult === 0"
                                >
                                    -
                                </button>
                                <span class="w-8 text-center text-lg font-bold text-black">{{ guestCounts.adult }}</span>
                                <button
                                    @click="increment('adult')"
                                    class="rounded-full bg-blue-100 px-3 py-1 text-lg font-bold text-blue-700 transition hover:bg-blue-200"
                                    :disabled="totalGuests >= maxGuests"
                                >
                                    +
                                </button>
                            </div>
                        </div>
                        <div class="flex items-center justify-between">
                            <div>
                                <span class="text-base font-bold text-black md:text-lg">Children</span>
                                <span class="block text-xs text-gray-500">(Age 12 Below)</span>
                            </div>
                            <div class="flex items-center gap-2">
                                <button
                                    @click="decrement('child')"
                                    class="rounded-full bg-blue-100 px-3 py-1 text-lg font-bold text-blue-700 transition hover:bg-blue-200"
                                    :disabled="guestCounts.child === 0"
                                >
                                    -
                                </button>
                                <span class="w-8 text-center text-lg font-bold text-black">{{ guestCounts.child }}</span>
                                <button
                                    @click="increment('child')"
                                    class="rounded-full bg-blue-100 px-3 py-1 text-lg font-bold text-blue-700 transition hover:bg-blue-200"
                                    :disabled="totalGuests >= maxGuests"
                                >
                                    +
                                </button>
                            </div>
                        </div>
                        <div class="flex items-center justify-between">
                            <div>
                                <span class="text-base font-bold text-black md:text-lg">Senior</span>
                                <span class="block text-xs text-gray-500">(Age 60+)</span>
                            </div>
                            <div class="flex items-center gap-2">
                                <button
                                    @click="decrement('senior')"
                                    class="rounded-full bg-blue-100 px-3 py-1 text-lg font-bold text-blue-700 transition hover:bg-blue-200"
                                    :disabled="guestCounts.senior === 0"
                                >
                                    -
                                </button>
                                <span class="w-8 text-center text-lg font-bold text-black">{{ guestCounts.senior }}</span>
                                <button
                                    @click="increment('senior')"
                                    class="rounded-full bg-blue-100 px-3 py-1 text-lg font-bold text-blue-700 transition hover:bg-blue-200"
                                    :disabled="totalGuests >= maxGuests"
                                >
                                    +
                                </button>
                            </div>
                        </div>
                        <div v-if="guestError" class="mt-2 text-xs font-semibold text-red-600">{{ guestError }}</div>
                    </div>
                </div>
                <!-- Inclusions -->
                <div class="my-6 md:my-8">
                    <div v-if="pkg && pkg.inclusions">
                        <div class="mb-3 flex items-center gap-2 md:mb-4">
                            <span class="text-base font-semibold text-gray-900 md:text-lg">Package Includes</span>
                        </div>
                        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4">
                            <div
                                v-for="inc in pkg.inclusions ?? []"
                                :key="inc.id"
                                class="flex items-center gap-3 rounded-lg border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50 px-4 py-3 transition-colors hover:border-blue-200"
                            >
                                <div class="flex-shrink-0">
                                    <div class="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500">
                                        <svg class="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                </div>
                                <span class="text-sm font-medium text-gray-800 md:text-base">{{ inc.title }}</span>
                            </div>
                        </div>
                    </div>
                    <div
                        v-else
                        class="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 px-4 py-8"
                    >
                        <div class="mb-3">
                            <svg class="h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="1.5"
                                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                        </div>
                        <h3 class="mb-1 text-sm font-medium text-gray-600">No Inclusions Listed</h3>
                        <p class="max-w-xs text-center text-xs text-gray-500">
                            Package inclusions and details will be provided upon booking confirmation.
                        </p>
                    </div>
                </div>
                <!-- Itinerary -->
                <div class="my-6 md:my-8">
                    <div v-if="pkg.itinerary_items && pkg.itinerary_items.length">
                        <div class="mb-3 text-base font-semibold text-gray-900 md:mb-4 md:text-lg">Itinerary</div>
                        <ul>
                            <li
                                v-for="item in pkg.itinerary_items"
                                :key="item.time + item.activity"
                                class="relative flex items-baseline gap-4 pb-4 md:gap-6 md:pb-5"
                            >
                                <div
                                    :class="[
                                        'relative',
                                        item !== pkg.itinerary_items.length - 1
                                            ? 'top-[40px] right-[-12px] before:absolute before:left-[5.5px] before:h-full before:w-[1px] before:bg-gray-400'
                                            : '',
                                    ]"
                                >
                                    <br />
                                </div>
                                <div
                                    :class="[
                                        'relative',
                                        item.activity.toLowerCase().includes('activity') || item.activity.toLowerCase().includes('end')
                                            ? 'custom-activity-icon'
                                            : '',
                                        item.activity.toLowerCase().includes('assembly') ||
                                        item.activity.toLowerCase().includes('arrival') ||
                                        item.activity.toLowerCase().includes('cwc')
                                            ? 'custom-assembly-icon'
                                            : '',
                                        item.activity.toLowerCase().includes('lunch') || item.activity.toLowerCase().includes('dinner')
                                            ? 'custom-eat-icon'
                                            : '',
                                        item.activity.toLowerCase().includes('departure') ||
                                        item.activity.toLowerCase().includes('travel') ||
                                        item.activity.toLowerCase().includes('return') ||
                                        item.activity.toLowerCase().includes('pack')
                                            ? 'custom-departure-icon'
                                            : '',
                                        item.activity.toLowerCase().includes('wakeboarding') ? 'custom-wakeboard-icon' : '',
                                        item.activity.toLowerCase().includes('sightseeing') || item.activity.toLowerCase().includes('watching')
                                            ? 'custom-picture-icon'
                                            : '',
                                        item.activity.toLowerCase().includes('trekking') || item.activity.toLowerCase().includes('trek')
                                            ? 'custom-trekking-icon'
                                            : '',
                                        item.activity.toLowerCase().includes('snorkeling') ? 'custom-diving-icon' : '',
                                        item.activity.toLowerCase().includes('pot making') ? 'custom-potmaking-icon' : '',
                                    ]"
                                ></div>
                                <div class="flex-1">
                                    <p class="text-xs text-gray-600 md:text-sm">{{ item.time }}</p>
                                    <p class="mt-1 text-xs text-gray-600 md:mt-2 md:text-sm">{{ item.activity }}</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                    <div
                        v-else
                        class="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 px-4 py-8"
                    >
                        <div class="mb-3">
                            <svg class="h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="1.5"
                                    d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                                />
                            </svg>
                        </div>
                        <h3 class="mb-1 text-sm font-medium text-gray-600">No Itinerary Available</h3>
                        <p class="max-w-xs text-center text-xs text-gray-500">
                            Detailed itinerary information will be provided after booking confirmation.
                        </p>
                    </div>
                </div>
                <!-- Accordion -->
                <div class="my-6 md:my-8">
                    <div class="rounded-lg bg-white p-3 shadow md:rounded-xl md:p-4">
                        <!-- <div class="font-semibold text-gray-900 text-base md:text-lg mb-3 md:mb-4">Important Information</div> -->
                        <div>
                            <div v-for="(item, idx) in accordionItems" :key="item.title" class="mb-2 border-b border-gray-300 last:border-b-0">
                                <button
                                    @click="openAccordion = openAccordion === idx ? null : idx"
                                    class="flex w-full items-center justify-between py-2 text-left focus:outline-none md:py-3"
                                >
                                    <span class="text-sm font-medium text-gray-800 md:text-base">{{ item.title }}</span>
                                    <svg
                                        :class="[
                                            openAccordion === idx ? 'rotate-180' : '',
                                            'h-4 w-4 text-gray-400 transition-transform md:h-5 md:w-5',
                                        ]"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>
                                <div v-if="openAccordion === idx" class="pb-3 text-xs text-gray-600 md:text-sm">
                                    {{ item.content }}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <!-- Here's what's ahead -->
                <div class="my-6 md:my-8">
                    <div class="rounded-lg bg-white p-3 shadow md:rounded-xl md:p-4">
                        <div class="mb-3 text-base font-semibold text-gray-900 md:mb-4 md:text-lg">Here's what's ahead</div>
                        <div v-if="previewImages.length" class="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
                            <div
                                v-for="(img, idx) in previewImages"
                                :key="idx"
                                class="aspect-[4/3] overflow-hidden rounded-lg border-gray-300 bg-gray-100"
                            >
                                <img :src="getImageUrl(img)" alt="Preview image" class="h-full w-full object-cover" @error="onImageError($event)" />
                            </div>
                        </div>
                        <div v-else class="text-sm text-gray-400 md:text-base">No preview images available.</div>
                    </div>
                </div>
                <!-- Reviews (hidden as requested) -->
                <!-- <div class="my-6 md:my-8"> ... </div> -->
                <!-- Recommendations -->
                <div v-if="recommendations.length" class="mt-8 md:mt-10">
                    <h2 class="mb-3 text-base font-bold text-gray-900 md:mb-4 md:text-lg">Don't miss these</h2>
                    <div class="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
                        <div
                            v-for="rec in recommendations"
                            :key="rec.id"
                            class="flex items-center gap-3 rounded-lg bg-white p-3 shadow-sm md:gap-4 md:rounded-xl"
                        >
                            <img
                                :src="getRecommendationImage(rec)"
                                :alt="rec.title"
                                class="h-12 w-12 flex-shrink-0 rounded-lg object-cover md:h-16 md:w-16"
                                @error="onImageError($event)"
                            />
                            <div class="min-w-0 flex-1">
                                <div class="truncate text-sm font-semibold text-gray-900 md:text-base">{{ rec.title }}</div>
                                <div class="mt-1 flex items-center gap-2 text-xs text-gray-500 md:text-sm">
                                    <svg class="h-3 w-3 text-yellow-400 md:h-4 md:w-4" fill="currentColor" viewBox="0 0 20 20">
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
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import Breadcrumbs from '@/components/Breadcrumbs.vue';
import { useCart } from '@/composables/useCart';
import { Head, router } from '@inertiajs/vue3';
import axios from 'axios';
import { computed, onMounted, ref, watch } from 'vue';
import CommentIcon from '../components/icons/CommentIcon.vue';
import HeartIcon from '../components/icons/HeartIcon.vue';
import LocationIcon from '../components/icons/LocationIcon.vue';
import ShareIcon from '../components/icons/ShareIcon.vue';

const props = defineProps<{ id: string; fallback?: any }>();
const pkg = ref<any | null>(props.fallback || null);
const loading = ref(true);
const error = ref('');
const showFullDescription = ref(false);
const recommendations = ref<any[]>([]);
const cacheKey = `packageDetails_${props.id}`;

// Cart functionality
const { addToCart } = useCart();

// Use Vite env base URL for external API calls
const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;
const todayStr = new Date().toISOString().slice(0, 10);

const guestCounts = ref({
    adult: 0,
    child: 0,
    senior: 0,
});

const maxGuests = computed(() => selectedTier.value || 1);

const totalGuests = computed(() => guestCounts.value.adult + guestCounts.value.child + guestCounts.value.senior);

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

const availableDates = ref<string[]>([]);
const blackoutDates = ref<string[]>([]);
const selectedDate = ref<string>('');

const availabilityStatus = computed(() => {
    if (!availableDates.value.length) return 'No available dates';
    if (!selectedDate.value) return 'Select a date';
    if (blackoutDates.value.includes(selectedDate.value)) return 'Unavailable';
    if (!availableDates.value.includes(selectedDate.value)) return 'Unavailable';
    return 'Available';
});

// Default date to today if available and not blacked out
watch(
    [availableDates, blackoutDates],
    ([dates, blackouts]) => {
        if (!selectedDate.value && Array.isArray(dates) && dates.includes(todayStr) && !blackouts.includes(todayStr)) {
            selectedDate.value = todayStr;
        }
    },
    { immediate: true },
);

const availabilityStatusClass = computed(() => {
    switch (availabilityStatus.value) {
        case 'Available':
            return 'text-green-500';
        case 'Unavailable':
            return 'text-red-500';
        case 'No available dates':
            return 'text-gray-400';
        default:
            return 'text-gray-500';
    }
});
const availabilityDotClass = computed(() => {
    switch (availabilityStatus.value) {
        case 'Available':
            return 'bg-green-500';
        case 'Unavailable':
            return 'bg-red-500';
        case 'No available dates':
            return 'bg-gray-400';
        default:
            return 'bg-gray-300';
    }
});

// Fetch available dates
async function fetchAvailableDates() {
    try {
        const res = await fetch(`${API_BASE}/tour-packages/${props.id}/availability/dates`);
        if (!res.ok) throw new Error('Failed to fetch available dates');
        const data = await res.json();
        availableDates.value = data.data || [];
    } catch {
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
        console.log('blackout dates', blackoutDates.value);
    } catch {
        blackoutDates.value = [];
    }
}

function validateDate() {
    //blank for now
}

onMounted(() => {
    fetchUser();
    fetchAvailableDates();
    fetchBlackoutDates();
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
    } catch (err) {
        console.error('Invalid token or expired', err);
        // logout();
    } finally {
        isLoadingUser.value = false;
    }
};

function parsePricing(pricing: string) {
    if (!pricing) return [];

    try {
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

const shortDescription = computed(() => {
    if (!pkg.value?.description) return '';
    return pkg.value.description.length > 180 ? pkg.value.description.slice(0, 180) + '...' : pkg.value.description;
});
const isDescriptionLong = computed(() => {
    return !!pkg.value?.description && pkg.value.description.length > 180;
});

const breadcrumbItems = computed(() => [
    { title: 'Tour Packages', href: '/tour-package' },
    { title: pkg.value?.activity || 'Adventure', href: '#' },
    { title: pkg.value?.title || 'Package Details', href: '#' },
]);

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
const pricingTiers = computed(() => {
    if (!pkg.value) {
        console.log('pkg.value is null/undefined');
        return [] as any[];
    }
    const raw = pkg.value.pricing_tiers as any;
    const tiers = Array.isArray(raw) ? raw : parsePricing(typeof raw === 'string' ? raw : '[]');
    console.log('Pricing tiers parsed:', tiers, 'Raw data:', raw, 'pkg.value exists:', !!pkg.value);
    return Array.isArray(tiers) ? tiers : [];
});

// Watch for changes in pricingTiers and set selectedTier
const selectedTier = ref<number | null>(null);

// Watch for changes in pricingTiers
watch(
    pricingTiers,
    (newTiers) => {
        if (Array.isArray(newTiers) && newTiers.length) {
            const lowest = [...newTiers].sort((a: any, b: any) => (a.pax ?? 0) - (b.pax ?? 0))[0];
            if (lowest && typeof lowest.pax !== 'undefined' && lowest.pax !== selectedTier.value) {
                selectedTier.value = lowest.pax;
            }
        }
    },
    { immediate: true },
);

watch(selectedTier, (newTier) => {
    if (totalGuests.value > (newTier || 0)) {
        guestCounts.value.adult = 0;
        guestCounts.value.child = 0;
        guestCounts.value.senior = 0;
    }
});

const totalPrice = computed(() => {
    const tierList = Array.isArray(pricingTiers.value) && pricingTiers.value.length
        ? pricingTiers.value
        : Array.isArray(pkg.value?.pricing_tiers) ? pkg.value?.pricing_tiers : [];
    const tier = tierList.find((t: any) => t.pax === selectedTier.value);
    if (!tier) return 0;
    return Number(tier.price) * quantity.value;
});

// Accordion state and items
const openAccordion = ref<number | null>(null);
// const accordionItems = [ ...old items... ];
const accordionItems = [
    {
        title: 'Pick-up & Meet-up Instructions',
        content: 'Detailed Information about pick-up locations and meet-up points will be provided after booking confirmation.',
    },
    {
        title: 'Know before booking',
        content: 'Please ensure you have read and understood all requirements, restrictions, and reccomendations before making your booking.',
    },
    {
        title: 'Use Guide',
        content: 'Instructions on how to use your booking confirmation, what to bring, and how to prepare for your tour experience.',
    },
    {
        title: 'Terms and Conditions',
        content: 'By booking this tour, you agree to our terms and conditions. Cancellation policy, refund policy, and other important terms apply.',
    },
];

// Build inclusions list from either included_items or inclusions
const previewImages = computed(() => {
    if (pkg.value?.preview_images && pkg.value.preview_images.length) return pkg.value.preview_images;
    if (pkg.value?.images && pkg.value.images.length) return pkg.value.images;
    return [];
});

// Helper to get package image
function getPackageImage(pkg: any): string {
    if (pkg?.featured_image?.full_url) return pkg.featured_image.full_url;
    if (pkg?.images?.[0]?.full_url) return pkg.images[0].full_url;
    if (pkg?.images?.[0]?.url) return pkg.images[0].url;
    return '/images/logo_blue.png';
}

function addToTripCart() {
    // Ensure defaults: lowest group tier and today's date
    if (!selectedTier.value) {
        const tiers = Array.isArray(pricingTiers.value) && pricingTiers.value.length
            ? pricingTiers.value
            : Array.isArray(pkg.value?.pricing_tiers) ? pkg.value?.pricing_tiers : [];
        if (tiers.length) {
            const lowest = [...tiers].sort((a: any, b: any) => (a.pax ?? 0) - (b.pax ?? 0))[0];
            selectedTier.value = lowest?.pax ?? null;
        }
    }
    if (!selectedDate.value) {
        selectedDate.value = todayStr;
    }
    if (!selectedTier.value || !selectedDate.value) {
        alert('Please select a valid date and package type before adding to cart.');
        return;
    }

    const cartItem = {
        id: pkg.value?.id?.toString() || '',
        title: pkg.value?.title || pkg.value?.name || '',
        image: getPackageImage(pkg.value),
        price: totalPrice.value,
        pax: selectedTier.value,
        date: selectedDate.value,
        adult: guestCounts.value.adult,
        child: guestCounts.value.child,
        senior: guestCounts.value.senior,
        type: 'tour_package' as const,
    };

    addToCart(cartItem);
    alert(`Added "${pkg.value?.title || pkg.value?.name}" to your trip cart!`);
}

function navigateToBooking() {
    if (!selectedDate.value || !selectedTier.value) {
        alert('Please select a valid date and package type before booking.');
        return;
    }
    router.visit(
        route('packages.book', {
            id: pkg.value?.id,
            date: selectedDate.value,
            pax: selectedTier.value,
            booking_type: pkg.value?.booking_type || 'day_tour',
            bookable_type: 'TourPackage',
            adult: guestCounts.value.adult,
            child: guestCounts.value.child,
            senior: guestCounts.value.senior,
        }),
    );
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
        console.log('package details', pkg.value);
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
