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
            <Head :title="$t('meta.cartBooking.title')" />
            <ToastContainer />
            <AppHeader :user="user" :isLoading="isLoadingUser" overlay :on-light="false" />

            <main class="flex-1">
                <div class="container mx-auto max-w-6xl px-4 py-4 md:py-6">
                    <!-- Page Title -->
                    <h1 class="mb-4 text-xl font-bold text-gray-900 md:mb-6 md:text-2xl">{{ $t('cartBooking.title') }}</h1>

                    <!-- Cart Items -->
                    <div class="mb-6 space-y-4">
                        <h2 class="text-lg font-semibold text-gray-900">{{ $t('cartBooking.selectedPackages') }}</h2>

                        <!-- <div v-for="item in cartItems" :key="`${item.id}-${item.date}`" class="rounded-lg border border-gray-200 bg-white p-4 shadow-sm"> -->
                        <div
                            v-for="item in selectedItems"
                            :key="`${item.id}-${item.date}-${item.cartItemId || Math.random()}`"
                            class="rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
                        >
                            <div class="flex flex-col gap-4 md:flex-row">
                                <!-- Package Image and Info -->
                                <!-- Image -->
                                <img
                                    :src="item.image"
                                    :alt="item.title"
                                    class="h-30 w-30 rounded-lg object-cover"
                                    @error="(e) => ((e.target as HTMLImageElement).src = '/images/logo_blue.png')"
                                />

                                <!-- Details -->
                                <div class="flex flex-1 flex-col justify-between">
                                    <div>
                                        <!-- Title -->
                                        <h3 class="text-xl font-semibold text-gray-900">
                                            {{ item.title }}
                                        </h3>

                                        <!-- Date -->
                                        <div class="flex items-center gap-2 text-sm text-gray-500">
                                            <svg class="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                                <path
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                                />
                                            </svg>
                                            <span>{{ formatDate(item.date) }}</span>
                                        </div>

                                        <!-- Pax & Quantity -->
                                        <div class="text-sm text-gray-600">
                                            {{ item.pax === 1 ? $t('booking.solo') : $t('booking.groupOf', { count: item.pax }) }} • {{ $t('cartBooking.qty', { count: item.quantity }) }}
                                        </div>
                                    </div>
                                    <div>
                                        <!-- Price -->
                                        <div class="mt-2 flex flex-col">
                                            <span class="text-lg font-bold">
                                                {{ formatPriceNoDecimals(item.price * item.pax) }}
                                            </span>
                                            <span class="text-xs text-gray-500">
                                                {{ formatPriceNoDecimals(item.price) }} per person × {{ item.pax }}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <!-- Guest Information Status and Button -->
                                <div class="flex flex-col justify-between md:items-end">
                                    <div v-if="getGuestInfo(item)" class="mb-2 min-w-60 rounded-lg bg-green-50 p-3 text-sm">
                                        <div class="font-semibold text-green-800">{{ $t('cartBooking.guestInfoComplete') }}</div>
                                        <div class="text-green-700">{{ $t('booking.summary.contact') }} {{ getGuestInfo(item)?.contactPerson.fullName }}</div>
                                        <div class="text-green-700">{{ $t('cartBooking.guestsPeople', { count: getGuestInfo(item)?.totalGuests }) }}</div>
                                    </div>
                                    <div v-else class="mb-2 min-w-60 rounded-lg bg-orange-50 p-3 text-sm">
                                        <div class="font-semibold text-orange-800">{{ $t('cartBooking.guestInfoRequired') }}</div>
                                        <div class="text-orange-700">{{ $t('cartBooking.provideGuestDetails') }}</div>
                                    </div>

                                    <button
                                        @click="openGuestModal(item)"
                                        :class="[
                                            'flex min-w-60 items-center gap-2 rounded-lg px-4 py-1 text-sm font-semibold transition-colors',
                                            getGuestInfo(item)
                                                ? 'border border-[var(--color-skyblue-dark)] bg-white text-[var(--color-skyblue-dark)] hover:bg-blue-100'
                                                : 'border border-orange-500 bg-white text-orange-500 hover:bg-orange-100',
                                        ]"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke-width="1.5"
                                            stroke="currentColor"
                                            class="h-5 w-5"
                                        >
                                            <path
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                                d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                                            />
                                        </svg>

                                        <span>{{ getGuestInfo(item) ? $t('cartBooking.editGuestInfo') : $t('cartBooking.enterGuestInfo') }}</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Batch Booking Checklist - Hidden -->
                    <!-- <div class="mb-6 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                        <h3 class="mb-3 text-sm font-semibold text-gray-900">{{ $t('cartBooking.requirements') }}</h3>
                        <div class="space-y-2">
                            <div class="flex items-center gap-2">
                                <div class="flex h-5 w-5 items-center justify-center rounded border-2"
                                    :class="checklistItems.hasSelectedPackages ? 'border-green-500 bg-green-500' : 'border-gray-300'">
                                    <svg v-if="checklistItems.hasSelectedPackages" class="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                        <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                                    </svg>
                                </div>
                                <span class="text-sm" :class="checklistItems.hasSelectedPackages ? 'text-green-700' : 'text-gray-600'">
                                    {{ $t('cartBooking.reqSelected', { count: cartItems.length }) }}
                                </span>
                            </div>

                            <div class="flex items-center gap-2">
                                <div class="flex h-5 w-5 items-center justify-center rounded border-2"
                                    :class="checklistItems.hasTravelDates ? 'border-green-500 bg-green-500' : 'border-gray-300'">
                                    <svg v-if="checklistItems.hasTravelDates" class="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                        <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                                    </svg>
                                </div>
                                <span class="text-sm" :class="checklistItems.hasTravelDates ? 'text-green-700' : 'text-gray-600'">
                                    {{ $t('cartBooking.reqDates') }}
                                </span>
                            </div>

                            <div class="flex items-center gap-2">
                                <div class="flex h-5 w-5 items-center justify-center rounded border-2"
                                    :class="checklistItems.hasValidPax ? 'border-green-500 bg-green-500' : 'border-gray-300'">
                                    <svg v-if="checklistItems.hasValidPax" class="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                        <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                                    </svg>
                                </div>
                                <span class="text-sm" :class="checklistItems.hasValidPax ? 'text-green-700' : 'text-gray-600'">
                                    {{ $t('cartBooking.reqPeople', { count: totalPeople }) }}
                                </span>
                            </div>

                            <div class="flex items-center gap-2">
                                <div class="flex h-5 w-5 items-center justify-center rounded border-2"
                                    :class="checklistItems.hasCustomerDetails ? 'border-green-500 bg-green-500' : 'border-gray-300'">
                                    <svg v-if="checklistItems.hasCustomerDetails" class="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                        <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                                    </svg>
                                </div>
                                <span class="text-sm" :class="checklistItems.hasCustomerDetails ? 'text-green-700' : 'text-gray-600'">
                                    {{ $t('cartBooking.reqCustomer') }}
                                </span>
                            </div>

                            <div class="flex items-center gap-2">
                                <div class="flex h-5 w-5 items-center justify-center rounded border-2"
                                    :class="checklistItems.hasTravelerDetails ? 'border-green-500 bg-green-500' : 'border-gray-300'">
                                    <svg v-if="checklistItems.hasTravelerDetails" class="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                        <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                                    </svg>
                                </div>
                                <span class="text-sm" :class="checklistItems.hasTravelerDetails ? 'text-green-700' : 'text-gray-600'">
                                    {{ $t('cartBooking.reqTravelers') }}
                                </span>
                            </div>

                            <div class="flex items-center gap-2">
                                <div class="flex h-5 w-5 items-center justify-center rounded border-2"
                                    :class="checklistItems.hasGroupContactDetails ? 'border-green-500 bg-green-500' : 'border-gray-300'">
                                    <svg v-if="checklistItems.hasGroupContactDetails" class="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                        <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                                    </svg>
                                </div>
                                <span class="text-sm" :class="checklistItems.hasGroupContactDetails ? 'text-green-700' : 'text-gray-600'">
                                    {{ $t('cartBooking.reqGroupContact') }}
                                </span>
                            </div>
                        </div>

                        <div v-if="!allChecklistItemsValid" class="mt-3 rounded-lg bg-amber-50 p-3">
                            <div class="flex items-center gap-2">
                                <svg class="h-4 w-4 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                                    <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
                                </svg>
                                <span class="text-sm font-medium text-amber-800">{{ $t('cartBooking.completeChecked') }}</span>
                            </div>
                        </div>

                        <div v-if="allChecklistItemsValid" class="mt-3 rounded-lg bg-green-50 p-3">
                            <div class="flex items-center gap-2">
                                <svg class="h-4 w-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                                </svg>
                                <span class="text-sm font-medium text-green-800">{{ $t('cartBooking.allMet') }}</span>
                            </div>
                        </div>
                    </div> -->

                    <!-- Discounts Section -->
                    <div class="mb-6 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                        <h3 class="mb-4 text-lg font-semibold text-gray-900">{{ $t('cartBooking.discounts') }}</h3>
                        <div class="space-y-2">
                            <div class="flex justify-between text-sm">
                                <span class="text-gray-600">{{ $t('cartBooking.promoCodes') }}</span>
                                <span class="text-gray-500">{{ $t('common.notAvailable') }}</span>
                            </div>
                            <div class="flex justify-between text-sm">
                                <span class="text-gray-600">{{ $t('cartBooking.paymentDiscount') }}</span>
                                <span class="text-gray-500">{{ $t('common.notAvailable') }}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Terms and Warning -->
                    <div class="mb-6 space-y-4">
                        <div class="text-sm text-gray-600">
                            {{ $t('cartBooking.acknowledgePrefix') }}
                            <a :href="route('terms')" target="_blank" rel="noopener" class="text-blue-600 hover:underline">{{ $t('footer.termsOfUse') }}</a> &
                            <a :href="route('privacy')" target="_blank" rel="noopener" class="text-blue-600 hover:underline">{{ $t('footer.privacyPolicy') }}</a>
                        </div>

                        <div class="rounded-lg bg-blue-50 p-4">
                            <div class="text-sm text-blue-800">
                                {{ $t('cartBooking.cannotChangeWarning') }}
                            </div>
                        </div>
                    </div>

                    <!-- Payment Method Title and Buttons -->

                    <div class="mb-4">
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
                    </div>

                    <!-- Total and Payment -->
                    <div class="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                        <div class="mb-4 flex items-center justify-between">
                            <span class="text-lg font-semibold text-gray-900">{{ $t('booking.totalAmount') }}</span>
                            <span class="text-2xl font-bold">{{ formatPriceNoDecimals(cartTotal) }}</span>
                        </div>

                        <button
                            @click="proceedToPayment"
                            :disabled="!allGuestInfoComplete || isProcessing"
                            :class="[
                                'w-full rounded-lg px-6 py-4 text-lg font-semibold transition-colors',
                                allGuestInfoComplete && !isProcessing
                                    ? 'bg-orange-600 text-white hover:bg-orange-700'
                                    : 'cursor-not-allowed bg-gray-300 text-gray-500',
                            ]"
                        >
                            {{ isProcessing ? $t('common.processing') : $t('cartBooking.readyToPay') }}
                        </button>
                    </div>
                </div>
            </main>

            <!-- Guest Information Modal (Compact) -->
            <div v-if="isGuestModalOpen" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                <div class="mx-2 max-h-[90vh] w-[calc(100%-1rem)] max-w-6xl overflow-y-auto rounded-lg bg-white p-4 sm:mx-4 sm:w-full sm:p-6">
                    <!-- Header -->
                    <div class="mb-4 flex items-center justify-between">
                        <h3 class="text-lg font-semibold">{{ $t('cartBooking.guestInformation') }}</h3>
                        <button @click="closeGuestModal" class="text-gray-400 hover:text-gray-600">
                            <svg class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    <div v-if="currentModalItem" class="space-y-6">
                        <!-- Package Info -->
                        <div class="rounded-lg bg-gray-50 p-4">
                            <h4 class="font-semibold">{{ currentModalItem.title }}</h4>
                            <p class="text-sm text-gray-600">
                                {{ currentModalItem.pax === 1 ? $t('booking.solo') : $t('booking.groupOf', { count: currentModalItem.pax }) }}
                            </p>
                        </div>

                        <!-- Guest Selection -->
                        <div class="rounded-lg border bg-white p-4">
                            <h4 class="mb-3 font-semibold">{{ $t('cartBooking.selectGuests') }}</h4>
                            <p class="mb-4 text-sm text-gray-600">{{ $t('cartBooking.chooseExactly', { count: currentModalItem.pax }) }}</p>
                            <div class="grid gap-3 sm:grid-cols-3">
                                <template v-for="type in ['adult', 'child', 'senior'] as Array<'adult' | 'child' | 'senior'>" :key="type">
                                    <div class="flex items-center justify-between rounded-lg border p-3">
                                        <!-- Left side: label + age -->
                                        <div>
                                            <span class="block font-semibold">{{ $t(type === 'adult' ? 'booking.adult' : type === 'child' ? 'booking.children' : 'booking.senior') }}</span>
                                            <span class="block text-xs text-gray-500">
                                                {{ type === 'adult' ? '(13+)' : type === 'child' ? $t('cartBooking.childAgeShort') : '(60+)' }}
                                            </span>
                                        </div>
                                        <!-- Right side: counter -->
                                        <div class="flex items-center gap-2">
                                            <button
                                                @click="decrementGuest(type)"
                                                :disabled="modalGuestCounts[type] === 0"
                                                class="rounded-md bg-blue-100 p-2 text-blue-700 hover:bg-blue-200 disabled:opacity-50"
                                            >
                                                <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round" d="M20 12H4" />
                                                </svg>
                                            </button>
                                            <span class="w-8 text-center font-semibold">{{ modalGuestCounts[type] }}</span>
                                            <button
                                                @click="incrementGuest(type)"
                                                :disabled="modalTotalGuests >= currentModalItem.pax"
                                                class="rounded-md bg-blue-100 p-2 text-blue-700 hover:bg-blue-200 disabled:opacity-50"
                                            >
                                                <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                </template>
                            </div>
                            <div v-if="guestSelectionError" class="mt-2 text-sm text-red-600">{{ guestSelectionError }}</div>
                        </div>

                        <!-- Group Contact Person -->
                        <div class="rounded-lg border bg-white p-4">
                            <div class="flex items-center justify-between">
                                <h4 class="mb-3 font-semibold">{{ $t('booking.groupContactPerson') }}</h4>
                                <div v-if="user">
                                    <label class="flex items-center">
                                        <input
                                            type="checkbox"
                                            class="h-4 w-4 rounded border-gray-300 text-[var(--color-skyblue)] focus:ring-blue-500"
                                            @change="
                                                (e: Event) => {
                                                    if ((e.target as HTMLInputElement | null)?.checked) {
                                                        const u: Record<string, any> = user ?? {};
                                                        // build fullname from available name parts
                                                        const parts = [
                                                            u.first_name ?? u.firstName ?? u.first ?? '',
                                                            u.middle_name ?? u.middleName ?? u.middle ?? '',
                                                            u.last_name ?? u.lastName ?? u.last ?? '',
                                                        ]
                                                            .map((s) => String(s || '').trim())
                                                            .filter(Boolean);
                                                        const fullname = parts.join(' ') || u.full_name || u.fullName || u.name || '';
                                                        modalGroupContact.fullname = fullname;

                                                        modalGroupContact.email = u.email ?? u.email_address ?? u.emailAddress ?? '';

                                                        // normalize phone to expected '9XXXXXXXXX' format (strip non-digits, country/leading zero)
                                                        modalGroupContact.phone = String(
                                                            u.phone ?? u.mobile_no ?? u.contact_number ?? u.contactNumber ?? '',
                                                        )
                                                            .replace(/\\D/g, '')
                                                            .replace(/^63/, '')
                                                            .replace(/^0/, '')
                                                            .slice(-10);

                                                        // keep existing relationship or set sensible default if desired
                                                        if (!modalGroupContact.relationship) {
                                                            modalGroupContact.relationship = '';
                                                        }
                                                    } else {
                                                        modalGroupContact.fullname = '';
                                                        modalGroupContact.email = '';
                                                        modalGroupContact.phone = '';
                                                        modalGroupContact.relationship = '';
                                                    }
                                                }
                                            "
                                        />
                                        <span class="ml-2 text-sm text-gray-700">{{ $t('booking.sameAsAccount') }}</span>
                                    </label>
                                </div>
                            </div>

                            <p class="mb-2 text-xs text-gray-600">{{ $t('cartBooking.emergencyContactHint') }}</p>
                            <div class="flex flex-col gap-2 sm:flex-row">
                                <input
                                    type="text"
                                    v-model="modalGroupContact.fullname"
                                    class="rounded-lg border px-3 py-2 text-sm sm:flex-1"
                                    :placeholder="$t('cartBooking.fullName')"
                                />
                                <input
                                    type="email"
                                    v-model="modalGroupContact.email"
                                    class="rounded-lg border px-3 py-2 text-sm sm:flex-1"
                                    :placeholder="$t('booking.email')"
                                />
                                <div class="flex sm:flex-1">
                                    <div class="flex items-center rounded-l-lg border bg-gray-50 px-3 py-2 text-sm">+63</div>
                                    <input
                                        type="tel"
                                        v-model="modalGroupContact.phone"
                                        class="w-full rounded-r-lg border px-3 py-2 text-sm"
                                        placeholder="9XXXXXXXXX"
                                    />
                                </div>
                            </div>
                            <div class="mt-2">
                                <select v-model="modalGroupContact.relationship" class="w-full rounded-lg border px-3 py-2 text-sm">
                                    <option value="">{{ $t('cartBooking.relationship') }}</option>
                                    <option
                                        v-for="r in [
                                            'Father',
                                            'Mother',
                                            'Brother',
                                            'Sister',
                                            'Spouse',
                                            'Friend',
                                            'Colleague',
                                            'Tour Leader',
                                            'Other',
                                        ]"
                                        :key="r"
                                        :value="r"
                                    >
                                        {{ $t('relationship.' + r.replace(' ', '').toLowerCase()) }}
                                    </option>
                                </select>
                            </div>
                        </div>

                        <!-- Guest Details -->
                        <div class="rounded-lg border bg-white p-4">
                            <h4 class="mb-3 font-semibold">{{ $t('cartBooking.guestDetailsTitle') }}</h4>
                            <div class="flex flex-col gap-2 sm:flex-row">
                                <input
                                    type="text"
                                    v-model="modalContactPerson.fullName"
                                    class="rounded-lg border px-3 py-2 text-sm sm:w-1/3"
                                    :placeholder="$t('cartBooking.fullName')"
                                />
                                <input
                                    type="email"
                                    v-model="modalContactPerson.email"
                                    class="rounded-lg border px-3 py-2 text-sm sm:w-1/3"
                                    :placeholder="$t('booking.email')"
                                />
                                <div class="flex sm:w-1/3">
                                    <div class="flex items-center rounded-l-lg border bg-gray-50 px-3 py-2 text-sm">+63</div>
                                    <input
                                        type="tel"
                                        v-model="modalContactPerson.phone"
                                        class="w-full rounded-r-lg border px-3 py-2 text-sm"
                                        placeholder="9XXXXXXXXX"
                                    />
                                </div>
                            </div>
                        </div>

                        <!-- Save Button -->
                        <div class="flex justify-end gap-3">
                            <button @click="closeGuestModal" class="rounded-lg border px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50">
                                {{ $t('actions.cancel') }}
                            </button>
                            <button
                                @click="saveGuestInfo"
                                :disabled="!canSaveGuestInfo"
                                :class="[
                                    'rounded-lg px-4 py-2 text-sm font-semibold transition-colors',
                                    canSaveGuestInfo ? 'bg-blue-600 text-white hover:bg-blue-700' : 'cursor-not-allowed bg-gray-300 text-gray-500',
                                ]"
                            >
                                {{ $t('cartBooking.saveUpdates') }}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { t } from '@/utils/i18n';
import AppHeader from '@/components/AppHeader.vue';
import ToastContainer from '@/components/ToastContainer.vue';
import { useCart } from '@/composables/useCart';
import { useToast } from '@/composables/useToast';
import { Head, router } from '@inertiajs/vue3';
import axios from 'axios';
import { computed, onMounted, ref } from 'vue';

const selectedMode = ref<'qr' | 'online'>('qr');

// Cart functionality
const { cartItems } = useCart();
// const cartTotal = getCartTotal; // total of all items (ignore selection)

// Selection-aware items and total (by cartItemId)
const selectedItems = computed(() => {
    try {
        const rawIds = localStorage.getItem('cartBookingSelectionIds');
        if (!rawIds) return cartItems.value;
        const ids: string[] = JSON.parse(rawIds);
        const idSet = new Set(ids);
        const rows = cartItems.value.filter((it: any) => idSet.has(it.cartItemId));
        return rows.length ? rows : cartItems.value;
    } catch {
        return cartItems.value;
    }
});

const cartTotal = computed(() => {
    return selectedItems.value.reduce((sum: number, it: any) => sum + it.price * it.pax, 0);
});

// User state
const user = ref<Record<string, any> | null>(null);
const isLoadingUser = ref(true);

// Toast notifications
const { showSuccess, showError } = useToast();

// API base
const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

// Guest information storage
const guestInformation = ref<Record<string, any>>({});

// Modal state
const isGuestModalOpen = ref(false);
const currentModalItem = ref<any>(null);
const modalGuestCounts = ref({
    adult: 0,
    child: 0,
    senior: 0,
});
const modalContactPerson = ref({
    fullName: '',
    email: '',
    phone: '',
});
const modalGroupContact = ref({
    fullname: '',
    email: '',
    phone: '',
    relationship: '',
});

// Payment processing
const isProcessing = ref(false);

// Computed properties
const modalTotalGuests = computed(() => modalGuestCounts.value.adult + modalGuestCounts.value.child + modalGuestCounts.value.senior);

const guestSelectionError = computed(() => {
    if (!currentModalItem.value) return '';
    const required = currentModalItem.value.pax;
    const total = modalTotalGuests.value;

    if (total < required) return t('cartBooking.selectRequiredGuests', { count: required });
    if (total > required) return t('booking.tooManyGuests', { max: required });
    return '';
});

const canSaveGuestInfo = computed(() => {
    return (
        modalTotalGuests.value === currentModalItem.value?.pax &&
        modalContactPerson.value.fullName.trim() &&
        modalContactPerson.value.email.trim() &&
        modalContactPerson.value.phone.trim() &&
        modalGroupContact.value.fullname.trim() &&
        modalGroupContact.value.email.trim() &&
        modalGroupContact.value.phone.trim() &&
        modalGroupContact.value.relationship.trim()
    );
});

const allGuestInfoComplete = computed(() => {
    return selectedItems.value.every((item) => getGuestInfo(item) !== null);
});

// Batch booking validation
// const checklistItems = computed(() => {
//     return {
//         hasSelectedPackages: cartItems.value.length > 0,
//         hasTravelDates: cartItems.value.every((item) => item.date && item.date.trim() !== ''),
//         hasValidPax: cartItems.value.every((item) => item.pax && item.pax > 0),
//         hasCustomerDetails: cartItems.value.every((item) => {
//             const guestInfo = getGuestInfo(item);
//             return guestInfo && guestInfo.contactPerson.fullName && guestInfo.contactPerson.email && guestInfo.contactPerson.phone;
//         }),
//         hasTravelerDetails: cartItems.value.every((item) => {
//             const guestInfo = getGuestInfo(item);
//             return guestInfo && guestInfo.totalGuests > 0;
//         }),
//         hasGroupContactDetails: cartItems.value.every((item) => {
//             const guestInfo = getGuestInfo(item);
//             return (
//                 guestInfo &&
//                 guestInfo.groupContact &&
//                 guestInfo.groupContact.fullname &&
//                 guestInfo.groupContact.email &&
//                 guestInfo.groupContact.phone &&
//                 guestInfo.groupContact.relationship
//             );
//         }),
//     };
// });

// const totalPeople = computed(() => {
//     return cartItems.value.reduce((total, item) => {
//         const guestInfo = getGuestInfo(item);
//         return total + (guestInfo ? guestInfo.totalGuests : 0);
//     }, 0);
// });

// const allChecklistItemsValid = computed(() => {
//     return checklistItems.value.hasSelectedPackages &&
//            checklistItems.value.hasTravelDates &&
//            checklistItems.value.hasValidPax &&
//            checklistItems.value.hasCustomerDetails &&
//            checklistItems.value.hasTravelerDetails &&
//            checklistItems.value.hasGroupContactDetails;
// });

// Helper functions
function formatDate(dateStr?: string) {
    if (!dateStr) return t('cartBooking.noDate');
    return new Date(dateStr).toLocaleDateString();
}

function formatPriceNoDecimals(value: number) {
    const amount = Math.floor(Number(value) || 0);
    return `₱${amount.toLocaleString()}`;
}

function getItemKey(item: any) {
    return `${item.id}-${item.date}`;
}

function getGuestInfo(item: any) {
    return guestInformation.value[getItemKey(item)] || null;
}

// Modal functions
function openGuestModal(item: any) {
    currentModalItem.value = item;

    // Load existing guest info if available
    const existingInfo = getGuestInfo(item);
    if (existingInfo) {
        modalGuestCounts.value = { ...existingInfo.guestCounts };
        modalContactPerson.value = { ...existingInfo.contactPerson };
        modalGroupContact.value = existingInfo.groupContact
            ? { ...existingInfo.groupContact }
            : { fullname: '', email: '', phone: '', relationship: '' };
    } else {
        // Reset to defaults
        modalGuestCounts.value = { adult: 0, child: 0, senior: 0 };
        modalContactPerson.value = { fullName: '', email: '', phone: '' };
        modalGroupContact.value = { fullname: '', email: '', phone: '', relationship: '' };
    }

    isGuestModalOpen.value = true;
}

function closeGuestModal() {
    isGuestModalOpen.value = false;
    currentModalItem.value = null;
}

function incrementGuest(type: 'adult' | 'child' | 'senior') {
    if (modalTotalGuests.value < currentModalItem.value.pax) {
        modalGuestCounts.value[type]++;
    }
}

function decrementGuest(type: 'adult' | 'child' | 'senior') {
    if (modalGuestCounts.value[type] > 0) {
        modalGuestCounts.value[type]--;
    }
}

function saveGuestInfo() {
    if (!currentModalItem.value) return;

    // Basic validation for emails and PH mobile numbers
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValidEmail = (e: unknown) => emailRegex.test(String(e || '').trim());
    const isValidPhone = (p: unknown) => /^(9\d{9})$/.test(String(p || '').trim()); // expects '9XXXXXXXXX'

    if (!isValidEmail(modalContactPerson.value.email) || !isValidEmail(modalGroupContact.value.email)) {
        alert(t('validation.contactEmailsInvalid'));
        return;
    }
    if (!isValidPhone(modalContactPerson.value.phone) || !isValidPhone(modalGroupContact.value.phone)) {
        alert(t('validation.mobileInvalid'));
        return;
    }
    if (!canSaveGuestInfo.value) return;

    const itemKey = getItemKey(currentModalItem.value);
    guestInformation.value[itemKey] = {
        guestCounts: { ...modalGuestCounts.value },
        contactPerson: { ...modalContactPerson.value },
        groupContact: { ...modalGroupContact.value },
        totalGuests: modalTotalGuests.value,
    };

    closeGuestModal();
}

// Payment processing
async function proceedToPayment() {
    if (!allGuestInfoComplete.value || isProcessing.value) return;

    isProcessing.value = true;

    try {
        // Determine if this is a single item booking (either from selection or direct cart booking)
        const isSingleItemBooking = selectedItems.value.length === 1;

        // If exactly one package is selected, use single booking endpoint; else use batch booking
        if (isSingleItemBooking) {
            const item = selectedItems.value[0];
            const guestInfo = getGuestInfo(item);
            const totalPeople = guestInfo.guestCounts.adult + guestInfo.guestCounts.child + guestInfo.guestCounts.senior;

            // Build travelers with available real data when possible
            const travelers: Array<{ name: string; age: number; gender: string }> = [];
            // Adults: use contact person's name for first adult if available
            for (let i = 0; i < guestInfo.guestCounts.adult; i++) {
                const name = i === 0 && guestInfo.contactPerson.fullName ? guestInfo.contactPerson.fullName : `Adult ${i + 1}`;
                travelers.push({ name, age: 25, gender: 'adult' });
            }
            // Children (no individual names collected yet)
            for (let i = 0; i < guestInfo.guestCounts.child; i++) {
                travelers.push({ name: `Child ${i + 1}`, age: 8, gender: 'child' });
            }
            // Seniors (no individual names collected yet)
            for (let i = 0; i < guestInfo.guestCounts.senior; i++) {
                travelers.push({ name: `Senior ${i + 1}`, age: 65, gender: 'senior' });
            }

            const isAccommodation = item.type === 'accommodation';
            const singlePayload = {
                // booking_type: isAccommodation ? 'accommodation' : 'tour_package',
                // bookable_type: isAccommodation ? 'accommodation' : 'tour_package',
                booking_type: isAccommodation ? 'accommodation_package' : 'tour_package',
                bookable_type: isAccommodation ? 'accommodation_package' : 'tour_package',
                bookable_id: parseInt(item.id),
                number_of_people: totalPeople,
                travel_date: item.date,
                contact_email: guestInfo.contactPerson.email,
                customer_details: {
                    name: guestInfo.contactPerson.fullName,
                    phone: `+63${guestInfo.contactPerson.phone}`,
                    travelers,
                },
                // For accommodation include bed_type when present
                ...(isAccommodation && (item as any).bed_type ? { bed_type: (item as any).bed_type } : {}),
                group_contact_person: {
                    fullname: guestInfo.groupContact.fullname,
                    email: guestInfo.groupContact.email,
                    phone: `+63${guestInfo.groupContact.phone}`,
                    relationship: guestInfo.groupContact.relationship,
                },
            };

            console.log('Sending single booking data:', singlePayload);
            const singleResponse = await axios.post(`${API_BASE}/bookings`, singlePayload);

            // Extract single booking reference
            const singleReference =
                singleResponse.data.data?.reference ||
                singleResponse.data.reference ||
                singleResponse.data.data?.booking_reference ||
                singleResponse.data.booking_reference;

            if (!singleReference) {
                throw new Error('Booking reference not found in API response');
            }

            // showSuccess(t('booking.createdMessage'), t('booking.createdTitle'));

            // Request payment URL for single booking
            // const paymentResponse = await axios.post(`${API_BASE}/bookings/${singleReference}/payment-url`, {
            //     payment_method: 'online',
            // });

            const paymentResponse = await axios.post(`${API_BASE}/bookings/${singleReference}/payment-url`, {
                payment_method: selectedMode.value,
                email: guestInfo.contactPerson.email,
            });

            if (!paymentResponse || !paymentResponse.data) {
                showError(paymentResponse.data.message);
            } else {
                showSuccess(t('booking.createdMessage'), t('booking.createdTitle'));
            }

            const paymentUrl = paymentResponse.data.data?.payment_url || paymentResponse.data.payment_url;
            if (!paymentUrl) {
                throw new Error('Payment URL not found in API response');
            }

            // Remove booked item from cart before redirect
            try {
                const toRemoveId = item.cartItemId;
                cartItems.value = cartItems.value.filter((it: any) => it.cartItemId !== toRemoveId);
                // Clear selection IDs if they exist (for selected items)
                localStorage.removeItem('cartBookingSelectionIds');
            } catch {}
            setTimeout(() => {
                window.location.href = paymentUrl;
            }, 1500);
        } else {
            // Prepare batch booking data to match API format
            const bookingData = {
                bookings: selectedItems.value.map((item: any) => {
                    const guestInfo = getGuestInfo(item);
                    const totalPeople = guestInfo.guestCounts.adult + guestInfo.guestCounts.child + guestInfo.guestCounts.senior;

                    // Create travelers array (kept minimal; API may only require counts)
                    const travelers: Array<{ name: string; age: number; gender: string }> = [];
                    for (let i = 0; i < guestInfo.guestCounts.adult; i++) {
                        const name = i === 0 && guestInfo.contactPerson.fullName ? guestInfo.contactPerson.fullName : `Adult ${i + 1}`;
                        travelers.push({ name, age: 25, gender: 'adult' });
                    }
                    for (let i = 0; i < guestInfo.guestCounts.child; i++) {
                        travelers.push({ name: `Child ${i + 1}`, age: 8, gender: 'child' });
                    }
                    for (let i = 0; i < guestInfo.guestCounts.senior; i++) {
                        travelers.push({ name: `Senior ${i + 1}`, age: 65, gender: 'senior' });
                    }

                    const isAccommodation = item.type === 'accommodation';
                    return {
                        // booking_type: isAccommodation ? 'accommodation' : 'tour_package',
                        // bookable_type: isAccommodation ? 'accommodation' : 'tour_package',
                        booking_type: isAccommodation ? 'accommodation_package' : 'tour_package',
                        bookable_type: isAccommodation ? 'accommodation_package' : 'tour_package',
                        bookable_id: parseInt(item.id),
                        number_of_people: totalPeople,
                        travel_date: item.date,
                        contact_email: guestInfo.contactPerson.email,
                        customer_details: {
                            name: guestInfo.contactPerson.fullName,
                            phone: `+63${guestInfo.contactPerson.phone}`,
                            travelers,
                        },
                        ...(isAccommodation && item.bed_type ? { bed_type: item.bed_type } : {}),
                        group_contact_person: {
                            fullname: guestInfo.groupContact.fullname,
                            email: guestInfo.groupContact.email,
                            phone: `+63${guestInfo.groupContact.phone}`,
                            relationship: guestInfo.groupContact.relationship,
                        },
                    };
                }),
            };

            // Create batch booking
            console.log('Sending batch booking data:', bookingData);
            const batchResponse = await axios.post(`${API_BASE}/batch-bookings`, bookingData);

            // Try multiple possible paths for batch reference
            const batchReference =
                batchResponse.data.data?.batch_reference ||
                batchResponse.data.batch_reference ||
                batchResponse.data.reference ||
                batchResponse.data.data?.reference;

            if (!batchReference) {
                throw new Error('Batch reference not found in API response');
            }

            showSuccess(t('booking.createdMessage'), t('booking.createdTitle'));

            // Get payment URL for batch booking
            // const paymentResponse = await axios.post(`${API_BASE}/batch-bookings/${batchReference}/payment-url`, {
            //     payment_method: 'online',
            // });
            const firstGuestInfo = selectedItems.value.length ? getGuestInfo(selectedItems.value[0]) : null;
            const paymentResponse = await axios.post(`${API_BASE}/batch-bookings/${batchReference}/payment-url`, {
                payment_method: 'qr',
                email: firstGuestInfo?.contactPerson?.email || firstGuestInfo?.groupContact?.email || undefined,
            });

            const paymentUrl = paymentResponse.data.data?.payment_url || paymentResponse.data.payment_url;
            if (!paymentUrl) {
                throw new Error('Payment URL not found in API response');
            }

            // Remove booked items from cart before redirect
            try {
                // For batch booking, remove all selected items
                const rawIds = localStorage.getItem('cartBookingSelectionIds');
                if (rawIds) {
                    // If there are selection IDs, remove only those items
                    const ids: string[] = JSON.parse(rawIds);
                    const idSet = new Set(ids);
                    cartItems.value = cartItems.value.filter((it: any) => !idSet.has(it.cartItemId));
                } else {
                    // If no selection IDs, remove all items that were in selectedItems
                    const selectedIds = new Set(selectedItems.value.map((item: any) => item.cartItemId));
                    cartItems.value = cartItems.value.filter((it: any) => !selectedIds.has(it.cartItemId));
                }
                localStorage.removeItem('cartBookingSelectionIds');
            } catch {}
            setTimeout(() => {
                window.location.href = paymentUrl;
            }, 1500);
        }
    } catch (error: any) {
        console.error('Payment processing error:', error);

        // Show appropriate error message based on response
        if (error.response?.status === 422) {
            showError(error.response.data.message);
        } else if (error.response?.status === 500) {
            showError(t('errors.serverMessage'), t('errors.serverTitle'));
        } else {
            showError(t('errors.paymentMessage'), t('errors.paymentTitle'));
        }
    } finally {
        isProcessing.value = false;
    }
}

// User fetch
const fetchUser = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
        isLoadingUser.value = false;
        return;
    }

    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

    try {
        const res = await axios.get(`${API_BASE}/user`);
        // support API shapes like { data: { ...user... } } and { ...user... }
        user.value = res.data?.data || res.data;
    } catch (err) {
        console.error('Invalid token or expired', err);
    } finally {
        isLoadingUser.value = false;
    }
};

onMounted(() => {
    fetchUser();

    // Redirect if cart is empty
    if (cartItems.value.length === 0) {
        router.visit('/');
    }
});
</script>
