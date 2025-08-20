<template>
  <div class="vc-modal" :class="{ 'is-active': showModal }">
    <div class="vc-modal-background"></div>
    <div class="vc-modal-card">
      <header class="vc-modal-card-head">
        <p class="vc-modal-card-title">Payment Method</p>
        <button class="vc-close" aria-label="close" @click="closeModal">&times;</button>
      </header>
      <section class="vc-modal-card-body">
        <template v-if="step === 1">
          <!-- Payment Method UI (your current code) -->
          

             <!-- Tour Package Summary -->

    
          <h3 class="vc-payment-name">{{ paymentMethod?.name }}</h3>
          <p class="vc-payment-desc">{{ paymentMethod?.description }}</p>
          <p v-if="paymentMethod?.fee_percentage && paymentMethod.fee_percentage > 0" class="vc-payment-fee">
            <span class="font-semibold text-blue-700">Fee:</span> {{ paymentMethod.fee_percentage }}%
          </p>
          
          <div class="vc-payment-details">
      
      <div>
        <span class="font-medium text-gray-600">Package:</span>
        <span class="text-gray-900">{{ packageName }}</span>
      </div>
   
      <!-- Tour Package Summary -->
      <div class="mt-3 border-t border-dashed border-gray-300 pt-3">
    <div><span class="font-medium text-gray-600">Location:</span> {{ location }}</div>
    <div><span class="font-medium text-gray-600">Date:</span> {{ date }}</div>
    <div><span class="font-medium text-gray-600">Time:</span> {{ time }}</div>
    <div><span class="font-medium text-gray-600">Lead Guest:</span> {{ leadGuest }}</div>
    <div><span class="font-medium text-gray-600">Email:</span> {{ email }}</div>
    <div><span class="font-medium text-gray-600">Contact:</span> {{ contact }}</div>
    <div><span class="font-medium text-gray-600">Description:</span> {{ description }}</div>
    <div><span class="font-medium text-gray-600">Pax:</span> {{ pax }}</div>
    <!-- In your template, inside the payment details section where you show the amount: -->
    <div>
      <span class="font-medium text-gray-600">Amount:</span>
      <span class="text-blue-700 font-bold text-lg">
        ₱{{ amount.toLocaleString() }}
        <span v-if="pax >= 2 && pax <= 6" class="font-bold text-base text-gray-500 ml-1" style="margin-left:0px;">each person</span>
      </span>
    </div>
    </div>

  </div>
        </template>
        <template v-else-if="step === 2">
          <!-- Payment Gateway UI -->
          <h2 class="vc-modal-card-title">Payment Gateway</h2>
             <svg class="vc-secure-logo" xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48" fill="none">
              <path d="M24 4L40 10V22C40 33.5 32.5 41.5 24 44C15.5 41.5 8 33.5 8 22V10L24 4Z" fill="#22c55e" stroke="#16a34a" stroke-width="2"/>
              <path d="M24 14V30" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
              <circle cx="24" cy="34" r="2" fill="#fff"/>
            </svg>
          <div class="vc-payment-details">
            <div>
              <span class="font-medium text-gray-600">Transaction ID:</span>
              <span class="text-gray-900">{{ transactionId }}</span>
            </div>
            <!-- Show summary again if needed -->
            <div><span class="font-medium text-gray-600">Amount:</span> <span class="text-green-700 font-bold text-lg">₱{{ amount.toLocaleString() }}</span></div>
            <div><span class="font-medium text-gray-600">Pax:</span> {{ pax }}</div>
          </div>
          <!-- Add any gateway-specific UI here -->
        </template>
      </section>
      <footer class="vc-modal-card-foot">
        <button v-if="step > 1" class="vc-btn vc-btn-secondary" @click="goBack">Back</button>
        <button v-if="step === 1" class="vc-btn vc-btn-primary" @click="goNext">Next</button>
        <button v-if="step === 2" class="vc-btn vc-btn-success" @click="bookPackage">Complete Payment</button>
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { defineProps, defineEmits } from 'vue';
import { computed } from 'vue';

const transactionId = computed(() => {
  // Example: VCTOUR + random 6 uppercase letters
  const rand = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `VCTOUR${rand}`;
});

interface Props {
  showModal: boolean;
  packageName: string;
  packagePrice: number;
  paymentMethods?: any[]; // Optional, since we fetch from API
  selectedPaymentMethod?: string;
  selectedMode?: string; // Add this if you want to pass mode as prop
}

const props = defineProps<{
  showModal: boolean;
  packageName: string;
  packagePrice: number;
  paymentMethod: any;
  location: string;
  date: string;
  time: string;
  leadGuest: string;
  email: string;
  contact: string;
  description: string;
  pax: number;
  amount: number;

  selectedMode?: string; // <-- Add this line
}>();


function onImageError(event: Event) {
  const target = event.target as HTMLImageElement;
  if (target) target.src = '/images/logo_blue.png';
}


const emit = defineEmits(['close-modal', 'book-package']);

function closeModal() {
  emit('close-modal');
}

function bookPackage() {
  emit('book-package');
}

const paymentMethods = ref<{ code: string; name: string }[]>([]);
const selectedPaymentMethod = ref('');
const selectedMode = ref(props.selectedMode || 'default'); // Set your default mode
const step = ref(1);

const paymentLogo = computed(() => {

  const paymentMethod = paymentMethods.value.find((method) => method.code === selectedPaymentMethod.value);
  switch (paymentMethod?.code) {
    case 'union_bank':
      return '/images/paylogo_UB.png';
    case 'gcash':
      return '/images/paylogo_GCASH.png';
    // Add more mappings as needed
    default:
      return `/images/paylogo_${paymentMethod?.code}.png`;
  }
});

const getPaymentMethods = async () => {
  try {
    const response = await fetch(`https://admin.visitcamsur.com/api/payment-methods?mode=${selectedMode.value}`);
    const data = await response.json();
    paymentMethods.value = data;
  } catch (error) {
    console.error(error);
  }
};

onMounted(() => {
  getPaymentMethods();
});

// If selectedMode can change, watch it and refetch
watch(selectedMode, () => {
  getPaymentMethods();
});

function goNext() {
  step.value++;
}

function goBack() {
  step.value--;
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
  from { opacity: 0; transform: translate(-50%, -60%);}
  to { opacity: 1; transform: translate(-50%, -50%);}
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
  margin-top: 1.2rem;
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
  transition: background 0.18s, color 0.18s;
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
</style>