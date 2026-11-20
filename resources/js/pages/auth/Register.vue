<script setup lang="ts">
import InputError from '@/components/InputError.vue';
import LanguageSelector from '@/components/LanguageSelector.vue';
import TextLink from '@/components/TextLink.vue';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useI18n } from '@/utils/i18n';
import { Head, useForm } from '@inertiajs/vue3';
import axios from 'axios';
import { CheckCircle, ChevronLeft, ChevronRight, Eye, EyeOff, LoaderCircle } from 'lucide-vue-next';
import { onMounted, ref } from 'vue';

const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;
const { t } = useI18n();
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
    provinces: [] as Array<{ id: number; name: string; code: string; country_id: number }>,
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
    { number: 1, title: t('authPages.stepAccount'), description: t('authPages.stepAccountDescription') },
    { number: 2, title: t('authPages.stepPersonal'), description: t('authPages.stepPersonalDescription') },
    { number: 3, title: t('authPages.stepContact'), description: t('authPages.stepContactDescription') },
    { number: 4, title: t('authPages.stepAddress'), description: t('authPages.stepAddressDescription') },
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
    axios
        .post(`${API_BASE}/registration`, form)
        .then((res) => {
            if (res.status === 200) {
                registrationSuccess.value = true;
                isSubmitting.value = false;
            }
        })
        .catch((error) => {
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
    const res = await axios.get(`${API_BASE}/places/countries`);
    form.countries = res.data.data;
};

const getStates = async () => {
    const countryId = form.countries.find((country) => country.name === form.country)?.id;
    const res = await axios.get(`${API_BASE}/places/provinces/${countryId}`);
    form.provinces = res.data.data;
};

const getCities = async () => {
    const provinceId = form.provinces.find((province) => province.name === form.state_province)?.id;
    const res = await axios.get(`${API_BASE}/places/municipalities/${provinceId}`);
    form.cities = res.data.data;
};

const getBarangays = async () => {
    const cityId = form.cities.find((city) => city.name === form.city_municipality)?.id;
    const res = await axios.get(`${API_BASE}/places/barangays/${cityId}`);
    form.barangays = res.data.data;
};
</script>

<template>
    <div class="relative min-h-screen overflow-hidden">
        <Head :title="`${$t('authPages.registerTitle')} - Visit CamSur`" />

        <!-- Background Image -->
        <div class="absolute inset-0 z-0">
            <div class="relative h-full w-full bg-gradient-to-br from-blue-900/20 to-teal-900/20">
                <img src="/images/banners/Banner.jpg" :alt="$t('authPages.landscapeAlt')" class="h-full w-full object-cover" />
                <div class="absolute inset-0 bg-gradient-to-r from-blue-900/30 via-transparent to-blue-900/50"></div>
            </div>
        </div>

        <!-- Content -->
        <div class="relative z-10 flex min-h-screen">
            <!-- Left Side - Hero Content -->
            <div class="hidden flex-col justify-center px-12 md:w-1/2 lg:flex">
                <div class="mx-auto max-w-lg">
                    <div class="mb-8">
                        <div class="mb-8 flex justify-center">
                            <img src="/images/logo_white.png" :alt="$t('authPages.logoAlt')" class="h-auto w-48 sm:w-56 md:w-64 lg:w-72 xl:w-80" />
                        </div>

                        <p class="text-md mb-8 leading-relaxed text-white/90">
                            {{ $t('authPages.registerDescription') }}
                        </p>
                    </div>

                    <div class="flex gap-4">
                        <div class="w-1/3 rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
                            <div class="mb-2 text-2xl">
                                <img src="/images/Mountains.svg" :alt="$t('authPages.mountainAdventures')" class="h-10 w-10" />
                            </div>
                            <p class="text-sm font-medium text-white">{{ $t('authPages.mountainAdventures') }}</p>
                        </div>
                        <div class="w-1/3 rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
                            <div class="mb-2 text-2xl">
                                <img src="/images/Beches.svg" :alt="$t('authPages.beachEscapes')" class="h-10 w-10" />
                            </div>
                            <p class="text-sm font-medium text-white">{{ $t('authPages.beachEscapes') }}</p>
                        </div>
                        <div class="w-1/3 rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
                            <div class="mb-2 text-2xl">
                                <img src="/images/What to do.svg" :alt="$t('authPages.activities')" class="h-10 w-10" />
                            </div>
                            <p class="text-sm font-medium text-white">{{ $t('authPages.activities') }}</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Right Side - Registration Form -->
            <div class="flex w-full items-center justify-center px-6 py-12 lg:w-1/2">
                <div class="w-full max-w-2xl">
                    <!-- Mobile Logo -->
                    <div class="flex flex-col items-center justify-center text-center lg:hidden">
                        <img src="/images/logo_white.png" :alt="$t('authPages.logoAlt')" class="-mt-12 h-40 w-auto" />
                    </div>

                    <!-- Registration Card -->
                    <div class="relative rounded-3xl border border-white/50 bg-white/95 p-8 shadow-2xl backdrop-blur-xl">
                        <div class="absolute top-4 right-4 z-20">
                            <LanguageSelector />
                        </div>

                        <div class="mb-8 text-center">
                            <h3 class="text-md mt-7 mb-2 font-bold text-gray-900 md:text-2xl">{{ $t('authPages.createAccount') }}</h3>
                            <p class="text-sm text-gray-600 md:text-base">{{ $t('authPages.registerIntro') }}</p>
                        </div>

                        <!-- Stepper Progress -->
                        <div v-if="!registrationSuccess" class="mb-8 w-full">
                            <div class="mb-4 flex items-center justify-between">
                                <div v-for="step in steps" :key="step.number" class="flex items-center">
                                    <div
                                        :class="[
                                            'flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold',
                                            currentStep >= step.number ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600',
                                        ]"
                                    >
                                        {{ step.number }}
                                    </div>
                                    <div
                                        v-if="step.number < totalSteps"
                                        :class="['mx-2 h-1 w-12 md:w-36 lg:w-18 xl:w-36', currentStep > step.number ? 'bg-blue-600' : 'bg-gray-200']"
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
                                <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div class="space-y-2">
                                        <Label for="email" class="text-sm font-semibold text-gray-700">{{ $t('authPages.emailAddress') }}</Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            required
                                            autofocus
                                            autocomplete="email"
                                            v-model="form.email"
                                            :placeholder="$t('authPages.enterEmail')"
                                            class="h-12 w-full rounded-xl border-2 border-gray-200 px-4 transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                                        />
                                        <InputError :message="form.errors.email" />
                                    </div>

                                    <div class="space-y-2">
                                        <Label for="username" class="text-sm font-semibold text-gray-700">{{ $t('authPages.username') }}</Label>
                                        <Input
                                            id="username"
                                            type="text"
                                            required
                                            autocomplete="username"
                                            v-model="form.username"
                                            :placeholder="$t('authPages.chooseUsername')"
                                            class="h-12 w-full rounded-xl border-2 border-gray-200 px-4 transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                                        />
                                        <InputError :message="form.errors.username" />
                                    </div>
                                </div>

                                <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div class="space-y-2">
                                        <Label for="password" class="text-sm font-semibold text-gray-700">{{ $t('authPages.password') }}</Label>
                                        <div class="relative">
                                            <Input
                                                id="password"
                                                :type="showPassword ? 'text' : 'password'"
                                                required
                                                autocomplete="new-password"
                                                v-model="form.password"
                                                :placeholder="$t('authPages.createPassword')"
                                                class="h-12 w-full rounded-xl border-2 border-gray-200 pr-12 pl-4 transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                                            />
                                            <button
                                                type="button"
                                                @click="togglePasswordVisibility"
                                                class="absolute inset-y-0 right-4 flex items-center text-gray-400 hover:text-gray-600"
                                            >
                                                <Eye v-if="!showPassword" class="h-5 w-5" />
                                                <EyeOff v-else class="h-5 w-5" />
                                            </button>
                                        </div>
                                        <InputError :message="form.errors.password" />
                                    </div>

                                    <div class="space-y-2">
                                        <Label for="password_confirmation" class="text-sm font-semibold text-gray-700">{{
                                            $t('authPages.confirmPassword')
                                        }}</Label>
                                        <div class="relative">
                                            <Input
                                                id="password_confirmation"
                                                :type="showConfirmPassword ? 'text' : 'password'"
                                                required
                                                autocomplete="new-password"
                                                v-model="form.password_confirmation"
                                                :placeholder="$t('authPages.confirmYourPassword')"
                                                class="h-12 w-full rounded-xl border-2 border-gray-200 pr-12 pl-4 transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                                            />
                                            <button
                                                type="button"
                                                @click="toggleConfirmPasswordVisibility"
                                                class="absolute inset-y-0 right-4 flex items-center text-gray-400 hover:text-gray-600"
                                            >
                                                <Eye v-if="!showConfirmPassword" class="h-5 w-5" />
                                                <EyeOff v-else class="h-5 w-5" />
                                            </button>
                                        </div>
                                        <InputError :message="form.errors.password_confirmation" />
                                    </div>
                                </div>
                            </div>

                            <!-- Step 2: Personal Information -->
                            <div v-if="currentStep === 2" class="space-y-6">
                                <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
                                    <div class="space-y-2">
                                        <Label for="first_name" class="text-sm font-semibold text-gray-700">{{ $t('authPages.firstName') }}</Label>
                                        <Input
                                            id="first_name"
                                            type="text"
                                            required
                                            autocomplete="given-name"
                                            v-model="form.first_name"
                                            :placeholder="$t('authPages.enterFirstName')"
                                            class="h-12 w-full rounded-xl border-2 border-gray-200 px-4 transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                                        />
                                        <InputError :message="form.errors.first_name" />
                                    </div>

                                    <div class="space-y-2">
                                        <Label for="middle_name" class="text-sm font-semibold text-gray-700">{{ $t('authPages.middleName') }}</Label>
                                        <Input
                                            id="middle_name"
                                            type="text"
                                            autocomplete="additional-name"
                                            v-model="form.middle_name"
                                            :placeholder="$t('authPages.middleNameOptional')"
                                            class="h-12 w-full rounded-xl border-2 border-gray-200 px-4 transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                                        />
                                        <InputError :message="form.errors.middle_name" />
                                    </div>

                                    <div class="space-y-2">
                                        <Label for="last_name" class="text-sm font-semibold text-gray-700">{{ $t('authPages.lastName') }}</Label>
                                        <Input
                                            id="last_name"
                                            type="text"
                                            required
                                            autocomplete="family-name"
                                            v-model="form.last_name"
                                            :placeholder="$t('authPages.enterLastName')"
                                            class="h-12 w-full rounded-xl border-2 border-gray-200 px-4 transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                                        />
                                        <InputError :message="form.errors.last_name" />
                                    </div>
                                </div>

                                <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div class="space-y-2">
                                        <Label for="birthdate" class="text-sm font-semibold text-gray-700">{{ $t('authPages.birthDate') }}</Label>
                                        <Input
                                            id="birthdate"
                                            type="date"
                                            required
                                            autocomplete="bday"
                                            v-model="form.birthdate"
                                            class="h-12 w-full rounded-xl border-2 border-gray-200 px-4 transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                                        />
                                        <InputError :message="form.errors.birthdate" />
                                    </div>

                                    <div class="space-y-2">
                                        <Label for="gender" class="text-sm font-semibold text-gray-700">{{ $t('authPages.gender') }}</Label>
                                        <select
                                            id="gender"
                                            v-model="form.gender"
                                            required
                                            autocomplete="sex"
                                            class="h-12 w-full rounded-xl border-2 border-gray-200 px-4 text-slate-900 transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                                        >
                                            <option value="">{{ $t('authPages.selectGender') }}</option>
                                            <option value="male">{{ $t('authPages.male') }}</option>
                                            <option value="female">{{ $t('authPages.female') }}</option>
                                            <option value="other">{{ $t('authPages.other') }}</option>
                                        </select>
                                        <InputError :message="form.errors.gender" />
                                    </div>
                                </div>
                            </div>

                            <!-- Step 3: Contact Details -->
                            <div v-if="currentStep === 3" class="space-y-6">
                                <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div class="space-y-2">
                                        <Label for="mobile_no" class="text-sm font-semibold text-gray-700">{{ $t('authPages.mobileNumber') }}</Label>
                                        <Input
                                            id="mobile_no"
                                            type="tel"
                                            required
                                            autocomplete="tel"
                                            v-model="form.mobile_no"
                                            :placeholder="$t('authPages.enterMobileNumber')"
                                            class="h-12 w-full rounded-xl border-2 border-gray-200 px-4 transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                                        />
                                        <InputError :message="form.errors.mobile_no" />
                                    </div>

                                    <div class="space-y-2">
                                        <Label for="nationality" class="text-sm font-semibold text-gray-700">{{ $t('authPages.nationality') }}</Label>
                                        <Input
                                            id="nationality"
                                            type="text"
                                            required
                                            autocomplete="country"
                                            v-model="form.nationality"
                                            :placeholder="$t('authPages.enterNationality')"
                                            class="h-12 w-full rounded-xl border-2 border-gray-200 px-4 transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                                        />
                                        <InputError :message="form.errors.nationality" />
                                    </div>
                                </div>
                            </div>

                            <!-- Step 4: Address -->
                            <div v-if="currentStep === 4" class="space-y-6">
                                <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div class="space-y-2">
                                        <Label for="country" class="text-sm font-semibold text-gray-700">{{ $t('authPages.country') }}</Label>
                                        <select
                                            id="country"
                                            v-model="form.country"
                                            required
                                            autocomplete="country"
                                            class="h-12 w-full rounded-xl border-2 border-gray-200 px-4 text-slate-900 transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                                            @change="getStates()"
                                        >
                                            <option value="">{{ $t('authPages.selectCountry') }}</option>
                                            <option v-for="country in form.countries" :key="country.id" :value="country.name">
                                                {{ country.name }}
                                            </option>
                                        </select>
                                        <InputError :message="form.errors.country" />
                                    </div>

                                    <div class="space-y-2">
                                        <Label for="state_province" class="text-sm font-semibold text-gray-700">{{
                                            $t('authPages.stateProvince')
                                        }}</Label>
                                        <select
                                            id="state_province"
                                            v-model="form.state_province"
                                            required
                                            autocomplete="address-level1"
                                            class="h-12 w-full rounded-xl border-2 border-gray-200 px-4 text-slate-900 transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                                            @change="getCities()"
                                        >
                                            <option value="">{{ $t('authPages.selectStateProvince') }}</option>
                                            <option v-for="province in form.provinces" :key="province.id" :value="province.name">
                                                {{ province.name }}
                                            </option>
                                        </select>
                                        <InputError :message="form.errors.state_province" />
                                    </div>
                                </div>

                                <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div class="space-y-2">
                                        <Label for="city_municipality" class="text-sm font-semibold text-gray-700">{{
                                            $t('authPages.cityMunicipality')
                                        }}</Label>
                                        <select
                                            id="city_municipality"
                                            type="text"
                                            required
                                            autocomplete="address-level2"
                                            v-model="form.city_municipality"
                                            :placeholder="$t('authPages.enterCityMunicipality')"
                                            class="h-12 w-full rounded-xl border-2 border-gray-200 px-4 text-slate-900 transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                                            @change="getBarangays()"
                                        >
                                            <option value="">{{ $t('authPages.selectCityMunicipality') }}</option>
                                            <option v-for="city in form.cities" :key="city.id" :value="city.name">
                                                {{ city.name }}
                                            </option>
                                        </select>
                                        <InputError :message="form.errors.city_municipality" />
                                    </div>

                                    <div class="space-y-2">
                                        <Label for="barangay" class="text-sm font-semibold text-gray-700">{{ $t('authPages.barangay') }}</Label>
                                        <select
                                            id="barangay"
                                            type="text"
                                            autocomplete="address-level3"
                                            v-model="form.barangay"
                                            :placeholder="$t('authPages.enterBarangay')"
                                            class="h-12 w-full rounded-xl border-2 border-gray-200 px-4 text-slate-900 transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                                        >
                                            <option value="">{{ $t('authPages.selectBarangay') }}</option>
                                            <option v-for="barangay in form.barangays" :key="barangay.id" :value="barangay.name">
                                                {{ barangay.name }}
                                            </option>
                                        </select>
                                        <InputError :message="form.errors.barangay" />
                                    </div>
                                </div>

                                <div class="space-y-2">
                                    <Label for="house_no" class="text-sm font-semibold text-gray-700">{{ $t('authPages.houseStreetNumber') }}</Label>
                                    <Input
                                        id="house_no"
                                        type="text"
                                        autocomplete="street-address"
                                        v-model="form.house_no"
                                        :placeholder="$t('authPages.enterHouseStreetNumber')"
                                        class="h-12 w-full rounded-xl border-2 border-gray-200 px-4 text-slate-900 transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                                    />
                                    <InputError :message="form.errors.house_no" />
                                </div>
                            </div>

                            <!-- Navigation Buttons -->
                            <div class="mt-8 flex justify-between">
                                <Button
                                    v-if="currentStep > 1"
                                    type="button"
                                    @click="prevStep"
                                    variant="outline"
                                    class="flex items-center gap-2 px-6 py-3"
                                >
                                    <ChevronLeft class="h-4 w-4" />
                                    {{ $t('authPages.previous') }}
                                </Button>
                                <div v-else></div>

                                <Button
                                    v-if="currentStep < totalSteps"
                                    type="button"
                                    @click="nextStep"
                                    :disabled="!isStepValid(currentStep)"
                                    class="flex items-center gap-2 bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
                                >
                                    {{ $t('authPages.next') }}
                                    <ChevronRight class="h-4 w-4" />
                                </Button>

                                <Button
                                    v-if="currentStep === totalSteps"
                                    type="submit"
                                    :disabled="isSubmitting || !isStepValid(currentStep)"
                                    class="flex items-center gap-2 bg-blue-600 px-6 py-3 hover:bg-blue-700"
                                >
                                    <LoaderCircle v-if="isSubmitting" class="h-4 w-4 animate-spin" />
                                    <span v-if="!isSubmitting">{{ $t('authPages.createAccount') }}</span>
                                    <span v-else>{{ $t('authPages.creatingAccount') }}</span>
                                </Button>
                            </div>
                        </form>

                        <!-- Success Message -->
                        <div v-if="registrationSuccess" class="py-8 text-center">
                            <div class="mb-6">
                                <div class="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                                    <CheckCircle class="h-8 w-8 text-green-600" />
                                </div>
                                <h3 class="mb-2 text-2xl font-bold text-gray-900">{{ $t('authPages.registrationSuccess') }}</h3>
                                <p class="mb-6 text-base text-gray-600">{{ $t('authPages.registrationWelcome') }}</p>
                            </div>

                            <Button
                                @click="goToLogin"
                                class="w-full rounded-xl bg-blue-600 px-8 py-3 text-base font-semibold text-white hover:bg-blue-700"
                            >
                                {{ $t('authPages.continueToLogin') }}
                            </Button>
                        </div>

                        <!-- Login Link -->
                        <div class="mt-8 border-t border-gray-100 pt-6 text-center" v-if="!registrationSuccess">
                            <p class="mb-3 text-sm text-gray-600">{{ $t('authPages.alreadyHaveAccount') }}</p>
                            <TextLink :href="route('login')" class="text-sm font-semibold text-blue-600 hover:text-blue-700">
                                {{ $t('authPages.signInToAccount') }}
                            </TextLink>
                        </div>
                    </div>

                    <!-- Footer -->
                    <div class="mt-6 text-center">
                        <p class="text-xs text-white/60">{{ $t('authPages.copyright', { year: new Date().getFullYear() }) }}</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
