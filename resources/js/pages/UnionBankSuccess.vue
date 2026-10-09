<script setup lang="ts">
import interactionTracker from '@/services/interactionTracker';
import { t } from '@/utils/i18n';
import { Head } from '@inertiajs/vue3';
import { onMounted, ref } from 'vue';

defineOptions({
    name: 'UnionBankSuccess',
});

const isValidating = ref(true);
const error = ref<string | null>(null);
const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

/**
 * Validate payment gateway response
 * Checks if gateway_webhook_data is set and payment_status is 'paid'
 */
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
            return { isValid: false, reason: t('unionbank.notConfirmedReason') };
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

onMounted(async () => {
    try {
        // Get reference number from URL params
        const urlParams = new URLSearchParams(window.location.search);
        const referenceNo = urlParams.get('reference_no');

        if (!referenceNo) {
            throw new Error('No payment reference found');
        }

        // Get payment data from API
        const response = await fetch(`${API_BASE}/payments/${referenceNo}`, {
            method: 'GET',
            headers: {
                Accept: 'application/json',
                Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
        });

        if (!response.ok) {
            throw new Error('Failed to validate payment');
        }

        const confirmData = await response.json();
        const paymentPayload = confirmData?.data?.payment;

        // Validate the payment
        const paymentValidation = validatePaymentGateway(paymentPayload);

        if (!paymentValidation.isValid) {
            // Payment was not confirmed - redirect back to booking page
            error.value = paymentValidation.reason || t('unionbank.validationFailed');

            // Store the error message and redirect back
            localStorage.setItem('paymentError', error.value);

            // Get the booking reference to redirect back to it
            const bookingReference = confirmData?.data?.booking?.booking_reference;
            if (bookingReference) {
                // Redirect to the booking page with the reference
                window.location.href = `/my-bookings/${bookingReference}`;
            } else {
                // Redirect to trip cart if no booking found
                window.location.href = '/trip-cart';
            }
        } else {
            if (confirmData?.data?.booking) {
                interactionTracker.track('booking_complete', { element: 'unionbank_payment_validation' });
            }
            // Payment is valid - redirect to booking summary
            localStorage.setItem('paymentReference', referenceNo);
            window.location.href = '/booking-summary?reference_no=' + referenceNo;
        }
    } catch (err) {
        console.error('Payment validation error:', err);
        error.value = err instanceof Error ? err.message : t('unionbank.validationError');

        // Redirect to trip cart after a brief delay to show error
        setTimeout(() => {
            window.location.href = '/trip-cart';
        }, 2000);
    }
});
</script>

<template>
    <div class="min-h-screen flex items-center justify-center bg-gradient-to-b from-[var(--color-skyblue)] via-[var(--color-skyblue-light)] to-transparent">
        <Head :title="$t('unionbank.processing')" />

        <div class="text-center">
            <div v-if="isValidating && !error" class="space-y-4">
                <div class="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-b-2 border-blue-600"></div>
                <p class="text-slate-600 text-lg">{{ $t('unionbank.validating') }}</p>
                <p class="text-slate-500 text-sm">{{ $t('unionbank.pleaseWait') }}</p>
            </div>

            <div v-else-if="error" class="space-y-4 bg-white rounded-lg p-8 max-w-md shadow-lg">
                <div class="text-6xl text-yellow-500">⚠️</div>
                <h2 class="text-xl font-semibold text-slate-900">{{ $t('unionbank.notConfirmed') }}</h2>
                <p class="text-slate-600">{{ error }}</p>
                <p class="text-sm text-slate-500">{{ $t('unionbank.redirecting') }}</p>
            </div>
        </div>
    </div>
</template>
