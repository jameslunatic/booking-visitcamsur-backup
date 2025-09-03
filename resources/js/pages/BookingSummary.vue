<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { Head } from '@inertiajs/vue3';
import AppHeader from '@/components/AppHeader.vue';
import axios from 'axios';
import AppFooter from '@/components/AppFooter.vue';

defineOptions({
  name: "BookingSummary"
});

// Mock data from the provided JSON
const bookingData = ref({
  booking_reference: "TOUR-2025-2MQA4Y",
  webhook_url: "https://book.visitcamsur.com/api/webhooks/payment",
  payload: {
    event: "booking.payment_confirmed",
    timestamp: "2025-09-03T10:52:57.364623Z",
    data: {
      booking: {
        id: 141,
        booking_reference: "TOUR-2025-2MQA4Y",
        status: "confirmed",
        payment_status: "paid",
        booking_date: "2025-09-03 18:52:48",
        checkin_date: "2025-09-18 00:00:00",
        checkout_date: null,
        duration_in_days: 1,
        number_of_people: 1,
        number_of_adults: 1,
        number_of_children: 0,
        number_of_seniors: 0,
        total_amount: "14000.00",
        paid_amount: "14000.00",
        remaining_amount: 0.0,
        currency: "PHP",
        contact_email: "matos.nathalienicole@gmail.com",
        contact_phone: "+639104320235",
        special_requests: null,
        confirmed_at: "2025-09-03 18:52:57"
      },
      payment: {
        id: 109,
        payment_reference: "VCTOURXTLOZC",
        amount: "14000.00",
        status: "completed",
        payment_method: "online",
        gateway_provider: "payment_service",
        gateway_transaction_id: null,
        paid_at: "2025-09-03 18:52:57",
        transaction_data: []
      },
      bookable: {
        id: 8,
        type: "TourPackage",
        title: "Test Package with Pricing Tiers"
      },
      bookable_snapshot: {
        id: 8,
        type: "TourPackage",
        title: "Test Package with Pricing Tiers",
        description: "A test package to demonstrate pricing tiers",
        captured_at: "2025-09-03T10:52:48.152318Z",
        activity: "Island Hopping",
        pricing_tiers: [
          { pax: 1, price: 14000 },
          { pax: 2, price: 7800 },
          { pax: 4, price: 4700 },
          { pax: 6, price: 3700 }
        ],
        min_people: 1,
        max_people: 10,
        duration_days: 1,
        duration_nights: 0,
        difficulty_level: null,
        meeting_point: null,
        meeting_time: null,
        itinerary: null,
        itinerary_items: [
          { time: "01:02", activity: "aaaa" },
          { time: "15:03", activity: "bbbb" }
        ],
        what_to_bring: null,
        important_notes: null,
        inclusions: [
          {
            id: 66,
            tour_package_id: 8,
            title: "aaaa",
            description: null,
            type: "included",
            additional_cost: null,
            sort_order: 1,
            is_highlight: false,
            created_at: "2025-07-18T01:31:05.000000Z",
            updated_at: "2025-07-18T01:31:05.000000Z"
          }
        ],
        exclusions: null,
        terms_and_conditions: null,
        cancellation_policy: null,
        age_restrictions: null,
        physical_requirements: null,
        weather_dependency: null,
        insurance_details: null,
        images: [
          {
            id: 1340,
            url: "https://visit-camsur.s3.ap-east-1.amazonaws.com/destinations/1751507641_qNf6Lc4y47.",
            alt_text: "blob",
            is_featured: true,
            caption: null
          },
          {
            id: 1341,
            url: "https://visit-camsur.s3.ap-east-1.amazonaws.com/destinations/1751542211_NYvPfcu1vc.jpg",
            alt_text: "b_3",
            is_featured: false,
            caption: null
          },
          {
            id: 1342,
            url: "https://visit-camsur.s3.ap-east-1.amazonaws.com/destinations/1751608344_qjw8sTjIre.jpg",
            alt_text: "b_9",
            is_featured: false,
            caption: null
          },
          {
            id: 1343,
            url: "https://visit-camsur.s3.ap-east-1.amazonaws.com/destinations/1751611547_cQWXUXLlQr.jpg",
            alt_text: "b_2",
            is_featured: false,
            caption: null
          },
          {
            id: 1344,
            url: "https://visit-camsur.s3.ap-east-1.amazonaws.com/destinations/1751610956_wuk7RRHoCX.jpg",
            alt_text: "b_6",
            is_featured: false,
            caption: null
          }
        ],
        featured_image: null,
        tags: []
      },
      customer_details: {
        travelers: [
          { name: "Nathalie Nicole Matos", age: 30 }
        ]
      },
      group_contact_person: {
        fullname: "Nathalie Nicole Matos",
        email: "matos.nathalienicole@gmail.com",
        phone: "+639104320235",
        relationship: "Group Leader"
      }
    }
  }
});

const booking = computed(() => bookingData.value.payload.data.booking);
const payment = computed(() => bookingData.value.payload.data.payment);
const packageInfo = computed(() => bookingData.value.payload.data.bookable_snapshot);
const contactPerson = computed(() => bookingData.value.payload.data.group_contact_person);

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



function getFeaturedImage(): string {
  const featured = packageInfo.value.images?.find(img => img.is_featured);
  return featured?.url || packageInfo.value.images?.[0]?.url || '/images/logo_blue.png';
}

// Calculate time remaining until booking date
const timeRemaining = computed(() => {
  const now = new Date();
  const bookingDate = new Date(booking.value.checkin_date);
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
    const res = await axios.get('https://www.visitcamsur.com/api/user');
    user.value = res.data;
    console.log(user.value);
  } catch (err) {
    console.error('Invalid token or expired', err);
  } finally {
    isLoadingUser.value = false;
  }
};

onMounted(() => {
  fetchUser();
});
</script>

<template>
  <Head title="Booking Summary" />

  <AppHeader :user="user" :isLoading="isLoadingUser" />
  <div class="flex max-w-6xl mx-auto flex-col bg-white">

    <div class="flex-1 bg-white">
    <!-- Hero Section -->
    <section class="relative h-80 overflow-hidden rounded-b-2xl">
      <!-- Background Image -->
      <div class="absolute inset-0">
        <img
          :src="getFeaturedImage()"
          :alt="packageInfo.title"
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
            <div class="text-sm font-medium">{{ formatDate(booking.checkin_date) }}</div>
            <div class="text-xs opacity-90">10:00 AM</div>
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
              <div class="font-semibold text-gray-900">{{ booking.booking_reference }}</div>
            </div>
            <div>
              <div class="text-sm text-gray-500">Booking ID</div>
              <div class="font-semibold text-gray-900">{{ payment.payment_reference }}</div>
            </div>
            <div>
              <div class="text-sm text-gray-500">Book Date</div>
              <div class="font-semibold text-gray-900">{{ formatDate(booking.booking_date) }}</div>
            </div>
          </div>
          <div class="space-y-3">
            <div>
              <div class="text-sm text-gray-500">Transaction ID</div>
              <div class="font-semibold text-gray-900">{{ payment.payment_reference }}</div>
            </div>
            <div>
              <div class="text-sm text-gray-500">Ref. No.</div>
              <div class="font-semibold text-gray-900">{{ booking.booking_reference }}</div>
            </div>
            <div>
              <div class="text-sm text-gray-500">Time</div>
              <div class="font-semibold text-gray-900">6:00 AM - 6:00 PM</div>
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
              <div class="font-semibold text-gray-900">{{ contactPerson.fullname }}</div>
            </div>
            <div>
              <div class="text-sm text-gray-500">Country</div>
              <div class="font-semibold text-gray-900">Philippines</div>
            </div>
          </div>
          <div class="space-y-3">
            <div>
              <div class="text-sm text-gray-500">Email</div>
              <div class="font-semibold text-gray-900">{{ contactPerson.email }}</div>
            </div>
            <div>
              <div class="text-sm text-gray-500">Contact No.</div>
              <div class="font-semibold text-gray-900">{{ contactPerson.phone }}</div>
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
              <div class="font-semibold text-gray-900">{{ packageInfo.title }}</div>
            </div>
            <div>
              <div class="text-sm text-gray-500">No. of Guest</div>
              <div class="font-semibold text-gray-900">{{ booking.number_of_people }} Pax</div>
            </div>
          </div>
          <div class="space-y-3">
            <div class="text-right">
              <div class="text-sm text-gray-500">Price</div>
              <div class="text-lg font-bold text-gray-900">{{ formatCurrency(booking.total_amount) }}</div>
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
            <div class="font-semibold text-gray-900">Online Payment Confirmed</div>
          </div>
          <div class="text-right">
            <div class="text-sm text-gray-500">Amount</div>
            <div class="text-lg font-bold text-blue-600">{{ formatCurrency(booking.total_amount) }}</div>
          </div>
        </div>
      </div>
    </section>
    </div>
  </div>

  <AppFooter />
</template>
