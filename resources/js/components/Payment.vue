<template>
    <div class="vc-modal" :class="{ 'is-active': showModal }">
        <ToastContainer />
        <div class="vc-modal-background" @click="closeModal"></div>
        <div class="vc-modal-card">
            <header class="vc-modal-card-head">
                <h2 class="vc-modal-card-title">{{ $t('booking.summaryTitle') }}</h2>
            </header>
            <section class="vc-modal-card-body">
                <div class="vc-payment-details">
                    <!-- Section 1: Package Overview -->
                    <div class="vc-section-block">
                        <div class="vc-package-header">
                            <span class="vc-package-badge" :class="{ 'is-accommodation': isAccommodation }">
                                {{ isAccommodation ? 'ACCOMMODATION PACKAGE' : 'TOUR PACKAGE' }}
                            </span>
                            <h3 class="vc-package-name">{{ packageName }}</h3>
                        </div>
                        <div class="vc-row" v-if="location">
                            <span class="vc-label">{{ $t('booking.summary.location') }}</span>
                            <span class="vc-value">{{ location }}</span>
                        </div>
                        <div class="vc-row" v-if="packagePrice">
                            <span class="vc-label">{{ $t('booking.summary.packagePrice') }}</span>
                            <span class="vc-value font-mono">{{
                                packagePrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                            }}</span>
                        </div>
                    </div>

                    <div class="vc-divider"></div>

                    <!-- Section 2: Booking Schedule -->
                    <div class="vc-section-block">
                        <div class="vc-step-title">02 — Booking Schedule</div>

                        <!-- TOUR PACKAGE: Single Date + Start/End Times -->
                        <template v-if="!isAccommodation">
                            <div class="vc-row">
                                <span class="vc-label">{{ $t('booking.date') }}</span>
                                <span class="vc-value font-semibold">{{ date }}</span>
                            </div>
                            <div class="vc-grid-times" v-if="startTime && endTime">
                                <div class="vc-time-box">
                                    <span class="vc-label-sm">START TIME</span>
                                    <span class="vc-value-bold">{{ startTime }}</span>
                                </div>
                                <div class="vc-time-box">
                                    <span class="vc-label-sm">END TIME</span>
                                    <span class="vc-value-bold">{{ endTime }}</span>
                                </div>
                            </div>
                        </template>

                        <!-- ACCOMMODATION PACKAGE: Check-In & Check-Out with Dates -->
                        <template v-else>
                            <div class="vc-grid-times">
                                <div class="vc-time-box">
                                    <span class="vc-label-sm">CHECK-IN</span>
                                    <span class="vc-value-bold">{{ startTime }}</span>
                                    <span class="vc-sub-date" v-if="date">{{ date.split(' - ')[1] || date }}</span>
                                </div>
                                <div class="vc-time-box">
                                    <span class="vc-label-sm">CHECK-OUT</span>
                                    <span class="vc-value-bold">{{ endTime }}</span>
                                    <span class="vc-sub-date" v-if="bookingData?.checkout_date">{{ formatDate(bookingData.checkout_date) }}</span>
                                </div>
                            </div>
                        </template>

                        <div class="vc-row">
                            <span class="vc-label">{{ $t('booking.summary.pax') }}</span>
                            <span class="vc-value">{{ pax }} {{ pax === 1 ? 'Guest' : 'Guests' }}</span>
                        </div>
                    </div>

                    <div class="vc-divider"></div>

                    <!-- Section 3: Guest Details -->
                    <div class="vc-section-block">
                        <div class="vc-step-title">03 — Guest Details</div>
                        <div class="vc-row" v-if="leadGuest">
                            <span class="vc-label">{{ $t('booking.summary.leadGuest') }}</span>
                            <span class="vc-value font-medium">{{ leadGuest }}</span>
                        </div>
                        <div class="vc-row" v-if="email">
                            <span class="vc-label">{{ $t('booking.summary.email') }}</span>
                            <span class="vc-value">{{ email }}</span>
                        </div>
                        <div class="vc-row" v-if="contact">
                            <span class="vc-label">{{ $t('booking.summary.contact') }}</span>
                            <span class="vc-value font-mono">{{ contact }}</span>
                        </div>
                        <div class="vc-row" v-if="description">
                            <span class="vc-label">{{ $t('booking.summary.description') }}</span>
                            <span class="vc-value truncate-text" :title="description">{{ description }}</span>
                        </div>
                    </div>

                    <div class="vc-divider"></div>

                    <!-- Section 4: Payment Summary -->
                    <div class="vc-section-block">
                        <div class="vc-step-title">04 — Payment Summary</div>
                        <div class="vc-row" v-if="referenceNo">
                            <span class="vc-label">{{ $t('booking.summary.referenceNo') }}</span>
                            <span class="vc-value font-mono">{{ referenceNo }}</span>
                        </div>
                        <div class="vc-row" v-if="paymentMethod">
                            <span class="vc-label">{{ $t('booking.summary.paymentMethod') }}</span>
                            <span class="vc-value font-semibold">{{ paymentMethodLabel }}</span>
                        </div>
                        <div class="vc-row" v-if="shuttle">
                            <span class="vc-label">{{ $t('booking.summary.shuttleService') }}</span>
                            <span class="vc-value font-mono">{{
                                shuttle.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                            }}</span>
                        </div>
                        <div class="vc-total-row">
                            <span class="font-semibold">{{ $t('booking.summary.amount') }}</span>
                            <span class="font-mono text-xl font-bold text-green-600 dark:text-green-400">{{ formatCurrency(amount) }}</span>
                        </div>
                    </div>
                </div>
            </section>
            <footer class="vc-modal-card-foot">
                <button class="vc-btn vc-btn-secondary" @click="closeModal">{{ $t('actions.cancel') }}</button>
                <button
                    class="vc-btn vc-btn-success"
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
import { t } from '@/utils/i18n';
import axios from 'axios';
import { computed, ref } from 'vue';

const { showSuccess, showError } = useToast();

const props = defineProps<{
    showModal: boolean;
    packageName: string;
    packagePrice: number;
    paymentMethod: any;
    paymentType: string;
    location: string;
    date: string;
    //time: string;
    startTime: string;
    endTime: string;
    isAccommodation: boolean;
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

function formatDate(dateString: string) {
    if (!dateString) return '';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];
    return `${days[date.getDay()]} - ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

const paymentMethodLabel = computed(() => {
    const pm = props.paymentMethod;

    const code = (pm && typeof pm === 'object' ? pm.code : pm) || '';

    return code ? code.charAt(0).toUpperCase() + code.slice(1).replace('_', ' ') : 'Selected Payment';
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
        const errors = Object.entries(errorData.errors).flatMap(([field, messages]) => {
            const fieldName = field.replace(/_/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase());

            const messageList = Array.isArray(messages) ? messages : [messages];

            return messageList.map((message) => `${fieldName}: ${message}`);
        });

        if (errors.length) {
            return errors.join('\n');
        }
    }

    if (errorData.message) {
        return errorData.message;
    }

    return status ? t('errors.requestFailed', { status }) : t('errors.generic');
}

async function confirmPayment() {
    const requestId = crypto.randomUUID();

    console.log(`[PAYMENT ${requestId}] confirmPayment START`, new Date().toISOString());

    if (isConfirmingPayment.value) {
        console.log(`[PAYMENT ${requestId}] BLOCKED - already processing`);
        return;
    }

    if (!props.paymentMethod && !props.selectedMode) {
        return;
    }

    isConfirmingPayment.value = true;

    console.log(`[PAYMENT ${requestId}] isConfirmingPayment = true`);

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
            console.log(`[PAYMENT ${requestId}] POST /bookings`, {
                bookingData: payload,
                timestamp: new Date().toISOString(),
            });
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

            console.log(`[PAYMENT ${requestId}] POST /bookings RESPONSE`, {
                status: bookingResponse.status,
                ok: bookingResponse.ok,
                timestamp: new Date().toISOString(),
            });

            if (!bookingResponse.ok) {
                const errorData = await bookingResponse.json().catch(() => null);

                console.error('API Validation Errors:', errorData);

                throw new Error(getApiErrorMessage(errorData, bookingResponse.status));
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

            console.log(`[PAYMENT ${requestId}] POST /payment-url`, {
                bookingReference,
                paymentMethod: props.paymentMethod,
            });

            console.log(`[PAYMENT ${requestId}] POST /payment-url RESPONSE`, {
                status: response.status,
                data: response.data,
                timestamp: new Date().toISOString(),
            });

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

                throw new Error(data.message || t('errors.paymentUrlFailed'));
            }
        } else if (props.referenceNo) {
            //API returns HTTP 500/422, you should explicitly handled
            const response = await fetch(`${API_BASE}/bookings/${props.referenceNo}/payment-url`, {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
                body: JSON.stringify({
                    email: props.email,
                }),
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || `Payment URL creation failed with status: ${response.status}`);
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
        console.error(`[PAYMENT ${requestId}] ERROR`, err);

        // Allow the user to try again
        isConfirmingPayment.value = false;

        const errorMessage = err instanceof Error ? err.message : t('errors.paymentMessage');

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
    background: #ffffff;
    border-radius: 18px;
    box-shadow: 0 8px 32px rgba(30, 64, 175, 0.18);
    max-width: 440px;
    width: 95%;
    max-height: 90vh;
    display: flex;
    flex-direction: column;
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

.vc-sub-date {
    color: #64748b;
    font-size: 0.75rem;
    margin-top: 2px;
}

.vc-modal-card-body {
    padding: 1.5rem;
    overflow-y: auto;
    text-align: left;
}

.vc-payment-details {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.vc-section-block {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.vc-package-header {
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
    margin-bottom: 0.2rem;
}

.vc-package-badge {
    font-size: 0.65rem;
    font-weight: 700;
    color: #16a34a;
    background: rgba(34, 197, 94, 0.1);
    padding: 2px 6px;
    border-radius: 4px;
    width: max-content;
    letter-spacing: 0.05em;
}

.vc-package-name {
    font-size: 1.15rem;
    font-weight: 700;
    color: #1e293b;
    line-height: 1.3;
}

.vc-step-title {
    font-size: 0.8rem;
    font-weight: 600;
    color: #64748b;
    letter-spacing: 0.05em;
    margin-bottom: 0.2rem;
}

.vc-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
}

.vc-grid-times {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.75rem;
    margin: 0.2rem 0;
}

.vc-time-box {
    background: #f1f5f9;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 0.6rem 0.8rem;
    display: flex;
    flex-direction: column;
    gap: 0.1rem;
}

.vc-label {
    color: #64748b;
    font-size: 0.85rem;
    font-weight: 500;
}

.vc-label-sm {
    color: #64748b;
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.05em;
}

.vc-value {
    color: #0f172a;
    font-size: 0.88rem;
    text-align: right;
}

.vc-value-bold {
    color: #0f172a;
    font-size: 0.9rem;
    font-weight: 600;
}

.truncate-text {
    max-width: 200px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.vc-total-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 0.4rem;
    padding-top: 0.6rem;
    border-top: 1px dashed #cbd5e1;
    color: #0f172a;
}

.vc-divider {
    height: 1px;
    background: #e5e7eb;
    width: 100%;
    margin: 0.2rem 0;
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
    opacity: 0.5;
}

.vc-btn-loading {
    opacity: 0.65;
    pointer-events: none;
}

.vc-btn-secondary {
    background: #e0e7ef;
    color: #1e40af;
}

.vc-btn-secondary:hover {
    background: #c7d2fe;
}

.vc-btn-success {
    background: #22c55e;
    color: #fff;
    flex: 1;
}

.vc-btn-success:hover {
    background: #16a34a;
}

/* ==========================================
   DARK MODE STYLING
   ================================---------- */
:deep(.dark) .vc-modal-card,
.dark .vc-modal-card,
[data-theme='dark'] .vc-modal-card {
    background: #0f1115;
    border: 1px solid #222632;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
}

:deep(.dark) .vc-modal-card-head,
.dark .vc-modal-card-head,
[data-theme='dark'] .vc-modal-card-head {
    background: #141824;
    border-bottom: 1px solid #1e222d;
}

:deep(.dark) .vc-modal-card-title,
.dark .vc-modal-card-title,
[data-theme='dark'] .vc-modal-card-title {
    color: #ffffff;
}

:deep(.dark) .vc-package-name,
.dark .vc-package-name,
[data-theme='dark'] .vc-package-name {
    color: #ffffff;
}

:deep(.dark) .vc-step-title,
.dark .vc-step-title,
[data-theme='dark'] .vc-step-title {
    color: #6b7280;
}

:deep(.dark) .vc-label,
.dark .vc-label,
[data-theme='dark'] .vc-label,
:deep(.dark) .vc-label-sm,
.dark .vc-label-sm,
[data-theme='dark'] .vc-label-sm {
    color: #9ca3af;
}

:deep(.dark) .vc-value,
.dark .vc-value,
[data-theme='dark'] .vc-value,
:deep(.dark) .vc-value-bold,
.dark .vc-value-bold,
[data-theme='dark'] .vc-value-bold {
    color: #ffffff;
}

:deep(.dark) .vc-time-box,
.dark .vc-time-box,
[data-theme='dark'] .vc-time-box {
    background: #161b26;
    border: 1px solid #222a38;
}

:deep(.dark) .vc-total-row,
.dark .vc-total-row,
[data-theme='dark'] .vc-total-row {
    color: #ffffff;
    border-top: 1px dashed #262c3a;
}

:deep(.dark) .vc-divider,
.dark .vc-divider,
[data-theme='dark'] .vc-divider {
    background: #1e222d;
}

:deep(.dark) .vc-modal-card-foot,
.dark .vc-modal-card-foot,
[data-theme='dark'] .vc-modal-card-foot {
    background: #141824;
    border-top: 1px solid #1e222d;
}

:deep(.dark) .vc-btn-secondary,
.dark .vc-btn-secondary,
[data-theme='dark'] .vc-btn-secondary {
    background: #212635;
    color: #d1d5db;
}

:deep(.dark) .vc-btn-secondary:hover,
.dark .vc-btn-secondary:hover,
[data-theme='dark'] .vc-btn-secondary:hover {
    background: #2b3245;
    color: #ffffff;
}
</style>
