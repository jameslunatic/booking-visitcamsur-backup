<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { Head } from '@inertiajs/vue3';
import AppHeader from '@/components/AppHeader.vue';
import axios from 'axios';
import AppFooter from '@/components/AppFooter.vue';

defineOptions({
  name: "BookingSummary"
});

// Define the booking data type
interface BookingData {
  id: number;
  booking_reference: string;
  booking_date: string;
  travel_date: string;
  checkin_date: string;
  number_of_people: number;
  final_amount: string;
  status: string;
  confirmed_at: string;
  bookable: {
    title: string;
    featured_image?: string;
  };
  group_contact_person: {
    fullname: string;
    email: string;
    phone: string;
  };
}

// Booking data state
const bookingData = ref<BookingData | null>(null);
const isLoading = ref(true);
const error = ref<string | null>(null);

const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

const packageInfo = computed(() => bookingData.value?.bookable || { title: '', featured_image: '' });
const contactPerson = computed(() => bookingData.value?.group_contact_person || { fullname: '', email: '', phone: '' });

function formatCurrency(amount: string | number): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    maximumFractionDigits: 0
  }).format(num);
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

function formatTime(datetime: string): string {
  if (!datetime) return 'N/A';
  return new Date(datetime).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit'
  });
}

function getFeaturedImage(): string {
    console.log(packageInfo.value);
  // Use featured_image from the API response or fallback to default
  return packageInfo.value?.featured_image || '/images/logo_blue.png';
}

// Calculate time remaining until booking date
const timeRemaining = computed(() => {
  const now = new Date();
  const travelDate = bookingData.value?.travel_date || bookingData.value?.checkin_date;
  if (!travelDate) {
    return { text: "Date not available", type: "unknown" };
  }
  const bookingDate = new Date(travelDate);
  const diffTime = bookingDate.getTime() - now.getTime();

  if (diffTime <= 0) {
    return { text: "Your adventure is here!", type: "today" };
  }

  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 1) {
    return { text: "JUST 1 DAY TO GO!", type: "day" };
  } else if (diffDays < 7) {
    return { text: `JUST ${diffDays} DAYS TO GO!`, type: "days" };
  } else if (diffDays < 14) {
    const weeks = Math.floor(diffDays / 7);
    return { text: `JUST ${weeks} WEEK TO GO!`, type: "week" };
  } else if (diffDays < 30) {
    const weeks = Math.floor(diffDays / 7);
    return { text: `JUST ${weeks} WEEKS TO GO!`, type: "weeks" };
  } else if (diffDays < 60) {
    const months = Math.floor(diffDays / 30);
    return { text: `JUST ${months} MONTH TO GO!`, type: "month" };
  } else {
    const months = Math.floor(diffDays / 30);
    return { text: `JUST ${months} MONTHS TO GO!`, type: "months" };
  }
});

// User authentication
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
  } finally {
    isLoadingUser.value = false;
  }
};

const paymentReferenceNumber = ref<string>('');

const fetchBookingData = async () => {
  try {
    // Get payment reference from URL params or localStorage
    const urlParams = new URLSearchParams(window.location.search);
    const paymentReference = urlParams.get('reference_no') || localStorage.getItem('paymentReference');
    console.log(paymentReference);
    paymentReferenceNumber.value = paymentReference || '';
    if (!paymentReference) {
      throw new Error('No payment reference found');
    }

    console.log('Fetching booking data for payment reference:', paymentReference);

    // Step 1: Confirm payment and get booking reference
    const confirmResponse = await fetch(`${API_BASE}/payments/${paymentReference}/confirm`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
    });

    if (!confirmResponse.ok) {
      throw new Error(`HTTP error! status: ${confirmResponse.status}`);
    }

    const confirmData = await confirmResponse.json();
    console.log('Payment confirmation response:', confirmData);

    if (!confirmData.success || !confirmData.data?.booking_reference) {
      throw new Error(confirmData.message || 'Failed to confirm payment');
    }

    const bookingReference = confirmData.data.booking_reference;
    console.log('Booking reference obtained:', bookingReference);

    // Step 2: Fetch full booking details using booking reference
    const bookingResponse = await fetch(`${API_BASE}/bookings/${bookingReference}`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
    });

    if (!bookingResponse.ok) {
      throw new Error(`HTTP error! status: ${bookingResponse.status}`);
    }

    const bookingDataResponse = await bookingResponse.json();
    console.log('Booking details fetched:', bookingDataResponse);

    if (bookingDataResponse.success && bookingDataResponse.data) {
      bookingData.value = bookingDataResponse.data;
    } else {
      throw new Error(bookingDataResponse.message || 'Failed to fetch booking details');
    }
  } catch (err) {
    console.error('Error fetching booking data:', err);
    error.value = err instanceof Error ? err.message : 'Failed to load booking data';
  } finally {
    isLoading.value = false;
  }
};

onMounted(async () => {
  console.log('BookingSummary mounted');
  await Promise.all([
    fetchUser(),
    fetchBookingData(),
]);
console.log('va', bookingData.value);
});
</script>

<template>
  <Head title="Booking Summary" />

  <AppHeader :user="user" :isLoading="isLoadingUser" />
  <div class="flex max-w-6xl mx-auto flex-col bg-white">

    <!-- Loading State -->
    <div v-if="isLoading" class="flex items-center justify-center min-h-screen">
      <div class="text-center">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p class="text-gray-600">Loading booking details...</p>
      </div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="flex items-center justify-center min-h-screen">
      <div class="text-center">
        <div class="text-red-600 text-6xl mb-4">⚠️</div>
        <h2 class="text-xl font-semibold text-gray-900 mb-2">Unable to load booking</h2>
        <p class="text-gray-600 mb-4">{{ error }}</p>
        <button @click="fetchBookingData" class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          Try Again
        </button>
      </div>
    </div>

    <!-- Booking Summary Content -->
    <div v-else-if="bookingData" class="flex-1 bg-white">
    <!-- Hero Section -->
    <section class="relative h-80 overflow-hidden rounded-b-2xl">
      <!-- Background Image -->
      <div class="absolute inset-0">
        <img
          :src="getFeaturedImage()"
          :alt="packageInfo?.title || 'Package'"
          class="h-full w-full object-cover bg-gray-200"
          @error="(e: any) => { if(e?.target) e.target.src = '/images/banners/Banner.jpg' }"
        />
        <div class="absolute inset-0 bg-black/60"></div>
      </div>

      <!-- Header Content -->
      <div class="relative z-10 flex h-full flex-col justify-between p-6">
        <!-- Top Bar -->
        <div class="flex items-center justify-between">
          <!-- Logo -->
          <div class="flex items-center">
            <img src="/images/logo_white.png" alt="Visit Camsur" class="h-20 w-auto" />
          </div>

          <!-- Date/Time -->
          <div class="text-right text-white">
            <div class="text-sm font-medium">{{ formatDate(bookingData.travel_date || bookingData.checkin_date) }}</div>
          </div>
        </div>

        <!-- Main Message -->
        <div class="text-center text-white">
          <h1 class="mb-4 text-3xl font-bold md:text-4xl">{{ timeRemaining.text }}</h1>
          <p class="mx-auto max-w-md text-sm leading-relaxed opacity-90 md:text-base">
            Your adventure is almost here. Get ready for an unforgettable experience! We can't wait to welcome you. Start counting down... the thrill begins soon!
          </p>
        </div>

        <!-- Bottom spacing -->
        <div></div>
      </div>
    </section>

    <!-- Booking Details Section -->
    <section class="bg-white px-6 py-8">
      <!-- Booking Details -->
      <div class="mb-8">
        <h2 class="mb-6 text-center text-lg font-bold text-gray-900">Booking Details</h2>
        <div class="grid grid-cols-2 gap-4">
          <div class="space-y-3">
            <div>
              <div class="text-sm text-gray-500">Confirmation No.</div>
              <div class="font-semibold text-gray-900">{{ bookingData.booking_reference }}</div>
            </div>
            <div>
              <div class="text-sm text-gray-500">Booking ID</div>
              <div class="font-semibold text-gray-900">{{ bookingData.id }}</div>
            </div>
            <div>
              <div class="text-sm text-gray-500">Book Date</div>
              <div class="font-semibold text-gray-900">{{ formatDate(bookingData.booking_date) }}</div>
            </div>
          </div>
          <div class="space-y-3">
            <div>
              <div class="text-sm text-gray-500">Transaction ID</div>
              <div class="font-semibold text-gray-900">{{ bookingData.booking_reference }}</div>
            </div>
            <div>
              <div class="text-sm text-gray-500">Ref. No.</div>
              <div class="font-semibold text-gray-900">{{ paymentReferenceNumber }}</div>
            </div>
            <div>
              <div class="text-sm text-gray-500">Booking Time</div>
              <div class="font-semibold text-gray-900">{{ formatTime(bookingData.booking_date) }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- broken lines -->
      <div class="mb-8">
        <div class="border-t-2 border-dashed border-gray-300"></div>
      </div>

      <!-- Guest Information -->
      <div class="mb-8">
        <h2 class="mb-6 text-center text-lg font-bold text-gray-900">Guest Information</h2>
        <div class="grid grid-cols-2 gap-4">
          <div class="space-y-3">
            <div>
              <div class="text-sm text-gray-500">Lead Guest</div>
              <div class="font-semibold text-gray-900">{{ contactPerson?.fullname || 'N/A' }}</div>
            </div>
            <div>
              <div class="text-sm text-gray-500">Country</div>
              <div class="font-semibold text-gray-900">Philippines</div>
            </div>
          </div>
          <div class="space-y-3">
            <div>
              <div class="text-sm text-gray-500">Email</div>
              <div class="font-semibold text-gray-900">{{ contactPerson?.email || 'N/A' }}</div>
            </div>
            <div>
              <div class="text-sm text-gray-500">Contact No.</div>
              <div class="font-semibold text-gray-900">{{ contactPerson?.phone || 'N/A' }}</div>
            </div>
          </div>
        </div>
      </div>

        <!-- broken lines -->
        <div class="mb-8">
        <div class="border-t-2 border-dashed border-gray-300"></div>
        </div>

      <!-- Package Description -->
      <div class="mb-8">
        <h2 class="mb-6 text-center text-lg font-bold text-gray-900">Package Description</h2>
        <div class="grid grid-cols-2 gap-4">
          <div class="space-y-3">
            <div>
              <div class="text-sm text-gray-500">Package</div>
              <div class="font-semibold text-gray-900">{{ packageInfo?.title || 'N/A' }}</div>
            </div>
            <div>
              <div class="text-sm text-gray-500">No. of Guest</div>
              <div class="font-semibold text-gray-900">{{ bookingData.number_of_people }} Pax</div>
            </div>
          </div>
          <div class="space-y-3">
            <div class="text-right">
              <div class="text-sm text-gray-500">Price</div>
              <div class="text-lg font-bold text-gray-900">{{ formatCurrency(bookingData.final_amount) }}</div>
            </div>
          </div>
        </div>
      </div>

        <!-- broken lines -->
        <div class="mb-8">
        <div class="border-t-2 border-dashed border-gray-300"></div>
        </div>

      <!-- Payment Status -->
      <div class="mb-8">
        <div class="grid grid-cols-2 gap-4">
          <div>
            <div class="text-sm text-gray-500">Payment Status</div>
            <div class="font-semibold text-gray-900" v-if="bookingData.status === 'confirmed'">Online Payment Confirmed</div>
            <div class="font-semibold text-gray-900" v-else>Online Payment Pending</div>
          </div>
          <div class="text-right">
            <div class="text-sm text-gray-500">Amount</div>
            <div class="text-lg font-bold text-blue-600">{{ formatCurrency(bookingData.final_amount) }}</div>
          </div>
        </div>
      </div>
    </section>
    </div>
  </div>

  <AppFooter />
</template>
