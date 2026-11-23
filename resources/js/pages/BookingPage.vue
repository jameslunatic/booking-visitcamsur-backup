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
            <Head :title="$t('meta.booking.title')" />

            <AppHeader :user="user" :isLoading="isLoadingUser" overlay :on-light="false" />

            <!-- <CategoryIcons /> -->
            <main v-if="!loadError" class="flex-1">
                <div class="container mx-auto max-w-6xl px-4 py-4 md:py-6">
                    <!-- Breadcrumb -->
                    <nav class="mb-3 text-xs text-gray-500 md:mb-4 md:text-sm" :aria-label="$t('common.breadcrumb')">
                        <span>{{ isAccommodation ? $t('nav.stayAndPackages') : $t('nav.tourPackages') }}</span>
                        <template v-if="packageData?.category">
                            <span class="mx-1">&gt;</span>
                            <span>{{ packageData.category }}</span>
                        </template>
                        <template v-if="packageData?.title">
                            <span class="mx-1">&gt;</span>
                            <span>{{ packageData.title }}</span>
                        </template>
                    </nav>

                    <!-- Page Title -->
                    <h1 class="mb-4 text-xl font-bold text-gray-900 md:mb-6 md:text-2xl">{{ $t('booking.packageSelection') }}</h1>

                    <!-- Package Image/Name and Booking Details Row -->
                    <div
                        class="grid grid-cols-1 gap-4 md:mb-4 md:gap-6 lg:grid-cols-1"
                        :class="{
                            'lg:grid-cols-2': !isWakefestPackage,
                            'lg:grid-cols-1': isWakefestPackage,
                        }"
                    >
                        <!-- Left Column: Package Image and Name -->
                        <div class="flex h-full flex-col overflow-hidden rounded-lg border-gray-200 bg-white md:rounded-xl">
                            <img
                                :src="getImageUrl(packageData?.images?.[0])"
                                :alt="packageData?.title || 'Package Image'"
                                class="h-40 w-full object-cover object-top md:h-100"
                                @error="onImageError"
                            />
                            <div class="items-center p-4 md:p-6">
                                <h3 class="text-lg font-semibold text-gray-900 md:text-2xl">
                                    <span>{{ packageData?.title ?? '' }}</span>
                                </h3>
                            </div>
                            <div class="p-4 md:px-6">
                                <h3 class="text-sm font-normal text-gray-900 md:text-base">
                                    <span>{{ packageData?.description ?? '' }}</span>
                                </h3>
                            </div>
                        </div>
                        <div v-if="isWakefestPackage" class="flex flex-col rounded-lg border border-gray-200 bg-white p-6 md:rounded-xl">
                            <h2 class="mb-3 text-xl font-semibold text-gray-900 md:mb-6 md:text-xl">{{ $t('booking.registrationProcess') }}</h2>
                            <div class="flex flex-col items-center gap-6 md:flex-row">
                                <div>
                                    <a href="https://docs.google.com/forms/d/e/1FAIpQLSfAmmxM5tBNygfiWkMJRENZFzVDgtl4GDMBCKSOZP50mbIatQ/viewform">
                                        <img
                                            :src="getImageUrl(packageData?.images?.[1])"
                                            :alt="packageData?.title || 'Package Image'"
                                            class="h-50 w-full md:-mt-5 md:h-50"
                                            @error="onImageError"
                                        />
                                    </a>
                                </div>
                                <div class="h-full w-3/4 items-center text-lg">
                                    {{ $t('booking.registrationInstructions') }}
                                </div>
                            </div>
                        </div>

                        <!-- Right Column: Booking Details -->
                        <div class="h-full rounded-lg border border-gray-200 bg-white p-4 md:rounded-xl md:p-6">
                            <h2 class="mb-3 text-base font-semibold text-gray-900 md:mb-4 md:text-lg">{{ $t('booking.details') }}</h2>
                            <div class="space-y-3 md:space-y-4">
                                <!-- Tour Date Selection -->
                                <div v-if="!isAccommodation">
                                    <Info class="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                                    <p>
                                        Please book at least
                                        <strong>{{ packageData?.advance_booking_days ?? 2 }} days in advance.</strong>
                                        Same-day and next-day bookings are not available.
                                    </p>
                                    <label class="mb-2 block text-sm font-medium text-gray-700">{{ $t('booking.selectTourDate') }}</label>
                                    <!-- <label class="mb-2 block text-sm font-medium text-gray-700" v-else>Select Check-in Date</label> -->
                                    <div class="relative">
                                        <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                            <svg class="h-4 w-4 text-gray-400 md:h-5 md:w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                    stroke-width="2"
                                                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                                />
                                            </svg>
                                        </div>
                                        <input
                                            type="date"
                                            v-model="bookingForm.bookDate"
                                            :min="minimumBookingDate"
                                            class="w-full rounded-lg border border-gray-300 py-2 pr-10 pl-10 text-sm text-gray-700 focus:border-[var(--color-skyblue)] focus:ring-2 focus:ring-[var(--color-skyblue)] md:py-3 md:text-base"
                                            @change="checkAvailability"
                                        />
                                    </div>
                                </div>
                                <div v-else class="mb-3 grid grid-cols-2 gap-4">
                                    <div>
                                        <label class="mb-2 block text-sm font-medium text-gray-700">{{ $t('booking.checkIn') }}</label>
                                        <div class="relative">
                                            <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                                <svg
                                                    class="h-4 w-4 text-gray-400 md:h-5 md:w-5"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        stroke-linecap="round"
                                                        stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                                    />
                                                </svg>
                                            </div>
                                            <input
                                                type="date"
                                                v-model="bookingForm.bookDate"
                                                :min="tomorrowDate"
                                                class="w-full rounded-lg border border-gray-300 py-2 pr-3 pl-10 text-sm text-gray-700 focus:border-[var(--color-skyblue)] focus:ring-2 focus:ring-[var(--color-skyblue)] md:py-3 md:text-base"
                                                @change="checkAvailability"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label class="mb-2 block text-sm font-medium text-gray-700">{{ $t('booking.checkOut') }}</label>
                                        <div class="relative">
                                            <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                                <svg
                                                    class="h-4 w-4 text-gray-400 md:h-5 md:w-5"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        stroke-linecap="round"
                                                        stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                                    />
                                                </svg>
                                            </div>
                                            <input
                                                type="date"
                                                v-model="bookingForm.checkOutDate"
                                                :min="bookingForm.bookDate || tomorrowDate"
                                                :disabled="!isDynamicDuration"
                                                :class="[
                                                    'w-full rounded-lg border border-gray-300 py-2 pr-3 pl-10 text-sm text-gray-700 focus:border-[var(--color-skyblue)] focus:ring-2 focus:ring-[var(--color-skyblue)] md:py-3 md:text-base',
                                                    !isDynamicDuration ? 'cursor-not-allowed bg-gray-100 text-gray-400' : '',
                                                ]"
                                                @change="checkAvailability"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <div v-if="isAccommodation" class="space-y-2">
                                        <div v-if="isWakefestPackage"></div>
                                        <div v-else>
                                            <label class="mb-2 block text-sm font-medium text-gray-700">{{
                                                isAccommodation ? $t('booking.bedType') : $t('booking.packageType')
                                            }}</label>
                                            <label
                                                class="flex cursor-pointer items-center gap-3 rounded-lg border border-gray-200 p-3 transition-colors hover:border-[var(--color-skyblue)] hover:bg-[var(--color-skyblue-light)]/40"
                                            >
                                                <input
                                                    type="radio"
                                                    value="queen"
                                                    v-model="bedType"
                                                    class="peer hidden h-4 w-4 border-gray-300 text-[var(--color-skyblue)] focus:border-[var(--color-skyblue)] focus:ring-[var(--color-skyblue)]"
                                                />
                                                <div
                                                    class="flex h-6 w-6 items-center justify-center rounded-full border border-gray-400 peer-checked:border-[var(--color-skyblue)] peer-checked:bg-[var(--color-skyblue-dark)]"
                                                >
                                                    <svg
                                                        class="h-4 w-4 transition-opacity duration-200"
                                                        fill="white"
                                                        stroke="white"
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
                                                <span class="text-sm font-medium text-gray-900">{{ $t('booking.queenBed') }}</span>
                                            </label>
                                            <label
                                                class="flex cursor-pointer items-center gap-3 rounded-lg border border-gray-200 p-3 transition-colors hover:border-[var(--color-skyblue)] hover:bg-[var(--color-skyblue-light)]/40"
                                            >
                                                <input
                                                    type="radio"
                                                    value="twin"
                                                    v-model="bedType"
                                                    class="peer hidden h-4 w-4 border-gray-300 text-[var(--color-skyblue)] focus:border-[var(--color-skyblue)] focus:ring-[var(--color-skyblue)]"
                                                />
                                                <div
                                                    class="flex h-6 w-6 items-center justify-center rounded-full border border-gray-400 peer-checked:border-[var(--color-skyblue)] peer-checked:bg-[var(--color-skyblue-dark)]"
                                                >
                                                    <svg
                                                        class="h-4 w-4 transition-opacity duration-200"
                                                        fill="white"
                                                        stroke="white"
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
                                                <span class="text-sm font-medium text-gray-900">{{ $t('booking.twinBed') }}</span>
                                            </label>
                                        </div>
                                    </div>
                                    <div v-else class="space-y-2">
                                        <label
                                            v-for="tier in pricingTiers"
                                            :key="tier.pax"
                                            class="flex cursor-pointer items-center gap-3 rounded-lg border border-gray-200 p-3 transition-colors hover:border-[var(--color-skyblue)] hover:bg-[var(--color-skyblue-light)]/40"
                                        >
                                            <input
                                                type="radio"
                                                :value="tier.pax"
                                                v-model="selectedTier"
                                                @change="trackSelectedTier"
                                                class="peer hidden h-4 w-4 border-gray-300 text-[var(--color-skyblue)] focus:border-[var(--color-skyblue)] focus:ring-[var(--color-skyblue)]"
                                            />
                                            <div
                                                class="flex h-6 w-6 items-center justify-center rounded-full border border-gray-400 peer-checked:border-[var(--color-skyblue)] peer-checked:bg-[var(--color-skyblue-dark)]"
                                            >
                                                <svg
                                                    class="h-4 w-4 transition-opacity duration-200"
                                                    fill="white"
                                                    stroke="white"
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
                                            <span class="mr-auto text-[10px] font-medium text-gray-900 md:mr-15 md:text-base xl:mr-20">
                                                {{ tier.pax === 1 ? $t('booking.solo') : $t('booking.groupOf', { count: tier.pax }) }}
                                            </span>
                                            <span class="mr-auto flex gap-3.5">
                                                <span v-for="i in tier.pax" :key="i" class="-mx-3 flex items-center">
                                                    <img
                                                        src="/images/Group.svg"
                                                        alt="people icon"
                                                        class="h-4 w-4 md:h-5 md:w-5"
                                                        @error="onImageError"
                                                    />
                                                </span>
                                            </span>
                                            <div v-if="isWinterPackage">
                                                <span class="ml-auto text-[10px] font-medium text-gray-600 md:text-sm">
                                                    $ {{ tier.price?.toLocaleString() }}
                                                    <span class="text-[10px] text-gray-500 md:text-sm">{{ $t('common.perPerson') }}</span>
                                                </span>
                                            </div>
                                            <div v-else>
                                                <span class="ml-auto font-bold text-gray-600 md:text-sm">
                                                    ₱ {{ ((tier.price ?? 0) * (tier.pax ?? 0)).toLocaleString() }}
                                                    <span class="text- font-medium text-gray-500 md:text-sm">
                                                        {{ $t('booking.totalPackage') }}
                                                    </span>
                                                </span>
                                                <!-- <span class="ml-auto text-[10px] font-medium text-gray-600 md:text-sm">
                                                    ₱ {{ tier.price?.toLocaleString() }}
                                                    <span class="text-[10px] text-gray-500 md:text-sm">{{ $t('common.perPerson') }}</span>
                                                </span> -->
                                            </div>
                                        </label>
                                        <div v-if="pricingTiers.length === 0" class="rounded-lg border border-gray-200 p-3 text-sm text-gray-500">
                                            {{ $t('booking.noPackageOptions') }}
                                        </div>
                                    </div>
                                </div>

                                <!-- Age Selection -->
                                <div>
                                    <div v-if="isWakefestPackage"></div>
                                    <div v-else>
                                        <label class="mb-2 block text-sm font-medium text-gray-700">{{ $t('booking.ageSelection') }}</label>
                                        <div v-if="isAccommodation">
                                            <div class="mb-3 text-sm text-gray-600">
                                                {{ $t('booking.selected') }}
                                                <span class="font-bold text-[var(--color-skyblue)]">
                                                    {{ packageData?.number_of_days ?? 0 }}
                                                    {{ (packageData?.number_of_days ?? 0) > 1 ? $t('common.days') : $t('common.day') }},
                                                    {{ packageData?.number_of_nights ?? 0 }}
                                                    {{ (packageData?.number_of_nights ?? 0) > 1 ? $t('common.nights') : $t('common.night') }}
                                                </span>
                                                <span v-if="packageData?.number_of_pax">
                                                    | {{ $t('booking.maxGuests') }} {{ packageData?.number_of_pax }}</span
                                                >
                                            </div>
                                        </div>
                                        <div v-else class="mb-3 text-sm text-gray-600">
                                            {{ ageSelectionDisplay }}
                                        </div>
                                        <div
                                            id="guest-count-section"
                                            :class="[
                                                'flex flex-col gap-4 rounded-xl border bg-white p-4 shadow-lg',
                                                guestCountError ? 'border-red-400' : 'border-blue-100',
                                            ]"
                                        >
                                            <div class="flex items-center justify-between">
                                                <div>
                                                    <span class="text-base font-bold text-black md:text-lg">{{ $t('booking.adult') }}</span>
                                                    <span class="block text-xs text-gray-500">{{ $t('booking.adultAge') }}</span>
                                                </div>
                                                <div class="flex items-center gap-2">
                                                    <button
                                                        @click="decrement('adult')"
                                                        class="rounded-full bg-[var(--color-skyblue)]/10 px-3 py-1 text-lg font-bold text-[var(--color-skyblue)] transition hover:bg-[var(--color-skyblue-dark)]/20 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-300"
                                                        :disabled="guestCounts.adult === 0"
                                                    >
                                                        -
                                                    </button>
                                                    <span class="w-8 text-center text-lg font-bold text-black">{{ guestCounts.adult }}</span>
                                                    <!-- <pre>{{ guestCounts }}</pre> -->
                                                    <button
                                                        @click="increment('adult')"
                                                        class="rounded-full bg-[var(--color-skyblue)]/10 px-3 py-1 text-lg font-bold text-[var(--color-skyblue)] transition hover:bg-[var(--color-skyblue-dark)]/20 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-300"
                                                        :disabled="
                                                            isAccommodation
                                                                ? totalGuests >= (packageData?.number_of_pax || selectedTier)
                                                                : totalGuests >= selectedTier
                                                        "
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </div>
                                            <div class="flex items-center justify-between">
                                                <div>
                                                    <span class="text-base font-bold text-black md:text-lg">{{ $t('booking.children') }}</span>
                                                    <span class="block text-xs text-gray-500">{{ $t('booking.childAge') }}</span>
                                                </div>
                                                <div class="flex items-center gap-2">
                                                    <button
                                                        @click="decrement('child')"
                                                        class="rounded-full bg-[var(--color-skyblue)]/10 px-3 py-1 text-lg font-bold text-[var(--color-skyblue)] transition hover:bg-[var(--color-skyblue-dark)]/20 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-300"
                                                        :disabled="guestCounts.child === 0"
                                                    >
                                                        -
                                                    </button>
                                                    <span class="w-8 text-center text-lg font-bold text-black">{{ guestCounts.child }}</span>
                                                    <button
                                                        @click="increment('child')"
                                                        class="rounded-full bg-[var(--color-skyblue)]/10 px-3 py-1 text-lg font-bold text-[var(--color-skyblue)] transition hover:bg-[var(--color-skyblue-dark)]/20 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-300"
                                                        :disabled="
                                                            isAccommodation
                                                                ? totalGuests >= (packageData?.number_of_pax || selectedTier)
                                                                : totalGuests >= selectedTier
                                                        "
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </div>
                                            <div class="flex items-center justify-between">
                                                <div>
                                                    <span class="text-base font-bold text-black md:text-lg">{{ $t('booking.senior') }}</span>
                                                    <span class="block text-xs text-gray-500">{{ $t('booking.seniorAge') }}</span>
                                                </div>
                                                <div class="flex items-center gap-2">
                                                    <button
                                                        @click="decrement('senior')"
                                                        class="rounded-full bg-[var(--color-skyblue)]/10 px-3 py-1 text-lg font-bold text-[var(--color-skyblue)] transition hover:bg-[var(--color-skyblue-dark)]/20 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-300"
                                                        :disabled="guestCounts.senior === 0"
                                                    >
                                                        -
                                                    </button>
                                                    <span class="w-8 text-center text-lg font-bold text-black">{{ guestCounts.senior }}</span>
                                                    <button
                                                        @click="increment('senior')"
                                                        class="rounded-full bg-[var(--color-skyblue)]/10 px-3 py-1 text-lg font-bold text-[var(--color-skyblue)] transition hover:bg-[var(--color-skyblue-dark)]/20 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-300"
                                                        :disabled="
                                                            isAccommodation
                                                                ? totalGuests >= (packageData?.number_of_pax || selectedTier)
                                                                : totalGuests >= selectedTier
                                                        "
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </div>
                                            <div
                                                v-if="guestCountError"
                                                class="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600"
                                            >
                                                {{ guestCountError }}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <!-- Availability Status -->
                                <div class="mt-3" v-if="bookingForm.bookDate">
                                    <div
                                        class="flex items-center gap-3 rounded-lg border p-3 font-semibold shadow-sm"
                                        :class="{
                                            // Age selection error takes priority
                                            'border-red-250 bg-red-50': totalGuests === 0 || guestError,
                                            'border-green-200 bg-green-50': availabilityStatus === 'Available' && !guestError && totalGuests !== 0,
                                            'border-red-200 bg-red-50': availabilityStatus === 'Unavailable' && !guestError && totalGuests !== 0,
                                            'border-blue-200 bg-[var(--color-skyblue)]/10':
                                                availabilityStatus === 'Checking...' && !guestError && totalGuests !== 0,
                                        }"
                                    >
                                        <div
                                            class="flex h-6 w-6 items-center justify-center rounded-full shadow"
                                            :class="{
                                                'bg-red-600': totalGuests === 0 || guestError,
                                                'bg-green-500': availabilityStatus === 'Available' && !guestError && totalGuests !== 0,
                                                'bg-red-500': availabilityStatus === 'Unavailable' && !guestError && totalGuests !== 0,
                                                'bg-[var(--color-skyblue)]': availabilityStatus === 'Checking...' && !guestError && totalGuests !== 0,
                                                'bg-gray-300':
                                                    !['Available', 'Unavailable', 'Checking...'].includes(availabilityStatus) &&
                                                    !guestError &&
                                                    totalGuests !== 0,
                                            }"
                                        >
                                            <!-- Icon: show warning for age selection error, guest error, else check/x -->
                                            <svg
                                                v-if="(!isWakefestPackage && totalGuests === 0) || guestError"
                                                class="h-3 w-3"
                                                fill="none"
                                                stroke="white"
                                                stroke-width="6"
                                                viewBox="0 0 24 24"
                                            >
                                                <path d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                            <svg v-else class="h-3 w-3" fill="none" stroke="white" stroke-width="6" viewBox="0 0 24 24">
                                                <path v-if="availabilityStatus === 'Available'" d="M5 13l4 4L19 7" />
                                                <path v-else d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </div>
                                        <span
                                            class="text-sm font-medium"
                                            :class="{
                                                'text-red-600': totalGuests === 0 || guestError,
                                                'text-green-700': availabilityStatus === 'Available' && !guestError && totalGuests !== 0,
                                                'text-red-700': availabilityStatus === 'Unavailable' && !guestError && totalGuests !== 0,
                                                'text-[var(--color-skyblue)]':
                                                    availabilityStatus === 'Checking...' && !guestError && totalGuests !== 0,
                                            }"
                                        >
                                            {{ guestError || availabilityStatusDisplay }}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Contact Information Forms - Full Width Gray Background -->
                <div class="mb-4 md:mb-6">
                    <div class="container mx-auto max-w-6xl px-4">
                        <div
                            class="grid grid-cols-1 gap-4 md:gap-6"
                            :class="{
                                'lg:grid-cols-1': isWakefestPackage,
                                'lg:grid-cols-2': !isWakefestPackage,
                            }"
                        >
                            <!-- Group Contact Person -->
                            <div class="rounded-lg border border-gray-200 bg-white p-4 md:rounded-xl md:p-6">
                                <h2 class="mb-3 text-base font-semibold text-gray-900 md:mb-4 md:text-lg">
                                    {{ isWakefestPackage ? $t('booking.contactPerson') : $t('booking.groupContactPerson') }}
                                </h2>
                                <div class="space-y-3 md:space-y-4">
                                    <!-- First Name -->
                                    <div>
                                        <label class="mb-2 block text-sm font-medium text-gray-700">{{ $t('booking.firstName') }}</label>
                                        <input
                                            ref="firstNameInput"
                                            type="text"
                                            v-model="bookingForm.contactPerson.first_name"
                                            class="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 focus:border-[var(--color-skyblue)] focus:ring-2 focus:ring-blue-500 md:py-3 md:text-base"
                                            :placeholder="$t('booking.firstNamePlaceholder')"
                                        />
                                        <a v-if="contactErrors.first_name" class="mt-1 block text-xs text-red-600">{{ contactErrors.first_name }}</a>
                                    </div>

                                    <!-- Last Name -->
                                    <div>
                                        <label class="mb-2 block text-sm font-medium text-gray-700">{{ $t('booking.lastName') }}</label>
                                        <input
                                            ref="lastNameInput"
                                            type="text"
                                            v-model="bookingForm.contactPerson.last_name"
                                            class="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 focus:border-[var(--color-skyblue)] focus:ring-2 focus:ring-blue-500 md:py-3 md:text-base"
                                            :placeholder="$t('booking.lastNamePlaceholder')"
                                        />
                                        <a v-if="contactErrors.last_name" class="mt-1 block text-xs text-red-600">{{ contactErrors.last_name }}</a>
                                    </div>
                                    <div>
                                        <label class="mb-2 block text-sm font-medium text-gray-700">{{ $t('booking.email') }}</label>
                                        <input
                                            ref="emailInput"
                                            type="email"
                                            v-model="bookingForm.contactPerson.email"
                                            class="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 focus:border-[var(--color-skyblue)] focus:ring-2 focus:ring-blue-500 md:py-3 md:text-base"
                                            :placeholder="$t('booking.emailPlaceholder')"
                                        />
                                        <a v-if="contactErrors.email" class="mt-1 block text-xs text-red-600">{{ contactErrors.email }}</a>
                                    </div>
                                    <div>
                                        <label class="mb-2 block text-sm font-medium text-gray-700">{{ $t('booking.contactNo') }}</label>
                                        <div class="flex">
                                            <div class="flex items-center rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 px-6 py-2">
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger class="flex h-10 w-10 cursor-pointer items-center justify-center">
                                                        <img
                                                            :src="`https://flagcdn.com/w20/${selectCountryCode.code.toLowerCase()}.png`"
                                                            alt="Philippines"
                                                            class="mr-2 h-2 w-4 md:h-4 md:w-6"
                                                            @error="onImageError"
                                                        />
                                                        <span class="text-xs text-gray-700 md:text-sm">+{{ selectCountryCode.dial }}</span>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent class="w-40">
                                                        <div class="sticky top-0 z-10 bg-white">
                                                            <input
                                                                type="text"
                                                                v-model="countryCodeSearch"
                                                                :placeholder="$t('booking.searchCountry')"
                                                                class="h-full w-full rounded border border-gray-300 px-2 py-1 text-sm focus:border-[var(--color-skyblue)] focus:ring-2 focus:ring-blue-500"
                                                            />
                                                        </div>
                                                        <div>
                                                            <DropdownMenuItem
                                                                v-for="area in filteredCountryCodes"
                                                                :key="area.code"
                                                                class="cursor-pointer hover:bg-gray-50"
                                                                @click="selectCountry(area)"
                                                            >
                                                                <div class="my-2 flex items-center gap-3">
                                                                    <img
                                                                        :src="`https://flagcdn.com/w20/${area.code.toLowerCase()}.png`"
                                                                        :alt="area.name"
                                                                        class="h-3 w-5 md:h-4 md:w-6"
                                                                        @error="onImageError"
                                                                    />
                                                                    <span class="text-xs text-gray-700">+{{ area.dial }}</span>
                                                                    <span class="truncate text-xs text-gray-700">{{ area.name }}</span>
                                                                </div>
                                                            </DropdownMenuItem>
                                                        </div>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </div>
                                            <input
                                                ref="mobileNoInput"
                                                type="tel"
                                                v-model="bookingForm.contactPerson.mobile_no"
                                                class="block w-full rounded-r-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 focus:border-[var(--color-skyblue)] focus:ring-2 focus:ring-blue-500 md:py-3 md:text-base"
                                                placeholder="9XXXXXXXXX"
                                                pattern="9[0-9]{9}"
                                                :maxlength="maxInputLength"
                                            />
                                        </div>
                                    </div>
                                    <div class="flex items-center">
                                        <input
                                            type="checkbox"
                                            v-model="bookingForm.sameAsAccount"
                                            class="h-4 w-4 rounded border-gray-300 text-[var(--color-skyblue)] focus:ring-blue-500"
                                        />
                                        <label class="ml-2 text-sm text-gray-700">{{ $t('booking.sameAsAccount') }}</label>
                                    </div>
                                </div>
                            </div>

                            <!-- Guest Names & Ages -->
                            <div v-if="!isWakefestPackage" class="container mx-auto mb-4 max-w-6xl px-4">
                                <div
                                    v-if="isAccommodation && packageData?.has_shuttle_service !== 0"
                                    class="rounded-lg border border-gray-200 bg-white p-4 md:rounded-xl md:p-6"
                                >
                                    <h2 class="mb-3 text-base font-semibold text-gray-900 md:mb-4 md:text-lg">{{ $t('booking.guestDetails') }}</h2>
                                    <div class="space-y-6">
                                        <div class="">
                                            <div v-for="n in Math.max(totalGuests, 0)" :key="'traveler-' + n" class="flex items-start gap-2">
                                                <div class="flex-1">
                                                    <input
                                                        type="text"
                                                        :class="[
                                                            'w-full rounded-lg border px-3 py-2 text-sm focus:ring-primary',
                                                            travelerErrors[n - 1]?.name
                                                                ? 'border-red-500 focus:border-red-500'
                                                                : 'border-gray-300 focus:border-primary',
                                                        ]"
                                                        :placeholder="n === 1 ? $t('booking.groupContactPerson') : $t('booking.travelerName', { n })"
                                                        :value="ensureTraveler(n - 1).name"
                                                        :readonly="n === 1"
                                                        @input="n > 1 && (ensureTraveler(n - 1).name = ($event.target as HTMLInputElement).value)"
                                                    />

                                                    <p v-if="travelerErrors[n - 1]?.name" class="mt-1 text-xs text-red-600">
                                                        {{ travelerErrors[n - 1].name }}
                                                    </p>
                                                </div>

                                                <div class="w-24">
                                                    <input
                                                        type="number"
                                                        min="1"
                                                        :class="[
                                                            'w-full rounded-lg border px-3 py-2 text-sm focus:ring-primary',
                                                            travelerErrors[n - 1]?.age
                                                                ? 'border-red-500 focus:border-red-500'
                                                                : 'border-gray-300 focus:border-primary',
                                                        ]"
                                                        :placeholder="$t('booking.age')"
                                                        :value="ensureTraveler(n - 1).age ?? ''"
                                                        @input="
                                                            ensureTraveler(n - 1).age = parseInt(($event.target as HTMLInputElement).value) || null
                                                        "
                                                    />

                                                    <p v-if="travelerErrors[n - 1]?.age" class="mt-1 text-xs text-red-600">
                                                        {{ travelerErrors[n - 1].age }}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <!-- Shuttle Service Section -->
                                    <div
                                        v-if="packageData?.has_shuttle_service !== false"
                                        class="rounded-lg border border-gray-200 bg-white p-4 md:w-1/2 md:rounded-xl md:p-6"
                                    >
                                        <h2 class="mb-3 text-base font-semibold text-gray-900 md:mb-4 md:text-lg">
                                            {{ $t('booking.shuttleOption') }}
                                        </h2>
                                        <div class="space-y-6">
                                            <div class="">
                                                <div class="grid grid-cols-1 gap-4">
                                                    <div class="flex items-center justify-between gap-2">
                                                        <div>
                                                            <div>{{ $t('booking.addShuttle', { price: '₱ 800.00' }) }}</div>
                                                        </div>
                                                        <label class="inline-flex cursor-pointer items-center">
                                                            <input
                                                                type="checkbox"
                                                                v-model="shuttleService"
                                                                class="peer sr-only"
                                                                :aria-label="$t('booking.toggleOption')"
                                                            />
                                                            <div
                                                                class="relative h-6 w-11 rounded-full bg-gray-200 transition-colors duration-200 peer-checked:bg-[var(--color-skyblue)] peer-focus:ring-2 peer-focus:ring-[var(--color-skyblue)] after:absolute after:top-1 after:left-1 after:h-4 after:w-4 after:rounded-full after:bg-white after:shadow after:transition-transform after:duration-200 after:content-[''] peer-checked:after:translate-x-4.5"
                                                            ></div>
                                                        </label>
                                                    </div>
                                                    <div v-if="shuttleService" class="mt-2 text-sm text-gray-600">
                                                        {{ $t('booking.shuttleAddedNote', { price: '₱ 800' }) }}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div v-else class="rounded-lg border border-gray-200 bg-white p-4 md:rounded-xl md:p-6">
                                    <h2 class="mb-3 text-base font-semibold text-gray-900 md:mb-4 md:text-lg">{{ $t('booking.guestDetails') }}</h2>
                                    <div class="space-y-6">
                                        <div class="">
                                            <div class="grid grid-cols-1 gap-4">
                                                <div v-for="n in Math.max(totalGuests, 0)" :key="'traveler-' + n" class="flex items-start gap-2">
                                                    <div class="flex-1">
                                                        <input
                                                            type="text"
                                                            :class="[
                                                                'w-full rounded-lg border px-3 py-2 text-sm focus:ring-primary',
                                                                travelerErrors[n - 1]?.name
                                                                    ? 'border-red-500 focus:border-red-500'
                                                                    : 'border-gray-300 focus:border-primary',
                                                            ]"
                                                            :placeholder="
                                                                n === 1 ? $t('booking.groupContactPerson') : $t('booking.travelerName', { n })
                                                            "
                                                            :value="ensureTraveler(n - 1).name"
                                                            :readonly="n === 1"
                                                            @input="n > 1 && (ensureTraveler(n - 1).name = ($event.target as HTMLInputElement).value)"
                                                        />

                                                        <p v-if="travelerErrors[n - 1]?.name" class="mt-1 text-xs text-red-600">
                                                            {{ travelerErrors[n - 1].name }}
                                                        </p>
                                                    </div>

                                                    <div class="w-24">
                                                        <input
                                                            type="number"
                                                            min="1"
                                                            :class="[
                                                                'w-full rounded-lg border px-3 py-2 text-sm focus:ring-primary',
                                                                travelerErrors[n - 1]?.age
                                                                    ? 'border-red-500 focus:border-red-500'
                                                                    : 'border-gray-300 focus:border-primary',
                                                            ]"
                                                            :placeholder="$t('booking.age')"
                                                            :value="ensureTraveler(n - 1).age ?? ''"
                                                            @input="
                                                                ensureTraveler(n - 1).age =
                                                                    parseInt(($event.target as HTMLInputElement).value) || null
                                                            "
                                                        />

                                                        <p v-if="travelerErrors[n - 1]?.age" class="mt-1 text-xs text-red-600">
                                                            {{ travelerErrors[n - 1].age }}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Shuttle Selectors Row -->
                <div v-if="shuttleService" class="container mx-auto mb-4 max-w-6xl px-4">
                    <div class="flex flex-col gap-6 md:flex-row">
                        <!-- Shuttle Service Selection (Left Box) -->
                        <div class="rounded-lg border border-gray-200 bg-white p-4 md:w-1/2 md:rounded-xl md:p-6">
                            <h2 class="mb-3 text-base font-semibold text-gray-900 md:mb-4 md:text-lg">{{ $t('booking.shuttleService') }}</h2>

                            <div class="space-y-4">
                                <div>
                                    <label class="mb-2 block text-sm font-medium text-gray-700">{{ $t('booking.shuttleFrom') }}</label>
                                    <select
                                        v-model="selectedRouteId"
                                        :disabled="!shuttleService"
                                        class="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 focus:border-[var(--color-skyblue)] focus:ring-2 focus:ring-[var(--color-skyblue)] md:py-3 md:text-base"
                                    >
                                        <option :value="null" disabled>{{ $t('booking.selectOrigin') }}</option>
                                        <option v-for="route in validShuttleRoutes" :key="route.id" :value="route.id">
                                            {{ $t('booking.routeFromTo', { origin: route.origin, destination: route.destination }) }}
                                        </option>
                                    </select>
                                </div>

                                <!-- Additional fields displayed if a route is selected -->
                                <div v-if="selectedRouteId" class="space-y-1 text-xs text-gray-500">
                                    <div>
                                        <strong>{{ $t('booking.destination') }}</strong> {{ selectedRouteDetails?.destination }}
                                    </div>
                                    <div>
                                        <strong>{{ $t('booking.baseFare') }}</strong> ₱ {{ selectedRouteDetails?.base_fare }} /
                                        {{ $t('booking.pax') }}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Auto-Assigned Shuttle (Right Box) -->
                        <div class="rounded-lg border border-gray-200 bg-white p-4 md:w-1/2 md:rounded-xl md:p-6">
                            <h2 class="mb-3 text-base font-semibold text-gray-900 md:mb-4 md:text-lg">{{ $t('booking.autoAssignedShuttle') }}</h2>

                            <div class="space-y-3">
                                <div v-if="filteredSchedules.length === 0" class="py-4 text-center text-sm text-gray-400">
                                    {{ $t('booking.chooseRouteHint') }}
                                </div>

                                <label
                                    v-for="sched in filteredSchedules"
                                    :key="sched.id"
                                    :class="[
                                        'flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition-all',
                                        selectedScheduleId === sched.id
                                            ? 'border-blue-600 bg-blue-50/50 ring-2 ring-blue-500/20'
                                            : 'border-gray-200 hover:border-gray-300',
                                    ]"
                                >
                                    <input
                                        type="radio"
                                        :value="sched.id"
                                        v-model="selectedScheduleId"
                                        class="h-5 w-5 border-gray-300 text-blue-600 focus:ring-blue-500"
                                    />

                                    <div class="flex flex-1 items-center justify-between">
                                        <div>
                                            <!-- departure_time parsing can be refined via helpers, e.g., 14:00:00 -> 2:00 PM -->
                                            <div class="text-sm font-semibold text-gray-900 md:text-base">
                                                {{ sched.departure_time }} - {{ sched.label?.split(' - ')[0] || $t('booking.defaultRoute') }}
                                            </div>
                                            <div class="text-xs text-gray-500">{{ $t('booking.maxCapacity', { count: sched.max_capacity }) }}</div>
                                        </div>
                                        <div class="text-right">
                                            <span class="text-base font-bold text-blue-900 md:text-lg">
                                                ₱ {{ selectedRouteDetails?.base_fare }}
                                            </span>
                                            <span class="block text-xs text-gray-500">/ {{ $t('booking.pax') }}</span>
                                        </div>
                                    </div>
                                </label>

                                <!-- Calculation Breakdown Message Summary -->
                                <div v-if="selectedScheduleId && totalGuests > 0" class="pt-2 text-center text-sm text-blue-700 italic">
                                    {{
                                        $t('booking.shuttleWillBeAdded', {
                                            amount: '₱ ' + shuttlePrice.toLocaleString(),
                                            count: totalGuests,
                                            fare: '₱ ' + selectedRouteDetails?.base_fare,
                                        })
                                    }}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="container mx-auto max-w-6xl px-4 pb-10">
                    <!-- Tour Package Summary & Mode of Payment -->
                    <div class="grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-2">
                        <!-- Package Summary -->
                        <div class="rounded-lg border border-gray-200 bg-white p-4 md:rounded-xl md:p-6">
                            <h2 class="mb-3 text-base font-semibold text-gray-900 md:mb-4 md:text-lg">
                                {{ isAccommodation ? $t('booking.accommodationPackage') : $t('booking.tourPackage') }}
                            </h2>
                            <div class="space-y-2 md:space-y-3">
                                <div class="flex justify-between">
                                    <span class="text-sm text-gray-600 md:text-base">{{ $t('booking.summary.package') }}</span>
                                    <span class="text-sm font-medium text-gray-400 md:text-base">
                                        {{ packageData?.title ?? '' }}
                                    </span>
                                </div>
                                <template v-if="isAccommodation">
                                    <div class="flex justify-between">
                                        <span class="text-sm text-gray-600 md:text-base">{{ $t('booking.summary.duration') }}</span>
                                        <span class="text-sm font-medium text-gray-400 md:text-base">
                                            {{
                                                packageData?.duration_text ||
                                                $t('booking.daysNights', {
                                                    days: packageData?.number_of_days || 0,
                                                    nights: packageData?.number_of_nights || 0,
                                                })
                                            }}
                                        </span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-sm text-gray-600 md:text-base">{{ $t('booking.summary.maxPax') }}</span>
                                        <span class="text-sm font-medium text-gray-400 md:text-base">
                                            {{ packageData?.number_of_pax || '—' }}
                                        </span>
                                    </div>
                                </template>
                                <div class="flex justify-between" v-if="!isAccommodation">
                                    <span class="text-sm text-gray-600 md:text-base">{{ $t('booking.summary.location') }}</span>
                                    <span class="text-sm font-medium text-gray-400 md:text-base">
                                        {{ packageData?.location ?? '' }}
                                    </span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-sm text-gray-600 md:text-base">{{ $t('booking.summary.bookDate') }}</span>
                                    <span class="text-sm font-medium text-gray-400 md:text-base">
                                        {{ formatDate(bookingForm.bookDate) || $t('booking.summary.selectDate') }}
                                    </span>
                                </div>
                                <div v-if="!isAccommodation" class="flex justify-between">
                                    <span class="text-sm text-gray-600 md:text-base">{{ $t('booking.summary.time') }}</span>
                                    <span class="text-sm font-medium text-gray-400 md:text-base">{{ tourTimeRange }}</span>
                                </div>

                                <!-- Number of Guests Section -->
                                <div class="mt-3 border-t border-dashed border-gray-300 pt-3">
                                    <div class="flex justify-between">
                                        <span class="text-sm text-gray-600 md:text-base">{{ $t('booking.summary.adults') }}</span>
                                        <span class="text-sm font-medium text-gray-400 md:text-base">{{ guestCounts.adult }}</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-sm text-gray-600 md:text-base">{{ $t('booking.summary.children') }}</span>
                                        <span class="text-sm font-medium text-gray-400 md:text-base">{{ guestCounts.child }}</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-sm text-gray-600 md:text-base">{{ $t('booking.summary.seniors') }}</span>
                                        <span class="text-sm font-medium text-gray-400 md:text-base">{{ guestCounts.senior }}</span>
                                    </div>
                                </div>

                                <div class="mt-3 border-t border-dashed border-gray-300 pt-3">
                                    <div class="flex justify-between">
                                        <span class="text-sm text-gray-600 md:text-base">{{ $t('booking.summary.leadGuest') }}</span>
                                        <span class="text-sm font-medium text-gray-400 md:text-base">
                                            {{ contactPersonFullName || $t('booking.summary.addGuestDetails') }}
                                        </span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-sm text-gray-600 md:text-base">{{ $t('booking.summary.email') }}</span>
                                        <span class="text-sm font-medium text-gray-400 md:text-base">
                                            {{ bookingForm.contactPerson.email || '—' }}
                                        </span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-sm text-gray-600 md:text-base">{{ $t('booking.summary.contact') }}</span>
                                        <span
                                            v-if="bookingForm.contactPerson.mobile_no === ''"
                                            class="text-sm font-medium text-gray-400 md:text-base"
                                        >
                                            —
                                        </span>
                                        <span v-else class="text-sm font-medium text-gray-400 md:text-base">
                                            {{ '+' + selectCountryCode.dial + bookingForm.contactPerson.mobile_no }}
                                        </span>
                                    </div>
                                </div>

                                <div class="mt-3 border-t border-dashed border-gray-300 pt-3">
                                    <template v-if="isAccommodation">
                                        <div class="flex justify-between">
                                            <span class="text-sm text-gray-600 md:text-base">{{ $t('booking.summary.packagePrice') }}</span>
                                            <div v-if="!isWinterPackage">
                                                <span class="text-sm font-medium text-gray-400 md:text-base">
                                                    ₱ {{ basePrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}
                                                </span>
                                            </div>
                                            <div v-else>
                                                <span class="text-sm font-medium text-gray-400 md:text-base">
                                                    $ {{ basePrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}
                                                </span>
                                            </div>
                                        </div>
                                        <div v-if="shuttleService !== false" class="flex justify-between">
                                            <span class="text-sm text-gray-600 md:text-base">{{
                                                $t('booking.summary.shuttle', { count: totalGuests })
                                            }}</span>
                                            <div v-if="!isWinterPackage">
                                                <span class="text-sm font-medium text-gray-400 md:text-base">
                                                    ₱
                                                    {{ shuttlePrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}
                                                </span>
                                            </div>
                                            <div v-else>
                                                <span class="text-sm font-medium text-gray-400 md:text-base">
                                                    $
                                                    {{ shuttlePrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}
                                                </span>
                                            </div>
                                        </div>
                                        <div class="flex justify-between text-base font-bold text-[var(--color-skyblue)] md:text-lg">
                                            <span>{{ $t('booking.summary.totalAmount') }}</span>
                                            <div v-if="!isWinterPackage">
                                                <span>
                                                    ₱ {{ totalPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}
                                                </span>
                                            </div>
                                            <div v-else>
                                                <span>
                                                    $ {{ totalPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}
                                                </span>
                                            </div>
                                        </div>
                                    </template>
                                    <template v-else>
                                        <div class="flex justify-between">
                                            <span class="text-sm text-gray-600 md:text-base">
                                                {{ selectedTier === 1 ? $t('booking.solo') : $t('booking.groupOf', { count: selectedTier }) }}:
                                            </span>
                                            <span class="text-sm font-medium text-gray-400 md:text-base">
                                                ₱ {{ basePrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}
                                            </span>
                                        </div>
                                        <div v-if="shuttleService" class="flex justify-between">
                                            <span class="text-sm text-gray-600 md:text-base">{{
                                                $t('booking.summary.shuttle', { count: totalGuests })
                                            }}</span>
                                            <span class="text-sm font-medium text-gray-400 md:text-base">
                                                ₱ {{ shuttlePrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}
                                            </span>
                                        </div>
                                        <div class="flex justify-between text-base font-bold text-[var(--color-skyblue)] md:text-lg">
                                            <span>{{ $t('booking.summary.totalAmount') }}</span>
                                            <span
                                                >₱
                                                {{ totalPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}</span
                                            >
                                        </div>
                                    </template>
                                </div>
                            </div>
                        </div>

                        <!-- Mode of Payment -->
                        <div class="rounded-lg border border-gray-200 bg-white p-4 md:rounded-xl md:p-6">
                            <h2 class="mb-3 text-base font-semibold text-gray-900 md:mb-4 md:text-lg">{{ $t('booking.modeOfPayments') }}</h2>
                            <div class="mb-3 grid grid-cols-2 gap-3 md:grid-cols-2">
                                <div
                                    v-for="method in paymentMethods"
                                    :key="method.code"
                                    @click="selectPayment(method)"
                                    :class="[
                                        'flex cursor-pointer items-center justify-center rounded-lg border p-3 transition md:p-4',
                                        selectedPaymentMethodCode === method.code
                                            ? 'border-blue-500 ring-2 ring-blue-300'
                                            : 'border-gray-300 hover:border-blue-400',
                                    ]"
                                >
                                    <div class="text-center">
                                        <img :src="method.logo_url" :alt="method.label" class="h-12 object-contain md:h-15" />
                                        <!-- {{ method.code }} -->
                                    </div>
                                </div>

                                <!-- Modal component -->
                                <Teleport to="body">
                                    <Payment
                                        v-if="showModal"
                                        :show-modal="showModal"
                                        :step="modalStep"
                                        :referenceNo="bookingReference"
                                        :bookingReference="bookingReference"
                                        :paymentReference="paymentReference"
                                        :package-name="packageData?.title ?? ''"
                                        :package-price="basePrice"
                                        :payment-method="selectedMode"
                                        :payment-type="'full'"
                                        :location="packageData?.location"
                                        :date="formatDate(bookingForm.bookDate)"
                                        :is-accommodation="isAccommodation"
                                        :start-time="displayStartTime"
                                        :end-time="displayEndTime"
                                        :lead-guest="contactPersonFullName"
                                        :email="bookingForm.contactPerson.email"
                                        :contact="'+' + selectCountryCode.dial + bookingForm.contactPerson.mobile_no"
                                        :description="packageData?.title"
                                        :pax="selectedTier"
                                        :shuttle="shuttlePrice"
                                        :amount="totalPrice"
                                        :currency="currency"
                                        :selected-mode="selectedMode"
                                        :booking-data="{
                                            bookable_type: isAccommodation ? 'accommodation_package' : 'tour_package',
                                            bookable_id: props.id,
                                            booking_date: new Date().toISOString().split('T')[0],
                                            ...(isAccommodation
                                                ? {
                                                      // 1. Send checkin/checkout for Accommodations
                                                      checkin_date: bookingForm.bookDate,
                                                      checkout_date: bookingForm.checkOutDate,
                                                      number_of_nights: accommodationStayNights,
                                                      stay_nights: accommodationStayNights,
                                                  }
                                                : {
                                                      // 2. Send travel_date/travel_end_date for Tours
                                                      travel_date: bookingForm.bookDate,
                                                      travel_end_date: bookingForm.checkOutDate || bookingForm.bookDate,
                                                  }),
                                            // travel_date: bookingForm.bookDate,
                                            // checkin_date: bookingForm.bookDate,
                                            // checkout_date: bookingForm.checkOutDate,
                                            // travel_end_date: bookingForm.checkOutDate,
                                            number_of_nights: accommodationStayNights,
                                            stay_nights: accommodationStayNights,
                                            booking_type: isAccommodation ? 'accommodation_package' : 'tour_package',
                                            number_of_people: isAccommodation ? totalGuests : selectedTier,
                                            contact_email: bookingForm.contactPerson.email,
                                            group_contact_person: {
                                                fullname: `${bookingForm.contactPerson.first_name} ${bookingForm.contactPerson.last_name}`.trim(),
                                                phone: selectCountryCode.dial + bookingForm.contactPerson.mobile_no,
                                                email: bookingForm.contactPerson.email,
                                            },
                                            customer_details: {
                                                contact_person: bookingForm.contactPerson,
                                                travelers: travelers,
                                            },
                                            has_shuttle_service: shuttleService,
                                            shuttle_amount: shuttlePrice,
                                            shuttle_route_id: shuttleService ? selectedRouteId : null,
                                            shuttle_schedule_id: shuttleService ? selectedScheduleId : null,
                                            total_amount: totalPrice,
                                            // currency: currency,
                                            payment_method: selectedMode,
                                        }"
                                        @close-modal="handleCloseModal"
                                        @book-package="handleBookPackage"
                                    />
                                </Teleport>
                            </div>

                            <!-- Payment Method Title and Buttons -->
                            <!-- COMMENTED OUT: 10/25/2025 -->
                            <!-- <div class="mb-4">
                                <h3 class="mb-2 text-base font-semibold text-gray-900">{{ $t('booking.selectPaymentMethod') }}</h3>

                                <div class="flex gap-3">
                                    <button
                                        @click="selectedMode = 'qr'"
                                        :class="[
                                            'flex-1 rounded-lg border px-4 py-2 font-semibold transition-colors',

                                            selectedMode === 'qr'
                                                ? 'border-[var(--color-skyblue-dark)] bg-[var(--color-skyblue)] text-white'
                                                : 'border-gray-200 bg-white text-[var(--color-skyblue-dark)] hover:bg-[var(--color-skyblue)]/10',
                                        ]"
                                    >
                                        {{ $t('booking.qrCode') }}
                                    </button>

                                    <button
                                        @click="selectedMode = 'online'"
                                        :class="[
                                            'flex-1 rounded-lg border px-4 py-2 font-semibold transition-colors',

                                            selectedMode === 'online'
                                                ? 'border-[var(--color-skyblue-dark)] bg-[var(--color-skyblue)] text-white'
                                                : 'border-gray-200 bg-white text-[var(--color-skyblue-dark)] hover:bg-[var(--color-skyblue)]/10',
                                        ]"
                                    >
                                        {{ $t('booking.onlinePayment') }}
                                    </button>
                                </div>
                            </div> -->

                            <div class="mb-4 text-xs text-gray-600 md:mb-6">
                                {{ $t('booking.agreePrefix') }}
                                <span class="text-gray-700">{{ $t('booking.termsAndConditions') }}</span>
                                {{ $t('common.and') }}
                                <span class="text-gray-700">{{ $t('booking.reservationPolicy') }}</span
                                >.
                            </div>

                            <div class="group relative">
                                <button
                                    @click="proceedToPayment"
                                    :disabled="!bookingForm.bookDate || availabilityStatus !== 'Available' || !selectedPaymentMethodCode"
                                    :class="[
                                        'w-full rounded-lg px-4 py-2 text-sm font-semibold transition-colors md:px-6 md:py-3 md:text-base',
                                        bookingForm.bookDate && availabilityStatus === 'Available' && selectedPaymentMethodCode
                                            ? 'bg-[var(--color-skyblue)] text-white hover:bg-[var(--color-skyblue-dark)]'
                                            : 'cursor-not-allowed bg-gray-200 text-gray-400',
                                    ]"
                                >
                                    {{
                                        !bookingForm.bookDate
                                            ? $t('booking.selectDateFirst')
                                            : availabilityStatus === 'Available'
                                              ? $t('booking.proceedToPayment')
                                              : $t('booking.dateNotAvailable')
                                    }}
                                </button>
                                <p
                                    v-if="bookingForm.bookDate && availabilityStatus === 'Available' && !selectedPaymentMethodCode"
                                    role="status"
                                    class="mt-2 rounded-lg bg-slate-900 px-3 py-2 text-center text-xs font-medium text-white [@media(hover:hover)_and_(min-width:768px)]:pointer-events-none [@media(hover:hover)_and_(min-width:768px)]:absolute [@media(hover:hover)_and_(min-width:768px)]:bottom-full [@media(hover:hover)_and_(min-width:768px)]:left-1/2 [@media(hover:hover)_and_(min-width:768px)]:z-10 [@media(hover:hover)_and_(min-width:768px)]:mt-0 [@media(hover:hover)_and_(min-width:768px)]:mb-2 [@media(hover:hover)_and_(min-width:768px)]:w-max [@media(hover:hover)_and_(min-width:768px)]:max-w-xs [@media(hover:hover)_and_(min-width:768px)]:-translate-x-1/2 [@media(hover:hover)_and_(min-width:768px)]:opacity-0 [@media(hover:hover)_and_(min-width:768px)]:shadow-lg [@media(hover:hover)_and_(min-width:768px)]:transition-opacity [@media(hover:hover)_and_(min-width:768px)]:group-hover:opacity-100"
                                >
                                    {{ $t('booking.selectPaymentMethodHint') }}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <main v-else class="flex flex-1 items-center justify-center px-4 py-16">
                <div role="alert" class="max-w-md text-center">
                    <h1 class="mb-2 text-xl font-bold text-gray-900 md:text-2xl">{{ $t('booking.loadError') }}</h1>
                    <p class="mb-6 text-sm text-gray-600">{{ $t('booking.loadErrorHint') }}</p>
                    <button type="button" class="rounded-md bg-blue-600 px-5 py-2 text-sm font-semibold text-white" @click="reloadPage">
                        {{ $t('actions.tryAgain') }}
                    </button>
                </div>
            </main>

            <AppFooter />
        </div>
    </div>
</template>

<script setup lang="ts">
// --- Imports ---
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import Payment from '@/components/Payment.vue';
import DropdownMenu from '@/components/ui/dropdown-menu/DropdownMenu.vue';
import DropdownMenuContent from '@/components/ui/dropdown-menu/DropdownMenuContent.vue';
import DropdownMenuItem from '@/components/ui/dropdown-menu/DropdownMenuItem.vue';
import DropdownMenuTrigger from '@/components/ui/dropdown-menu/DropdownMenuTrigger.vue';
import interactionTracker from '@/services/interactionTracker';
import { t } from '@/utils/i18n';
import { Head } from '@inertiajs/vue3';
import axios from 'axios';
import * as countryCodes from 'country-codes-list';
import { Info } from 'lucide-vue-next';
import { computed, nextTick, onMounted, ref, watch } from 'vue';
import areaCode from '../json/areacode.json';

onMounted(async () => {
    // console.log('props', props);
    loading.value = true;
    await fetchUser();
    try {
        const urlParams = new URLSearchParams(window.location.search);
        const type = urlParams.get('type');
        const endpoint = type === 'accommodation' ? `${API_BASE}/accommodation-packages/${props.id}` : `${API_BASE}/tour-packages/${props.id}`;
        const res = await fetch(endpoint, {
            headers: { Accept: 'application/json' },
        });

        if (!res.ok) {
            throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }

        const data = await res.json();
        // console.log('API Response:', data); // Debug log

        packageData.value = data.data || data;
        // console.log('packageData assigned:', packageData.value); // Debug log

        pricingTiers.value = Array.isArray(packageData.value.pricing_tiers)
            ? packageData.value.pricing_tiers
            : parsePricing(packageData.value.pricing_tiers || '[]');
        selectedTier.value = pricingTiers.value.find((t) => t.pax === bookingPax.value)?.pax || pricingTiers.value[0]?.pax || 1;

        // Set booking date: prefer query param, then recommended_start_date, otherwise empty
        // bookingForm.value.bookDate = bookingDate.value || packageData.value?.recommended_start_date || '';

        if (isWakefestPackage.value) {
            bookingForm.value.bookDate = bookingDate.value || packageData.value?.recommended_start_date || '';
            guestCounts.value.adult = packageData.value.number_of_pax || 1;
            // console.log('Wakefest package detected, setting adult guest count to 1');
            // console.log(guestCounts.value.adult);
        }

        if (isAccommodation) {
            bookingForm.value.bedType = bedType.value || 'queen';
        }
    } catch (error) {
        console.error('Error fetching package:', error);
        // Never show invented package details or prices when the API fails.
        packageData.value = null;
        pricingTiers.value = [];
        loadError.value = true;
    }
    loading.value = false;
});

const myCountryCodesObject = countryCodes.customList('countryCode', '[{countryCode}] {countryNameEn}: +{countryCallingCode}');

const myCountryCodesArray = Object.entries(myCountryCodesObject).map(([key, value]) => {
    const match = value.match(/\[([A-Z]{2})\]\s(.+):\s\+(\d+)/);
    return {
        code: match ? match[1] : key,
        name: match ? match[2] : '',
        dial: match ? match[3] : '',
    };
});

const selectCountryCode = ref({
    code: 'PH',
    dial: 63,
    name: 'Philippines',
});

const guestSelectCountryCode = ref({
    code: 'PH',
    dial: 63,
    name: 'Philippines',
});

const filteredCountryCodes = computed(() => {
    if (!countryCodeSearch.value) return myCountryCodesArray;
    return myCountryCodesArray.filter((area) => area.name.toLowerCase().includes(countryCodeSearch.value.toLowerCase()));
});

const guestFilteredCountryCodes = computed(() => {
    if (!guestCountryCodeSearch.value) return myCountryCodesArray;
    return myCountryCodesArray.filter((area) => area.name.toLowerCase().includes(guestCountryCodeSearch.value.toLowerCase()));
});

function guestSelectCountry(area: any) {
    guestSelectCountryCode.value = area;
    guestCountryCodeSearch.value = ''; // optional: clear search
}
function selectCountry(area: any) {
    selectCountryCode.value = area;

    countryCodeSearch.value = ''; // optional: clear search
}

// function setPhoneLength(code: any){
//     let phoneLength = "";
//     for (const c in areaCode){
//         if (code === areaCode[c].code)
//         {
//             console.log(areaCode[c].phoneLength);
//             phoneLength = areaCode[c].phoneLength;
//         }
//     }
// }

const createLengthMap = (countryList: any[]) => {
    return countryList.reduce((acc, country) => {
        // Handling the case where phoneLength might be an array (like AR: [6, 7, 8])
        const length = Array.isArray(country.phoneLength)
            ? country.phoneLength[country.phoneLength.length - 1] // Use the max length
            : country.phoneLength;

        acc[country.code] = length;
        return acc;
    }, {});
};
const areaCodeMap = createLengthMap(areaCode);
const maxInputLength = computed(() => {
    const code = selectCountryCode.value.code;

    return areaCodeMap[code] || 15;
});

const guestMaxInputLength = computed(() => {
    const code = guestSelectCountryCode.value.code;

    return areaCodeMap[code] || 15;
});

const guestCountError = computed(() => {
    if (isAccommodation) {
        return '';
    }

    const minPeople = packageData.value?.min_people ?? 1;
    const maxPeople = packageData.value?.max_people ?? Infinity;

    if (totalGuests.value < minPeople) {
        return `This package requires at least ${minPeople} guest${minPeople > 1 ? 's' : ''}.`;
    }

    if (totalGuests.value > maxPeople) {
        return `This package allows a maximum of ${maxPeople} guest${maxPeople > 1 ? 's' : ''}.`;
    }

    return '';
});

const countryCodeSearch = ref('');
const guestCountryCodeSearch = ref('');
// --- Props ---
const props = defineProps<{ id: string; fallback?: any }>();

// Debug props
// console.log('BookingPage props:', props);

// --- State: User, Package, Loading ---
const user = ref<{
    first_name?: string;
    middle_name?: string;
    last_name?: string;
    email?: string;
    mobile_no?: string;
} | null>(null);
const isLoadingUser = ref(true);

const packageData = ref<any>(null);
const loading = ref(true);
const loadError = ref(false);
const reloadPage = () => window.location.reload();
const isAccommodation = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('type') === 'accommodation';
const bedType = ref<string>('');
const shuttleService = ref(false);

// --- Shuttle State ---
const shuttleRoutes = ref<any[]>([]);
const shuttleSchedules = ref<any[]>([]);

const validShuttleRoutes = computed(() => {
    const routes = Array.isArray(shuttleRoutes.value) ? shuttleRoutes.value : [];
    // Only offer routes with a real fare; never charge an invented default.
    return routes.filter((route) => route && route.id != null && Number(route.base_fare) > 0);
});

// Selected values for the form
const selectedRouteId = ref<number | null>(null);
const selectedScheduleId = ref<number | null>(null);

// --- Booking Form State ---
const bookingForm = ref({
    bookDate: '',
    checkOutDate: '',
    packageType: 'Solo',
    bedType: '',
    contactPerson: {
        first_name: '',
        middle_name: '',
        last_name: '',
        email: '',
        mobile_no: '',
        contactNo: '',
        fullName: '',
    },
    guestDetails: {
        fullName: '',
        first_name: '',
        middle_name: '',
        last_name: '',
        email: '',
        mobile_no: '',
    },
    sameAsAccount: false,
});

const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

// Availability checking
const availability = ref<any>(null);

// --- Payment State ---
const paymentMethods = ref<any[]>([]);

async function fetchPaymentMethods() {
    try {
        const res = await fetch(`${API_BASE}/payment-methods`, { headers: { Accept: 'application/json' } });
        if (!res.ok) return;
        const data = await res.json();
        paymentMethods.value = data.data.filter((method: any) => method.is_enabled);
    } catch {}
}
onMounted(() => fetchPaymentMethods());
// const filteredPaymentMethods = computed(() => {
//   return paymentMethods.filter(m => m.mode === selectedMode.value);
// });

const selectPayment = (method: any) => {
    selectedPaymentMethodCode.value = method.code;
    selectedPaymentMethod.value = method;
    selectedMode.value = method.code;
};

const showModal = ref(false);
const modalStep = ref(1);
const selectedPaymentMethod = ref<any>(null);
const paymentReference = ref('');
const bookingReference = ref('');
const selectedMode = ref('');
const selectedPaymentMethodCode = ref(''); // or set a default value, e.g. 'online'

// --- Pricing & Guest State ---
const pricingTiers = ref<any[]>([]);
const selectedTier = ref<number>(1);
const quantity = ref<number>(1);
const guestCounts = ref({
    adult: Number(getQueryParam('adult')) || 1,
    child: Number(getQueryParam('child')) || 0,
    senior: Number(getQueryParam('senior')) || 0,
});
const travelers = ref<Array<{ name: string; age: number | null }>>([]);

// --- Error State ---
const contactErrors = ref({
    first_name: '',
    last_name: '',
    email: '',
    mobile_no: '',
});

// --- guest validation state ---
const travelerErrors = ref<{ name: string; age: string }[]>([]);

// --- Refs for Inputs ---
const firstNameInput = ref<HTMLInputElement | null>(null);
const lastNameInput = ref<HTMLInputElement | null>(null);
const emailInput = ref<HTMLInputElement | null>(null);
const mobileNoInput = ref<HTMLInputElement | null>(null);

// --- Computed Properties ---
const bookingDate = computed(() => getQueryParam('date'));
const bookingPax = computed(() => Number(getQueryParam('pax')) || 1);

// const packageTime = computed(() => {
//     if (!packageData.value || !Array.isArray(packageData.value.itinerary_items) || packageData.value.itinerary_items.length === 0) {
//         return '6:00 AM - 6:00 PM';
//     }
//     const times = packageData.value.itinerary_items
//         .map((item: any) => item.time)
//         .filter(Boolean)
//         .sort((a: string, b: string) => {
//             const [aH, aM] = a.split(':').map(Number);
//             const [bH, bM] = b.split(':').map(Number);
//             return aH !== bH ? aH - bH : aM - bM;
//         });
//     if (times.length === 0) return '6:00 AM - 6:00 PM';
//     const format = (t: string) => {
//         const [h, m] = t.split(':').map(Number);
//         const ampm = h >= 12 ? 'PM' : 'AM';
//         const hour = h % 12 === 0 ? 12 : h % 12;
//         return `${hour}:${m.toString().padStart(2, '0')} ${ampm}`;
//     };
//     return `${format(times[0])} - ${format(times[times.length - 1])}`;
// });

// Dynamic Check-in or Start Time
const displayStartTime = computed(() => {
    if (isAccommodation) {
        // Standard check-in time for accommodations (adjust if your API has a specific field)
        return packageData.value?.check_in_time || '2:00 PM';
    }

    // Fallback/Logic for Tour Package itinerary start time
    if (!packageData.value || !Array.isArray(packageData.value.itinerary_items) || packageData.value.itinerary_items.length === 0) {
        return '6:00 AM';
    }
    const times = packageData.value.itinerary_items
        .map((item: any) => item.time)
        .filter(Boolean)
        .sort((a: string, b: string) => {
            const [aH, aM] = a.split(':').map(Number);
            const [bH, bM] = b.split(':').map(Number);
            return aH !== bH ? aH - bH : aM - bM;
        });
    return times.length > 0 ? formatTime(times[0]) : '6:00 AM';
});

// Dynamic Check-out or End Time
const displayEndTime = computed(() => {
    if (isAccommodation) {
        // Standard check-out time for accommodations
        return packageData.value?.check_out_time || '12:00 PM';
    }

    // Fallback/Logic for Tour Package itinerary end time
    if (!packageData.value || !Array.isArray(packageData.value.itinerary_items) || packageData.value.itinerary_items.length === 0) {
        return '6:00 PM';
    }
    const times = packageData.value.itinerary_items
        .map((item: any) => item.time)
        .filter(Boolean)
        .sort((a: string, b: string) => {
            const [aH, aM] = a.split(':').map(Number);
            const [bH, bM] = b.split(':').map(Number);
            return aH !== bH ? aH - bH : aM - bM;
        });
    return times.length > 0 ? formatTime(times[times.length - 1]) : '6:00 PM';
});

// Displays full start and end time for Tour Packages
const tourTimeRange = computed(() => {
    return `${displayStartTime.value} - ${displayEndTime.value}`;
});

// Helper formatter
const formatTime = (t: string) => {
    const [h, m] = t.split(':').map(Number);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const hour = h % 12 === 0 ? 12 : h % 12;
    return `${hour}:${(m || 0).toString().padStart(2, '0')} ${ampm}`;
};

const isDynamicDuration = computed(() => {
    if (!isAccommodation) return false;
    const value = packageData.value?.is_dynamic_duration;
    return value === true || value === 1 || value === '1' || value === 'true';
});

const accommodationStayNights = computed(() => {
    if (!isAccommodation) return 1;

    const packageNights = Number(packageData.value?.number_of_nights || 0);
    const packageDays = Number(packageData.value?.number_of_days || 0);

    if (isDynamicDuration.value) {
        if (!bookingForm.value.bookDate || !bookingForm.value.checkOutDate) {
            return packageNights > 0 ? packageNights : Math.max(1, packageDays > 1 ? packageDays - 1 : 1);
        }

        const checkIn = new Date(`${bookingForm.value.bookDate}T00:00:00`);
        const checkOut = new Date(`${bookingForm.value.checkOutDate}T00:00:00`);
        const diffInDays = Math.round((checkOut.getTime() - checkIn.getTime()) / 86400000);

        return Math.max(1, diffInDays > 0 ? diffInDays : 1);
    }

    return packageNights > 0 ? packageNights : Math.max(1, packageDays > 1 ? packageDays - 1 : 1);
});

const currency = computed(() => (isWinterPackage.value ? 'USD' : 'PHP'));

const basePrice = computed(() => {
    const guests = Math.max(1, totalGuests.value);
    const nights = accommodationStayNights.value;
    if (isAccommodation) {
        const perPax = isWinterPackage.value ? Number(packageData.value?.amount_per_pax_usd || 0) : Number(packageData.value?.amount_per_pax || 0);
        const pkgTotal = isWinterPackage.value ? Number(packageData.value?.total_amount_usd || 0) : Number(packageData.value?.total_amount || 0);

        if (perPax > 0) return pkgTotal;
        return pkgTotal > 0 ? pkgTotal : 0;

        // if (isDynamicDuration.value) {
        //     if (perPax > 0) return perPax * guests * nights;
        //     return pkgTotal > 0 ? pkgTotal * guests * nights : 0;
        // } else {
        //     if (perPax > 0) return perPax * guests;
        //     return pkgTotal > 0 ? pkgTotal : 0;
        // }
    }
    const tier = pricingTiers.value.find((t: any) => t.pax === selectedTier.value);
    return tier ? tier.price * tier.pax : 0;
});

// const shuttlePrice = computed(() => (shuttleService.value ? 800 * totalGuests.value : 0));
const shuttlePrice = computed(() => {
    if (shuttleService.value && selectedRouteDetails.value) {
        return Number(selectedRouteDetails.value.base_fare) * totalGuests.value || 0;
    }
    return 0;
});

const totalPrice = computed(() => basePrice.value + shuttlePrice.value);

const contactPersonFullName = computed(() => {
    const c = bookingForm.value.contactPerson;
    return [c.last_name, c.first_name, c.middle_name].filter(Boolean).join(', ');
});

// Check if package has Winter Package tag
const isWinterPackage = computed(() => {
    const tags = packageData.value?.seasonal_tags;
    if (Array.isArray(tags)) {
        return tags.some((tag: any) => tag?.name === 'Winter Package');
    }
    return tags?.name === 'Winter Package';
});

// Check if package has CWC-WakeFest tag
const isWakefestPackage = computed(() => {
    if (!packageData.value?.seasonal_tags) return false;
    const tags = packageData.value.seasonal_tags;

    // Handle both array and object structures
    if (Array.isArray(tags)) {
        return tags.some((tag: any) => tag?.name === 'CWC-WakeFest');
    }
    return tags?.name === 'CWC-WakeFest';
});

watch(isWakefestPackage, (val) => {
    if (val && travelers.value.length === 0) {
        const travelerName = packageData.value.contact_person?.trim() || 'Guest 1';
        // console.log('WakeFest package detected, setting traveler name to:', travelerName);
        travelers.value = packageData.value.map((t: any, i: number) => ({
            name: t.contact_person?.trim() || `Guest ${i + 1}`,
            age: t.age ?? 1,
        }));
    }
    //   console.log('TRAVELERS SENT:', user.value);
});

// Availability computed properties
// const availabilityStatus = computed(() => {
//     if (isAccommodation) return 'Available';
//     if (!bookingForm.value.bookDate) return 'Select date';
//     if (!availability.value) return 'Checking...';
//     return availability.value.available ? 'Available' : 'Unavailable';
// });

// (Temporary) Accommodation blocked dates
const blockedAccommodationDates = ref<string[]>([]);

const blockedAccommodationDateSet = computed(() => {
    return new Set(blockedAccommodationDates.value);
});

const getAccommodationAvailabilityRange = () => {
    const today = new Date();

    const formatDate = (date: Date) => {
        return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
    };

    const from = formatDate(today);

    const toDate = new Date(today);
    toDate.setFullYear(toDate.getFullYear() + 1);

    const to = formatDate(toDate);

    return { from, to };
};

const fetchBlockedAccommodationDates = async () => {
    if (!isAccommodation || !packageData.value?.id) {
        blockedAccommodationDates.value = [];
        return;
    }

    const { from, to } = getAccommodationAvailabilityRange();

    try {
        const url = `${API_BASE}/accommodation-packages/${packageData.value.id}` + `/availability/unavailable-dates?from=${from}&to=${to}`;

        const response = await fetch(url, {
            headers: {
                Accept: 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch accommodation availability: HTTP ${response.status}`);
        }

        const json = await response.json();

        blockedAccommodationDates.value = Array.isArray(json?.data?.unavailable_dates)
            ? json.data.unavailable_dates.map((item: { date?: string }) => item?.date).filter((date: unknown): date is string => Boolean(date))
            : [];

        console.log('(Temporary) Blocked accommodation dates:', blockedAccommodationDates.value);
    } catch (error) {
        console.error('(Temporary) Failed to fetch blocked accommodation dates:', error);

        blockedAccommodationDates.value = [];
    }
};

watch(
    () => packageData.value?.id,
    () => {
        fetchBlockedAccommodationDates();
    },
    { immediate: true },
);

const isAccommodationDateBlocked = computed(() => {
    if (!isAccommodation) {
        return false;
    }

    const checkIn = bookingForm.value.bookDate;

    if (!checkIn) {
        return false;
    }

    const startDate = new Date(`${checkIn}T00:00:00`);

    if (Number.isNaN(startDate.getTime())) {
        return false;
    }

    let numberOfNights = Number(packageData.value?.number_of_nights ?? 0);

    // (Temporary) Dynamic-duration accommodation uses the selected
    // check-in and check-out dates to determine the occupied nights.
    if (isDynamicDuration.value && bookingForm.value.checkOutDate) {
        const checkOut = new Date(`${bookingForm.value.checkOutDate}T00:00:00`);

        if (!Number.isNaN(checkOut.getTime())) {
            const difference = checkOut.getTime() - startDate.getTime();

            numberOfNights = Math.ceil(difference / (1000 * 60 * 60 * 24));
        }
    }

    // Fallback for packages where the number of nights is not provided.
    if (numberOfNights <= 0) {
        numberOfNights = 1;
    }

    // (Temporary) Check every occupied night.
    // Checkout day is not included because the guest leaves that day.
    for (let i = 0; i < numberOfNights; i++) {
        const stayDate = new Date(startDate);
        stayDate.setDate(startDate.getDate() + i);

        const dateString = [
            stayDate.getFullYear(),
            String(stayDate.getMonth() + 1).padStart(2, '0'),
            String(stayDate.getDate()).padStart(2, '0'),
        ].join('-');

        if (blockedAccommodationDateSet.value.has(dateString)) {
            return true;
        }
    }

    return false;
});

const availabilityStatus = computed(() => {
    if (isAccommodation && isAccommodationDateBlocked.value) {
        return 'Unavailable';
    }

    if (isAccommodation) {
        return 'Available';
    }

    if (!bookingForm.value.bookDate) {
        return 'Select date';
    }

    if (!availability.value) {
        return 'Checking...';
    }

    return availability.value.available ? 'Available' : 'Unavailable';
});
//END OF Temporary accommodation fix

const availabilityStatusDisplay = computed(() => {
    // Age selection error takes priority
    if (totalGuests.value === 0 && !isWakefestPackage) {
        return t('booking.noGuestsSelectedHint');
    }
    if (availabilityStatus.value === 'Available') return t('booking.dateAvailable');
    if (availabilityStatus.value === 'Unavailable') {
        return t('booking.dateUnavailable');
    }
    if (availabilityStatus.value === 'Checking...') return t('booking.checkingAvailability');

    return t('booking.pleaseSelectDate');
});

const availabilityDotClass = computed(() => {
    switch (availabilityStatus.value) {
        case 'Available':
            return 'bg-green-500';
        case 'Unavailable':
            return 'bg-red-500';
        case 'Checking...':
            return 'bg-[var(--color-skyblue)]';
        default:
            return 'bg-gray-300';
    }
});

const totalGuests = computed(() => guestCounts.value.adult + guestCounts.value.child + guestCounts.value.senior);

watch(
    [totalGuests, contactPersonFullName],
    ([newCount, newContactName]) => {
        while (travelers.value.length < newCount) {
            travelers.value.push({ name: '', age: null });
        }

        if (travelers.value.length > newCount) {
            travelers.value.splice(newCount);
        }

        if (travelers.value.length > 0) {
            travelers.value[0].name = newContactName;
        }
    },
    { immediate: true },
);

// Ensure traveler exists at index, used by template input bindings to avoid undefined access
function ensureTraveler(index: number) {
    if (!travelers.value[index]) {
        // keep reactivity by using push when at end, otherwise set directly
        if (index >= travelers.value.length) {
            travelers.value.push({ name: '', age: null });
        } else {
            travelers.value[index] = { name: '', age: null };
        }
    }
    return travelers.value[index];
}
//travelers array should have the same number of entries as totalGuests
function syncTravelersWithGuests() {
    const count = Math.max(1, totalGuests.value);

    while (travelers.value.length < count) {
        travelers.value.push({
            name: '',
            age: null,
        });
    }

    if (travelers.value.length > count) {
        travelers.value.splice(count);
    }

    travelers.value[0].name = contactPersonFullName.value;
}

const travelerCount = computed(() => (isAccommodation ? Math.max(1, totalGuests.value) : selectedTier.value));

const guestError = computed(() => {
    const maxGuests = isAccommodation ? packageData.value?.number_of_pax || selectedTier.value : selectedTier.value;

    if (totalGuests.value > maxGuests) {
        return t('booking.tooManyGuests', { max: maxGuests });
    }

    if (totalGuests.value < 1) {
        return t('booking.atLeastOneGuest');
    }

    return '';
});

// const guestError = computed(() => {
//     const maxGuests = isAccommodation ? packageData.value?.number_of_pax || selectedTier.value : selectedTier.value;
//     if (totalGuests.value > maxGuests) return `No more than ${maxGuests} guests allowed for this package.`;
//     // if (!isAccommodation && totalGuests.value < selectedTier.value) return `Please select ${selectedTier.value} guests for this package.`;
//     if (totalGuests.value < 1) {
//         return 'Please select at least 1 guest.';
//     }
//     return '';
// });

const tomorrowDate = computed(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
});

function addDaysToDate(dateString: string, days: number) {
    const date = new Date(`${dateString}T00:00:00`);
    date.setDate(date.getDate() + days);
    return date.toISOString().split('T')[0];
}

function syncAccommodationCheckoutDate() {
    if (!isAccommodation) return;

    const nights = accommodationStayNights.value;

    if (!bookingForm.value.bookDate) {
        bookingForm.value.checkOutDate = '';
        return;
    }

    if (!isDynamicDuration.value) {
        bookingForm.value.checkOutDate = addDaysToDate(bookingForm.value.bookDate, nights + 1);
        return;
    }

    if (!bookingForm.value.checkOutDate) {
        bookingForm.value.checkOutDate = addDaysToDate(bookingForm.value.bookDate, nights + 1);
    }
}

watch(
    () => [
        bookingForm.value.bookDate,
        packageData.value?.number_of_days,
        packageData.value?.number_of_nights,
        packageData.value?.is_dynamic_duration,
    ],
    () => {
        syncAccommodationCheckoutDate();
    },
    { immediate: true },
);

function increment(type: 'adult' | 'child' | 'senior') {
    // console.log(`Attempting to increment ${type} guest count... Current counts:`, guestCounts.value);
    const maxGuests = isAccommodation
        ? packageData.value?.number_of_pax || pricingTiers.value[pricingTiers.value.length - 1]?.pax || 10
        : selectedTier.value;
    // console.log(`Max guests allowed: ${maxGuests}, Current total: ${totalGuests.value}`);
    if (totalGuests.value < maxGuests) {
        guestCounts.value[type]++;
        interactionTracker.track('selected_pax', {
            element: type,
            metadata: {
                adult_count: guestCounts.value.adult,
                child_count: guestCounts.value.child,
                senior_count: guestCounts.value.senior,
                total_count: totalGuests.value,
            },
        });
        console.log(`Incremented ${type} guest count. New counts:`, guestCounts.value);
    }
}

function trackSelectedTier() {
    interactionTracker.track('selected_pax', {
        element: 'pricing tier',
        metadata: { selected_count: selectedTier.value },
    });
}

function decrement(type: 'adult' | 'child' | 'senior') {
    if (guestCounts.value[type] > 0) {
        guestCounts.value[type]--;
        interactionTracker.track('selected_pax', {
            element: type,
            metadata: {
                adult_count: guestCounts.value.adult,
                child_count: guestCounts.value.child,
                senior_count: guestCounts.value.senior,
                total_count: totalGuests.value,
            },
        });
    }
}

const ageSelectionDisplay = computed(() => {
    const groupText =
        selectedTier.value === 1 ? t('booking.solo') : selectedTier.value ? t('booking.groupOf', { count: selectedTier.value }) : t('booking.none');
    const maxGuests = isAccommodation ? totalGuests : selectedTier.value;

    //  Show error if no guests selected
    if (isAccommodation && isWakefestPackage) {
        guestCounts.value.adult = packageData.value?.number_of_pax || 6;
    }
    if (totalGuests.value === 0) {
        return t('booking.noGuestsSelected');
    }

    return `${t('booking.selected')} ${groupText} | ${t('booking.maxGuests')} ${maxGuests}`;
});

// Check availability for specific date and guest count
async function checkAvailability() {
    if (isAccommodation) {
        availability.value = { available: true };
        return;
    }

    if (!bookingForm.value.bookDate || !selectedTier.value) {
        availability.value = null;
        return;
    }

    try {
        const url = new URL(`${API_BASE}/tour-packages/${props.id}/availability/check`);

        url.searchParams.set('date', bookingForm.value.bookDate);
        url.searchParams.set('number_of_people', selectedTier.value.toString());

        const res = await fetch(url.toString(), {
            headers: {
                Accept: 'application/json',
            },
        });

        if (!res.ok) {
            throw new Error('Failed to fetch availability');
        }

        const data = await res.json();

        availability.value = data.data || data;
    } catch (error) {
        console.error('Availability check failed:', error);
        availability.value = null;
    }
}

// Get the earliest allowed booking date based on the package's advance booking requirement (minimum 2 days).
const minimumBookingDate = computed(() => {
    const days = Number(packageData.value?.advance_booking_days ?? 3);

    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() + days);

    return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
});

// Watch for changes in selectedTier to update travelers array
watch(
    selectedTier,
    (newTier) => {
        const currentTravelers = [...travelers.value];
        travelers.value = Array.from({ length: newTier }, (_, index) => {
            // Preserve existing traveler data if available
            return currentTravelers[index] || { name: '', age: 0 };
        });
    },
    { immediate: true },
);

// Watch for changes in guest counts to trigger availability check
// watch(totalGuests, () => {
//     if (bookingForm.value.bookDate) {
//         checkAvailability();
//     }
//     if (isAccommodation) {
//         const count = Math.max(1, totalGuests.value);
//         const current = [...travelers.value];
//         // travelers.value = Array.from({ length: count }, (_, index) => current[index] || { name: '', age: 0 });
//     }
// });

// --- Utility Functions ---
function getQueryParam(param: string) {
    const url = new URL(window.location.href);
    return url.searchParams.get(param) || '';
}
function parsePricing(pricing: string) {
    try {
        return JSON.parse(pricing);
    } catch {
        return [];
    }
}
function getImageUrl(img: any) {
    if (!img) return '/images/logo_blue.png';
    return img.url || '/images/logo_blue.png';
}
function onImageError(event: Event) {
    const target = event.target as HTMLImageElement;
    if (target) target.src = '/images/logo_blue.png';
}
function formatDate(dateString: string) {
    if (!dateString) return '';
    const date = new Date(dateString);
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];
    return `${days[date.getDay()]} - ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

// --- Watchers ---
watch(
    () => bookingForm.value.sameAsAccount,
    (checked) => {
        if (checked && user.value) {
            let mobile = user.value.mobile_no || '';
            // Remove non-digits, country code, leading zero
            mobile = String(mobile).replace(/\D/g, '').replace(/^63/, '').replace(/^0/, '').slice(-10);

            // Only set if starts with 9 and is 10 digits
            if (/^9\d{9}$/.test(mobile)) {
                bookingForm.value.contactPerson.mobile_no = selectCountryCode.value.dial + mobile;
            } else {
                bookingForm.value.contactPerson.mobile_no = '';
            }

            Object.assign(bookingForm.value.contactPerson, {
                first_name: user.value.first_name || '',
                middle_name: user.value.middle_name || '',
                last_name: user.value.last_name || '',
                email: user.value.email || '',
            });
        } else {
            Object.assign(bookingForm.value.contactPerson, {
                first_name: '',
                middle_name: '',
                last_name: '',
                email: '',
                mobile_no: '',
            });
        }
    },
);

// --- API Calls ---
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
        // console.log(user.value);
    } catch (err) {
        console.error('Invalid token or expired', err);
        // logout();
    } finally {
        isLoadingUser.value = false;
    }
};

async function getPaymentMethodDetails(paymentCode: string) {
    try {
        const response = await fetch(`${API_BASE}/payment-methods`);
        const data = await response.json();
        if (data && data.data) {
            selectedPaymentMethod.value = data.data.find((m: any) => m.code === paymentCode);
        }
    } catch (error) {
        console.error(error);
    }
}

// Shuttle Route Schedule Selection
async function fetchShuttleRoutes() {
    console.log('---fetchShuttleRoutes: Initiating--- Fetching shuttle routes...');
    try {
        const response = await fetch(`${API_BASE}/shuttle/routes`);
        console.log('---fetchShuttleRoutes: Response received---', response);

        const data = await response.json();
        console.log('---fetchShuttleRoutes: Data received---', data);

        // Usually, Laravel resources wrap lists in a 'data' array.
        // If your API returns the array directly, change this to: shuttleRoutes.value = data;
        let routes: any[] = [];

        if (data && Array.isArray(data.data)) {
            console.log('---fetchShuttleRoutes: Data contains "data" array---', data.data);
            routes = data.data;
        } else if (data && data.data && Array.isArray(data.data.data)) {
            console.log('---fetchShuttleRoutes: Data contains paginated wrapper with nested data array---', data.data.data);
            routes = data.data.data;
        } else if (Array.isArray(data)) {
            console.log('---fetchShuttleRoutes: Data is an array---', data);
            routes = data;
        } else {
            console.warn('---fetchShuttleRoutes: Unexpected shuttle routes payload, coercing to empty array---', data);
        }

        shuttleRoutes.value = routes;

        console.log('---fetchShuttleRoutes: Shuttle routes updated---', shuttleRoutes.value);
        if (!shuttleRoutes.value || shuttleRoutes.value.length === 0) {
            console.warn('⚠️ WARNING: shuttleRoutes is empty after assignment. Check database or API query filters.');
        }
    } catch (error) {
        console.error('Failed to fetch shuttle routes:', error);
    }
}

async function fetchShuttleSchedules(routeId: number | string) {
    console.log(`--- fetchShuttleSchedules: Triggered for Route ID: ${routeId} ---`);

    if (!routeId) {
        shuttleSchedules.value = [];
        return;
    }

    try {
        const url = `${API_BASE}/shuttle/schedules?shuttle_route_id=${routeId}`;
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const payload = await response.json();
        console.log('Schedules Raw payload received:', payload);

        // 1. Check if the payload is wrapped in 'data'
        if (payload && payload.data) {
            // 2. Check if it's a paginated object (contains a nested 'data' array)
            if (Array.isArray(payload.data.data)) {
                console.log('Detected PAGINATED array nested at payload.data.data:', payload.data.data);
                shuttleSchedules.value = payload.data.data;
            }
            // 3. Fallback if it's a regular standard API resource wrapper (already an array)
            else if (Array.isArray(payload.data)) {
                console.log('Detected STANDARD array wrapped at payload.data:', payload.data);
                shuttleSchedules.value = payload.data;
            } else {
                shuttleSchedules.value = [];
            }
        } else {
            // 4. Fallback if the payload itself is just a raw array
            shuttleSchedules.value = Array.isArray(payload) ? payload : [];
        }

        console.log(`Successfully updated "shuttleSchedules". Current count: ${shuttleSchedules.value.length}`);
    } catch (error) {
        console.error(`❌ Failed to fetch shuttle schedules for route ${routeId}:`, error);
        shuttleSchedules.value = []; // Prevent filter crash on failure
    }
}

// --- Booking & Payment Handlers ---
function selectPaymentMethod(code: string) {
    selectedPaymentMethodCode.value = code;
}

const filteredSchedules = computed(() => {
    if (!selectedRouteId.value) return [];
    return shuttleSchedules.value.filter((s) => s.shuttle_route_id === selectedRouteId.value); // Filter schedules by selected route
});

const selectedRouteDetails = computed(() => {
    return shuttleRoutes.value.find((r) => r.id === selectedRouteId.value); // Update shuttlePrice computed variable to calculate using the DB fare
});

onMounted(() => {
    fetchShuttleRoutes();
});

watch(selectedRouteId, (newRouteId) => {
    selectedScheduleId.value = null; // Reset selected schedule when route changes

    if (newRouteId) {
        fetchShuttleSchedules(newRouteId);
    } else {
        shuttleSchedules.value = [];
    }
});

onMounted(async () => {
    const savedRef = localStorage.getItem('pending_booking_ref');
    const savedEmail = localStorage.getItem('pending_booking_email');
    console.log('Saved Ref: ', savedRef);
    console.log('Saved Ref: ', savedEmail);
    if (savedRef) {
        console.log('Found pending booking, attempting to cancel:', savedRef);
        await cancelPendingBooking(savedRef, savedEmail);
    }
});

const cancelPendingBooking = async (reference: any, email: any) => {
    const token = localStorage.getItem('token');
    try {
        await fetch(`${API_BASE}/bookings/${reference}/cancel?email=${email}`, {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                Authorization: token ? `Bearer ${token}` : '',
            },
        });

        // CRITICAL: Remove it from storage so it doesn't cancel again on next refresh
        localStorage.removeItem('pending_booking_ref');
        localStorage.removeItem('pending_booking_email');

        // Clean up UI state
        // booking.value.booking_reference = null;
        showModal.value = false;

        console.log('Ghost booking cleared successfully.');
    } catch (error) {
        console.error('Failed to cancel ghost booking', error);
        // Optional: remove anyway if the error is "Booking not found"
    }
};

async function proceedToPayment() {
    // Check availability first
    if (!bookingForm.value.bookDate) {
        alert(isAccommodation ? t('booking.selectCheckInFirst') : t('booking.selectTourDateFirst'));
        return;
    }
    if (isAccommodation && !bookingForm.value.checkOutDate) {
        alert(t('booking.selectCheckOutFirst'));
        return;
    }
    if (isAccommodation && bookingForm.value.checkOutDate <= bookingForm.value.bookDate) {
        alert(t('booking.checkOutAfterCheckIn'));
        return;
    }
    if (!isAccommodation && availabilityStatus.value !== 'Available') {
        alert(t('booking.selectAvailableDate'));
        return;
    }
    if (!selectedPaymentMethodCode.value) {
        return;
    }
    if (!isAccommodation && guestCountError.value) {
        await nextTick();

        document.getElementById('guest-count-section')?.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
        });

        return;
    }

    // Reset errors
    contactErrors.value = {
        first_name: '',
        last_name: '',
        email: '',
        mobile_no: '',
    };
    contactErrors;
    const contact = bookingForm.value.contactPerson;
    let hasError = false;
    let firstErrorField = '';

    if (!contact.first_name) {
        contactErrors.value.first_name = t('validation.firstNameRequired');
        hasError = true;
        firstErrorField = 'firstNameInput';
    }
    if (!contact.last_name) {
        contactErrors.value.last_name = t('validation.lastNameRequired');
        if (!hasError) firstErrorField = 'lastNameInput';
        hasError = true;
    }
    if (!contact.email) {
        contactErrors.value.email = t('validation.emailRequired');
        if (!hasError) firstErrorField = 'emailInput';
        hasError = true;
    } else if (!contact.email.includes('@')) {
        contactErrors.value.email = t('validation.emailInvalid');
        if (!hasError) firstErrorField = 'emailInput';
        hasError = true;
    }

    if (contact.mobile_no && !/^\d+$/.test(contact.mobile_no)) {
        contactErrors.value.mobile_no = 'Please enter a valid contact number (digits only).';
        if (!hasError) firstErrorField = 'mobileNoInput';
        hasError = true;
    }

    // Validate guest names and ages
    travelerErrors.value = [];

    // Traveler count is kept in sync with the tier by the selectedTier watcher, not here.

    for (let i = 0; i < totalGuests.value; i++) {
        const traveler = travelers.value[i];

        const errors = {
            name: '',
            age: '',
        };

        if (!traveler?.name?.trim()) {
            errors.name = i === 0 ? t('validation.groupContactRequired') : t('validation.travelerNameRequired');
        }

        if (traveler?.age === null || traveler?.age === undefined || traveler.age < 1) {
            errors.age = t('validation.ageInvalid');
        }

        travelerErrors.value.push(errors);

        if (errors.name || errors.age) {
            hasError = true;

            if (!firstErrorField) {
                firstErrorField = `traveler-${i}`;
            }
        }
    }

    if (hasError) {
        await nextTick();

        // Your existing contact-field scrolling can remain here.
        if (firstErrorField && eval(firstErrorField)?.value) {
            eval(firstErrorField).value.scrollIntoView({
                behavior: 'smooth',
                block: 'center',
            });

            eval(firstErrorField).value.focus();
        }

        return;
    }

    showModal.value = true;
}

function handleCloseModal() {
    showModal.value = false;
    selectedPaymentMethod.value = null;
}

function handleBookPackage() {
    showModal.value = false;
}

// --- Lifecycle ---
</script>

<style scoped>
/* Add any custom styles here */
.text-red-600 {
    color: #dc2626;
}

.no-arrow {
    appearance: none;
    -webkit-appearance: none;
    -moz-appearance: none;
    background-image: none !important;
}
</style>
