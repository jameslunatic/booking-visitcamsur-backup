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
        <div class="flex min-h-screen flex-col">
            <Head title="Trip Cart" />
            <AppHeader :user="user" :isLoading="isLoadingUser" />

            <!-- Main Content -->
            <main class="flex-1">
                <!-- Page Header -->
                <div class="mx-auto max-w-6xl px-4 py-4 md:p-4">
                    <h1 class="mb-2 text-lg font-bold text-black md:text-xl">Trip Cart</h1>
                </div>

                <!-- Cart Content -->
                <div class="mx-auto max-w-6xl px-4 pb-20">
                    <!-- Cart Items -->
                    <div v-if="cartItems.length > 0" class="mb-6">
                        <div
                            v-for="item in expandedItems"
                            :key="`${item.id}-${item.date || ''}-${item._row}`"
                            class="mb-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
                        >
                            <div class="flex items-start gap-3">
                                <!-- Checkbox -->
                                <div class="mt-1">
                                    <input
                                        type="checkbox"
                                        class="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                        :checked="isSelected(itemKey(item))"
                                        @change="toggleSelect(itemKey(item))"
                                    />
                                </div>

                                <!-- Item Image -->
                                <div class="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-gray-200">
                                    <img :src="item.image" :alt="item.title" class="h-full w-full object-cover" />
                                </div>

                                <!-- Item Details -->
                                <div class="min-w-0 flex-1">
                                    <h3 class="line-clamp-2 font-semibold text-gray-900">{{ item.title }}</h3>
                                    <div class="mt-2 space-y-1 text-sm text-gray-600">
                                        <div class="flex items-center gap-2">
                                            <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                                <path
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                                                />
                                            </svg>
                                            <span>Group of {{ item.pax }}</span>
                                        </div>
                                        <div v-if="item.date" class="flex items-center gap-2">
                                            <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                                <path
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                                />
                                            </svg>
                                            <span>{{ formatDate(item.date) }}</span>
                                        </div>
                                    </div>
                                    <div class="mt-2 text-lg font-bold text-blue-700">{{ formatPriceNoDecimals(item.price * item.pax) }}</div>
                                    <div class="text-xs text-gray-500">{{ formatPriceNoDecimals(item.price) }} per person × {{ item.pax }}</div>
                                </div>

                                <!-- Action Buttons -->
                                <div class="flex flex-col gap-2">
                                    <button @click="removeOne(item)" class="p-2 text-gray-400 hover:text-red-500">
                                        <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                            <path
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                            />
                                        </svg>
                                    </button>
                                    <button @click="openEditModal(item)" class="p-2 text-gray-400 hover:text-blue-500">
                                        <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                            <path
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                            />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                        <!-- Subtotal (moved into normal flow) -->
                        <div class="mt-6 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                            <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                <div>
                                    <div class="text-sm text-gray-600">
                                        Subtotal ({{ selectedCount }} item{{ selectedCount !== 1 ? 's' : '' }} selected)
                                    </div>
                                    <div class="text-xl font-bold text-black">{{ formatPriceNoDecimals(selectedTotal) }}</div>
                                </div>
                                <button
                                    @click="proceedToBooking"
                                    :disabled="selectedCount === 0"
                                    class="mt-2 rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60 sm:mt-0"
                                >
                                    Book now
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Empty Cart State -->
                    <div v-else class="mb-6 py-12 text-center">
                        <div class="mx-auto mb-4 h-16 w-16 text-gray-300 sm:h-24 sm:w-24">
                            <!-- <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m6 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01"
                                />
                            </svg> -->
                            <svg
                                class="h-full w-full"
                                viewBox="0 0 145 131"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    fill-rule="evenodd"
                                    clip-rule="evenodd"
                                    d="M144.33 30.792L131.842 83.975C131.677 84.6785 131.375 85.3425 130.954 85.9293C130.532 86.5161 129.999 87.0141 129.385 87.3948C128.771 87.7756 128.088 88.0316 127.375 88.1483C126.662 88.265 125.933 88.2401 125.23 88.075C125.115 88.048 125.014 87.996 124.903 87.962C124.768 87.972 124.638 88.003 124.503 88.003H42.503C41.8822 87.9965 41.2671 87.8842 40.684 87.671C39.4187 87.6899 38.1856 87.2719 37.1927 86.4875C36.1997 85.7031 35.5076 84.6003 35.233 83.365L19.131 11H5.5C4.04131 11 2.64237 10.4205 1.61092 9.38908C0.579466 8.35763 0 6.95869 0 5.5C0 4.04131 0.579466 2.64237 1.61092 1.61092C2.64237 0.579466 4.04131 0 5.5 0H22.5C23.9267 0.123663 25.2914 0.639655 26.443 1.49088C27.5946 2.3421 28.4882 3.49535 29.025 4.823L33.292 24H138.5C138.661 24 138.812 24.034 138.969 24.047C139.8 24.0377 140.623 24.2186 141.373 24.5757C142.124 24.9328 142.783 25.4567 143.3 26.1075C143.817 26.7582 144.179 27.5186 144.358 28.3305C144.536 29.1424 144.527 29.9843 144.33 30.792ZM35.739 35L45.084 77H122.184L132.047 35H35.747H35.739ZM49 95C52.5601 95 56.0402 96.0557 59.0003 98.0335C61.9603 100.011 64.2675 102.823 65.6298 106.112C66.9922 109.401 67.3487 113.02 66.6541 116.512C65.9596 120.003 64.2453 123.211 61.7279 125.728C59.2106 128.245 56.0033 129.96 52.5116 130.654C49.02 131.349 45.4008 130.992 42.1117 129.63C38.8226 128.267 36.0114 125.96 34.0336 123C32.0557 120.04 31 116.56 31 113C31 108.226 32.8964 103.648 36.2721 100.272C39.6477 96.8964 44.2261 95 49 95ZM49 120.02C50.3884 120.02 51.7457 119.608 52.9001 118.837C54.0545 118.066 54.9543 116.969 55.4856 115.686C56.017 114.404 56.156 112.992 55.8851 111.63C55.6143 110.269 54.9456 109.018 53.9639 108.036C52.9821 107.054 51.7313 106.386 50.3695 106.115C49.0078 105.844 47.5963 105.983 46.3136 106.514C45.0308 107.046 43.9345 107.945 43.1631 109.1C42.3917 110.254 41.98 111.612 41.98 113C41.98 114.862 42.7196 116.647 44.0361 117.964C45.3526 119.28 47.1382 120.02 49 120.02ZM114 95C117.56 95 121.04 96.0557 124 98.0335C126.96 100.011 129.267 102.823 130.63 106.112C131.992 109.401 132.349 113.02 131.654 116.512C130.96 120.003 129.245 123.211 126.728 125.728C124.211 128.245 121.003 129.96 117.512 130.654C114.02 131.349 110.401 130.992 107.112 129.63C103.823 128.267 101.011 125.96 99.0336 123C97.0557 120.04 96 116.56 96 113C96 108.226 97.8964 103.648 101.272 100.272C104.648 96.8964 109.226 95 114 95ZM114 120.02C115.388 120.02 116.746 119.608 117.9 118.837C119.055 118.066 119.954 116.969 120.486 115.686C121.017 114.404 121.156 112.992 120.885 111.63C120.614 110.269 119.946 109.018 118.964 108.036C117.982 107.054 116.731 106.386 115.37 106.115C114.008 105.844 112.596 105.983 111.314 106.514C110.031 107.046 108.934 107.945 108.163 109.1C107.392 110.254 106.98 111.612 106.98 113C106.98 114.862 107.72 116.647 109.036 117.964C110.353 119.28 112.138 120.02 114 120.02Z"
                                    fill="#ced6d4"
                                />
                            </svg>
                        </div>
                        <h3 class="mb-2 text-lg font-medium text-gray-900">Your cart is empty</h3>
                        <p class="mb-1 text-gray-600">Checkout some packages below</p>
                        <p class="mb-4 text-gray-500">you might find just what you're looking for!</p>
                        <Link
                            :href="route('home')"
                            class="inline-flex items-center rounded-md border border-transparent bg-[var(--color-skyblue)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--color-skyblue-dark)]"
                        >
                            Explore Packages
                        </Link>
                    </div>

                    <!-- You might also like -->
                    <div v-if="recommendations.length > 0" class="mb-6">
                        <h2 class="mb-4 text-lg font-bold text-black">You might also like</h2>
                        <div class="relative">
                            <button
                                class="absolute top-1/2 left-0 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow hover:bg-white"
                                @click="scrollRow(recRowRef, -1)"
                                aria-label="Scroll left"
                            >
                                <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>
                            <div ref="recRowRef" class="no-scrollbar flex gap-4 overflow-x-auto scroll-smooth pb-2">
                                <Link
                                    v-for="rec in recommendations"
                                    :key="rec.id"
                                    :href="route('packages.show', rec.id)"
                                    class="w-64 flex-shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-white transition-shadow hover:shadow-md"
                                >
                                    <div class="h-32 bg-gray-200">
                                        <img :src="getPackageImage(rec)" :alt="rec.title" class="h-full w-full object-cover" />
                                    </div>
                                    <div class="p-3">
                                        <h3 class="line-clamp-2 text-sm font-semibold text-gray-900">{{ rec.title }}</h3>
                                        <div class="mt-2 flex items-center gap-1 text-xs text-gray-600">
                                            <!-- <svg class="h-3 w-3 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                                                <path
                                                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z"
                                                />
                                            </svg>
                                            <span>{{ rec.rating || '0.0' }} ({{ rec.reviews_count || 0 }}) {{ rec.booked || 0 }} Booked</span> -->
                                        </div>
                                        <div class="mt-2 text-sm font-bold">from {{ formatPriceNoDecimals(getLowestPrice(rec.pricing_tiers)) }}</div>
                                    </div>
                                </Link>
                            </div>
                            <button
                                class="absolute top-1/2 right-0 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow hover:bg-white"
                                @click="scrollRow(recRowRef, 1)"
                                aria-label="Scroll right"
                            >
                                <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    <!-- Featured Destinations -->
                    <div v-if="featuredDestinations.length > 0" class="mb-6">
                        <h2 class="mb-4 text-lg font-bold text-black">Featured Destinations</h2>
                        <div class="relative">
                            <button
                                class="absolute top-1/2 left-0 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow hover:bg-white"
                                @click="scrollRow(destRowRef, -1)"
                                aria-label="Scroll left"
                            >
                                <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>
                            <div ref="destRowRef" class="no-scrollbar flex gap-4 overflow-x-auto scroll-smooth pb-2">
                                <Link
                                    v-for="dest in featuredDestinations"
                                    :key="dest.id"
                                    :href="route('destinations.show', dest.id)"
                                    class="w-64 flex-shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-white transition-shadow hover:shadow-md"
                                >
                                    <div class="relative h-58 bg-gray-200">
                                        <!-- Background Image -->
                                        <img :src="getDestinationImage(dest)" :alt="dest.title" class="h-full w-full object-cover" />

                                        <!-- Optional Logo -->
                                        <!-- <div v-if="dest.logo"
                                        class="absolute bottom-2 left-2 rounded bg-white/90 px-2 py-1 text-xs font-medium text-gray-700 z-10">
                                        {{ dest.logo }}
                                    </div> -->

                                        <!-- Title Over Image -->
                                        <h3 class="absolute bottom-2 left-2 z-20 line-clamp-2 text-sm font-semibold drop-shadow-lg">
                                            {{ dest.title }}
                                        </h3>
                                    </div>

                                    <!-- <div class="p-3">
                                        <h3 class="line-clamp-2 text-sm font-semibold text-gray-900">{{ dest.title }}</h3>
                                        <div class="mt-2 text-sm font-bold">
                                            from {{ formatPriceNoDecimals(getLowestPrice(dest.pricing_tiers)) }}
                                        </div>
                                    </div> -->
                                </Link>
                            </div>
                            <button
                                class="absolute top-1/2 right-0 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow hover:bg-white"
                                @click="scrollRow(destRowRef, 1)"
                                aria-label="Scroll right"
                            >
                                <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </main>

            <!-- Edit Modal -->
            <div v-if="isEditOpen" class="modal-overlay overflow-hidden overflow-y-auto">
                <div class="modal-card m-5 p-4 md:p-5">
                    <div class="mb-3 text-base font-semibold text-gray-900">Booking Details</div>

                    <!-- Package Title -->
                    <div class="mb-4 rounded-lg bg-gray-50 p-3">
                        <h3 class="font-medium text-gray-900">{{ editPkg?.title || 'Package' }}</h3>
                    </div>
                    <div class="space-y-4">
                        <div class="grid gap-4 md:grid-cols-2">
                            <div class="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-4">
                                <!-- Date -->
                                <div>
                                    <label class="mb-2 block text-sm font-medium text-gray-700">Select check-in date</label>
                                    <!-- <input type="date" v-model="editDate" :min="todayStr" -->
                                    <input
                                        type="date"
                                        v-model="editDate"
                                        :min="dayAfterTomorrowStr"
                                        class="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                                    />
                                </div>
                                <!-- Bed Type (accommodation only) -->
                                <div
                                    v-if="
                                        editPkg?.type === 'accommodation' ||
                                        (editOriginal && cartItems.find((it) => it.id === editOriginal.id)?.type === 'accommodation')
                                    "
                                >
                                    <div class="mb-2 text-sm font-medium text-gray-700">Bed type</div>
                                    <select
                                        v-model="editBedType"
                                        class="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                                    >
                                        <option value="queen">Queen</option>
                                        <option value="twin">Twin</option>
                                    </select>
                                </div>
                                <!-- Tiers (hidden for accommodation) -->
                                <div
                                    v-if="
                                        !(
                                            editPkg?.type === 'accommodation' ||
                                            (editOriginal && cartItems.find((it) => it.id === editOriginal.id)?.type === 'accommodation')
                                        )
                                    "
                                >
                                    <div class="mb-2 text-sm font-medium text-gray-700">Select package</div>
                                    <div class="space-y-2">
                                        <label
                                            v-for="tier in editTiers"
                                            :key="tier.pax"
                                            class="flex cursor-pointer items-center gap-3 rounded-lg border border-gray-200 p-3 transition-colors hover:border-blue-300 hover:bg-blue-50"
                                        >
                                            <input type="radio" :value="tier.pax" v-model="editTier" class="peer hidden" />
                                            <div
                                                class="flex h-6 w-6 items-center justify-center rounded-full border border-gray-400 peer-checked:border-blue-500 peer-checked:bg-blue-500"
                                            >
                                                <svg class="h-4 w-4" fill="white" stroke="gray" stroke-width="6" viewBox="0 0 24 24">
                                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                                        <path
                                                            d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z"
                                                        />
                                                    </svg>
                                                </svg>
                                            </div>
                                            <span class="text-sm font-medium text-gray-900">{{
                                                tier.pax === 1 ? 'Solo' : `Group of ${tier.pax}`
                                            }}</span>
                                            <span class="ml-auto text-sm font-medium text-gray-600"
                                                >{{ formatPriceNoDecimals(tier.price) }} per person</span
                                            >
                                        </label>
                                        <div v-if="!editTiers.length" class="rounded-lg border border-gray-200 p-3 text-sm text-gray-500">
                                            No packages available
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Guest Names & Ages Section -->
                            <div class="rounded-lg border border-gray-200 bg-white p-4">
                                <h4 class="mb-3 text-sm font-medium text-gray-900">Guest Information</h4>
                                <div class="space-y-4">
                                    <div
                                        v-for="n in editGuestCount"
                                        :key="'guest-' + n"
                                        class="mb-5 flex flex-col gap-2 md:mb-3 md:flex-row md:gap-3"
                                    >
                                        <div class="w-full md:flex-1">
                                            <label :for="'guest-name-' + n" class="mb-1 block text-xs text-gray-500">Guest {{ n }} Name</label>
                                            <input
                                                :id="'guest-name-' + n"
                                                type="text"
                                                class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                                                v-model="editGuests[n - 1].name"
                                                :placeholder="'Guest ' + n + ' Name'"
                                                required
                                            />
                                        </div>
                                        <div class="w-full md:w-24">
                                            <label :for="'guest-age-' + n" class="mb-1 block text-xs text-gray-500">Age</label>
                                            <input
                                                :id="'guest-age-' + n"
                                                type="number"
                                                min="0"
                                                class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                                                v-model.number="editGuests[n - 1].age"
                                                placeholder="Age"
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Total Amount (hidden for accommodation) -->
                        <div
                            v-if="
                                !(
                                    editPkg?.type === 'accommodation' ||
                                    (editOriginal && cartItems.find((it) => it.id === editOriginal.id)?.type === 'accommodation')
                                )
                            "
                            class="rounded-lg border border-gray-200 bg-blue-50 p-3"
                        >
                            <div class="flex items-center justify-between">
                                <span class="text-sm font-medium text-gray-700">Total Amount</span>
                                <span class="text-lg font-bold text-blue-600">{{ formatPriceNoDecimals(editTotalAmount) }}</span>
                            </div>
                        </div>
                    </div>
                    <div class="mt-4 flex justify-end gap-2">
                        <button
                            @click="closeEditModal"
                            class="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button @click="saveEditChanges" class="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
                            Save changes
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <AppFooter />
    </div>
</template>

<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import { useCart } from '@/composables/useCart';
import { Head, Link, router } from '@inertiajs/vue3';
import axios from 'axios';
import { computed, onMounted, ref, watch } from 'vue';

const { cartItems, updateQuantity } = useCart();

// User state
const user = ref(null);
const isLoadingUser = ref(true);

const recommendations = ref<any[]>([]);
const featuredDestinations = ref<any[]>([]);
const recRowRef = ref<HTMLElement | null>(null);
const destRowRef = ref<HTMLElement | null>(null);

const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;
const todayStr = new Date().toISOString().slice(0, 10);
// const dayAfterTomorrowStr = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10); // tomorrow (disabled per rule)
const dayAfterTomorrowStr = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

onMounted(async () => {
    await fetchUser();
    await fetchRecommendations();
    await fetchFeaturedDestinations();
});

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

async function fetchRecommendations() {
    try {
        const res = await fetch(`${API_BASE}/tour-packages?limit=5`, {
            headers: { Accept: 'application/json' },
        });
        if (!res.ok) return;
        const data = await res.json();
        recommendations.value = Array.isArray(data.data) ? data.data.slice(0, 5) : data.slice(0, 5);
    } catch (error) {
        console.error('Failed to fetch recommendations:', error);
    }
}

async function fetchFeaturedDestinations() {
    try {
        const res = await fetch(`${API_BASE}/destinations?featured=1&limit=5`, {
            headers: { Accept: 'application/json' },
        });
        if (!res.ok) return;
        const data = await res.json();
        featuredDestinations.value = Array.isArray(data.data) ? data.data.slice(0, 5) : data.slice(0, 5);
    } catch (error) {
        console.error('Failed to fetch featured destinations:', error);
    }
}

function goBack() {
    window.history.back();
}

// Edit modal states
const isEditOpen = ref(false);
const editOriginal = ref<{ id: string; date?: string } | null>(null);
const editPkg = ref<any | null>(null);
const editDate = ref<string>('');
const editTier = ref<number | null>(null);
const editTiers = ref<Array<{ pax: number; price: number }>>([]);
const editBedType = ref<'queen' | 'twin'>('queen');
const editGuestCount = ref(1);
const editGuests = ref<Array<{ name: string; age: number | null }>>([{ name: '', age: null }]);

const editTotalAmount = computed(() => {
    const tierInfo = editTiers.value.find((t) => t.pax === editTier.value) || ({ price: 0, pax: Number(editTier.value) || 1 } as any);
    // return Number(tierInfo.price) || 0; // price per person only (incorrect)
    const perPerson = Number(tierInfo.price) || 0;
    const pax = Number(editTier.value) || Number((tierInfo as any).pax) || 1;
    return perPerson * pax;
});

// async function openEditModal(item: any) {
//     editOriginal.value = { id: item.id, date: item.date };
//     editDate.value = item.date || '';
//     editTier.value = item.pax || null;
//     isEditOpen.value = true;
//     try {
//         const res = await fetch(`${API_BASE}/tour-packages/${item.id}`, { headers: { Accept: 'application/json' } });
//         if (res.ok) {
//             const data = await res.json();
//             editPkg.value = data?.data || data;
//             const tiers = editPkg.value?.pricing_tiers || [];
//             const normalized = (Array.isArray(tiers) ? tiers : [])
//                 .map((t: any) => ({ pax: Number(t.pax), price: Number(t.price) }))
//                 .filter((t: any) => !isNaN(t.pax) && !isNaN(t.price));
//             editTiers.value = normalized;
//             // Default to current tier or lowest price
//             if (!editTier.value && normalized.length) {
//                 const lowest = [...normalized].sort((a, b) => a.price - b.price)[0];
//                 editTier.value = lowest.pax;
//             }
//         }
//     } catch (e) {
//         console.error('Failed to load package for edit:', e);
//     }
// }
async function openEditModal(item: any) {
    editOriginal.value = { id: item.id, date: item.date };
    editDate.value = item.date || '';
    editTier.value = item.pax || null;
    isEditOpen.value = true;
    try {
        const res = await fetch(`${API_BASE}/tour-packages/${item.id}`, { headers: { Accept: 'application/json' } });
        if (res.ok) {
            const data = await res.json();
            editPkg.value = data?.data || data;
            const tiers = editPkg.value?.pricing_tiers || [];
            const normalized = (Array.isArray(tiers) ? tiers : [])
                .map((t: any) => ({ pax: Number(t.pax), price: Number(t.price) }))
                .filter((t: any) => !isNaN(t.pax) && !isNaN(t.price));
            editTiers.value = normalized;

            // Set guest count based on selected tier or default to current pax
            const guestCount = editTier.value || normalized[0]?.pax || 1;
            editGuestCount.value = guestCount;

            // Initialize guests array
            if (item.guests && Array.isArray(item.guests)) {
                editGuests.value = [...item.guests];
                // Fill in any missing guests up to the guest count
                while (editGuests.value.length < guestCount) {
                    editGuests.value.push({ name: '', age: null });
                }
            } else {
                editGuests.value = Array(guestCount)
                    .fill(null)
                    .map(() => ({ name: '', age: null }));
            }

            // Default to current tier or lowest price
            if (!editTier.value && normalized.length) {
                const lowest = [...normalized].sort((a, b) => a.price - b.price)[0];
                editTier.value = lowest.pax;
                // Update guest count if we changed the tier
                editGuestCount.value = lowest.pax;
                editGuests.value = Array(lowest.pax)
                    .fill(null)
                    .map(() => ({ name: '', age: null }));
            }
        }
    } catch (e) {
        console.error('Failed to load package for edit:', e);
    }
}

function closeEditModal() {
    isEditOpen.value = false;
}

// function saveEditChanges() {
//     if (!editOriginal.value) return;
//     const idx = cartItems.value.findIndex((it) => it.id === editOriginal.value!.id && (it.date || '') === (editOriginal.value!.date || ''));
//     if (idx === -1) return;
//     const tierInfo = editTiers.value.find((t) => t.pax === editTier.value) || { price: cartItems.value[idx].price };
//     const updated = { ...cartItems.value[idx] };
//     updated.date = editDate.value || undefined;
//     if (editTier.value) updated.pax = Number(editTier.value);
//     // Persist bed type for accommodation
//     if (updated.type === 'accommodation') {
//         (updated as any).bed_type = editBedType.value;
//     }
//     updated.price = Number(tierInfo.price) || updated.price;
//     cartItems.value.splice(idx, 1, updated);
//     isEditOpen.value = false;
// }
function saveEditChanges() {
    if (!editOriginal.value) return;

    // Validate all guest names
    for (let i = 0; i < editGuestCount.value; i++) {
        const guest = editGuests.value[i];
        if (!guest.name || guest.name.trim() === '') {
            alert(`Please enter a name for Guest ${i + 1}`);
            return;
        }
        if (!guest.age || isNaN(guest.age) || guest.age < 0) {
            alert(`Please enter a valid age for ${guest.name || `Guest ${i + 1}`}`);
            return;
        }
    }

    const idx = cartItems.value.findIndex((it) => it.id === editOriginal.value!.id && (it.date || '') === (editOriginal.value!.date || ''));
    if (idx === -1) return;
    const tierInfo = editTiers.value.find((t) => t.pax === editTier.value) || { price: cartItems.value[idx].price };

    // //log data before saving.
    // console.log('Original Item:', JSON.parse(JSON.stringify(cartItems.value[idx])));
    // console.log('Edit Date:', editDate.value);
    // console.log('Edit Tier:', editTier.value);
    // console.log('Edit Guests:', JSON.parse(JSON.stringify(editGuests.value.slice(0, editGuestCount.value))));
    // console.log('Tier Info:', tierInfo);
    // console.log('Edit Bed Type:', editBedType.value);

    const updated = {
        ...cartItems.value[idx],
        date: editDate.value || undefined,
        guests: [...editGuests.value].slice(0, editGuestCount.value), // Save only the relevant guests
        price: Number(tierInfo.price) || cartItems.value[idx].price,
    };

    if (editTier.value) {
        updated.pax = Number(editTier.value);
    }

    // Persist bed type for accommodation
    if (updated.type === 'accommodation') {
        (updated as any).bed_type = editBedType.value;
    }

    cartItems.value.splice(idx, 1, updated);
    isEditOpen.value = false;
}

// Add a watcher for when the tier changes
watch(editTier, (newTier) => {
    if (newTier) {
        const guestCount = Number(newTier) || 1;
        editGuestCount.value = guestCount;

        // Ensure we have the right number of guest entries
        while (editGuests.value.length < guestCount) {
            editGuests.value.push({ name: '', age: null });
        }
        editGuests.value = editGuests.value.slice(0, guestCount);
    }
});

function proceedToBooking() {
    if (selectedCount.value === 0) {
        alert('Please select at least one item to book.');
        return;
    }

    // Build selected row list by precise cartItemId (more robust than base id/date)
    // const selectionMap: Record<string, number> = {}; // old grouped approach (by id+date)
    // Persist exact selected rows instead
    try {
        const selectedIds: string[] = expandedItems.value
            .filter((row) => selectedKeys.value.has(itemKey(row)))
            .map((row) => row.cartItemId)
            .filter((id) => !!id);
        // localStorage key to read on booking page
        localStorage.setItem('cartBookingSelectionIds', JSON.stringify(selectedIds));
    } catch (e) {
        console.warn('Failed to persist selection for booking:', e);
    }

    // Navigate to cart booking page
    router.visit('/cart-booking');
}

function formatDate(dateString: string): string {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    return date.toLocaleDateString('en-US', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
    });
}

function getPackageImage(pkg: any): string {
    if (pkg.featured_image?.full_url) return pkg.featured_image.full_url;
    if (pkg.images?.[0]?.full_url) return pkg.images[0].full_url;
    if (pkg.images?.[0]?.url) return pkg.images[0].url;
    return '/images/logo_blue.png';
}

function getDestinationImage(dest: any): string {
    if (dest.featured_image?.full_url) return dest.featured_image.full_url;
    if (dest.images?.[0]?.full_url) return dest.images[0].full_url;
    if (dest.images?.[0]?.url) return dest.images[0].url;
    return '/images/logo_blue.png';
}

function getLowestPrice(pricingTiers: any) {
    try {
        const tiers = typeof pricingTiers === 'string' ? JSON.parse(pricingTiers) : pricingTiers;
        if (Array.isArray(tiers) && tiers.length > 0) {
            const prices = tiers.map((t: any) => Number(t?.price)).filter((p: number) => !isNaN(p));
            return prices.length ? Math.min(...prices) : 0;
        }
    } catch {}
    return 0;
}

function formatPriceNoDecimals(value: number) {
    const amount = Math.floor(Number(value) || 0);
    return `₱${amount.toLocaleString()}`;
}

// Expand items so each quantity is rendered as its own row
const expandedItems = computed(() => {
    return cartItems.value.flatMap((it) => Array.from({ length: it.quantity }, (_, idx) => ({ ...it, _row: idx + 1 })));
});

// Selection logic for expanded cart items
const selectedKeys = ref<Set<string>>(new Set());
onMounted(() => {
    // Select all rows by default when items exist
    selectedKeys.value = new Set(expandedItems.value.map((it) => itemKey(it)));
});

// Keep selection synced when cart changes (auto-select new rows)
watch(
    expandedItems,
    (rows) => {
        const current = new Set(selectedKeys.value);
        let changed = false;
        for (const r of rows) {
            const k = itemKey(r);
            if (!current.has(k)) {
                current.add(k);
                changed = true;
            }
        }
        if (changed) selectedKeys.value = current;
    },
    { deep: true },
);

function itemKey(item: any): string {
    return `${item.id}-${item.date || ''}-${item._row || 1}`;
}

function isSelected(key: string): boolean {
    return selectedKeys.value.has(key);
}

function toggleSelect(key: string) {
    const set = new Set(selectedKeys.value);
    if (set.has(key)) set.delete(key);
    else set.add(key);
    selectedKeys.value = set;
}

const selectedCount = computed(() => {
    return expandedItems.value.filter((it) => selectedKeys.value.has(itemKey(it))).length;
});

const selectedTotal = computed(() => {
    return expandedItems.value.filter((it) => selectedKeys.value.has(itemKey(it))).reduce((total, it) => total + it.price * it.pax, 0);
});

function removeOne(rowItem: any) {
    // Find the base item and decrement quantity
    const base = cartItems.value.find((it) => it.id === rowItem.id && (it.date || '') === (rowItem.date || ''));
    if (!base) return;
    const newQty = base.quantity - 1;
    updateQuantity(base.id, newQty, base.date);
}

// Horizontal scroll controls
function scrollRow(rowRef: any, dir: number) {
    const el: HTMLElement | null = rowRef?.value ?? rowRef ?? null;
    if (!el) return;
    const card = el.querySelector('.w-64') as HTMLElement | null;
    const amount = (card?.offsetWidth || 280) + 16; // width + gap
    el.scrollBy({ left: amount * dir, behavior: 'smooth' });
}

watch(
    () => isEditOpen.value,
    (open) => {
        if (open) {
            document.body.classList.add('overflow-hidden');
            document.documentElement.classList.add('overflow-hidden');
        } else {
            document.body.classList.remove('overflow-hidden');
            document.documentElement.classList.remove('overflow-hidden');
        }
    },
    { immediate: true },
);
</script>

<style scoped>
.line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.no-scrollbar {
    -ms-overflow-style: none;
    /* IE and Edge */
    scrollbar-width: none;
    /* Firefox */
}

.no-scrollbar::-webkit-scrollbar {
    display: none;
    /* Chrome, Safari, Opera */
}

.modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.4);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 50;
    overflow: hidden;
}

.modal-card {
    width: 100%;
    max-width: 75rem;
    max-height: 90vh;
    overflow-y: auto;
    background: white;
    border-radius: 0.75rem;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}
</style>
