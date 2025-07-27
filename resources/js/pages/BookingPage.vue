<template>
    <div class="flex min-h-screen flex-col bg-white">
        <AppHeader />
        <CategoryIcons />

        <main class="flex-1">
            <div class="container mx-auto max-w-6xl px-4 py-4 md:py-6">
                <!-- Breadcrumb -->
                <nav class="mb-3 md:mb-4 text-xs md:text-sm text-gray-500" aria-label="Breadcrumb">
                    <span>Tour Packages</span>
                    <span class="mx-1">&gt;</span>
                    <span>{{ packageData?.category || 'Falls' }}</span>
                    <span class="mx-1">&gt;</span>
                    <span>{{ packageData?.title || 'Nalalata Falls Day Tour Package' }}</span>
                </nav>

                <!-- Page Title -->
                <h1 class="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">Package Selection</h1>

                <!-- Package Image/Name and Booking Details Row -->
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6">
                    <!-- Left Column: Package Image and Name -->
                    <div class="bg-white rounded-lg md:rounded-xl border border-gray-200 h-full overflow-hidden">
                        <img 
                            :src="getImageUrl(packageData?.images?.[0])" 
                            :alt="packageData?.title || 'Package Image'"
                            class="w-full h-40 md:h-48 object-cover"
                            @error="onImageError"
                        />
                        <div class="p-4 md:p-6">
                            <h3 class="font-medium text-gray-900 text-sm md:text-base">
                                {{ packageData?.title || 'Nalalata falls day tour package' }}
                            </h3>
                        </div>
                    </div>

                    <!-- Right Column: Booking Details -->
                    <div class="bg-white rounded-lg md:rounded-xl border border-gray-200 p-4 md:p-6 h-full">
                        <h2 class="text-base md:text-lg font-semibold text-gray-900 mb-3 md:mb-4">Booking Details</h2>
                        <div class="space-y-3 md:space-y-4">
                            <!-- Book Date -->
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">Book Date</label>
                                <div class="relative">
                                    <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <svg class="h-4 w-4 md:h-5 md:w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <input 
                                        type="date" 
                                        v-model="bookingForm.bookDate"
                                        class="block w-full pl-10 pr-10 py-2 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
                                        placeholder="Select Date"
                                    />
                                    <div class="absolute inset-y-0 right-0 pr-3 flex items-center">
                                        <svg class="h-4 w-4 md:h-5 md:w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            <!-- Package Type -->
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">Package Type</label>
                                <div class="relative">
                                    <select 
                                        v-model="bookingForm.packageType"
                                        class="block w-full pr-10 py-2 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none text-sm md:text-base"
                                    >
                                        <option value="Solo">Solo</option>
                                        <option value="Group">Group</option>
                                        <option value="Family">Family</option>
                                    </select>
                                    <div class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                        <svg class="h-4 w-4 md:h-5 md:w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            <!-- Contact Information Forms - Full Width Gray Background -->
            <div class="bg-gray-50 py-4 md:py-6 mb-4 md:mb-6">
                <div class="container mx-auto max-w-6xl px-4">
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
                        <!-- Group Contact Person -->
                        <div class="bg-white rounded-lg md:rounded-xl border border-gray-200 p-4 md:p-6">
                            <h2 class="text-base md:text-lg font-semibold text-gray-900 mb-3 md:mb-4">Group Contact Person</h2>
                            <div class="space-y-3 md:space-y-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                                    <input 
                                        type="text" 
                                        v-model="bookingForm.contactPerson.fullName"
                                        class="block w-full py-2 md:py-3 px-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
                                        placeholder="Enter your first name"
                                    />
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
                                    <input 
                                        type="email" 
                                        v-model="bookingForm.contactPerson.email"
                                        class="block w-full py-2 md:py-3 px-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
                                        placeholder="Enter your email address"
                                    />
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Contact No.</label>
                                    <div class="flex">
                                        <div class="flex items-center px-3 py-2 border border-r-0 border-gray-300 rounded-l-lg bg-gray-50">
                                            <img src="/images/Flag.svg" alt="Philippines" class="h-3 w-5 md:h-4 md:w-6 mr-2" @error="onImageError" />
                                            <span class="text-xs md:text-sm text-gray-700">+63</span>
                                        </div>
                                        <input 
                                            type="tel" 
                                            v-model="bookingForm.contactPerson.contactNo"
                                            class="block w-full py-2 md:py-3 px-3 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
                                            placeholder=""
                                        />
                                    </div>
                                </div>
                                <div class="flex items-center">
                                    <input 
                                        type="checkbox" 
                                        v-model="bookingForm.sameAsAccount"
                                        class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                    />
                                    <label class="ml-2 text-sm text-gray-700">Same As Account</label>
                                </div>
                            </div>
                        </div>

                        <!-- Guest Details -->
                        <div class="bg-white rounded-lg md:rounded-xl border border-gray-200 p-4 md:p-6">
                            <h2 class="text-base md:text-lg font-semibold text-gray-900 mb-3 md:mb-4">Guest Details</h2>
                            <div class="space-y-3 md:space-y-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                                    <input 
                                        type="text" 
                                        v-model="bookingForm.guestDetails.fullName"
                                        class="block w-full py-2 md:py-3 px-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
                                        placeholder="Enter your first name"
                                    />
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
                                    <input 
                                        type="email" 
                                        v-model="bookingForm.guestDetails.email"
                                        class="block w-full py-2 md:py-3 px-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
                                        placeholder="Enter your email address"
                                    />
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Contact No.</label>
                                    <div class="flex">
                                        <div class="flex items-center px-3 py-2 border border-r-0 border-gray-300 rounded-l-lg bg-gray-50">
                                            <img src="/images/Flag.svg" alt="Philippines" class="h-3 w-5 md:h-4 md:w-6 mr-2" @error="onImageError" />
                                            <span class="text-xs md:text-sm text-gray-700">+63</span>
                                        </div>
                                        <input 
                                            type="tel" 
                                            v-model="bookingForm.guestDetails.contactNo"
                                            class="block w-full py-2 md:py-3 px-3 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
                                            placeholder=""
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="container mx-auto max-w-6xl px-4">

                <!-- Tour Package Summary & Mode of Payment -->
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
                    <!-- Tour Package Summary -->
                    <div class="bg-white rounded-lg md:rounded-xl border border-gray-200 p-4 md:p-6">
                        <h2 class="text-base md:text-lg font-semibold text-gray-900 mb-3 md:mb-4">Tour Package</h2>
                        <div class="space-y-2 md:space-y-3">
                            <div class="flex justify-between">
                                <span class="text-gray-600 text-sm md:text-base">Package:</span>
                                <span class="font-medium text-sm md:text-base">{{ packageData?.title || 'Nalalata Falls Package' }}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-600 text-sm md:text-base">Location:</span>
                                <span class="font-medium text-sm md:text-base">{{ packageData?.location || 'Bula, Camarines Sur' }}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-600 text-sm md:text-base">Book Date:</span>
                                <span class="font-medium text-sm md:text-base">{{ formatDate(bookingForm.bookDate) }}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-600 text-sm md:text-base">Time:</span>
                                <span class="font-medium text-sm md:text-base">6:00 AM - 6:00 PM</span>
                            </div>
                            
                            <div class="border-t border-dashed border-gray-300 pt-3 mt-3">
                                <div class="flex justify-between">
                                    <span class="text-gray-600 text-sm md:text-base">Lead Guest:</span>
                                    <span class="font-medium text-sm md:text-base">{{ bookingForm.contactPerson.fullName || 'Dela Cruz, Juanito' }}</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-gray-600 text-sm md:text-base">Email:</span>
                                    <span class="font-medium text-sm md:text-base">{{ bookingForm.contactPerson.email || 'mail@gmail.com' }}</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-gray-600 text-sm md:text-base">Contact:</span>
                                    <span class="font-medium text-sm md:text-base">{{ bookingForm.contactPerson.contactNo || '0999 897 5412' }}</span>
                                </div>
                            </div>
                            
                            <div class="border-t border-dashed border-gray-300 pt-3 mt-3">
                                <div class="flex justify-between">
                                    <span class="text-gray-600 text-sm md:text-base">Description:</span>
                                    <span class="font-medium text-sm md:text-base">{{ packageData?.title || 'Nalalata Package' }}</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-gray-600 text-sm md:text-base">Group of {{ selectedTier || 10 }}:</span>
                                    <span class="font-medium text-sm md:text-base">₱ {{ totalPrice.toLocaleString() }}</span>
                                </div>
                                <div class="flex justify-between text-base md:text-lg font-bold text-blue-600">
                                    <span>Total Amount:</span>
                                    <span>₱ {{ totalPrice.toLocaleString() }}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Mode of Payment -->
                    <div class="bg-white rounded-lg md:rounded-xl border border-gray-200 p-4 md:p-6">
                        <h2 class="text-base md:text-lg font-semibold text-gray-900 mb-3 md:mb-4">Mode of Payment</h2>
                        <div class="grid grid-cols-2 gap-3 md:gap-4 mb-4 md:mb-6">
                            <div class="flex items-center justify-center p-3 md:p-4 border border-gray-200 rounded-lg hover:border-blue-300 cursor-pointer transition-colors">
                                <div class="text-center">
                                    <div class="w-10 h-6 md:w-12 md:h-8 bg-gradient-to-r from-red-500 to-orange-500 rounded flex items-center justify-center text-white font-bold text-xs">VISA</div>
                                </div>
                            </div>
                            <div class="flex items-center justify-center p-3 md:p-4 border border-gray-200 rounded-lg hover:border-blue-300 cursor-pointer transition-colors">
                                <div class="text-center">
                                    <div class="w-10 h-6 md:w-12 md:h-8 bg-yellow-400 rounded flex items-center justify-center text-white font-bold text-xs">UB</div>
                                </div>
                            </div>
                            <div class="flex items-center justify-center p-3 md:p-4 border border-gray-200 rounded-lg hover:border-blue-300 cursor-pointer transition-colors">
                                <div class="text-center">
                                    <div class="w-10 h-6 md:w-12 md:h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xs">IP</div>
                                </div>
                            </div>
                            <div class="flex items-center justify-center p-3 md:p-4 border border-gray-200 rounded-lg hover:border-blue-300 cursor-pointer transition-colors">
                                <div class="text-center">
                                    <div class="w-10 h-6 md:w-12 md:h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded flex items-center justify-center text-white font-bold text-xs">PCHC</div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="text-xs text-gray-600 mb-4 md:mb-6">
                            By clicking "Proceed to Payment", you have agreed, read and accepted our 
                            <a href="#" class="text-blue-600 hover:underline">Terms and Conditions</a> 
                            and 
                            <a href="#" class="text-blue-600 hover:underline">Reservation Policy</a>.
                        </div>
                        
                        <button 
                            @click="proceedToPayment"
                            class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 md:py-3 px-4 md:px-6 rounded-lg transition-colors text-sm md:text-base"
                        >
                            Proceed to Payment
                        </button>
                    </div>
                </div>
            </div>
        </main>

        <AppFooter />
    </div>
</template>

<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import CategoryIcons from '../components/CategoryIcons.vue';
import { computed, onMounted, ref } from 'vue';
import { router } from '@inertiajs/vue3';

const props = defineProps<{ id: string; fallback?: any }>();
const packageData = ref<any>(null);
const loading = ref(true);

// Booking form data
const bookingForm = ref({
    bookDate: '',
    packageType: 'Solo',
    contactPerson: {
        fullName: '',
        email: '',
        contactNo: ''
    },
    guestDetails: {
        fullName: '',
        email: '',
        contactNo: ''
    },
    sameAsAccount: false
});

// Package selection
const selectedTier = ref(10); // Default to group of 10
const pricingTiers = ref([
    { pax: 1, price: 1230 },
    { pax: 5, price: 6150 },
    { pax: 10, price: 12300 }
]);

const totalPrice = computed(() => {
    const tier = pricingTiers.value.find(t => t.pax === selectedTier.value);
    return tier ? tier.price : 12300;
});

function getImageUrl(img: any) {
    if (!img) return '/images/logo_blue.png';
    if (img.url) return img.url;
    return '/images/logo_blue.png';
}

function onImageError(event: Event) {
    const target = event.target as HTMLImageElement;
    if (target) target.src = '/images/logo_blue.png';
}

function formatDate(dateString: string) {
    if (!dateString) return 'Tuesday - 19 Sept 2025';
    const date = new Date(dateString);
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];
    return `${days[date.getDay()]} - ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

function proceedToPayment() {
    // Validate form
    if (!bookingForm.value.bookDate) {
        alert('Please select a booking date');
        return;
    }
    if (!bookingForm.value.contactPerson.fullName || !bookingForm.value.contactPerson.email || !bookingForm.value.contactPerson.contactNo) {
        alert('Please fill in all contact person details');
        return;
    }
    
    // Here you would typically send the booking data to your backend
    console.log('Proceeding to payment with data:', {
        packageData: packageData.value,
        bookingForm: bookingForm.value,
        totalPrice: totalPrice.value
    });
    
    // For now, just show an alert
    alert('Redirecting to payment gateway...');
}

onMounted(async () => {
    // Get package ID from props
    const packageId = props.id;
    
    if (packageId) {
        try {
            // Fetch package details
            const response = await fetch(`https://www.visitcamsur.com/api/tour-packages/${packageId}`, {
                headers: { Accept: 'application/json' }
            });
            
            if (response.ok) {
                const data = await response.json();
                packageData.value = data.data || data;
            } else {
                // Use fallback data
                packageData.value = {
                    title: 'Nalalata Falls Day Tour Package',
                    category: 'Falls',
                    location: 'Bula, Camarines Sur',
                    images: [{ url: '/images/banners/CWC 1.png' }]
                };
            }
        } catch (error) {
            console.error('Error fetching package details:', error);
            // Use fallback data
            packageData.value = {
                title: 'Nalalata Falls Day Tour Package',
                category: 'Falls',
                location: 'Bula, Camarines Sur',
                images: [{ url: '/images/banners/CWC 1.png' }]
            };
        }
    }
    
    loading.value = false;
});
</script>

<style scoped>
/* Add any custom styles here */
</style> 