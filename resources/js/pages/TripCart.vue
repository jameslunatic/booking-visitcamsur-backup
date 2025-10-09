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
                    <h1 class="mb-2 text-lg font-bold text-slate-900 md:text-xl">Trip Cart</h1>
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
                                    <h3 class="line-clamp-2 font-semibold text-slate-900">{{ item.title }}</h3>
                                    <div class="mt-2 space-y-1 text-sm text-slate-700">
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
                                        <div class="text-xs text-slate-500">{{ formatPriceNoDecimals(item.price) }} per person × {{ item.pax }}</div>
                                </div>

                                <!-- Action Buttons -->
                                <div class="flex flex-col gap-2">
                                    <button @click="removeOne(item)" class="p-2 text-slate-500 hover:text-red-500">
                                        <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                            <path
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                            />
                                        </svg>
                                    </button>
                                    <button @click="openEditModal(item)" class="p-2 text-slate-500 hover:text-blue-500">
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
                                    <div class="text-sm text-slate-700">
                                        Subtotal ({{ selectedCount }} item{{ selectedCount !== 1 ? 's' : '' }} selected)
                                    </div>
                                    <div class="text-xl font-bold text-slate-900">{{ formatPriceNoDecimals(selectedTotal) }}</div>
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
<<<<<<< Updated upstream
                        <div class="flex justify-center">
=======
                        <div class="mx-auto mb-4 h-16 w-16 text-slate-400 sm:h-24 sm:w-24">
>>>>>>> Stashed changes
                            <!-- <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m6 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01"
                                />
                            </svg> -->
<<<<<<< Updated upstream
                            <svg width="345" height="214" class="" viewBox="0 0 345 214" fill="none" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
                            <rect width="345" height="214" fill="url(#pattern0_663_454)"/>
                            <defs>
                            <pattern id="pattern0_663_454" patternContentUnits="objectBoundingBox" width="1" height="1">
                            <use xlink:href="#image0_663_454" transform="scale(0.00289855 0.0046729)"/>
                            </pattern>
                            <image id="image0_663_454" width="345" height="214" preserveAspectRatio="none" xlink:href="data:image/png;base64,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"/>
                            </defs>
=======
                            <svg class="h-full w-full" viewBox="0 0 145 131" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    fill-rule="evenodd"
                                    clip-rule="evenodd"
                                    d="M144.33 30.792L131.842 83.975C131.677 84.6785 131.375 85.3425 130.954 85.9293C130.532 86.5161 129.999 87.0141 129.385 87.3948C128.771 87.7756 128.088 88.0316 127.375 88.1483C126.662 88.265 125.933 88.2401 125.23 88.075C125.115 88.048 125.014 87.996 124.903 87.962C124.768 87.972 124.638 88.003 124.503 88.003H42.503C41.8822 87.9965 41.2671 87.8842 40.684 87.671C39.4187 87.6899 38.1856 87.2719 37.1927 86.4875C36.1997 85.7031 35.5076 84.6003 35.233 83.365L19.131 11H5.5C4.04131 11 2.64237 10.4205 1.61092 9.38908C0.579466 8.35763 0 6.95869 0 5.5C0 4.04131 0.579466 2.64237 1.61092 1.61092C2.64237 0.579466 4.04131 0 5.5 0H22.5C23.9267 0.123663 25.2914 0.639655 26.443 1.49088C27.5946 2.3421 28.4882 3.49535 29.025 4.823L33.292 24H138.5C138.661 24 138.812 24.034 138.969 24.047C139.8 24.0377 140.623 24.2186 141.373 24.5757C142.124 24.9328 142.783 25.4567 143.3 26.1075C143.817 26.7582 144.179 27.5186 144.358 28.3305C144.536 29.1424 144.527 29.9843 144.33 30.792ZM35.739 35L45.084 77H122.184L132.047 35H35.747H35.739ZM49 95C52.5601 95 56.0402 96.0557 59.0003 98.0335C61.9603 100.011 64.2675 102.823 65.6298 106.112C66.9922 109.401 67.3487 113.02 66.6541 116.512C65.9596 120.003 64.2453 123.211 61.7279 125.728C59.2106 128.245 56.0033 129.96 52.5116 130.654C49.02 131.349 45.4008 130.992 42.1117 129.63C38.8226 128.267 36.0114 125.96 34.0336 123C32.0557 120.04 31 116.56 31 113C31 108.226 32.8964 103.648 36.2721 100.272C39.6477 96.8964 44.2261 95 49 95ZM49 120.02C50.3884 120.02 51.7457 119.608 52.9001 118.837C54.0545 118.066 54.9543 116.969 55.4856 115.686C56.017 114.404 56.156 112.992 55.8851 111.63C55.6143 110.269 54.9456 109.018 53.9639 108.036C52.9821 107.054 51.7313 106.386 50.3695 106.115C49.0078 105.844 47.5963 105.983 46.3136 106.514C45.0308 107.046 43.9345 107.945 43.1631 109.1C42.3917 110.254 41.98 111.612 41.98 113C41.98 114.862 42.7196 116.647 44.0361 117.964C45.3526 119.28 47.1382 120.02 49 120.02ZM114 95C117.56 95 121.04 96.0557 124 98.0335C126.96 100.011 129.267 102.823 130.63 106.112C131.992 109.401 132.349 113.02 131.654 116.512C130.96 120.003 129.245 123.211 126.728 125.728C124.211 128.245 121.003 129.96 117.512 130.654C114.02 131.349 110.401 130.992 107.112 129.63C103.823 128.267 101.011 125.96 99.0336 123C97.0557 120.04 96 116.56 96 113C96 108.226 97.8964 103.648 101.272 100.272C104.648 96.8964 109.226 95 114 95ZM114 120.02C115.388 120.02 116.746 119.608 117.9 118.837C119.055 118.066 119.954 116.969 120.486 115.686C121.017 114.404 121.156 112.992 120.8851 111.63C120.614 110.269 119.946 109.018 118.964 108.036C117.982 107.054 116.731 106.386 115.37 106.115C114.008 105.844 112.596 105.983 111.314 106.514C110.031 107.046 108.9345 107.945 108.1631 109.1C107.3927 110.254 106.98 111.612 106.98 113C106.98 114.862 107.72 116.647 109.036 117.964C110.353 119.28 112.1382 120.02 114 120.02Z"
                                    fill="currentColor"
                                />
>>>>>>> Stashed changes
                            </svg>
                        </div>
                        <h3 class="mb-2 text-lg font-medium text-slate-900">Your cart is empty</h3>
                        <p class="mb-1 text-slate-700">Checkout some packages below</p>
                        <p class="mb-4 text-slate-500">you might find just what you're looking for!</p>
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
                                        <h3 class="line-clamp-2 text-sm font-semibold text-slate-900">{{ rec.title }}</h3>
                                        <div class="mt-2 flex items-center gap-1 text-xs text-slate-600">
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
                                        class="absolute bottom-2 left-2 rounded bg-white/90 px-2 py-1 text-xs font-medium text-slate-700 z-10">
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
                    <div class="mb-3 text-base font-semibold text-slate-900">Booking Details</div>

                    <!-- Package Title -->
                    <div class="mb-4 rounded-lg bg-gray-50 p-3">
                        <h3 class="font-medium text-slate-900">{{ editPkg?.title || 'Package' }}</h3>
                    </div>
                    <div class="space-y-4">
                        <div class="grid gap-4 md:grid-cols-2">
                            <div class="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-4">
                                <!-- Date -->
                                <div>
                                    <label class="mb-2 block text-sm font-medium text-slate-700">Select check-in date</label>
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
                                    <div class="mb-2 text-sm font-medium text-slate-700">Bed type</div>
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
                                    <div class="mb-2 text-sm font-medium text-slate-700">Select package</div>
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
                                            <span class="text-sm font-medium text-slate-900">{{ 
                                                tier.pax === 1 ? 'Solo' : `Group of ${tier.pax}`
                                            }}</span>
                                            <span class="ml-auto text-sm font-medium text-slate-600"
                                                >{{ formatPriceNoDecimals(tier.price) }} per person</span
                                            >
                                        </label>
                                        <div v-if="!editTiers.length" class="rounded-lg border border-slate-200 p-3 text-sm text-slate-500">
                                            No packages available
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Guest Names & Ages Section -->
                            <div class="rounded-lg border border-gray-200 bg-white p-4">
                                <h4 class="mb-3 text-sm font-medium text-slate-900">Guest Information</h4>
                                <div class="space-y-4">
                                    <div
                                        v-for="n in editGuestCount"
                                        :key="'guest-' + n"
                                        class="mb-5 flex flex-col gap-2 md:mb-3 md:flex-row md:gap-3"
                                    >
                                        <div class="w-full md:flex-1">
                                            <label :for="'guest-name-' + n" class="mb-1 block text-xs text-slate-500">Guest {{ n }} Name</label>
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
                                            <label :for="'guest-age-' + n" class="mb-1 block text-xs text-slate-500">Age</label>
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
                                <span class="text-sm font-medium text-slate-700">Total Amount</span>
                                <span class="text-lg font-bold text-blue-600">{{ formatPriceNoDecimals(editTotalAmount) }}</span>
                            </div>
                        </div>
                    </div>
                    <div class="mt-4 flex justify-end gap-2">
                        <button
                            @click="closeEditModal"
                            class="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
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
