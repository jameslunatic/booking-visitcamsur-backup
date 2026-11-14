<script setup lang="ts">
import { t } from '@/utils/i18n';
import { ref, onMounted, defineEmits } from 'vue';
import Payment from '@/components/Payment.vue';
import AppHeader from '@/components/AppHeader.vue';
import AppFooter from '@/components/AppFooter.vue';
import axios from 'axios';

defineOptions({ name: 'UserBookingDetails' });

const props = defineProps<{ reference: string }>();
const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

const user = ref<any>(null);
const isLoadingUser = ref(true);
const userEmail = ref<any>(null);
const loading = ref(true);
const error = ref('');
const booking = ref<any>(null);
const showPayModal = ref(false);
const selectedPaymentMethodCode = ref('');
const paymentMethods = ref<Array<{ code: string; name: string; description?: string; type?: string; available?: boolean }>>([]);
const loadingPaymentMethods = ref(false);
const showCancelConfirm = ref(false);
const selectedRating = ref(0);
const hoverRating = ref(0);

async function fetchUser() {
  const token = localStorage.getItem('token');
  if (!token) {
    isLoadingUser.value = false;
    return;
  }
  axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  try {
    const res = await axios.get(`${API_BASE}/user`);
    user.value = res.data;
    // userEmail.value = res.data.email;
  } catch {
  } finally {
    isLoadingUser.value = false;
  }
}

async function getContactEmail(){
   try {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_BASE}/bookings?email=${userEmail.value}`, {
      headers: {
        Accept: 'application/json',
        Authorization: token ? `Bearer ${token}` : ''
      }
    });
    if (!res.ok) throw new Error('Failed to load booking');
    const data = await res.json();
    if(data.data && data.data.length > 0){
      for(let b of data.data){
        if(b.booking_reference === props.reference){
          userEmail.value = b.group_contact_person.email;
          break;
        }
      }
    }
    } catch (e: any) {
    error.value = t('errors.loadBooking');
    } finally {
      loading.value = false;
    }
}

async function fetchBooking() {
  loading.value = true;
  error.value = '';
  try {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_BASE}/bookings/${props.reference}?email=${userEmail.value}`, {
      headers: {
        Accept: 'application/json',
        Authorization: token ? `Bearer ${token}` : ''
      }
    });
    if (!res.ok) throw new Error('Failed to load booking');
    const data = await res.json();
    booking.value = data.data || data;
  } catch (e: any) {
    error.value = t('errors.loadBooking');
  } finally {
    loading.value = false;
  }
}

function formatDate(value?: string) {
  if (!value) return '—';
  const date = new Date(value);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

const emit = defineEmits(['update:rating'])

const reviewForm = ref({
  title: '',
  description: '',
  rating: 0
})
const reviewSubmitting = ref(false)
const reviewError = ref('')
const reviewSubmitted = ref(false)

const setRating = (rating: any) => {
  // If clicking the same rating, reset to 0
  selectedRating.value = selectedRating.value === rating ? 0 : rating
  reviewForm.value.rating = selectedRating.value
  emit('update:rating', selectedRating.value)
}

const resetReviewForm = () => {
  reviewForm.value = { title: '', description: '', rating: 0 }
  selectedRating.value = 0
  reviewError.value = ''
}

// A review belongs to the stay: the API needs booking_id and checks eligibility itself.
const submitReview = async () => {
  const token = localStorage.getItem('token')
  if (!token || !booking.value?.id || reviewSubmitting.value) return

  if (!reviewForm.value.rating || !reviewForm.value.title.trim()) {
    reviewError.value = t('bookingDetails.reviewIncomplete')
    return
  }

  reviewSubmitting.value = true
  reviewError.value = ''
  try {
    await axios.post(
      `${API_BASE}/reviews`,
      {
        booking_id: booking.value.id,
        title: reviewForm.value.title.trim(),
        description: reviewForm.value.description,
        rating: reviewForm.value.rating
      },
      {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        }
      }
    )
    resetReviewForm()
    reviewSubmitted.value = true
    booking.value.can_be_reviewed = false
  } catch {
    reviewError.value = t('bookingDetails.reviewFailed')
  } finally {
    reviewSubmitting.value = false
  }
}

onMounted(async () => {
  await getContactEmail();
  await fetchUser();
  await fetchBooking();
  await fetchPaymentMethods();
});

async function fetchPaymentMethods() {
  loadingPaymentMethods.value = true;
  try {
    const res = await fetch(`${API_BASE}/payment-methods`, { headers: { Accept: 'application/json' } });
    const data = await res.json();
    paymentMethods.value = (data?.data || data || []).filter((m: any) => m?.available !== false);
  } catch {
    paymentMethods.value = [];
  } finally {
    loadingPaymentMethods.value = false;
  }
}

function getPaymentLogo(code: string) {
  switch (code) {
    case 'union_bank':
      return '/images/paylogo_UB.png';
    case 'gcash':
      return '/images/paylogo_Gcash.png';
    case 'credit_card':
      return '/images/paylogo_VISAMS.png';
    case 'cash':
      return '/images/paylogo_cash.png';
    case 'bank_transfer':
      return '/images/paylogo_BankTransfer.png';
    case 'paymaya':
      return '/images/paylogo_maya.png';
    default:
      return '';
  }
}

function onImageError(event: Event) {
  const target = event.target as HTMLImageElement;
  if (target) target.src = '/images/logo_blue.png';
}

async function cancelBooking() {
  if (!booking.value) return;
  try {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_BASE}/bookings/${booking.value.booking_reference}/cancel`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: token ? `Bearer ${token}` : ''
      }
    });
    const data = await res.json();
    if (!res.ok || data.success === false) {
      throw new Error(data.message || 'Failed to cancel booking');
    }
    // Update local state
    showCancelConfirm.value = false;
    booking.value.status = (data.data?.status) || 'cancelled';
    booking.value.payment_status = "unpaid";
    alert(t('bookingDetails.cancelled'));
  } catch (err) {
    console.error(err);
    alert(err instanceof Error ? err.message : t('bookingDetails.cancelFailed'));
  }
}

</script>

<template>
  <AppHeader :user="user" :isLoading="isLoadingUser" />
  <main class="container mx-auto max-w-6xl px-4 py-6">
    <div class="mb-5 flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">{{ $t('bookingDetails.title') }}</h1>
        <p class="text-sm text-gray-500">{{ $t('bookingDetails.subtitle') }}</p>
      </div>
      <div v-if="booking" class="hidden md:flex items-center gap-2">
        <span class="font-medium">{{ $t('bookingDetails.bookingStatus') }}</span>
        <span class="px-2 py-0.5 text-xs font-semibold rounded-full ring-1" :class="(booking.status||'').toLowerCase()==='confirmed' ? 'bg-green-100 text-green-700 ring-green-200' : ( (booking.status||'').toLowerCase()==='pending' ? 'bg-yellow-100 text-yellow-800 ring-yellow-200' : 'bg-gray-100 text-gray-700 ring-gray-200')">{{ $status(booking.status) }}</span>
        <span class="font-medium">{{ $t('bookingDetails.paymentStatus') }}</span>
        <span class="px-2 py-0.5 text-xs font-semibold rounded-full ring-1" :class="(booking.payment_status||'').toLowerCase()==='paid' ? 'bg-green-100 text-green-700 ring-green-200' : 'bg-yellow-100 text-yellow-800 ring-yellow-200'">{{ $status(booking.payment_status) }}</span>
      </div>
    </div>

    <div v-if="error" class="rounded-lg border border-red-200 bg-red-50 text-red-700 p-3 text-sm mb-4">{{ error }}</div>

    <div v-if="loading" class="space-y-3">
      <div v-for="i in 3" :key="i" class="animate-pulse rounded-xl border border-gray-200 bg-white p-4 md:p-5">
        <div class="h-4 w-24 bg-gray-200 rounded mb-3"></div>
        <div class="h-5 w-2/3 bg-gray-200 rounded"></div>
        <div class="mt-3 h-4 w-1/2 bg-gray-200 rounded"></div>
      </div>
    </div>

    <div v-else-if="booking" class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <!-- Left: Main details -->
      <div :class="['space-y-4', (booking.payment_status||'').toLowerCase()==='paid' ? 'lg:col-span-2' : 'lg:col-span-2']">
        <div class="rounded-xl border border-gray-200 bg-white p-4 md:p-5">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div class="text-xs text-gray-500">{{ $t('bookingDetails.reference') }}</div>
              <div class="font-semibold text-gray-900">{{ booking.booking_reference }}</div>
            </div>
            <div>
              <div class="text-xs text-gray-500">{{ $t('bookingDetails.amount') }}</div>
              <div class="text-lg font-bold text-[var(--color-skyblue)]">₱{{ Number(booking.final_amount || 0).toLocaleString() }}</div>
            </div>
            <div>
              <div class="text-xs text-gray-500">{{ $t('bookingDetails.bookingDate') }}</div>
              <div class="font-medium text-gray-900">{{ formatDate(booking.booking_date) }}</div>
            </div>
            <div>
              <div class="text-xs text-gray-500">{{ $t('bookingDetails.travelDates') }}</div>
              <div class="font-medium text-gray-900">{{ formatDate(booking.travel_date) }}<span v-if="booking.travel_end_date"> → {{ formatDate(booking.travel_end_date) }}</span></div>
            </div>
            <div>
              <div class="text-xs text-gray-500">{{ $t('bookingDetails.checkInOut') }}</div>
              <div class="font-medium text-gray-900">{{ formatDate(booking.checkin_date) }}<span v-if="booking.checkout_date"> → {{ formatDate(booking.checkout_date) }}</span></div>
            </div>
            <div>
              <div class="text-xs text-gray-500">{{ $t('bookingDetails.guests') }}</div>
              <div class="font-medium text-gray-900">{{ booking.number_of_people }}</div>
            </div>
            <div v-if="booking.duration_in_days">
              <div class="text-xs text-gray-500">{{ $t('bookingDetails.duration') }}</div>
              <div class="font-medium text-gray-900">{{ booking.duration_in_days }} day<span v-if="booking.duration_in_days>1">s</span></div>
            </div>
            <div>
              <div class="text-xs text-gray-500">{{ $t('bookingDetails.paidAmount') }}</div>
              <div class="font-medium text-gray-900">₱{{ Number(booking.paid_amount || 0).toLocaleString() }}</div>
            </div>
            <div>
              <div class="text-xs text-gray-500">{{ $t('bookingDetails.remaining') }}</div>
              <div class="font-medium text-gray-900">₱{{ Number(booking.remaining_amount || 0).toLocaleString() }}</div>
            </div>
            <div>
              <div class="text-xs text-gray-500">{{ $t('bookingDetails.currency') }}</div>
              <div class="font-medium text-gray-900">{{ booking.currency || 'PHP' }}</div>
            </div>
          </div>
        </div>

        <div class="rounded-xl border border-gray-200 bg-white p-4 md:p-5">
          <div class="text-sm text-gray-500 mb-1">{{ $t('bookingDetails.bookable') }}</div>
          <div class="text-lg font-semibold text-gray-900">{{ booking.bookable?.title }}</div>
          <div class="text-sm text-gray-500" v-if="booking.booking_type?.display_name">{{ booking.booking_type.display_name }}</div>
          <div class="text-sm text-gray-700 mt-2" v-if="booking.bookable?.description">{{ booking.bookable.description }}</div>
          <div class="text-xs text-gray-500 mt-2" v-if="booking.booking_type?.settings?.cancellation_policy">
            <span class="font-semibold text-gray-700">{{ $t('bookingDetails.cancellation') }}</span> {{ booking.booking_type.settings.cancellation_policy }}
          </div>
        </div>

        <div class="rounded-xl border border-gray-200 bg-white p-4 md:p-5" v-if="booking.customer_details?.travelers?.length">
          <div class="text-sm font-semibold text-gray-900 mb-2">{{ $t('bookingDetails.travelers') }}</div>
          <ul class="list-disc pl-5 text-sm text-gray-900">
            <li v-for="(t,i) in booking.customer_details.travelers" :key="i">{{ t.name }}<span v-if="t.age"> ({{ t.age }})</span></li>
          </ul>
        </div>

        <div class="rounded-xl border border-gray-200 bg-white p-4 md:p-5" v-if="booking.special_requests">
          <div class="text-sm font-semibold text-gray-900 mb-1">{{ $t('bookingDetails.specialRequests') }}</div>
          <div class="text-sm text-gray-700">{{ booking.special_requests }}</div>
        </div>
      </div>

      <!-- Right: Status, payment and actions -->
      <div class="space-y-4">
        <div class="rounded-xl border border-gray-200 bg-white p-4 md:p-5" v-if="booking.payment_deadline && (booking.payment_status||'').toLowerCase() !== 'paid'">
          <div class="text-sm text-gray-600">
            <span class="font-medium">{{ $t('bookingDetails.paymentDeadline') }}</span> {{ formatDate(booking.payment_deadline) }}
          </div>
          <div class="mt-4 space-y-2" v-if="(booking.payment_status||'').toLowerCase() !== 'paid'">
            <div class="text-sm font-semibold text-gray-900">{{ $t('bookingDetails.modeOfPayments') }}</div>
            <div class="grid grid-cols-2 gap-2 sm:gap-3">
              <button
                v-for="m in paymentMethods"
                :key="m.code"
                type="button"
                :class="[
                  'flex w-full items-center justify-center rounded-md border px-3 py-2 h-14 md:h-16'
                ]"
              >
                <img :src="getPaymentLogo(m.code)" :alt="m.name" class="h-7 md:h-8 w-auto shrink-0" @error="onImageError" />
              </button>
            </div>
            <button :disabled="!selectedPaymentMethodCode" @click="showPayModal = true" :class="['w-full rounded-md px-4 py-2 text-sm font-semibold transition', selectedPaymentMethodCode ? 'bg-[var(--color-skyblue)] text-white hover:bg-[var(--color-skyblue-dark)]' : 'bg-gray-200 text-gray-500 cursor-not-allowed']">{{ $t('bookingDetails.payNow') }}</button>
          </div>
        </div>

        <div class="rounded-xl border border-gray-200 bg-white p-4 md:p-5" v-if="booking.group_contact_person">
          <div class="text-sm font-semibold text-gray-900 mb-2">{{ $t('bookingDetails.groupContact') }}</div>
          <div class="space-y-1 text-sm">
            <div><span class="text-gray-500">{{ $t('bookingDetails.name') }}</span> <span class="text-gray-900">{{ booking.group_contact_person.fullname }}</span></div>
            <div><span class="text-gray-500">{{ $t('bookingDetails.email') }}</span> <span class="text-gray-900">{{ booking.group_contact_person.email }}</span></div>
            <div><span class="text-gray-500">{{ $t('bookingDetails.phone') }}</span> <span class="text-gray-900">{{ booking.group_contact_person.phone }}</span></div>
          </div>
        </div>
        
        <div v-if="booking.status === 'pending'" class="rounded-xl border border-red-200 bg-red-50 p-4 md:p-5">
          <div class="text-sm font-semibold text-red-700 mb-2">{{ $t('bookingDetails.cancelBooking') }}</div>
          <p class="text-xs text-red-700 mb-3">{{ $t('bookingDetails.cancelWarning') }}</p>
          <div class="flex gap-2">
            <button @click="showCancelConfirm = true" class="flex-1 rounded-md border border-red-300 bg-white px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-100">{{ $t('bookingDetails.cancelBooking') }}</button>
          </div>
        </div>
        <div v-if="reviewSubmitted" class="rounded-xl border border-green-200 bg-green-50 p-4 md:p-5 text-sm font-semibold text-green-700">
          {{ $t('bookingDetails.reviewSubmitted') }}
        </div>
        <div v-else-if="user && booking.can_be_reviewed" class="rounded-xl border border-sky-200 bg-sky-50 p-4 md:p-5">
          <div class="text-sm font-semibold text-sky-700 mb-2">{{ $t('bookingDetails.leaveRating') }}</div>
          <p class="text-xs text-sky-700 mb-3">{{ $t('bookingDetails.ratingPrompt') }}</p>
          <div class="flex justify-center items-center mx-auto gap-6">
            <div
              v-for="rating in 5"
              :key="rating"
              class="cursor-pointer transition-opacity duration-200"
              @mouseenter="hoverRating = rating"
              @mouseleave="hoverRating = 0"
              @click="setRating(rating)"
              :class="{
                'opacity-100': rating <= (hoverRating || selectedRating),
                'opacity-20 hover:opacity-100': rating > (hoverRating || selectedRating)
              }"
            >
              <svg
                width="46"
                height="44"
                viewBox="0 0 46 44"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M20.2476 1.72417C20.4932 1.20172 20.8824 0.759966 21.3698 0.450538C21.8572 0.141111 22.4226 -0.0231934 23 -0.0231934C23.5773 -0.0231934 24.1427 0.141111 24.6301 0.450538C25.1175 0.759966 25.5067 1.20172 25.7523 1.72417L31.026 12.9488L43.3327 14.4953C43.9056 14.5672 44.4463 14.8008 44.8913 15.1687C45.3363 15.5366 45.6674 16.0235 45.8459 16.5726C46.0244 17.1217 46.0428 17.7103 45.8991 18.2695C45.7554 18.8287 45.4554 19.3354 45.0343 19.7305L35.9879 28.2151L38.3191 40.3962C38.4276 40.9633 38.3726 41.5496 38.1602 42.0865C37.9478 42.6235 37.5868 43.0889 37.1196 43.4282C36.6524 43.7676 36.0983 43.967 35.5219 44.0031C34.9456 44.0392 34.371 43.9104 33.8651 43.6319L23 37.6501L12.1348 43.6319C11.629 43.9104 11.0543 44.0392 10.478 44.0031C9.90165 43.967 9.34747 43.7676 8.88029 43.4282C8.41311 43.0889 8.05216 42.6235 7.83976 42.0865C7.62735 41.5496 7.57229 40.9633 7.68086 40.3962L10.012 28.2151L0.965594 19.7305C0.544479 19.3354 0.244562 18.8287 0.100848 18.2695C-0.0428652 17.7103 -0.0244455 17.1217 0.154031 16.5726C0.332507 16.0235 0.663577 15.5366 1.10862 15.1687C1.55366 14.8008 2.09433 14.5672 2.66724 14.4953L14.9739 12.9488L20.2476 1.72417Z"
                  fill="url(#paint0_linear)"
                />
                <defs>
                  <linearGradient
                    id="paint0_linear"
                    x1="45"
                    y1="44"
                    x2="1"
                    y2="0"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stop-color="#FB9928" />
                    <stop offset="0.628" stop-color="#FFD800" />
                    <stop offset="1" stop-color="#FFD800" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
          <p class="text-xs text-sky-700 mt-6 mb-3">{{ $t('bookingDetails.tellUs') }}</p>
          <!-- Title input -->
          <input
            v-model="reviewForm.title"
            type="text"
            :placeholder="$t('bookingDetails.reviewTitlePlaceholder')"
            class="w-full border rounded-lg p-2  focus:outline-none focus:ring focus:ring-yellow-400"
          />
          <textarea
            v-model="reviewForm.description"
            :placeholder="$t('bookingDetails.reviewPlaceholder')"
            class="w-full h-44 border rounded-lg mt-3 text-xs p-2 focus:outline-none focus:ring focus:ring-yellow-400 resize-none overflow-y-auto align-top"
          ></textarea>
          <p v-if="reviewError" class="text-xs text-red-600 mt-2">{{ reviewError }}</p>
          <div class="flex items-center mx-auto w-full mt-3 gap-3">
            <div class="border rounded-xl w-full p-3 border-red-100">
              <button type="button" @click="resetReviewForm" :disabled="reviewSubmitting" class="w-full text-sm font-semibold">
                  {{ $t('bookingDetails.resetForm') }}
              </button>
            </div>
            <div class="border rounded-xl w-full p-3">
              <button type="button" @click="submitReview" :disabled="reviewSubmitting" class="w-full text-sm font-semibold disabled:opacity-50">
                  {{ $t('bookingDetails.submit') }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
  <Teleport to="body">
    <Payment
      v-if="showPayModal && booking"
      :show-modal="showPayModal"
      :step="1"
      :referenceNo="booking.booking_reference"
      :paymentReference="''"
      :package-name="booking.bookable?.title || 'Booking'"
      :package-price="Number(booking.final_amount || 0)"
      :payment-method="selectedPaymentMethodCode || 'paymaya'"
      :payment-type="'full'"
      :location="''"
      :date="formatDate(booking.travel_date)"
      :time="''"
      :lead-guest="booking.group_contact_person?.fullname || ''"
      :email="booking.group_contact_person?.email || ''"
      :contact="booking.group_contact_person?.phone || ''"
      :description="booking.booking_type?.display_name || ''"
      :pax="booking.number_of_people || 1"
      :amount="Number(booking.final_amount || 0)"
      :selected-mode="'online'"
      :booking-data="undefined"
      @close-modal="showPayModal = false"
    />
  </Teleport>
  <Teleport to="body">
    <div v-if="showCancelConfirm" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div class="w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-red-100 overflow-hidden">
        <div class="flex items-center gap-3 border-b border-red-100 bg-red-50 px-5 py-4">
          <div class="flex h-9 w-9 items-center justify-center rounded-full bg-red-100 text-red-700">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="h-5 w-5"><path fill-rule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm.75 6a.75.75 0 0 0-1.5 0v6a.75.75 0 0 0 1.5 0V8.25ZM12 18a.875.875 0 1 0 0-1.75.875.875 0 0 0 0 1.75Z" clip-rule="evenodd"/></svg>
          </div>
          <div>
            <h3 class="text-base font-semibold text-red-800">{{ $t('bookingDetails.cancelConfirmTitle') }}</h3>
            <p class="text-xs text-red-700">{{ $t('bookingDetails.cannotUndo') }}</p>
          </div>
        </div>
        <div class="px-5 py-4">
          <p class="text-sm text-gray-700 mb-3">{{ $t('bookingDetails.aboutToCancel') }} <span class="font-semibold">{{ booking?.booking_reference }}</span></p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div class="rounded-lg border border-gray-200 p-3">
              <div class="text-xs text-gray-500">{{ $t('bookingDetails.travelDates') }}</div>
              <div class="font-medium text-gray-900">{{ formatDate(booking?.travel_date) }}<span v-if="booking?.travel_end_date"> → {{ formatDate(booking?.travel_end_date) }}</span></div>
            </div>
            <div class="rounded-lg border border-gray-200 p-3">
              <div class="text-xs text-gray-500">{{ $t('bookingDetails.guests') }}</div>
              <div class="font-medium text-gray-900">{{ booking?.number_of_people }}</div>
            </div>
          </div>
          <div v-if="booking?.booking_type?.settings?.cancellation_policy" class="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
            <span class="font-semibold">{{ $t('bookingDetails.policy') }}</span> {{ booking.booking_type.settings.cancellation_policy }}
          </div>
        </div>
        <div class="flex items-center justify-end gap-2 border-t border-gray-100 px-5 py-4">
          <button @click="showCancelConfirm = false" class="rounded-md border px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">{{ $t('bookingDetails.keepBooking') }}</button>
          <button @click="cancelBooking" class="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700">{{ $t('bookingDetails.yesCancel') }}</button>
        </div>
      </div>
    </div>
  </Teleport>
  <AppFooter />
</template>

<style scoped>
</style>


