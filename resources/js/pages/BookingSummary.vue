<script setup lang="ts">
import { t } from '@/utils/i18n';
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import { useCart } from '@/composables/useCart';
import { Head } from '@inertiajs/vue3';
import axios from 'axios';
import { computed, onMounted, onUnmounted, ref } from 'vue';

defineOptions({
    name: 'BookingSummary',
});

// Define the booking data type
interface BookingData {
    id: number;
    booking_reference: string;
    booking_date: string;
    travel_date: string;
    checkin_date: string;
    // additional fields from API used for cart cleanup
    bookable_id?: number;
    booking_type?: string;
    number_of_people: number;
    final_amount: string;
    status: string;
    confirmed_at: string;
    bookable: {
        title: string;
        featured_image?: string;
        images?: { url?: string; is_featured?: boolean }[];
    };
    group_contact_person: {
        fullname: string;
        email: string;
        phone: string;
    };
    booking_details?: {
        pricing_details?: {
            selected_tier?: { pax?: number; price?: number };
            price_per_person?: number;
            tier_pax?: number;
        };
    };
}

interface PaymentData {
    id: number;
    status: string;
    payment_method?: string;
    payment_status?: string;
    gateway_webhook_data?: any;
}

// Booking data state
const bookingData = ref<BookingData | null>(null);
const batchBookings = ref<BookingData[] | null>(null);
const batchReference = ref<string | null>(null);
const paymentData = ref<PaymentData | null>(null);
const isLoading = ref(true);
const error = ref<string | null>(null);

const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;
const { cartItems } = useCart();

// Cleanup logic: remove booked items (by reference or by id+date) from cart/localStorage
function cleanupBookedCartItems(confirmed: Array<BookingData | null> | null) {
    if (!confirmed || !confirmed.length) return;
    try {
        // Strategy 1: remove by cartItemId stored in selection (if present)
        const selectionRaw = localStorage.getItem('cartBookingSelectionIds');
        if (selectionRaw) {
            const ids: string[] = JSON.parse(selectionRaw);
            const idSet = new Set(ids);
            cartItems.value = cartItems.value.filter((it: any) => !idSet.has(it.cartItemId));
            localStorage.removeItem('cartBookingSelectionIds');
        }

        // Strategy 2: remove by matching bookable_id and date from booking summary
        const bookings = confirmed.filter(Boolean) as BookingData[];
        if (bookings.length) {
            const keys = new Set(bookings.map((b) => `${b.bookable_id || ''}-${(b.travel_date || b.checkin_date || '').slice(0, 10)}`));
            if (keys.size) {
                cartItems.value = cartItems.value.filter((it: any) => !keys.has(`${parseInt(it.id)}-${(it.date || '').slice(0, 10)}`));
            }
        }

        // Strategy 3: fallback – if neither matched, clear persisted selection and resave cart
        localStorage.setItem('tripCart', JSON.stringify(cartItems.value));
    } catch (e) {
        console.warn('Cart cleanup encountered an error:', e);
    }
}

const currentBooking = computed<BookingData | null>(() => {
    if (batchBookings.value && batchBookings.value.length > 0) {
        return batchBookings.value[0] || null;
    }
    return bookingData.value;
});

const packageInfo = computed(() => currentBooking.value?.bookable || { title: '', featured_image: '' });
const contactPerson = computed(() => currentBooking.value?.group_contact_person || { fullname: '', email: '', phone: '' });

// Batch helpers
const isBatch = computed(() => !!(batchBookings.value && batchBookings.value.length));
const batchAllConfirmed = computed(() => (batchBookings.value || []).every((b) => b.status === 'confirmed'));
const batchAnyConfirmed = computed(() => (batchBookings.value || []).some((b) => b.status === 'confirmed'));

const paymentStatusText = computed(() => {
    if (!paymentData.value) {
        return t('paymentStatus.unknown');
    }

    // Check actual payment method and gateway status
    const paymentMethod = paymentData.value.payment_method?.toLowerCase();
    const isUPayment = paymentMethod === 'upay' || paymentMethod?.includes('union');

    if (isUPayment) {
        // For UPAY payments, check gateway webhook data
        if (paymentData.value.gateway_webhook_data === null || paymentData.value.gateway_webhook_data === undefined) {
            return t('paymentStatus.pendingOrCancelled');
        }
        
        if (paymentData.value.payment_status === 'paid') {
            if (isBatch.value) {
                if (batchAllConfirmed.value) return t('paymentStatus.onlineConfirmed');
                if (batchAnyConfirmed.value) return t('paymentStatus.onlinePartial');
                return t('paymentStatus.onlineProcessing');
            }
            return t('paymentStatus.onlineConfirmed');
        }
    }

    // Generic status check
    const status = paymentData.value.status?.toLowerCase();
    if (status === 'completed' || paymentData.value.payment_status === 'paid') {
        if (isBatch.value) {
            if (batchAllConfirmed.value) return t('paymentStatus.onlineConfirmed');
            if (batchAnyConfirmed.value) return t('paymentStatus.onlinePartial');
            return t('paymentStatus.onlineProcessing');
        }
        return t('paymentStatus.onlineConfirmed');
    }

    return t('paymentStatus.onlinePending');
});

const paymentAmount = computed(() => {
    if (isBatch.value && batchBookings.value) {
        return batchBookings.value.reduce((sum, b) => sum + parseFloat(b.final_amount || '0'), 0);
    }
    return parseFloat(currentBooking.value?.final_amount || '0');
});

// Carousel helpers for batch featured images
const batchImages = computed<string[]>(() => {
    if (!isBatch.value || !batchBookings.value) return [];
    const urls: string[] = [];
    for (const b of batchBookings.value) {
        // Only use images coming from the batch booking data
        const imgs = (b.bookable?.images || []).filter((img) => !!img?.url);
        for (const img of imgs) {
            urls.push(img.url as string);
        }
    }
    // Deduplicate while preserving order and drop obvious placeholders
    const seen = new Set<string>();
    return urls.filter((u) => {
        if (!u) return false;
        if (u.includes('/images/banners/Banner.jpg')) return false;
        if (seen.has(u)) return false;
        seen.add(u);
        return true;
    });
});
const carouselIndex = ref(0);
let carouselTimer: number | null = null;

function startCarousel() {
    if (carouselTimer || batchImages.value.length <= 1) return;
    carouselTimer = window.setInterval(() => {
        carouselIndex.value = (carouselIndex.value + 1) % batchImages.value.length;
    }, 4000);
}

function stopCarousel() {
    if (carouselTimer) {
        clearInterval(carouselTimer);
        carouselTimer = null;
    }
}

function formatCurrency(amount: string | number): string {
    const num = typeof amount === 'string' ? parseFloat(amount) : amount;
    return new Intl.NumberFormat('en-PH', {
        style: 'currency',
        currency: 'PHP',
        maximumFractionDigits: 0,
    }).format(num);
}

function formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}

function formatTime(datetime: string): string {
    if (!datetime) return 'N/A';
    return new Date(datetime).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
    });
}

function getFeaturedImage(): string {
    const primary = packageInfo.value?.featured_image;
    const imgs = (packageInfo.value?.images || []).filter((i) => i?.is_featured && !!i.url);
    const fromFeaturedList = imgs.find((i) => !!i.url)?.url;
    return primary || fromFeaturedList || '/images/logo_blue.png';
}

// Calculate time remaining until booking date
const timeRemaining = computed(() => {
    const now = new Date();
    const travelDate = currentBooking.value?.travel_date || currentBooking.value?.checkin_date;
    if (!travelDate) {
        return { text: t('summary.dateNotAvailable'), type: 'unknown' };
    }
    const bookingDate = new Date(travelDate);
    const diffTime = bookingDate.getTime() - now.getTime();

    if (diffTime <= 0) {
        return { text: t('summary.adventureHere'), type: 'today' };
    }

    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
        return { text: t('summary.countdown.day'), type: 'day' };
    } else if (diffDays < 7) {
        return { text: t('summary.countdown.days', { count: diffDays }), type: 'days' };
    } else if (diffDays < 14) {
        const weeks = Math.floor(diffDays / 7);
        return { text: t('summary.countdown.week', { count: weeks }), type: 'week' };
    } else if (diffDays < 30) {
        const weeks = Math.floor(diffDays / 7);
        return { text: t('summary.countdown.weeks', { count: weeks }), type: 'weeks' };
    } else if (diffDays < 60) {
        const months = Math.floor(diffDays / 30);
        return { text: t('summary.countdown.month', { count: months }), type: 'month' };
    } else {
        const months = Math.floor(diffDays / 30);
        return { text: t('summary.countdown.months', { count: months }), type: 'months' };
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
    } catch (err) {
        console.error('Invalid token or expired', err);
    } finally {
        isLoadingUser.value = false;
    }
};

// Validate payment gateway status
function validatePaymentGateway(paymentPayload: any): { isValid: boolean; reason?: string } {
    if (!paymentPayload) {
        return { isValid: false, reason: t('summary.paymentDataNotFound') };
    }

    // Check if payment method is UPAY (online payment)
    const paymentMethod = paymentPayload.payment_method?.toLowerCase();
    const isUPayment = paymentMethod === 'upay' || paymentMethod?.includes('union');

    // For UPAY payments, check gateway webhook data
    if (isUPayment) {
        const gatewayWebhookData = paymentPayload.gateway_webhook_data;
        
        // If gateway_webhook_data is null, payment has not been confirmed by gateway
        if (gatewayWebhookData === null || gatewayWebhookData === undefined) {
            return { isValid: false, reason: t('summary.paymentNotConfirmedReason') };
        }

        // Check if payment_status is "paid"
        if (paymentPayload.payment_status !== 'paid') {
            return { isValid: false, reason: `Payment status is "${paymentPayload.payment_status}". Payment must be "paid" to confirm booking.` };
        }
    }

    // For other payment methods, check status field
    const status = paymentPayload.status?.toLowerCase();
    if (status !== 'completed' && status !== 'paid') {
        return { isValid: false, reason: `Payment status is "${status}". Payment was not successfully completed.` };
    }

    return { isValid: true };
}

const paymentReferenceNumber = ref<string>('');

const fetchBookingData = async () => {
    try {
        // Get payment reference from URL params or localStorage
        const urlParams = new URLSearchParams(window.location.search);
        const paymentReference = urlParams.get('reference_no') || localStorage.getItem('paymentReference');
        paymentReferenceNumber.value = paymentReference || '';
        if (!paymentReference) {
            throw new Error('No payment reference found');
        }

        // Step 1: Confirm payment and get booking reference
        const confirmResponse = await fetch(`${API_BASE}/payments/${paymentReference}`, {
            method: 'GET',
            headers: {
                Accept: 'application/json',
                Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
        });

        const confirmData = await confirmResponse.json();
        const paymentPayload = confirmData?.data?.payment;
        paymentData.value = paymentPayload || null;

        // Validate payment gateway status before processing booking
        const paymentValidation = validatePaymentGateway(paymentPayload);
        if (!paymentValidation.isValid) {
            throw new Error(paymentValidation.reason || 'Payment validation failed');
        }

        // Derive bookings from confirmData (single booking or batch booking)
        const single = confirmData?.data?.booking;
        const batch = Array.isArray(confirmData?.data?.batch_booking?.bookings) ? confirmData.data.batch_booking.bookings : null;
        const mapToBookingData = (raw: any): BookingData => ({
            id: raw.id,
            booking_reference: raw.booking_reference,
            booking_date: raw.booking_date,
            travel_date: raw.travel_date || raw.checkin_date,
            checkin_date: raw.checkin_date || raw.travel_date,
            // keep identifiers for cart cleanup
            bookable_id: raw.bookable_id || raw.bookable?.id || raw.bookable_snapshot?.id,
            booking_type: raw.booking_type || raw.bookable_type || raw.type,
            number_of_people: raw.number_of_people,
            final_amount: raw.final_amount,
            status: raw.status,
            confirmed_at: raw.confirmed_at,
            bookable: {
                title: raw.bookable?.title || raw.bookable_snapshot?.title || '',
                featured_image: raw.bookable?.featured_image || raw.bookable_snapshot?.featured_image || '',
                images: raw.bookable_snapshot?.images || raw.bookable?.images || [],
            },
            group_contact_person: {
                fullname: raw.group_contact_person?.fullname || '',
                email: raw.group_contact_person?.email || '',
                phone: raw.group_contact_person?.phone || '',
            },
        });

        if (single) {
            bookingData.value = mapToBookingData(single);
            batchBookings.value = null;
            batchReference.value = null;
            // Remove booked items from cart/storage now that we have confirmation
            try {
                cleanupBookedCartItems([bookingData.value]);
            } catch (e) {
                console.warn('Cart cleanup (single) failed', e);
            }
        } else if (batch && batch.length > 0) {
            batchBookings.value = batch.map(mapToBookingData);
            bookingData.value = null;
            batchReference.value = confirmData?.data?.batch_booking?.batch_reference || null;
            // no dropdown anymore; list all bookings
            try {
                cleanupBookedCartItems(batchBookings.value);
            } catch (e) {
                console.warn('Cart cleanup (batch) failed', e);
            }
        } else {
            throw new Error('Booking details not found in payment confirmation response');
        }
    } catch (err) {
        console.error('Error fetching booking data:', err);
        error.value = err instanceof Error ? err.message : t('errors.loadBooking');
    } finally {
        isLoading.value = false;
    }
};

onMounted(async () => {
    console.log('BookingSummary mounted');
    await Promise.all([fetchUser(), fetchBookingData()]);
    startCarousel();
});

onUnmounted(() => {
    stopCarousel();
});
</script>

<template>
    <div
        class="bg-gradient-to-b from-[var(--color-skyblue)] via-[var(--color-skyblue-light)] to-transparent"
        style="background: linear-gradient(to bottom, var(--color-skyblue) 0%, var(--color-skyblue-light) 30%, transparent 60%)"
    >
        <!-- Background Image Overlay -->
        <div
            class="pointer-events-none absolute top-0 left-0 h-96 w-full bg-cover bg-center bg-no-repeat opacity-30"
            style="background-image: url('/images/bgg.png')"
        ></div>
        <Head :title="$t('booking.summaryTitle')" />

        <AppHeader :user="user" :isLoading="isLoadingUser" overlay :on-light="false" />
        <div class="mx-auto flex max-w-6xl flex-col">
            <!-- Loading State -->
            <div v-if="isLoading" class="flex min-h-screen items-center justify-center">
                <div class="text-center">
                    <div class="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-b-2 border-blue-600"></div>
                    <p class="text-slate-600">{{ $t('common.loadingBookingDetails') }}</p>
                </div>
            </div>

            <!-- Error State -->
            <div v-else-if="error" class="flex min-h-screen items-center justify-center">
                <div class="text-center">
                    <div class="mb-4 text-6xl text-red-600">⚠️</div>
                    <h2 class="mb-2 text-xl font-semibold text-slate-900">{{ $t('summary.unableToLoad') }}</h2>
                    <p class="mb-4 text-slate-600">{{ error }}</p>
                    <button @click="fetchBookingData" class="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">{{ $t('actions.tryAgain') }}</button>
                </div>
            </div>

            <!-- Booking Summary Content -->
            <div v-else-if="currentBooking" class="flex-1 bg-white">
                <!-- Hero Section -->
                <section class="relative h-80 overflow-hidden rounded-b-2xl">
                    <!-- Background Image -->
                    <div class="absolute inset-0">
                        <template v-if="isBatch && batchImages.length">
                            <img
                                :src="batchImages[carouselIndex]"
                                :alt="packageInfo?.title || $t('booking.package')"
                                class="h-full w-full bg-gray-200 object-cover"
                                @error="
                                    (e: any) => {
                                        if (e?.target) e.target.src = '/images/banners/Banner.jpg';
                                    }
                                "
                            />
                        </template>
                        <template v-else>
                            <img
                                :src="getFeaturedImage()"
                                :alt="packageInfo?.title || $t('booking.package')"
                                class="h-full w-full bg-gray-200 object-cover"
                                @error="
                                    (e: any) => {
                                        if (e?.target) e.target.src = '/images/banners/Banner.jpg';
                                    }
                                "
                            />
                        </template>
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
                                <div class="text-sm font-medium">{{ formatDate(currentBooking.travel_date || currentBooking.checkin_date) }}</div>
                            </div>
                        </div>

                        <!-- Main Message -->
                        <div class="text-center text-white" v-if="paymentData && (paymentData.status === 'completed' || paymentData.payment_status === 'paid') && (paymentData.gateway_webhook_data !== null && paymentData.gateway_webhook_data !== undefined)">
                            <h1 class="mb-4 text-3xl font-bold uppercase md:text-4xl">{{ timeRemaining.text }}</h1>
                            <p class="mx-auto max-w-md text-sm leading-relaxed opacity-90 md:text-base">
                                {{ $t('summary.confirmedMessage') }}
                            </p>
                        </div>
                        <!-- pending (awaiting for payment) -->
                        <div class="text-center text-white" v-else>
                            <h1 class="mb-4 text-3xl font-bold uppercase md:text-4xl">{{ $t('summary.bookingPending') }}</h1>
                            <p class="mx-auto max-w-md text-sm leading-relaxed opacity-90 md:text-base">
                                {{ $t('summary.pendingMessage') }} <a href="mailto:info@visitcamsur.com" class="text-blue-300">info@visitcamsur.com</a>.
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
                        <h2 class="mb-2 text-center text-lg font-bold text-slate-900">{{ $t('booking.details') }}</h2>
                        <div class="grid grid-cols-2 gap-4">
                            <div class="space-y-3">
                                <div v-if="!isBatch">
                                    <div class="text-sm text-slate-500">{{ $t('summary.confirmationNo') }}</div>
                                    <div class="font-semibold text-slate-900">{{ currentBooking.booking_reference }}</div>
                                </div>
                                <div v-else>
                                    <div class="text-sm text-slate-500">{{ $t('summary.batchReference') }}</div>
                                    <div class="font-semibold text-slate-900">{{ batchReference }}</div>
                                </div>
                                <div>
                                    <div class="text-sm text-slate-500">{{ $t('summary.bookingId') }}</div>
                                    <div class="font-semibold text-slate-900">{{ currentBooking.id }}</div>
                                </div>
                                <div>
                                    <div class="text-sm text-slate-500">{{ $t('summary.bookDate') }}</div>
                                    <div class="font-semibold text-slate-900">{{ formatDate(currentBooking.booking_date) }}</div>
                                </div>
                            </div>
                            <div class="space-y-3">
                                <div>
                                    <div class="text-sm text-slate-500">{{ $t('summary.transactionId') }}</div>
                                    <div class="font-semibold text-slate-900">{{ paymentData?.id ?? 'N/A' }}</div>
                                </div>
                                <div>
                                    <div class="text-sm text-slate-500">{{ $t('summary.refNo') }}</div>
                                    <div class="font-semibold text-slate-900">{{ paymentReferenceNumber }}</div>
                                </div>
                                <div>
                                    <div class="text-sm text-slate-500">{{ $t('summary.bookingTime') }}</div>
                                    <div class="font-semibold text-slate-900">{{ formatTime(currentBooking.booking_date) }}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- broken lines -->
                    <div class="mb-8">
                        <div class="border-t-2 border-dashed border-slate-300"></div>
                    </div>

                    <!-- Guest Information -->
                    <div class="mb-8">
                        <h2 class="mb-6 text-center text-lg font-bold text-slate-900">{{ $t('cartBooking.guestInformation') }}</h2>
                        <div class="grid grid-cols-2 gap-4">
                            <div class="space-y-3">
                                <div>
                                    <div class="text-sm text-slate-500">{{ $t('summary.leadGuest') }}</div>
                                    <div class="font-semibold text-slate-900">{{ contactPerson?.fullname || 'N/A' }}</div>
                                </div>
                                <div>
                                    <div class="text-sm text-slate-500">{{ $t('summary.country') }}</div>
                                    <div class="font-semibold text-slate-900">{{ $t('summary.philippines') }}</div>
                                </div>
                            </div>
                            <div class="space-y-3">
                                <div>
                                    <div class="text-sm text-slate-500">{{ $t('booking.email') }}</div>
                                    <div class="font-semibold text-slate-900">{{ contactPerson?.email || 'N/A' }}</div>
                                </div>
                                <div>
                                    <div class="text-sm text-slate-500">{{ $t('booking.contactNo') }}</div>
                                    <div class="font-semibold text-slate-900">{{ contactPerson?.phone || 'N/A' }}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- broken lines -->
                    <div class="mb-8">
                        <div class="border-t-2 border-dashed border-slate-300"></div>
                    </div>

                    <!-- Package Description -->
                    <div class="mb-8">
                        <h2 class="mb-6 text-center text-lg font-bold text-slate-900">{{ $t('summary.packageDescription') }}</h2>
                        <!-- Single booking summary -->
                        <template v-if="!batchBookings || !batchBookings.length">
                            <div class="grid grid-cols-2 gap-4">
                                <div class="space-y-3">
                                    <div>
                                        <div class="text-sm text-slate-500">{{ $t('booking.package') }}</div>
                                        <div class="font-semibold text-slate-900">{{ packageInfo?.title || 'N/A' }}</div>
                                    </div>
                                    <div>
                                        <div class="text-sm text-slate-500">{{ $t('summary.noOfGuest') }}</div>
                                        <div class="font-semibold text-slate-900">{{ currentBooking.number_of_people }} Pax</div>
                                    </div>
                                </div>
                                <div class="space-y-3">
                                    <div class="text-right">
                                        <div class="text-sm text-slate-500">{{ $t('summary.totalPrice') }}</div>
                                        <div class="text-lg font-bold text-slate-900">{{ formatCurrency(currentBooking.final_amount) }}</div>
                                    </div>
                                </div>
                            </div>
                        </template>

                        <!-- Batch booking: follow previous design but list all items -->
                        <template v-else>
                            <div class="grid grid-cols-1 gap-4">
                                <div class="space-y-3" v-for="b in batchBookings" :key="b.booking_reference">
                                    <div class="flex justify-between">
                                        <div>
                                            <div class="text-sm text-slate-500">{{ $t('booking.package') }}</div>
                                            <div class="font-semibold text-slate-900">{{ b.bookable.title || 'N/A' }}</div>
                                        </div>
                                        <div>
                                            <div class="text-right text-sm text-slate-500">{{ $t('summary.bookingReference') }}</div>
                                            <div class="font-semibold text-slate-900">{{ b.booking_reference || 'N/A' }}</div>
                                        </div>
                                    </div>
                                    <div class="flex justify-between">
                                        <div>
                                            <div class="text-sm text-slate-500">{{ $t('summary.noOfGuest') }}</div>
                                            <div class="font-semibold text-slate-900">{{ b.number_of_people }} Pax</div>
                                        </div>
                                        <div>
                                            <div class="text-sm text-slate-500">{{ $t('summary.totalPrice') }}</div>
                                            <div class="text-right font-semibold text-slate-900">{{ formatCurrency(b.final_amount) }}</div>
                                        </div>
                                    </div>
                                    <div v-if="b !== batchBookings[batchBookings.length - 1]" class="border-t-2 border-dashed border-slate-300"></div>
                                </div>
                            </div>
                        </template>
                    </div>

                    <!-- broken lines -->
                    <div class="mb-8">
                        <div class="border-t-2 border-dashed border-slate-300"></div>
                    </div>

                    <!-- Payment Status -->
                    <div class="mb-8">
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <div class="text-sm text-slate-500">{{ $t('summary.paymentStatus') }}</div>
                                <div class="font-semibold text-slate-900">{{ paymentStatusText }}</div>
                            </div>
                            <div class="text-right">
                                <div class="text-sm text-slate-500">{{ $t('bookingDetails.amount') }}</div>
                                <div class="text-lg font-bold text-blue-600">{{ formatCurrency(paymentAmount) }}</div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>

        <AppFooter />
    </div>
</template>
