<template>
    <div class="flex min-h-screen flex-col bg-white">
        <Head title="Package Selection - Visit CamSur" />
        <AppHeader :user="user" />
        <CategoryIcons />

        <main class="flex-1">
            <div class="container mx-auto max-w-6xl px-4 py-4 md:py-6">
                <!-- Breadcrumb -->
                <nav class="mb-3 text-xs text-gray-500 md:mb-4 md:text-sm" aria-label="Breadcrumb">
                    <span>Tour Packages</span>
                    <span class="mx-1">&gt;</span>
                    <span>{{ packageData?.category || 'Falls' }}</span>
                    <span class="mx-1">&gt;</span>
                    <span>{{ packageData?.title || 'Nalalata Falls Day Tour Package' }}</span>
                </nav>

                <!-- Page Title -->
                <h1 class="mb-4 text-xl font-bold text-gray-900 md:mb-6 md:text-2xl">Package Selection</h1>

                <!-- Package Image/Name and Booking Details Row -->
                <div class="mb-4 grid grid-cols-1 gap-4 md:mb-6 md:gap-6 lg:grid-cols-2">
                    <!-- Left Column: Package Image and Name -->
                    <div class="h-full overflow-hidden rounded-lg border border-gray-200 bg-white md:rounded-xl">
                        <img
                            :src="getImageUrl(packageData?.images?.[0])"
                            :alt="packageData?.title || 'Package Image'"
                            class="h-40 w-full object-cover md:h-48"
                            @error="onImageError"
                        />
                        <div class="p-4 md:p-6">
                            <h3 class="text-sm font-medium text-gray-900 md:text-base">
                                {{ packageData?.title || 'Nalalata falls day tour package' }}
                            </h3>
                        </div>
                    </div>

                    <!-- Right Column: Booking Details -->
                    <div class="h-full rounded-lg border border-gray-200 bg-white p-4 md:rounded-xl md:p-6">
                        <h2 class="mb-3 text-base font-semibold text-gray-900 md:mb-4 md:text-lg">Booking Details</h2>
                        <div class="space-y-3 md:space-y-4">
                            <!-- Book Date -->
                            <div>
                                <label class="mb-2 block text-sm font-medium text-gray-700">Book Date</label>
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
                                    <div class="rounded-lg border border-gray-300 py-2 pr-10 pl-10 text-sm text-black-500 md:py-3 md:text-base no-arrow">
                                        <span class="text-gray-700">{{ formatDate(bookingDate) }}</span>
                                    </div>
                                </div>
                            </div>

                            <!-- Package Type -->
                            <div>
                                <label class="mb-2 block text-sm font-medium text-gray-700">Package Type</label>
                                <div class="relative">
                                    <select
                                        v-model="selectedTier"
                                        class="rounded-lg border border-gray-300 py-2 pr-10 pl-10 text-sm text-black-500 md:py-3 md:text-base no-arrow text-gray-700"
                                        disabled
                                    >
                                        <option v-for="tier in pricingTiers" :key="tier.pax" :value="tier.pax">
                                            {{ tier.pax === 1 ? 'Solo' : `Group of ${tier.pax}` }} - ₱{{ tier.price.toLocaleString() }}
                                        </option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Contact Information Forms - Full Width Gray Background -->
            <div class="mb-4 bg-gray-50 py-4 md:mb-6 md:py-6">
                <div class="container mx-auto max-w-6xl px-4">
                    <div class="grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-2">
                        <!-- Group Contact Person -->
                        <div class="rounded-lg border border-gray-200 bg-white p-4 md:rounded-xl md:p-6">
                            <h2 class="mb-3 text-base font-semibold text-gray-900 md:mb-4 md:text-lg">Group Contact Person</h2>
                            <div class="space-y-3 md:space-y-4">
                                <!-- First Name -->
                                <div>
                                    <label class="mb-2 block text-sm font-medium text-gray-700">First Name</label>
                                    <input
                                        ref="firstNameInput"
                                        type="text"
                                        v-model="bookingForm.contactPerson.first_name"
                                        class="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 md:py-3 md:text-base"
                                        placeholder="Enter your first name"
                                    />
                                    <a v-if="contactErrors.first_name" class="text-xs text-red-600 mt-1 block">{{ contactErrors.first_name }}</a>
                                </div>

                                <!-- Last Name -->
                                <div>
                                    <label class="mb-2 block text-sm font-medium text-gray-700">Last Name</label>
                                    <input
                                        ref="lastNameInput"
                                        type="text"
                                        v-model="bookingForm.contactPerson.last_name"
                                        class="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 md:py-3 md:text-base"
                                        placeholder="Enter your last name"
                                    />
                                    <a v-if="contactErrors.last_name" class="text-xs text-red-600 mt-1 block">{{ contactErrors.last_name }}</a>
                                </div>
                                <div>
                                    <label class="mb-2 block text-sm font-medium text-gray-700">Email</label>
                                    <input
                                        ref="emailInput"
                                        type="email"
                                        v-model="bookingForm.contactPerson.email"
                                        class="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 md:py-3 md:text-base"
                                        placeholder="Enter your email address"
                                    />
                                    <a v-if="contactErrors.email" class="text-xs text-red-600 mt-1 block">{{ contactErrors.email }}</a>
                                </div>
                                <div>
                                    <label class="mb-2 block text-sm font-medium text-gray-700">Contact No.</label>
                                    <div class="flex">
                                        <div class="flex items-center rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 px-3 py-2">
                                            <img src="/images/Flag.svg" alt="Philippines" class="mr-2 h-3 w-5 md:h-4 md:w-6" @error="onImageError" />
                                            <span class="text-xs text-gray-700 md:text-sm">+63</span>
                                        </div>
                                        <input
                                            ref="mobileNoInput"
                                            type="tel"
                                            v-model="bookingForm.contactPerson.mobile_no"
                                            class="block w-full rounded-r-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 md:py-3 md:text-base"
                                            placeholder=""
                                        />
                                    </div>
                                    <a v-if="contactErrors.mobile_no" class="text-xs text-red-600 mt-1 block">{{ contactErrors.mobile_no }}</a>
                                </div>
                                <div class="flex items-center">
                                    <input
                                        type="checkbox"
                                        v-model="bookingForm.sameAsAccount"
                                        class="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                    />
                                    <label class="ml-2 text-sm text-gray-700">Same As Account</label>
                                </div>
                            </div>
                        </div>

                        <!-- Guest Details -->
                        <div class="rounded-lg border border-gray-200 bg-white p-4 md:rounded-xl md:p-6">
                            <h2 class="mb-3 text-base font-semibold text-gray-900 md:mb-4 md:text-lg">Guest Details</h2>
                            <div class="space-y-3 md:space-y-4">
                                <div>
                                    <label class="mb-2 block text-sm font-medium text-gray-700">Full Name</label>
                                    <input
                                        type="text"
                                        v-model="bookingForm.guestDetails.fullName"
                                        class="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 md:py-3 md:text-base"
                                        placeholder="Enter your first name"
                                    />
                                </div>
                                <div>
                                    <label class="mb-2 block text-sm font-medium text-gray-700">Email</label>
                                    <input
                                        type="email"
                                        v-model="bookingForm.guestDetails.email"
                                        class="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 md:py-3 md:text-base"
                                        placeholder="Enter your email address"
                                    />
                                </div>
                                <div>
                                    <label class="mb-2 block text-sm font-medium text-gray-700">Contact No.</label>
                                    <div class="flex">
                                        <div class="flex items-center rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 px-3 py-2">
                                            <img src="/images/Flag.svg" alt="Philippines" class="mr-2 h-3 w-5 md:h-4 md:w-6" @error="onImageError" />
                                            <span class="text-xs text-gray-700 md:text-sm">+63</span>
                                        </div>
                                        <input
                                            type="tel"
                                            v-model="bookingForm.guestDetails.mobile_no"
                                            class="block w-full rounded-r-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 md:py-3 md:text-base"
                                            placeholder=""
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Guest Names & Ages Section -->
            <div class="container mx-auto max-w-6xl px-4 mb-4">
                <div class="rounded-lg border border-gray-200 bg-white p-4 md:rounded-xl md:p-6">
                    <h2 class="mb-3 text-base font-semibold text-gray-900 md:mb-4 md:text-lg">Guest Names & Ages</h2>
                    <div class="space-y-6">
                        <div>
                            <div class="grid grid-cols-1 gap-4">
                                <div
                                    v-for="n in selectedTier"
                                    :key="'traveler-' + n"
                                    class="flex gap-2 items-center"
                                >
                                    <input
                                        type="text"
                                        class="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                                        :placeholder="`Traveler ${n} Name`"
                                        v-model="travelers[n-1].name"
                                    />
                                    <input
                                        type="number"
                                        min="0"
                                        class="block w-24 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                                        placeholder="Age"
                                        v-model="travelers[n-1].age"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="container mx-auto max-w-6xl px-4">
                <!-- Tour Package Summary & Mode of Payment -->
                <div class="grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-2">
                    <!-- Tour Package Summary -->
                    <div class="rounded-lg border border-gray-200 bg-white p-4 md:rounded-xl md:p-6">
                        <h2 class="mb-3 text-base font-semibold text-gray-900 md:mb-4 md:text-lg">Tour Package</h2>
                        <div class="space-y-2 md:space-y-3">
                            <div class="flex justify-between">
                                <span class="text-sm text-gray-600 md:text-base">Package:</span>
                                <span class="text-sm font-medium text-gray-400 md:text-base">
                                    {{ packageData?.title || 'Nalalata Falls Package' }}
                                </span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-sm text-gray-600 md:text-base">Location:</span>
                                <span class="text-sm font-medium text-gray-400 md:text-base">
                                    {{ packageData?.location || 'Bula, Camarines Sur' }}
                                </span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-sm text-gray-600 md:text-base">Book Date:</span>
                                <span class="text-sm font-medium text-gray-400 md:text-base">
                                    {{ formatDate(bookingForm.bookDate) }}
                                </span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-sm text-gray-600 md:text-base">Time:</span>
                                <span class="text-sm font-medium text-gray-400 md:text-base">{{ packageTime }}</span>
                            </div>

                            <!-- Number of Guests Section -->
                            <div class="mt-3 border-t border-dashed border-gray-300 pt-3">
                                <div class="flex justify-between">
                                    <span class="text-sm text-gray-600 md:text-base">Adults:</span>
                                    <span class="text-sm font-medium text-gray-400 md:text-base">{{ guestCounts.adult }}</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-sm text-gray-600 md:text-base">Children:</span>
                                    <span class="text-sm font-medium text-gray-400 md:text-base">{{ guestCounts.child }}</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-sm text-gray-600 md:text-base">Seniors:</span>
                                    <span class="text-sm font-medium text-gray-400 md:text-base">{{ guestCounts.senior }}</span>
                                </div>
                            </div>

                            <div class="mt-3 border-t border-dashed border-gray-300 pt-3">
                                <div class="flex justify-between">
                                    <span class="text-sm text-gray-600 md:text-base">Lead Guest:</span>
                                    <span class="text-sm font-medium text-gray-400 md:text-base">
                                        {{ contactPersonFullName || 'Dela Cruz, Juanito' }}
                                    </span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-sm text-gray-600 md:text-base">Email:</span>
                                    <span class="text-sm font-medium text-gray-400 md:text-base">
                                        {{ bookingForm.contactPerson.email || 'mail@gmail.com' }}
                                    </span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-sm text-gray-600 md:text-base">Contact:</span>
                                    <span class="text-sm font-medium text-gray-400 md:text-base">
                                        {{ bookingForm.contactPerson.mobile_no || '0999 897 5412' }}
                                    </span>
                                </div>
                            </div>

                            <div class="mt-3 border-t border-dashed border-gray-300 pt-3">
                                <div class="flex justify-between">
                                    <span class="text-sm text-gray-600 md:text-base">Description:</span>
                                    <span class="text-sm font-medium text-gray-400 md:text-base">
                                        {{ packageData?.title || 'Nalalata Package' }}
                                    </span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-sm text-gray-600 md:text-base">
                                        {{ selectedTier === 1 ? 'Solo' : `Group of ${selectedTier}` }}:
                                    </span>
                                    <span class="text-sm font-medium text-gray-400 md:text-base">
                                        ₱ {{ totalPrice.toLocaleString() }}
                                    </span>
                                </div>
                                <div class="flex justify-between text-base font-bold text-blue-600 md:text-lg">
                                    <span>Total Amount:</span>
                                    <span>₱ {{ totalPrice.toLocaleString() }}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Mode of Payment -->
                    <div class="rounded-lg border border-gray-200 bg-white p-4 md:rounded-xl md:p-6">
                        <h2 class="mb-3 text-base font-semibold text-gray-900 md:mb-4 md:text-lg">Mode of Payment</h2>
                        <div class="mb-4 grid grid-cols-2 gap-3 md:mb-6 md:gap-4">
                            <div
                                class="flex cursor-pointer items-center justify-center rounded-lg border p-3 transition-colors md:p-4"
                                :class="selectedPaymentMethodCode === 'gcash' ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-200 hover:border-blue-300'"
                                @click="selectPaymentMethod('gcash')"
                            >
                                <div class="text-center">
                                    <img src="/images/paylogo_Gcash.png" alt="GCash" class="h-12 object-contain md:h-16" />
                                </div>
                            </div>
                            <div
                                class="flex cursor-pointer items-center justify-center rounded-lg border p-3 transition-colors md:p-4"
                                :class="selectedPaymentMethodCode === 'union_bank' ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-200 hover:border-blue-300'"
                                @click="selectPaymentMethod('union_bank')"
                            >
                                <div class="text-center">
                                    <img src="/images/paylogo_UB.png" alt="union_bank" class="h-12 object-contain md:h-16" />
                                </div>
                            </div>
                            <div
                                class="flex cursor-pointer items-center justify-center rounded-lg border p-3 transition-colors md:p-4"
                                :class="selectedPaymentMethodCode === 'credit_card' ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-200 hover:border-blue-300'"
                                @click="selectPaymentMethod('credit_card')"
                            >
                                <div class="text-center">
                                    <img src="/images/paylogo_VISAMS.png" alt="credit_card" class="h-12 object-contain md:h-16" />
                                </div>
                            </div>
                            <div
                                class="flex cursor-pointer items-center justify-center rounded-lg border p-3 transition-colors md:p-4"
                                :class="selectedPaymentMethodCode === 'cash' ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-200 hover:border-blue-300'"
                                @click="selectPaymentMethod('cash')"
                            >
                                <div class="text-center">
                                    <img src="/images/paylogo_cash.png" alt="cash" class="h-12 object-contain md:h-16" />
                                </div>
                            </div>
                            <div
                                class="flex cursor-pointer items-center justify-center rounded-lg border p-3 transition-colors md:p-4"
                                :class="selectedPaymentMethodCode === 'bank_transfer' ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-200 hover:border-blue-300'"
                                @click="selectPaymentMethod('bank_transfer')"
                            >
                                <div class="text-center">
                                    <img src="/images/paylogo_BankTransfer.png" alt="bank_transfer" class="h-12 object-contain md:h-16" />
                                </div>
                            </div>
                            <div
                                class="flex cursor-pointer items-center justify-center rounded-lg border p-3 transition-colors md:p-4"
                                :class="selectedPaymentMethodCode === 'paymaya' ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-200 hover:border-blue-300'"
                                @click="selectPaymentMethod('paymaya')"
                            >
                                <div class="text-center">
                                    <img src="/images/paylogo_maya.png" alt="paymaya" class="h-12 object-contain md:h-16" />
                                </div>
                            </div>

                                <!-- Modal component -->
                                                <Teleport to="body">
                                                       <Modal
                                                        v-if="showModal"
                                                        :show-modal="showModal"
                                                            :step="modalStep"
                                                            :referenceNo="bookingReference"
                                                               :paymentReference="paymentReference"
                                                        :package-name="packageData?.title || 'Nalalata falls day tour package'"
                                                        :package-price="totalPrice"
                                                        :payment-method="selectedPaymentMethod"
                                                        :location="packageData?.location"
                                                        :date="formatDate(bookingForm.bookDate)"
                                                        :time="packageTime"
                                                        :lead-guest="contactPersonFullName"
                                                        :email="bookingForm.contactPerson.email"
                                                        :contact="bookingForm.contactPerson.mobile_no"
                                                        :description="packageData?.title"
                                                        :pax="selectedTier"
                                                        :amount="totalPrice"
                                                        :selected-mode="selectedMode"
                                                        @close-modal="handleCloseModal"
                                                        @book-package="handleBookPackage"
                                                    />
                                            </Teleport>             
                        </div>

                        <div class="mb-4 text-xs text-gray-600 md:mb-6">
                            By clicking "Proceed to Payment", you have agreed, read and accepted our
                            <a href="#" class="text-blue-600 hover:underline">Terms and Conditions</a>
                            and
                            <a href="#" class="text-blue-600 hover:underline">Reservation Policy</a>.
                        </div>

                        <button
                        @click="handleProceedAndBook"
                        class="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 md:px-6 md:py-3 md:text-base"
                        >
                        Proceed to Payment
                        </button>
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
import Modal  from '../components/Payment.vue';
import { computed, onMounted, ref, watch, nextTick} from 'vue';
import CategoryIcons from '../components/CategoryIcons.vue';
import { Head, useForm } from '@inertiajs/vue3';
import axios from 'axios';
import { defineProps } from 'vue';

const emit = defineEmits(['package-type-selected']);

const selectPackageType = (tier: { pax: number; price: number; } | undefined) => {
  if (tier) {
    selectedTier.value = tier.pax
    emit('package-type-selected', tier)
  } else {
        null
  }
}


function selectPaymentMethod(code: string) {
  selectedPaymentMethodCode.value = code;
  // Optionally fetch details here if needed
}


// Get query parameters from packageDetails.vue
function getQueryParam(param: string) {
  const url = new URL(window.location.href);
  return url.searchParams.get(param) || '';
}
const bookingDate = computed(() => getQueryParam('date'));
const bookingPax = computed(() => Number(getQueryParam('pax')) || 1);
// const bookingType = computed(() => getQueryParam('booking_type') || 'day_tour');
// const bookableType = computed(() => getQueryParam('bookable_type') || 'TourPackage');
// const bookableId = computed(() => getQueryParam('id') || null);
const guestCounts = ref({

  adult: Number(getQueryParam('adult')) || 0,
  child: Number(getQueryParam('child')) || 0,
  senior: Number(getQueryParam('senior')) || 0
});

// Package selection
const selectedTier = ref<number>(1); // or any default pax number
const pricingTiers = ref<any[]>([]);

const travelers = ref<Array<{ name: string; age: number | null }>>(
    Array.from({ length: (guestCounts.value.adult + guestCounts.value.child + guestCounts.value.senior) }, () => ({ name: '', age: 0 }))
);

//         // TODO: GET TRAVELERS INFO FROM FORM
//       travelers: [
//         { name: bookingForm.value.guestDetails.fullName, age: 22 }, // Add age if available
//         { name: bookingForm.value.guestDetails.fullName, age: 22 },
//         // Add more travelers if needed
//       ]
//     },


const props = defineProps<{ id: string; fallback?: any }>();
const packageData = ref<any>(null);
const loading = ref(true);
const tiers = packageData.value ? parsePricing(packageData.value.pricing_tiers || '[]') : [];
const quantity = ref<number>(1); // default 1 group


const packageTime = computed(() => {
    if (
        !packageData.value ||
        !Array.isArray(packageData.value.itinerary_items) ||
        packageData.value.itinerary_items.length === 0
    ) {
        return '6:00 AM - 6:00 PM'; // fallback
    }
    // Extract all valid times
    const times = packageData.value.itinerary_items
        .map((item: any) => item.time)
        .filter(Boolean)
        .sort((a: string, b: string) => {
            // Sort as times, not strings
            const [aH, aM] = a.split(':').map(Number);
            const [bH, bM] = b.split(':').map(Number);
            return aH !== bH ? aH - bH : aM - bM;
        });
    if (times.length === 0) return '6:00 AM - 6:00 PM';
    // Optionally format to AM/PM
    const format = (t: string) => {
        const [h, m] = t.split(':').map(Number);
        const ampm = h >= 12 ? 'PM' : 'AM';
        const hour = h % 12 === 0 ? 12 : h % 12;
        return `${hour}:${m.toString().padStart(2, '0')} ${ampm}`;
    };
    return `${format(times[0])} - ${format(times[times.length - 1])}`;
});

function parsePricing(pricing: string) {
    try {
        return JSON.parse(pricing);
    } catch {
        return [];
    }
}



  const   packageName = ref('Nalalata Falls Day Tour Package');
    const packagePrice = ref(12300);
    const handleBookPackage = () => {
        // Handle booking logic here
        console.log('Package booked:', packageName.value, packagePrice.value);
        showModal.value = false; // Close the modal after booking
    };
const  submitPaymentMode = () => {
    // Handle payment mode submission logic here
    console.log('Payment mode selected:', selectedMode.value);
    showModal.value = false; // Close the modal after submission
  };


 const showModal = ref(false);
async function openModal(paymentCode: string) {
  selectedPaymentMethodCode.value = paymentCode;
  await getPaymentMethodDetails(paymentCode);
  showModal.value = true;
}

function handleCloseModal() {
  showModal.value = false;
  selectedPaymentMethod.value = null;
}

const selectedMode = ref('')
const transactionId = computed(() => {
  // Mock format: TXN-YYYYMMDD-XXXXXX
  const date = new Date();
  const pad = (n: number) => n.toString().padStart(2, '0');
  const ymd = `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}`;
  const rand = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
  return `TXN-${ymd}-${rand}`;
}); // Correct: use .value // Example transaction ID
const selectedPaymentMethodCode = ref('');
const selectedPaymentMethod = ref<any>(null);
const paymentMethods = ref<{ code: string; name: string }[]>([]);

// ...


async function getPaymentMethodDetails(paymentCode: string) {
  try {
    const response = await fetch(`https://admin.visitcamsur.com/api/payment-methods`);
    const data = await response.json();
    if (data && data.data) {
      selectedPaymentMethod.value = data.data.find((m: any) => m.code === paymentCode);
    }
  } catch (error) {
    console.error(error);
  }
}

// contact full name summary tour packages
const contactPersonFullName = computed(() => {
  const c = bookingForm.value.contactPerson;
  return [c.last_name, c.first_name, c.middle_name].filter(Boolean).join(', ');
});

// Booking form data
const bookingForm = ref({
    bookDate: '',
    packageType: 'Solo',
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

onMounted(() => {
    fetchUser();
});

//Update guest details when "Same As Account" is checked
watch(
  () => bookingForm.value.sameAsAccount,
  (checked) => {
    if (checked && user.value) {
      bookingForm.value.contactPerson.first_name = user.value.first_name || '';
      bookingForm.value.contactPerson.middle_name = user.value.middle_name || '';
      bookingForm.value.contactPerson.last_name = user.value.last_name || '';
      bookingForm.value.contactPerson.email = user.value.email || '';
      bookingForm.value.contactPerson.mobile_no = user.value.mobile_no || '';
    } else {
      bookingForm.value.contactPerson.first_name = '';
      bookingForm.value.contactPerson.middle_name = '';
      bookingForm.value.contactPerson.last_name = '';
      bookingForm.value.contactPerson.email = '';
      bookingForm.value.contactPerson.mobile_no = '';
    }
  }
);

const user = ref<{
  first_name?: string;
  middle_name?: string;
  last_name?: string;
  email?: string;
  mobile_no?: string;
} | null>(null);


const fetchUser = async () => {
    const token = localStorage.getItem('token');
    if (!token) return;

    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

    try {
        const res = await axios.get('https://www.visitcamsur.com/api/user');
        user.value = res.data;
    } catch (err) {
        console.error('Invalid token or expired', err);
        // logout();
    }
};



const totalPrice = computed(() => {
    const tier = pricingTiers.value.find((t: any) => t.pax === selectedTier.value);
    if (!tier) return 0;
    return tier.price * quantity.value;
});

function getImageUrl(img: any) {
    if (!img) return '/images/logo_blue.png';
    if (img.url) return img.url;
    return '/images/logo_blue.png';
}

function onImageError(event: Event) {
    const target = event.target as HTMLImageElement;
    if (target) target.src = '/images/logo_blue.png';
}

function formatDate(dateString: string) {
    if (!dateString) return 'Tuesday - 19 Sept 2025';
    const date = new Date(dateString);
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];
    return `${days[date.getDay()]} - ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

const contactErrors = ref({
  first_name: '',
  last_name: '',
  email: '',
  mobile_no: ''
});

const firstNameInput = ref<HTMLInputElement | null>(null);
const lastNameInput = ref<HTMLInputElement | null>(null);
const emailInput = ref<HTMLInputElement | null>(null);
const mobileNoInput = ref<HTMLInputElement | null>(null);


async function proceedToPayment() {
  // Reset errors
  contactErrors.value = {
    first_name: '',
    last_name: '',
    email: '',
    mobile_no: ''
  };

  const contact = bookingForm.value.contactPerson;
  let hasError = false;
  let firstErrorField = '';

  if (!contact.first_name) {
    contactErrors.value.first_name = 'First name is required.';
    hasError = true;
    firstErrorField = 'firstNameInput';
  }
  if (!contact.last_name) {
    contactErrors.value.last_name = 'Last name is required.';
    if (!hasError) firstErrorField = 'lastNameInput';
    hasError = true;
  }
  if (!contact.email) {
    contactErrors.value.email = 'Email is required.';
    if (!hasError) firstErrorField = 'emailInput';
    hasError = true;
  } else if (!contact.email.includes('@')) {
    contactErrors.value.email = 'Please enter a valid email address.';
    if (!hasError) firstErrorField = 'emailInput';
    hasError = true;
  }
  if (!contact.mobile_no) {
    contactErrors.value.mobile_no = 'Contact number is required.';
    if (!hasError) firstErrorField = 'mobileNoInput';
    hasError = true;
} else if (!/^\d+$/.test(contact.mobile_no)) {
    contactErrors.value.mobile_no = 'Please enter a valid contact number (digits only).';
    if (!hasError) firstErrorField = 'mobileNoInput';
    hasError = true;
} else if (contact.mobile_no.length !== 11) {
    contactErrors.value.mobile_no = 'Contact number must be exactly 11 digits.';
    if (!hasError) firstErrorField = 'mobileNoInput';
    hasError = true;
}

  if (hasError) {
    await nextTick();
    if (firstErrorField && eval(firstErrorField)?.value) {
      eval(firstErrorField).value.scrollIntoView({ behavior: 'smooth', block: 'center' });
      eval(firstErrorField).value.focus();
    }
    return;
  }

  // Validate payment method
  if (!selectedPaymentMethodCode.value) {
    alert('Please select a payment method');
    return;
  }

  // Fetch payment method details if not already fetched
  await getPaymentMethodDetails(selectedPaymentMethodCode.value);

  showModal.value = true;
}


onMounted(async () => {
    loading.value = true;
    try {
        // Fetch the package details by ID (detail endpoint)
        const res = await fetch(`https://admin.visitcamsur.com/api/tour-packages/${props.id}`, {
            headers: { Accept: 'application/json' }
        });
        const data = await res.json();
        packageData.value = data.data || data;
        // Parse pricing_tiers (handle both array and string)
        if (Array.isArray(packageData.value.pricing_tiers)) {
            pricingTiers.value = packageData.value.pricing_tiers;
        } else {
            pricingTiers.value = parsePricing(packageData.value.pricing_tiers || '[]');
        }
        // Set selected tier from query param or default
        selectedTier.value = pricingTiers.value.find(t => t.pax === bookingPax.value)?.pax || pricingTiers.value[0]?.pax || 1;
        // Set book date from query param
        bookingForm.value.bookDate = bookingDate.value;
    } catch (error) {
        // fallback if fetch fails
        packageData.value = {
            title: 'Nalalata Falls Day Tour Package',
            category: 'Falls',
            location: 'Bula, Camarines Sur',
            images: [{ url: '/images/banners/CWC 1.png' }],
            pricing_tiers: '[{"pax":1,"price":14000},{"pax":2,"price":7800},{"pax":4,"price":4700},{"pax":6,"price":3700}]',
        };
        pricingTiers.value = parsePricing(packageData.value.pricing_tiers);
        selectedTier.value = pricingTiers.value[0]?.pax || 1;
    }
    loading.value = false;
});


const paymentReference = ref('');
const bookingReference = ref('');
const modalStep = ref(1); // Add this if you use modal steps

async function completeBooking() {
  const payload = {
    contact_phone: bookingForm.value.contactPerson.mobile_no,
    booking_source: 'website',
    booking_type: 'tour_package',
    bookable_type: 'tour_package',
    bookable_id: packageData.value?.id,
    travel_date: bookingForm.value.bookDate,
    contact_email: bookingForm.value.contactPerson.email,
    number_of_people: selectedTier.value,
    number_of_adults: guestCounts.value.adult,
    number_of_children: guestCounts.value.child,
    number_of_seniors: guestCounts.value.senior,
    total_amount: totalPrice.value,
    discount_amount: 0,
    final_amount: totalPrice.value,
    currency: 'PHP',
    booking_details: {
      pricing_details: {
        type: 'tiered',
        selected_tier: pricingTiers.value.find(t => t.pax === selectedTier.value),
        tier_pax: selectedTier.value,
        price_per_person: pricingTiers.value.find(t => t.pax === selectedTier.value)?.price || 0,
      },
      guest_info: {
        fullname: bookingForm.value.guestDetails.fullName,
        phone: bookingForm.value.guestDetails.mobile_no,
        first_name: bookingForm.value.guestDetails.first_name,
        last_name: bookingForm.value.guestDetails.last_name,
      }
    },
    bookable_snapshot: packageData.value || {},
    selected_pricing_tier: selectedTier.value,
    customer_details: {
        // TODO: GET TRAVELERS INFO FROM FORM
        travelers: travelers.value
    },
    is_batch_booking: 0,
    group_contact_person: {
      fullname: contactPersonFullName.value,
      email: bookingForm.value.contactPerson.email,
      phone: bookingForm.value.contactPerson.mobile_no,
    }
  };

  try {
    const res = await axios.post('https://admin.visitcamsur.com/api/bookings', payload);
    if (res.data?.data?.booking_reference) {
      bookingReference.value = res.data.data.booking_reference;
      showModal.value = true;
      modalStep.value = 3;
      alert('Booking created! Reference: ' + bookingReference.value);
    }
  } catch (err) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    alert('Booking failed: ' + errorMsg);
  }
}

function handleProceedAndBook() {
  proceedToPayment(); // Opens modal and validates
  completeBooking();  // Sends booking payload
}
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
