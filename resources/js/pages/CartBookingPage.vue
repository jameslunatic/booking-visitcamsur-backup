<template>
    <div class="flex min-h-screen flex-col bg-white">
        <Head title="Complete Your Booking - Visit CamSur" />
        <ToastContainer />
        <AppHeader :user="user" :isLoading="isLoadingUser" />

        <main class="flex-1">
            <div class="container mx-auto max-w-6xl px-4 py-4 md:py-6">
                <!-- Page Title -->
                <h1 class="mb-4 text-xl font-bold text-gray-900 md:mb-6 md:text-2xl">Complete Your Booking</h1>

                <!-- Cart Items -->
                <div class="mb-6 space-y-4">
                    <h2 class="text-lg font-semibold text-gray-900">Your Selected Packages</h2>
                    
                    <div v-for="item in cartItems" :key="`${item.id}-${item.date}`" class="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                        <div class="flex flex-col gap-4 md:flex-row">
                            <!-- Package Image and Info -->
                            <div class="flex gap-4">
                                <img
                                    :src="item.image"
                                    :alt="item.title"
                                    class="h-20 w-20 rounded-lg object-cover"
                                    @error="(e) => (e.target as HTMLImageElement).src = '/images/logo_blue.png'"
                                />
                                <div class="flex-1">
                                    <h3 class="font-semibold text-gray-900">{{ item.title }}</h3>
                                    <div class="mt-1 flex items-center gap-2 text-sm text-gray-600">
                                        <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                        <span>{{ formatDate(item.date) }}</span>
                                    </div>
                                    <div class="mt-1 text-sm text-gray-600">
                                        {{ item.pax === 1 ? 'Solo' : `Group of ${item.pax}` }} • Qty: {{ item.quantity }}
                                    </div>
                                    <div class="mt-2 text-lg font-bold text-blue-700">{{ formatPriceNoDecimals(item.price * item.pax) }}</div>
                                    <div class="text-xs text-gray-500">{{ formatPriceNoDecimals(item.price) }} per person × {{ item.pax }}</div>
                                </div>
                            </div>

                            <!-- Guest Information Status and Button -->
                            <div class="flex flex-col justify-between md:items-end">
                                <div v-if="getGuestInfo(item)" class="mb-2 rounded-lg bg-green-50 p-3 text-sm">
                                    <div class="font-semibold text-green-800">Guest Information Complete</div>
                                    <div class="text-green-700">Contact: {{ getGuestInfo(item)?.contactPerson.fullName }}</div>
                                    <div class="text-green-700">Guests: {{ getGuestInfo(item)?.totalGuests }} people</div>
                                </div>
                                <div v-else class="mb-2 rounded-lg bg-orange-50 p-3 text-sm">
                                    <div class="font-semibold text-orange-800">Guest Information Required</div>
                                    <div class="text-orange-700">Please provide guest details</div>
                                </div>
                                
                                <button
                                    @click="openGuestModal(item)"
                                    :class="[
                                        'rounded-lg px-4 py-2 text-sm font-semibold transition-colors',
                                        getGuestInfo(item) 
                                            ? 'bg-blue-600 text-white hover:bg-blue-700'
                                            : 'bg-orange-600 text-white hover:bg-orange-700'
                                    ]"
                                >
                                    {{ getGuestInfo(item) ? 'Edit Guest Information' : 'Enter Guest Information' }}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Discounts Section -->
                <div class="mb-6 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                    <h3 class="mb-4 text-lg font-semibold text-gray-900">Discounts</h3>
                    <div class="space-y-2">
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-600">Promo Codes</span>
                            <span class="text-gray-500">Not Available</span>
                        </div>
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-600">Payment Disc.</span>
                            <span class="text-gray-500">Not available</span>
                        </div>
                    </div>
                </div>

                <!-- Terms and Warning -->
                <div class="mb-6 space-y-4">
                    <div class="text-sm text-gray-600">
                        By continuing, you acknowledge & agree to our 
                        <a href="#" class="text-blue-600 hover:underline">Terms of Use</a> & 
                        <a href="#" class="text-blue-600 hover:underline">Privacy Policy</a>
                    </div>
                    
                    <div class="rounded-lg bg-blue-50 p-4">
                        <div class="text-sm text-blue-800">
                            Once your info is submitted, it cannot be changed. Please double-check before proceeding.
                        </div>
                    </div>
                </div>

                <!-- Total and Payment -->
                <div class="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                    <div class="mb-4 flex items-center justify-between">
                        <span class="text-lg font-semibold text-gray-900">Total Amount</span>
                        <span class="text-2xl font-bold text-blue-700">{{ formatPriceNoDecimals(cartTotal) }}</span>
                    </div>
                    
                    <button
                        @click="proceedToPayment"
                        :disabled="!allGuestInfoComplete || isProcessing"
                        :class="[
                            'w-full rounded-lg px-6 py-4 text-lg font-semibold transition-colors',
                            allGuestInfoComplete && !isProcessing
                                ? 'bg-orange-600 text-white hover:bg-orange-700'
                                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        ]"
                    >
                        {{ isProcessing ? 'Processing...' : "I'm ready to pay" }}
                    </button>
                </div>
            </div>
        </main>

        <!-- Guest Information Modal -->
        <div v-if="isGuestModalOpen" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div class="mx-4 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-white p-6">
                <div class="mb-4 flex items-center justify-between">
                    <h3 class="text-lg font-semibold text-gray-900">Guest Information</h3>
                    <button @click="closeGuestModal" class="text-gray-400 hover:text-gray-600">
                        <svg class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div v-if="currentModalItem" class="space-y-6">
                    <!-- Package Info -->
                    <div class="rounded-lg bg-gray-50 p-4">
                        <h4 class="font-semibold text-gray-900">{{ currentModalItem.title }}</h4>
                        <p class="text-sm text-gray-600">
                            {{ currentModalItem.pax === 1 ? 'Solo' : `Group of ${currentModalItem.pax}` }} package
                        </p>
                    </div>

                    <!-- Guest Selection -->
                    <div>
                        <h4 class="mb-3 font-semibold text-gray-900">Select Guests</h4>
                        <p class="mb-4 text-sm text-gray-600">
                            Please choose at least {{ currentModalItem.pax }} and no more than {{ currentModalItem.pax }} guests for this package.
                        </p>
                        
                        <div class="space-y-4">
                            <!-- Adult -->
                            <div class="flex items-center justify-between rounded-lg border border-gray-200 p-4">
                                <div>
                                    <span class="font-semibold text-gray-900">Adult</span>
                                    <span class="block text-sm text-gray-500">(Age 13+)</span>
                                </div>
                                <div class="flex items-center gap-3">
                                    <button
                                        @click="decrementGuest('adult')"
                                        :disabled="modalGuestCounts.adult === 0"
                                        class="rounded-full bg-blue-100 p-2 text-blue-700 hover:bg-blue-200 disabled:opacity-50"
                                    >
                                        <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M20 12H4" />
                                        </svg>
                                    </button>
                                    <span class="w-8 text-center font-semibold">{{ modalGuestCounts.adult }}</span>
                                    <button
                                        @click="incrementGuest('adult')"
                                        :disabled="modalTotalGuests >= currentModalItem.pax"
                                        class="rounded-full bg-blue-100 p-2 text-blue-700 hover:bg-blue-200 disabled:opacity-50"
                                    >
                                        <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            <!-- Children -->
                            <div class="flex items-center justify-between rounded-lg border border-gray-200 p-4">
                                <div>
                                    <span class="font-semibold text-gray-900">Children</span>
                                    <span class="block text-sm text-gray-500">(Age 12 Below)</span>
                                </div>
                                <div class="flex items-center gap-3">
                                    <button
                                        @click="decrementGuest('child')"
                                        :disabled="modalGuestCounts.child === 0"
                                        class="rounded-full bg-blue-100 p-2 text-blue-700 hover:bg-blue-200 disabled:opacity-50"
                                    >
                                        <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M20 12H4" />
                                        </svg>
                                    </button>
                                    <span class="w-8 text-center font-semibold">{{ modalGuestCounts.child }}</span>
                                    <button
                                        @click="incrementGuest('child')"
                                        :disabled="modalTotalGuests >= currentModalItem.pax"
                                        class="rounded-full bg-blue-100 p-2 text-blue-700 hover:bg-blue-200 disabled:opacity-50"
                                    >
                                        <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            <!-- Senior -->
                            <div class="flex items-center justify-between rounded-lg border border-gray-200 p-4">
                                <div>
                                    <span class="font-semibold text-gray-900">Senior</span>
                                    <span class="block text-sm text-gray-500">(Age 60+)</span>
                                </div>
                                <div class="flex items-center gap-3">
                                    <button
                                        @click="decrementGuest('senior')"
                                        :disabled="modalGuestCounts.senior === 0"
                                        class="rounded-full bg-blue-100 p-2 text-blue-700 hover:bg-blue-200 disabled:opacity-50"
                                    >
                                        <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M20 12H4" />
                                        </svg>
                                    </button>
                                    <span class="w-8 text-center font-semibold">{{ modalGuestCounts.senior }}</span>
                                    <button
                                        @click="incrementGuest('senior')"
                                        :disabled="modalTotalGuests >= currentModalItem.pax"
                                        class="rounded-full bg-blue-100 p-2 text-blue-700 hover:bg-blue-200 disabled:opacity-50"
                                    >
                                        <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div v-if="guestSelectionError" class="mt-2 text-sm text-red-600">
                            {{ guestSelectionError }}
                        </div>
                    </div>

                    <!-- Contact Person -->
                    <div>
                        <h4 class="mb-3 font-semibold text-gray-900">Contact Person</h4>
                        <div class="space-y-4">
                            <div>
                                <label class="mb-2 block text-sm font-medium text-gray-700">Full Name</label>
                                <input
                                    type="text"
                                    v-model="modalContactPerson.fullName"
                                    class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                                    placeholder="Enter full name"
                                />
                            </div>
                            
                            <div>
                                <label class="mb-2 block text-sm font-medium text-gray-700">Email</label>
                                <input
                                    type="email"
                                    v-model="modalContactPerson.email"
                                    class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                                    placeholder="Enter email address"
                                />
                            </div>
                            
                            <div>
                                <label class="mb-2 block text-sm font-medium text-gray-700">Contact Number</label>
                                <div class="flex">
                                    <div class="flex items-center rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 px-3 py-2">
                                        <span class="text-sm text-gray-700">+63</span>
                                    </div>
                                    <input
                                        type="tel"
                                        v-model="modalContactPerson.phone"
                                        class="w-full rounded-r-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                                        placeholder="9XXXXXXXXX"
                                    />
                                </div>
                                <p class="mt-1 text-xs text-gray-500">Please start with 9 (e.g., 9171234567)</p>
                            </div>
                        </div>
                    </div>

                    <!-- Save Button -->
                    <div class="flex justify-end gap-3">
                        <button
                            @click="closeGuestModal"
                            class="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button
                            @click="saveGuestInfo"
                            :disabled="!canSaveGuestInfo"
                            :class="[
                                'rounded-lg px-4 py-2 text-sm font-semibold transition-colors',
                                canSaveGuestInfo
                                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            ]"
                        >
                            Save Updates
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useCart } from '@/composables/useCart';
import { useToast } from '@/composables/useToast';
import AppHeader from '@/components/AppHeader.vue';
import ToastContainer from '@/components/ToastContainer.vue';
import { Head, router } from '@inertiajs/vue3';
import axios from 'axios';
import { computed, onMounted, ref } from 'vue';

// Cart functionality
const { getCartItems, getCartTotal } = useCart();
const cartItems = getCartItems;
const cartTotal = getCartTotal;

// User state
const user = ref(null);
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
    senior: 0
});
const modalContactPerson = ref({
    fullName: '',
    email: '',
    phone: ''
});

// Payment processing
const isProcessing = ref(false);

// Computed properties
const modalTotalGuests = computed(() => 
    modalGuestCounts.value.adult + modalGuestCounts.value.child + modalGuestCounts.value.senior
);

const guestSelectionError = computed(() => {
    if (!currentModalItem.value) return '';
    const required = currentModalItem.value.pax;
    const total = modalTotalGuests.value;
    
    if (total < required) return `Please select ${required} guests for this package.`;
    if (total > required) return `Maximum ${required} guests allowed for this package.`;
    return '';
});

const canSaveGuestInfo = computed(() => {
    return modalTotalGuests.value === currentModalItem.value?.pax &&
           modalContactPerson.value.fullName.trim() &&
           modalContactPerson.value.email.trim() &&
           modalContactPerson.value.phone.trim();
});

const allGuestInfoComplete = computed(() => {
    return cartItems.value.every(item => getGuestInfo(item) !== null);
});

// Helper functions
function formatDate(dateStr?: string) {
    if (!dateStr) return 'No date';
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
    } else {
        // Reset to defaults
        modalGuestCounts.value = { adult: 0, child: 0, senior: 0 };
        modalContactPerson.value = { fullName: '', email: '', phone: '' };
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
    if (!canSaveGuestInfo.value || !currentModalItem.value) return;
    
    const itemKey = getItemKey(currentModalItem.value);
    guestInformation.value[itemKey] = {
        guestCounts: { ...modalGuestCounts.value },
        contactPerson: { ...modalContactPerson.value },
        totalGuests: modalTotalGuests.value
    };
    
    closeGuestModal();
}

// Payment processing
async function proceedToPayment() {
    if (!allGuestInfoComplete.value || isProcessing.value) return;
    
    isProcessing.value = true;
    
    try {
        // Prepare booking data to match API format
        const bookingData = {
            bookings: cartItems.value.map(item => {
                const guestInfo = getGuestInfo(item);
                const totalPeople = guestInfo.guestCounts.adult + guestInfo.guestCounts.child + guestInfo.guestCounts.senior;
                
                // Create travelers array based on guest counts
                const travelers = [];
                
                // Add adults
                for (let i = 0; i < guestInfo.guestCounts.adult; i++) {
                    travelers.push({
                        name: `Adult ${i + 1}`,
                        age: 25, // Default adult age
                        gender: "adult"
                    });
                }
                
                // Add children
                for (let i = 0; i < guestInfo.guestCounts.child; i++) {
                    travelers.push({
                        name: `Child ${i + 1}`,
                        age: 8, // Default child age
                        gender: "child"
                    });
                }
                
                // Add seniors
                for (let i = 0; i < guestInfo.guestCounts.senior; i++) {
                    travelers.push({
                        name: `Senior ${i + 1}`,
                        age: 65, // Default senior age
                        gender: "senior"
                    });
                }
                
                return {
                    booking_type: "tour_package",
                    bookable_type: "tour_package",
                    bookable_id: parseInt(item.id),
                    number_of_people: totalPeople,
                    booking_date: item.date,
                    contact_email: guestInfo.contactPerson.email,
                    customer_details: {
                        name: guestInfo.contactPerson.fullName,
                        phone: `+63${guestInfo.contactPerson.phone}`,
                        travelers: travelers
                    }
                };
            })
        };
        
        // Create batch booking
        const batchResponse = await axios.post(`${API_BASE}/batch-bookings`, bookingData);
        const batchReference = batchResponse.data.batch_reference;
        
        showSuccess('Booking created successfully! Redirecting to payment...', 'Booking Created');
        
        // Get payment URL
        const paymentResponse = await axios.post(`${API_BASE}/batch-bookings/${batchReference}/payment-url`, {
            payment_method: 'online'
        });
        
        // Redirect to payment
        setTimeout(() => {
            window.location.href = paymentResponse.data.payment_url;
        }, 1500); // Give time for toast to show
        
    } catch (error: any) {
        console.error('Payment processing error:', error);
        
        // Show appropriate error message based on response
        if (error.response?.status === 422) {
            showError('Please check your booking details and try again.', 'Validation Error');
        } else if (error.response?.status === 500) {
            showError('Server error occurred. Please try again later.', 'Server Error');
        } else {
            showError('Failed to process payment. Please check your connection and try again.', 'Payment Error');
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
        user.value = res.data;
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
