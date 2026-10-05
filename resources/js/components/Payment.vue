<template>
    <div class="vc-modal" :class="{ 'is-active': showModal }">
        <ToastContainer />
        <div class="vc-modal-background" @click="closeModal"></div>
        <div class="vc-modal-card">
            <header class="vc-modal-card-head">
                <h2 class="vc-modal-card-title">{{ $t('booking.summaryTitle') }}</h2>
            </header>
            <section class="vc-modal-card-body">
                <!-- <img v-if="paymentLogo" :src="paymentLogo" alt="Payment Logo" class="vc-payment-logo" @error="onImageError" />
        <h3 class="vc-payment-name">{{ paymentMethod?.name || 'Selected Payment' }}</h3>
        <p class="vc-payment-desc" v-if="paymentMethod?.description">{{ paymentMethod?.description }}</p> -->

                <div class="vc-payment-details rounded-lg border border-dashed border-gray-300 bg-gray-50 p-4">
                    <div class="flex flex-col gap-2 text-sm text-gray-700">
                        <div class="flex justify-between">
                            <span class="font-medium">{{ $t('booking.summary.package') }}</span><span class="text-gray-900">{{ packageName }}</span>
                        </div>
                        <div class="flex justify-between" v-if="location">
                            <span class="font-medium">{{ $t('booking.summary.location') }}</span><span class="text-gray-900">{{ location }}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="font-medium">{{ $t('booking.date') }}</span><span class="text-gray-900">{{ date }}</span>
                        </div>
                        <div class="flex justify-between" v-if="time">
                            <span class="font-medium">{{ $t('booking.summary.time') }}</span><span class="text-gray-900">{{ time }}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="font-medium">{{ $t('booking.summary.pax') }}</span><span class="text-gray-900">{{ pax }}</span>
                        </div>
                        <div class="flex justify-between" v-if="leadGuest">
                            <span class="font-medium">{{ $t('booking.summary.leadGuest') }}</span><span class="text-gray-900">{{ leadGuest }}</span>
                        </div>
                        <div class="flex justify-between" v-if="email">
                            <span class="font-medium">{{ $t('booking.summary.email') }}</span><span class="text-gray-900">{{ email }}</span>
                        </div>
                        <div class="flex justify-between" v-if="contact">
                            <span class="font-medium">{{ $t('booking.summary.contact') }}</span><span class="text-gray-900">{{ contact }}</span>
                        </div>
                        <div class="flex justify-between" v-if="description">
                            <span class="font-medium">{{ $t('booking.summary.description') }}</span><span class="text-gray-900">{{ description }}</span>
                        </div>
                        <div class="flex justify-between" v-if="referenceNo">
                            <span class="font-medium">{{ $t('booking.summary.referenceNo') }}</span><span class="font-mono text-gray-900">{{ referenceNo }}</span>
                        </div>
                        <div class="flex justify-between" v-if="paymentMethod">
                            <span class="font-medium">{{ $t('booking.summary.paymentMethod') }}</span>
                                <span class="font-mono text-gray-900">{{ paymentMethodLabel }}</span>
                        </div>
                        <div class="flex justify-between" v-if="packagePrice">
                            <span class="font-medium">{{ $t('booking.summary.packagePrice') }}</span
                            ><span class="font-mono text-gray-900">{{
                                packagePrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                            }}</span>
                        </div>
                        <div class="flex justify-between" v-if="shuttle">
                            <span class="font-medium">{{ $t('booking.summary.shuttleService') }}</span
                            ><span class="font-mono text-gray-900">{{
                                shuttle.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                            }}</span>
                        </div>
                        <div class="flex items-center justify-between">
                            <span class="font-semibold text-gray-900">{{ $t('booking.summary.amount') }}</span>
                            <span>
                                <span class="text-lg font-bold text-green-700">{{ formatCurrency(amount) }}</span>
                                <!-- <span v-if="pax >= 2 && pax <= 6" class="ml-2 text-xs font-bold text-gray-500">total Package Price</span> -->
                            </span>
                        </div>
                    </div>
                </div>
            </section>
            <footer class="vc-modal-card-foot">
                <button class="vc-btn vc-btn-secondary" @click="closeModal">{{ $t('actions.cancel') }}</button>
                <button
                    class="vc-btn vc-btn-success"
                    style="width: 100%"
                    @click="confirmPayment"
                    :disabled="isConfirmingPayment || !(paymentMethod || selectedMode)"
                    :class="{ 'vc-btn-loading': isConfirmingPayment }"
                >
                    {{ isConfirmingPayment ? $t('common.processing') : $t('booking.submitPayment') }}
                </button>
            </footer>
        </div>
    </div>
</template>

<script setup lang="ts">
import ToastContainer from '@/components/ToastContainer.vue';
import { useCart } from '@/composables/useCart';
import { useToast } from '@/composables/useToast';
import axios from 'axios';
import { computed, ref } from 'vue';
import { t } from '@/utils/i18n';


const { showSuccess, showError } = useToast();

const props = defineProps<{
    showModal: boolean;
    packageName: string;
    packagePrice: number;
    paymentMethod: any;
    paymentType: string;
    location: string;
    date: string;
    time: string;
    leadGuest: string;
    email: string;
    contact: string;
    description: string;
    pax: number;
    shuttle: number;
    amount: number;
    currency: string;
    selectedMode?: string;
    step?: number;
    referenceNo?: string;
    paymentReference?: string;
    bookingData?: any;
}>();

const isConfirmingPayment = ref(false);

// const currencySymbol = computed(() => {
//     return props.currency?.toUpperCase() === 'USD' ? '$' : '₱';
// });

function formatCurrency(value: number) {
    if (!props.currency) {
        console.error('Payment Modal Error: Currency prop is missing.');
        return `${value || 0}`; // Fallback to raw value without currency symbol so the bug is visible
    }

    return value.toLocaleString('en-US', {
        style: 'currency',
        currency: props.currency.toUpperCase(),
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
}

const paymentMethodLabel = computed(() => {
    const pm = props.paymentMethod;

    const code = (pm && typeof pm === 'object' ? pm.code : pm) || '';

    return code
        ? code.charAt(0).toUpperCase() + code.slice(1).replace('_', ' ')
        : 'Selected Payment';
});

const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

// Cart functionality
const { cartItems } = useCart();

const emit = defineEmits(['close-modal', 'book-package']);

function onImageError(event: Event) {
    const target = event.target as HTMLImageElement;
    if (target) target.src = '/images/logo_blue.png';
}

function closeModal() {
    emit('close-modal');
}

const paymentLogo = computed(() => {
    const pm = props.paymentMethod;
    const code = (pm && typeof pm === 'object' ? pm.code : pm) || '';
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
});

function getApiErrorMessage(errorData: any, status?: number): string {
    if (!errorData) {
        return t('errors.generic');
    }

    if (errorData.errors && typeof errorData.errors === 'object') {
        const errors = Object.entries(errorData.errors)
            .flatMap(([field, messages]) => {
                const fieldName = field
                    .replace(/_/g, ' ')
                    .replace(/\b\w/g, char => char.toUpperCase());

                const messageList = Array.isArray(messages)
                    ? messages
                    : [messages];

                return messageList.map(message =>
                    `${fieldName}: ${message}`
                );
            });

        if (errors.length) {
            return errors.join('\n');
        }
    }

    if (errorData.message) {
        return errorData.message;
    }

    return status
        ? t('errors.requestFailed', { status })
        : t('errors.generic');
}

async function confirmPayment() {
    const requestId = crypto.randomUUID();

    console.log(
        `[PAYMENT ${requestId}] confirmPayment START`,
        new Date().toISOString()
    );

    if (isConfirmingPayment.value) {
        console.log(
            `[PAYMENT ${requestId}] BLOCKED - already processing`
        );
        return;
    }

    if (!props.paymentMethod && !props.selectedMode) {
        return;
    }

    isConfirmingPayment.value = true;

    console.log(
        `[PAYMENT ${requestId}] isConfirmingPayment = true`
    );

    try {
        if (props.bookingData) {
            const payload = { ...props.bookingData };

            // Enforce the API rule: Strip travel dates if checkin_date exists
            if (payload.checkin_date || payload.bookable_type === 'accommodation_package') {
                delete payload.travel_date;
                delete payload.travel_end_date;
            } else {
                delete payload.checkin_date;
                delete payload.checkout_date;
                delete payload.number_of_nights;
                delete payload.stay_nights;
            }

            // Don't forget to pass currency if it's not present!
            if (!payload.currency && props.currency) {
                payload.currency = props.currency;
            }

            // console.log('CLEANED PAYLOAD BEING SENT TO API:', JSON.stringify(payload, null, 2));
            // console.log('PAYLOAD BEING SENT TO API:', JSON.stringify(props.bookingData, null, 2));
            console.log(
                `[PAYMENT ${requestId}] POST /bookings`,
                {
                    bookingData: payload,
                    timestamp: new Date().toISOString(),
                }
            );
            const bookingResponse = await fetch(`${API_BASE}/bookings`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
                //intentionally removing different date fields for accommodation vs tours
                body: JSON.stringify(payload),
                // body: JSON.stringify(props.bookingData),
            });

            console.log(
                `[PAYMENT ${requestId}] POST /bookings RESPONSE`,
                {
                    status: bookingResponse.status,
                    ok: bookingResponse.ok,
                    timestamp: new Date().toISOString(),
                }
            );

            if (!bookingResponse.ok) {
                const errorData = await bookingResponse.json().catch(() => null);

                console.error('API Validation Errors:', errorData);

                throw new Error(
                    getApiErrorMessage(errorData, bookingResponse.status)
                );
            }

            const bookingData = await bookingResponse.json();
            console.log('Booking response:', bookingData);

            // Try multiple possible paths for booking reference
            const bookingReference =
                bookingData?.data?.booking_reference ||
                bookingData?.data?.reference_number ||
                bookingData?.booking_reference ||
                bookingData?.reference_number ||
                bookingData?.data?.id ||
                bookingData?.id;

            if (!bookingReference) {
                console.error('Full booking response:', JSON.stringify(bookingData, null, 2));
                throw new Error(t('errors.generic'));
            }

            localStorage.setItem('pending_booking_ref', String(bookingReference));
            localStorage.setItem('pending_booking_email', props.email);

            console.log('localStorage before redirect:', {
                ref: localStorage.getItem('pending_booking_ref'),
                email: localStorage.getItem('pending_booking_email'),
            });

            const response = await axios.post(`${API_BASE}/bookings/${bookingReference}/payment-url`, {
                payment_method: props.paymentMethod,
                email: props.email,
            });

            console.log(
                `[PAYMENT ${requestId}] POST /payment-url`,
                {
                    bookingReference,
                    paymentMethod: props.paymentMethod,
                }
            );

            console.log(
                `[PAYMENT ${requestId}] POST /payment-url RESPONSE`,
                {
                    status: response.status,
                    data: response.data,
                    timestamp: new Date().toISOString(),
                }
            );

            const data = response.data;

            if (!data) {
                throw new Error(t('errors.paymentUrlFailed'));
            } 
            if (data.success && data.data?.payment_url) {
                const paymentReference = data.data.payment_reference || 'VCTOURYXPMDH';
                localStorage.setItem('paymentReference', paymentReference);
                // Clear involved cart items for single booking
                try {
                    const targetType = props.bookingData.bookable_type === 'accommodation_package' ? 'accommodation' : 'tour_package';
                    const targetId = String(props.bookingData.bookable_id);
                    const targetDate = props.bookingData.travel_date;
                    cartItems.value = cartItems.value.filter((it: any) => {
                        const sameType = it?.type === targetType;
                        const sameId = String(it?.id) === targetId;
                        const sameDate = targetDate ? it?.date === targetDate : true;
                        return !(sameType && sameId && sameDate);
                    });
                } catch {}
                window.location.href = data.data.payment_url;
            } else {
                console.error('Payment URL not found in response:', data);

                throw new Error(
                    data.message || t('errors.paymentUrlFailed')
                );
            }
        } else if (props.referenceNo) {
            //API returns HTTP 500/422, you should explicitly handled
            const response = await fetch(`${API_BASE}/bookings/${props.referenceNo}/payment-url`,
                {
                    method: 'POST',
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${localStorage.getItem('token')}`,
                    },
                    body: JSON.stringify({
                        email: props.email,
                    }),
                }
            );
            const data = await response.json();
            if (!response.ok) {
                throw new Error(
                    data.message ||
                    `Payment URL creation failed with status: ${response.status}`
                );
            }
            if (data.success && data.data?.payment_url) {
                const paymentReference = data.data.payment_reference || 'VCTOURYXPMDH';
                const savedEmail = localStorage.getItem('pending_booking_email');
                localStorage.setItem('paymentReference', paymentReference);
                // Clear cart items if booked from cart
                try {
                    const rawIds = localStorage.getItem('cartBookingSelectionIds');
                    if (rawIds) {
                        // If there are selection IDs, remove only those items
                        const ids: string[] = JSON.parse(rawIds);
                        const idSet = new Set(ids || []);
                        cartItems.value = cartItems.value.filter((it: any) => !idSet.has(it?.cartItemId));
                    } else {
                        // If no selection IDs, this might be a single item booking from cart
                        // The item should already be removed by CartBookingPage, but let's be safe
                        console.log('No selection IDs found, cart cleanup handled by CartBookingPage');
                    }
                    localStorage.removeItem('cartBookingSelectionIds');
                } catch {}
                window.location.href = data.data.payment_url;
            } else {
                console.error('Payment URL not found in response:', data);
                alert(data.message || t('errors.paymentUrlFailed'));
            }
        } else {
            throw new Error(t('errors.bookingDataMissing'));
        }
    } catch (err) {
        console.error(
            `[PAYMENT ${requestId}] ERROR`,
            err
        );

        // Allow the user to try again
        isConfirmingPayment.value = false;

        const errorMessage =
            err instanceof Error
                ? err.message
                : t('errors.paymentMessage');

        showError(errorMessage);
    }
}
</script>

<style scoped>
.vc-modal {
    display: none;
    position: fixed;
    z-index: 100;
    inset: 0;
    background: rgba(30, 64, 175, 0.08);
    font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
}

.vc-modal.is-active {
    display: flex;
}

.vc-modal-background {
    position: absolute;
    inset: 0;
    background: rgba(30, 64, 175, 0.12);
}

.vc-modal-card {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: #fff;
    border-radius: 18px;
    box-shadow: 0 8px 32px rgba(30, 64, 175, 0.18);
    max-width: 400px;
    width: 95%;
    overflow: hidden;
    animation: fadeIn 0.2s;
}

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translate(-50%, -60%);
    }

    to {
        opacity: 1;
        transform: translate(-50%, -50%);
    }
}

.vc-modal-card-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1.2rem 1.5rem 1rem 1.5rem;
    border-bottom: 1px solid #e5e7eb;
    background: #f8fafc;
}

.vc-modal-card-title {
    font-size: 1.15rem;
    font-weight: 700;
    color: #1e40af;
    letter-spacing: 0.01em;
}

.vc-close {
    background: none;
    border: none;
    font-size: 2rem;
    color: #64748b;
    cursor: pointer;
    line-height: 1;
    transition: color 0.15s;
}

.vc-close:hover {
    color: #1e40af;
}

.vc-modal-card-body {
    padding: 1.5rem;
    text-align: center;
}

.vc-payment-icon {
    margin-bottom: 0.5rem;
}

.vc-payment-logo {
    height: 48px;
    width: auto;
    margin: 0 auto 0.5rem auto;
    display: block;
    border-radius: 8px;
    background: #f1f5f9;
    object-fit: contain;
}

.vc-payment-name {
    font-size: 2.1rem;
    font-weight: 600;
    color: #1e293b;
    margin-bottom: 0.25rem;
}

.vc-payment-desc {
    color: #64748b;
    font-size: 0.98rem;
    margin-bottom: 0.5rem;
}

.vc-payment-fee {
    color: #1e40af;
    font-size: 0.98rem;
    margin-bottom: 0.5rem;
}

.vc-payment-details {
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
    text-align: left;
}

.vc-modal-card-foot {
    display: flex;
    justify-content: flex-end;
    gap: 0.5rem;
    padding: 1rem 1.5rem;
    border-top: 1px solid #e5e7eb;
    background: #f8fafc;
}

.vc-btn {
    padding: 0.55rem 1.3rem;
    border-radius: 8px;
    font-weight: 600;
    font-size: 1rem;
    border: none;
    cursor: pointer;
    transition:
        background 0.18s,
        color 0.18s;
}
.vc-btn:disabled {
    cursor: not-allowed;
}

.vc-btn-loading {
    opacity: 0.65;
    pointer-events: none;
}

.vc-btn-primary {
    background: #2563eb;
    color: #fff;
}

.vc-btn-primary:hover {
    background: #1e40af;
}

.vc-btn-secondary {
    background: #e0e7ef;
    color: #1e40af;
}

.vc-btn-secondary:hover {
    background: #c7d2fe;
}

.vc-secure-logo {
    display: block;
    margin: 0 auto 8px auto;
    height: 48px;
    width: auto;
}

.vc-btn-success {
    background: #22c55e;
    color: #fff;
}

.vc-btn-success:hover {
    background: #16a34a;
}

/* stepper removed */
</style>
