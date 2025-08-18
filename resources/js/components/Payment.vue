<template>
  <div class="modal" :class="{ 'is-active': showModal }">
    <div class="modal-background" ></div>
    <div class="modal-card">
      <header class="modal-card-head">
        <p class="modal-card-title">Booking Confirmation</p>
        <button class="delete" aria-label="close" @click="closeModal"></button>
      </header>
      <section class="modal-card-body">
        <p>Are you sure you want to book this package?</p>
        <p>Package Name: {{ packageName }}</p>
        <p>Package Price: {{ packagePrice.toLocaleString() }}</p>
      </section>
  <ul>
    <li v-for="(method, index) in paymentMethods" :key="index">
      <input type="radio" :id="method.code" :value="method.code" v-model="selectedPaymentMethod">
      <label :for="method.code">{{ method.name }}</label>
    </li>
  </ul>

      <footer class="modal-card-foot">
        <button class="button is-success" @click="bookPackage">Book Now</button>
        <button class="button" @click="closeModal">Cancel</button>
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
import { ref, onMounted, computed } from 'vue';
import axios from 'axios';
import { defineProps, defineEmits } from 'vue';

interface Props {
  showModal: boolean;
  packageName: string;
  packagePrice: number;
   paymentMethods: any[];
   selectedPaymentMethod: string;
}
interface PaymentMethod {
  code: string;
  name: string;
}

const selectedPaymentMethod = ref('');

const paymentMethods = ref<{ code: string; name: string }[]>([]);


onMounted(() => {
    const someOtherProperty = ref('')

    const packageName = computed(() => {
      // return the computed package name based on someOtherProperty
    })

    return {
      packageName
    }
  })
const props = defineProps<Props>();

interface Emits {
  (e: 'close-modal'): void;
  (e: 'book-package'): void;
}

const emit = defineEmits<Emits>();

function closeModal() {
  emit('close-modal');
}

function bookPackage() {
  // Call API to book package
  console.log('Booking package...');
  emit('book-package');
}

</script>

<style>
.modal {
  display: none;
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1;
}

.modal.is-active {
  display: block;
}

.modal-background {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  background-color: rgba(0, 0, 0, 0.5);
}

.modal-card {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  max-width: 500px; /* adjust the max-width as needed */
  width: 90%; /* adjust the width as needed */
  margin: 40px auto;
  background-color: #fff;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
}

.modal-card-head {
  padding: 10px;
    margin-bottom: 0.5rem; 
  border-bottom: 1px solid #ddd;
}

.modal-card-title {
  font-size: 18px;
  font-weight: bold;
}

.modal-card-body {
  padding: 10px;
}

.modal-card-foot {
  padding: 10px;
  border-top: 1px solid #ddd;
}

.button {
  margin-right: 10px;
}
</style>