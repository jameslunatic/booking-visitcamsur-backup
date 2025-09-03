<script setup lang="ts">
import InputError from '@/components/InputError.vue';
import TextLink from '@/components/TextLink.vue';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Head, useForm } from '@inertiajs/vue3';
import { LoaderCircle, Eye, EyeOff, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-vue-next';
import { onMounted, ref } from 'vue';
import axios from 'axios';

const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;
const form = useForm({
    email: '',
    username: '',
    password: '',
    password_confirmation: '',
    first_name: '',
    middle_name: '',
    last_name: '',
    birthdate: '',
    gender: '',
    nationality: '',
    mobile_no: '',
    country: '',
    countries: [] as Array<{ id: number; name: string; code: string; iso_code: string; phone_code: string }>,
    state_province: '',
    provinces: [] as Array<{ id: number; name: string; code:string; country_id: number }>,
    city_municipality: '',
    cities: [] as Array<{ id: number; name: string; province_id: number }>,
    barangay: '',
    barangays: [] as Array<{ id: number; name: string; city_id: number }>,
    house_no: '',
});

const currentStep = ref(1);
const totalSteps = 4;
const showPassword = ref(false);
const showConfirmPassword = ref(false);
const registrationSuccess = ref(false);
const isSubmitting = ref(false);

const steps = [
    { number: 1, title: 'Account Details', description: 'Basic account information' },
    { number: 2, title: 'Personal Info', description: 'Personal information' },
    { number: 3, title: 'Contact Details', description: 'Contact information' },
    { number: 4, title: 'Address', description: 'Complete address' },
];

const nextStep = () => {
    if (currentStep.value < totalSteps) {
        currentStep.value++;
    }
};

const prevStep = () => {
    if (currentStep.value > 1) {
        currentStep.value--;
    }
};

const submit = () => {
    isSubmitting.value = true;
    axios.post(`https://admin.visitcamsur.com/api/registration`, form).then((res) => {
        if (res.status === 200) {
            registrationSuccess.value = true;
            isSubmitting.value = false;
        }
    }).catch((error) => {
        isSubmitting.value = false;
        console.error('Registration error:', error);
    });
};

const goToLogin = () => {
    window.location.href = '/login';
};

const togglePasswordVisibility = () => {
    showPassword.value = !showPassword.value;
};

const toggleConfirmPasswordVisibility = () => {
    showConfirmPassword.value = !showConfirmPassword.value;
};

const isStepValid = (step: number) => {
    switch (step) {
        case 1:
            return form.email && form.username && form.password && form.password_confirmation;
        case 2:
            return form.first_name && form.last_name && form.birthdate && form.gender;
        case 3:
            return form.mobile_no && form.nationality;
        case 4:
            return form.country && form.city_municipality;
        default:
            return false;
    }
};

async function redirectIfAuthenticated() {
    const token = localStorage.getItem('token');
    if (!token) return;
    try {
        const res = await axios.get(`${API_BASE}/user`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        if (res && res.status === 200) {
            window.location.href = '/';
        }
    } catch {}
}

onMounted(() => {
    redirectIfAuthenticated();
    getCountries();
});

const getCountries = async () => {
    const res = await axios.get(`https://admin.visitcamsur.com/api/places/countries`);
    form.countries = res.data.data;
};

const getStates = async () => {
    const countryId = form.countries.find((country) => country.name === form.country)?.id;
    const res = await axios.get(`https://admin.visitcamsur.com/api/places/provinces/${countryId}`);
    form.provinces = res.data.data;
};

const getCities = async () => {
    const provinceId = form.provinces.find((province) => province.name === form.state_province)?.id;
    const res = await axios.get(`https://admin.visitcamsur.com/api/places/municipalities/${provinceId}`);
    form.cities = res.data.data;
};

const getBarangays = async () => {
    const cityId = form.cities.find((city) => city.name === form.city_municipality)?.id;
    const res = await axios.get(`https://admin.visitcamsur.com/api/places/barangays/${cityId}`);
    form.barangays = res.data.data;
};

</script>

<template>
    <div class="min-h-screen relative overflow-hidden">
        <Head title="Register - Visit CamSur" />

        <!-- Background Image -->
        <div class="absolute inset-0 z-0">
            <div class="w-full h-full bg-gradient-to-br from-blue-900/20 to-teal-900/20 relative">
                <img
                    src="/images/banners/Banner.jpg"
                    alt="Beautiful mountain landscape"
                    class="w-full h-full object-cover"
                />
                <div class="absolute inset-0 bg-gradient-to-r from-blue-900/30 via-transparent to-blue-900/50"></div>
            </div>
        </div>

        <!-- Content -->
        <div class="relative z-10 min-h-screen flex">
            <!-- Left Side - Hero Content -->
            <div class="hidden lg:flex lg:w-1/2 flex-col justify-center px-12 xl:px-64">
                <div class="max-w-lg">
                    <div class="mb-8">
                        <div class="flex justify-center items-center">
                            <img src="/images/logo_white.png" alt="Visit CamSur Logo" class="w-96 h-96" />
                        </div>

                        <p class="text-md text-white/90 mb-8 leading-relaxed">
                            Join thousands of travelers discovering the beauty of CamSur. Create your account and start your adventure today.
                        </p>
                    </div>

                    <div class="grid grid-cols-3 gap-4">
                        <div class="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                            <div class="text-2xl mb-2">
                                <img src="/images/Mountains.svg" alt="Mountain" class="w-10 h-10" />
                            </div>
                            <p class="text-white text-sm font-medium">Mountain Adventures</p>
                        </div>
                        <div class="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                            <div class="text-2xl mb-2">
                                <img src="/images/Beches.svg" alt="Beach" class="w-10 h-10" />
                            </div>
                            <p class="text-white text-sm font-medium">Beach Escapes</p>
                        </div>
                        <div class="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                            <div class="text-2xl mb-2">
                                <img src="/images/What to do.svg" alt="Activities" class="w-10 h-10" />
                            </div>
                            <p class="text-white text-sm font-medium">Activities</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Right Side - Registration Form -->
            <div class="w-full lg:w-1/2 flex items-center justify-center px-6 py-12">
                <div class="w-full max-w-2xl">
                    <!-- Mobile Logo -->
                    <div class="flex flex-col justify-center items-center lg:hidden text-center">
                        <img src="/images/logo_white.png" alt="Visit CamSur Logo" class="w-40 h-40 -mt-12" />
                    </div>

                    <!-- Registration Card -->
                    <div class="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-8">
                        <div class="text-center mb-8">
                            <h3 class="text-md md:text-2xl font-bold text-gray-900 mb-2">Create Your Account</h3>
                            <p class="text-gray-600 text-sm md:text-base">Join the adventure in just a few steps</p>
                        </div>

                        <!-- Stepper Progress -->
                        <div v-if="!registrationSuccess" class="mb-8">
                            <div class="flex items-center justify-between mb-4">
                                <div v-for="step in steps" :key="step.number" class="flex items-center">
                                    <div
                                        :class="[
                                            'w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold',
                                            currentStep >= step.number
                                                ? 'bg-blue-600 text-white'
                                                : 'bg-gray-200 text-gray-600'
                                        ]"
                                    >
                                        {{ step.number }}
                                    </div>
                                    <div v-if="step.number < totalSteps"
                                         :class="[
                                             'w-12 md:w-36 lg:w-18 xl:w-36 h-1 mx-2',
                                             currentStep > step.number ? 'bg-blue-600' : 'bg-gray-200'
                                         ]"
                                    ></div>
                                </div>
                            </div>
                            <div class="text-center">
                                <h4 class="text-lg font-semibold text-gray-900">{{ steps[currentStep - 1].title }}</h4>
                                <p class="text-sm text-gray-600">{{ steps[currentStep - 1].description }}</p>
                            </div>
                        </div>

                        <!-- Form Container -->
                        <form v-if="!registrationSuccess" @submit.prevent="submit">
                            <!-- Step 1: Account Details -->
                            <div v-if="currentStep === 1" class="space-y-6">
                                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div class="space-y-2">
                                        <Label for="email" class="text-sm font-semibold text-gray-700">Email Address</Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            required
                                            autofocus
                                            autocomplete="email"
                                            v-model="form.email"
                                            placeholder="Enter your email"
                                            class="w-full h-12 px-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                                        />
                                        <InputError :message="form.errors.email" />
                                    </div>

                                    <div class="space-y-2">
                                        <Label for="username" class="text-sm font-semibold text-gray-700">Username</Label>
                                        <Input
                                            id="username"
                                            type="text"
                                            required
                                            autocomplete="username"
                                            v-model="form.username"
                                            placeholder="Choose a username"
                                            class="w-full h-12 px-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                                        />
                                        <InputError :message="form.errors.username" />
                                    </div>
                                </div>

                                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div class="space-y-2">
                                        <Label for="password" class="text-sm font-semibold text-gray-700">Password</Label>
                                        <div class="relative">
                                            <Input
                                                id="password"
                                                :type="showPassword ? 'text' : 'password'"
                                                required
                                                autocomplete="new-password"
                                                v-model="form.password"
                                                placeholder="Create a password"
                                                class="w-full h-12 pl-4 pr-12 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                                            />
                                            <button
                                                type="button"
                                                @click="togglePasswordVisibility"
                                                class="absolute inset-y-0 right-4 flex items-center text-gray-400 hover:text-gray-600"
                                            >
                                                <Eye v-if="!showPassword" class="w-5 h-5" />
                                                <EyeOff v-else class="w-5 h-5" />
                                            </button>
                                        </div>
                                        <InputError :message="form.errors.password" />
                                    </div>

                                    <div class="space-y-2">
                                        <Label for="password_confirmation" class="text-sm font-semibold text-gray-700">Confirm Password</Label>
                                        <div class="relative">
                                            <Input
                                                id="password_confirmation"
                                                :type="showConfirmPassword ? 'text' : 'password'"
                                                required
                                                autocomplete="new-password"
                                                v-model="form.password_confirmation"
                                                placeholder="Confirm your password"
                                                class="w-full h-12 pl-4 pr-12 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                                            />
                                            <button
                                                type="button"
                                                @click="toggleConfirmPasswordVisibility"
                                                class="absolute inset-y-0 right-4 flex items-center text-gray-400 hover:text-gray-600"
                                            >
                                                <Eye v-if="!showConfirmPassword" class="w-5 h-5" />
                                                <EyeOff v-else class="w-5 h-5" />
                                            </button>
                                        </div>
                                        <InputError :message="form.errors.password_confirmation" />
                                    </div>
                                </div>
                            </div>

                            <!-- Step 2: Personal Information -->
                            <div v-if="currentStep === 2" class="space-y-6">
                                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div class="space-y-2">
                                        <Label for="first_name" class="text-sm font-semibold text-gray-700">First Name</Label>
                                        <Input
                                            id="first_name"
                                            type="text"
                                            required
                                            autocomplete="given-name"
                                            v-model="form.first_name"
                                            placeholder="First name"
                                            class="w-full h-12 px-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                                        />
                                        <InputError :message="form.errors.first_name" />
                                    </div>

                                    <div class="space-y-2">
                                        <Label for="middle_name" class="text-sm font-semibold text-gray-700">Middle Name</Label>
                                        <Input
                                            id="middle_name"
                                            type="text"
                                            autocomplete="additional-name"
                                            v-model="form.middle_name"
                                            placeholder="Middle name (optional)"
                                            class="w-full h-12 px-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                                        />
                                        <InputError :message="form.errors.middle_name" />
                                    </div>

                                    <div class="space-y-2">
                                        <Label for="last_name" class="text-sm font-semibold text-gray-700">Last Name</Label>
                                        <Input
                                            id="last_name"
                                            type="text"
                                            required
                                            autocomplete="family-name"
                                            v-model="form.last_name"
                                            placeholder="Last name"
                                            class="w-full h-12 px-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                                        />
                                        <InputError :message="form.errors.last_name" />
                                    </div>
                                </div>

                                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div class="space-y-2">
                                        <Label for="birthdate" class="text-sm font-semibold text-gray-700">Birth Date</Label>
                                        <Input
                                            id="birthdate"
                                            type="date"
                                            required
                                            autocomplete="bday"
                                            v-model="form.birthdate"
                                            class="w-full h-12 px-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                                        />
                                        <InputError :message="form.errors.birthdate" />
                                    </div>

                                    <div class="space-y-2">
                                        <Label for="gender" class="text-sm font-semibold text-gray-700">Gender</Label>
                                        <select
                                            id="gender"
                                            v-model="form.gender"
                                            required
                                            autocomplete="sex"
                                            class="w-full h-12 text-slate-900 px-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                                        >
                                            <option value="">Select gender</option>
                                            <option value="male">Male</option>
                                            <option value="female">Female</option>
                                            <option value="other">Other</option>
                                        </select>
                                        <InputError :message="form.errors.gender" />
                                    </div>
                                </div>
                            </div>

                            <!-- Step 3: Contact Details -->
                            <div v-if="currentStep === 3" class="space-y-6">
                                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div class="space-y-2">
                                        <Label for="mobile_no" class="text-sm font-semibold text-gray-700">Mobile Number</Label>
                                        <Input
                                            id="mobile_no"
                                            type="tel"
                                            required
                                            autocomplete="tel"
                                            v-model="form.mobile_no"
                                            placeholder="Enter mobile number"
                                            class="w-full h-12 px-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                                        />
                                        <InputError :message="form.errors.mobile_no" />
                                    </div>

                                    <div class="space-y-2">
                                        <Label for="nationality" class="text-sm font-semibold text-gray-700">Nationality</Label>
                                        <Input
                                            id="nationality"
                                            type="text"
                                            required
                                            autocomplete="country"
                                            v-model="form.nationality"
                                            placeholder="Enter nationality"
                                            class="w-full h-12 px-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                                        />
                                        <InputError :message="form.errors.nationality" />
                                    </div>
                                </div>
                            </div>

                            <!-- Step 4: Address -->
                            <div v-if="currentStep === 4" class="space-y-6">
                                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div class="space-y-2">
                                        <Label for="country" class="text-sm font-semibold text-gray-700">Country</Label>
                                        <select
                                            id="country"
                                            v-model="form.country"
                                            required
                                            autocomplete="country"
                                            class="w-full h-12 text-slate-900 px-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                                            @change="getStates()"
                                        >
                                            <option value="">Select country</option>
                                            <option v-for="country in form.countries" :key="country.id" :value="country.name">
                                                {{ country.name }}
                                            </option>
                                        </select>
                                        <InputError :message="form.errors.country" />
                                    </div>

                                    <div class="space-y-2">
                                        <Label for="state_province" class="text-sm font-semibold text-gray-700">State/Province</Label>
                                        <select
                                            id="state_province"
                                            v-model="form.state_province"
                                            required
                                            autocomplete="address-level1"
                                            class="w-full h-12 text-slate-900 px-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                                            @change="getCities()"
                                        >
                                            <option value="">Select state/province</option>
                                            <option v-for="province in form.provinces" :key="province.id" :value="province.name">
                                                {{ province.name }}
                                            </option>
                                        </select>
                                        <InputError :message="form.errors.state_province" />
                                    </div>
                                </div>

                                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div class="space-y-2">
                                        <Label for="city_municipality" class="text-sm font-semibold text-gray-700">City/Municipality</Label>
                                        <select
                                            id="city_municipality"
                                            type="text"
                                            required
                                            autocomplete="address-level2"
                                            v-model="form.city_municipality"
                                            placeholder="Enter city/municipality"
                                            class="w-full h-12 text-slate-900 px-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                                            @change="getBarangays()"
                                        >
                                            <option value="">Select city/municipality</option>
                                            <option v-for="city in form.cities" :key="city.id" :value="city.name">
                                                {{ city.name }}
                                            </option>
                                        </select>
                                        <InputError :message="form.errors.city_municipality" />
                                    </div>

                                    <div class="space-y-2">
                                        <Label for="barangay" class="text-sm font-semibold text-gray-700">Barangay</Label>
                                        <select
                                            id="barangay"
                                            type="text"
                                            autocomplete="address-level3"
                                            v-model="form.barangay"
                                            placeholder="Enter barangay"
                                            class="w-full h-12 text-slate-900 px-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                                        >
                                            <option value="">Select barangay</option>
                                            <option v-for="barangay in form.barangays" :key="barangay.id" :value="barangay.name">
                                                {{ barangay.name }}
                                            </option>
                                        </select>
                                        <InputError :message="form.errors.barangay" />
                                    </div>
                                </div>

                                <div class="space-y-2">
                                    <Label for="house_no" class="text-sm font-semibold text-gray-700">House/Street Number</Label>
                                    <Input
                                        id="house_no"
                                        type="text"
                                        autocomplete="street-address"
                                        v-model="form.house_no"
                                        placeholder="Enter house/street number"
                                        class="w-full h-12 text-slate-900 px-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                                    />
                                    <InputError :message="form.errors.house_no" />
                                </div>
                            </div>

                            <!-- Navigation Buttons -->
                            <div class="flex justify-between mt-8">
                                <Button
                                    v-if="currentStep > 1"
                                    type="button"
                                    @click="prevStep"
                                    variant="outline"
                                    class="flex items-center gap-2 px-6 py-3"
                                >
                                    <ChevronLeft class="w-4 h-4" />
                                    Previous
                                </Button>
                                <div v-else></div>

                                <Button
                                    v-if="currentStep < totalSteps"
                                    type="button"
                                    @click="nextStep"
                                    :disabled="!isStepValid(currentStep)"
                                    class="flex text-white items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700"
                                >
                                    Next
                                    <ChevronRight class="w-4 h-4" />
                                </Button>

                                <Button
                                    v-if="currentStep === totalSteps"
                                    type="submit"
                                    :disabled="isSubmitting || !isStepValid(currentStep)"
                                    class="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700"
                                >
                                    <LoaderCircle v-if="isSubmitting" class="w-4 h-4 animate-spin" />
                                    <span v-if="!isSubmitting">Create Account</span>
                                    <span v-else>Creating Account...</span>
                                </Button>
                            </div>
                        </form>

                        <!-- Success Message -->
                        <div v-if="registrationSuccess" class="text-center py-8">
                            <div class="mb-6">
                                <div class="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                                    <CheckCircle class="w-8 h-8 text-green-600" />
                                </div>
                                <h3 class="text-2xl font-bold text-gray-900 mb-2">Registration Successful!</h3>
                                <p class="text-gray-600 text-base mb-6">
                                    Welcome to Visit CamSur! Your account has been created successfully. You can now sign in to start exploring the beautiful destinations of Camarines Sur.
                                </p>
                            </div>

                            <Button
                                @click="goToLogin"
                                class="w-full bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold text-base"
                            >
                                Continue to Login
                            </Button>
                        </div>

                        <!-- Login Link -->
                        <div class="text-center mt-8 pt-6 border-t border-gray-100" v-if="!registrationSuccess">
                            <p class="text-gray-600 text-sm mb-3">Already have an account?</p>
                            <TextLink
                                :href="route('login')"
                                class="text-blue-600 hover:text-blue-700 font-semibold text-sm"
                            >
                                Sign in to your account →
                            </TextLink>
                        </div>
                    </div>

                    <!-- Footer -->
                    <div class="text-center mt-6">
                        <p class="text-white/60 text-xs">© 2025 Visit CamSur. Discover the beauty of Camarines Sur.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
