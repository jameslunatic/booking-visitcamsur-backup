<template>
  <div class="vc-modal" :class="{ 'is-active': showModal }">
    <div class="vc-modal-background"></div>
    <div class="vc-modal-card">
      <header class="vc-modal-card-head">
        <!-- Centered Stepper -->
        <div class="flex justify-center items-center w-full">
          <div class="vc-stepper flex gap-6">
            <div v-for="n in 3" :key="n" class="flex flex-col items-center">
              <div
                class="vc-step-circle flex items-center justify-center"
                :class="{
                  'vc-step-complete': step > n,
                  'vc-step-current': step === n,
                  'vc-step-upcoming': step < n
                }"
              >
                <span v-if="step > n">&#10003;</span>
                <span v-else>{{ n }}</span>
              </div>
              <span class="vc-step-label mt-2 text-xs font-medium"
                :class="step === n ? 'text-blue-700' : 'text-gray-400'">
                {{

                  n === 1 ? 'Payment Method'
                  : n === 2 ? 'Payment Gateway'
                  : 'Confirmation'
                }}
              </span>
            </div>
          </div>
        </div>

      </header>
      <section class="vc-modal-card-body">
        <template v-if="step === 1">
          <!-- Payment Method UI (your current code) -->
          

             <!-- Tour Package Summary -->

    
          <h3 class="vc-payment-name">{{ paymentMethod?.name }}</h3>
          <p class="vc-payment-desc">{{ paymentMethod?.description }}</p>

          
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
            <div>
              <span class="font-medium text-gray-600">Amount:</span> <span class="text-green-700 font-bold text-lg">₱{{ amount.toLocaleString() }}</span>
              <span v-if="pax >= 2 && pax <= 6" class="font-bold text-base text-gray-500 ml-1" style="margin-left:4px;">each person</span>
            </div>
            <div><span class="font-medium text-gray-600">Pax:</span> {{ pax }}</div>
          </div>
        </template>
        <template v-else-if="step === 3">
          <!-- Receipt Confirmation UI -->
          <div class="vc-payment-receipt bg-white rounded-xl shadow-lg px-6 py-6 mx-auto max-w-md border border-dashed border-gray-300">

  <div class="text-center mb-4">
    <span class="text-green-700 font-semibold text-lg">Your adventure is confirmed!</span>
    <p class="text-gray-600 text-sm mt-1">Your booking is officially confirmed and we can't wait to welcome you.</p>
  </div>
  <div class="divide-y divide-dashed divide-gray-300">
    <div class="py-3 flex justify-between">
      <span class="font-medium text-gray-600">Date:</span>
      <span class="text-gray-900">{{ date }}</span>
    </div>
    <div class="py-3 flex justify-between">
      <span class="font-medium text-gray-600">Time:</span>
      <span class="text-gray-900">{{ time }}</span>
    </div>
    <div class="py-3 flex justify-between">
      <span class="font-medium text-gray-600">Ref. No.:</span>
      <span class="text-gray-900 font-mono">{{ referenceNo }}</span>
    </div>
    <div class="py-3 flex justify-between">
      <span class="font-medium text-gray-600">Transaction ID:</span>
      <span class="text-gray-900 font-mono">{{ transactionId }}</span>
    </div>
    <div class="py-3 flex justify-between">
      <span class="font-medium text-gray-600">Package:</span>
      <span class="text-gray-900">{{ packageName }}</span>
    </div>
    <div class="py-3 flex justify-between">
      <span class="font-medium text-gray-600">Location:</span>
      <span class="text-gray-900">{{ location }}</span>
    </div>
    <div class="py-3 flex justify-between">
      <span class="font-medium text-gray-600">Book Date:</span>
      <span class="text-gray-900">{{ date }}</span>
    </div>
    <div class="py-3 flex justify-between">
      <span class="font-medium text-gray-600">Description:</span>
      <span class="text-gray-900">{{ description }} <span class="text-xs text-gray-500">({{ pax }} pax)</span></span>
    </div>
    <div class="py-3 flex justify-between items-center">
      <span class="font-medium text-gray-600">Amount:</span>
      <span>
        <span class="text-green-700 font-bold text-lg">₱{{ amount.toLocaleString() }}</span>
        <span v-if="pax >= 2 && pax <= 6" class="font-bold text-xs text-gray-500 ml-2">each person</span>
      </span>
    </div>
    <div class="py-3 flex justify-between">
      <span class="font-medium text-gray-600">Status:</span>
      <span class="text-green-700 font-semibold">Online Payment Confirmed</span>
    </div>
  </div>
</div>
        </template>
      </section>
      <footer class="vc-modal-card-foot">
        <button v-if="step > 1 && step < 3" class="vc-btn vc-btn-secondary" @click="goBack">Back</button>
        <button v-if="step === 1" class="vc-btn vc-btn-secondary" @click="closeModal">Close</button>
        <button v-if="step === 1" class="vc-btn vc-btn-primary" @click="goNext">Next</button>
        <button v-if="step === 2" class="vc-btn vc-btn-success" @click="confirmReceipt">Complete Payment</button>
        <button v-if="step === 3" class="vc-btn vc-btn-primary" @click="closeModal">Close</button>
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

const referenceNo = computed(() => {
  // Example: 2025 154 854751 (year + random numbers)
  const year = new Date().getFullYear();
  const rand = Math.floor(100000000 + Math.random() * 900000000);
  return `${year} ${String(rand).slice(0,3)} ${String(rand).slice(3)}`;
});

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
  selectedMode?: string;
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
const selectedMode = ref(props.selectedMode || 'default');
const step = ref(1);

const paymentLogo = computed(() => {
  const paymentMethod = paymentMethods.value.find((method) => method.code === selectedPaymentMethod.value);
  switch (paymentMethod?.code) {
    case 'union_bank':
      return '/images/paylogo_UB.png';
    case 'gcash':
      return '/images/paylogo_GCASH.png';
    case 'peso':
      return '/images/paylogo_peso.png';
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

watch(selectedMode, () => {
  getPaymentMethods();
});

function goNext() {
  step.value++;
}

function goBack() {
  step.value--;
}

function confirmReceipt() {
  step.value = 3;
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

.vc-stepper {
  margin-bottom: 1.5rem;
  width: auto;
}
.vc-step-circle {
  width: 40px;
  height: 40px;
  font-size: 1.3rem;
  transition: background 0.2s, color 0.2s, border-color 0.2s;
}
.vc-step-current {
  border-color: #2563eb;
  background: #2563eb;
  color: #fff;
}
.vc-step-complete {
  border-color: #22c55e;
  background: #22c55e;
  color: #fff;
}
.vc-step-upcoming {
  border-color: #cbd5e1;
  background: #f8fafc;
  color: #64748b;
}
.vc-step-label {
  min-width: 90px;
  text-align: center;
}
</style>