<script setup lang="ts">
import InputError from '@/components/InputError.vue';
import TextLink from '@/components/TextLink.vue';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Head, useForm } from '@inertiajs/vue3';
import { LoaderCircle, Eye, EyeOff, ChevronLeft } from 'lucide-vue-next';
import { onMounted, ref } from 'vue';
import axios from 'axios';

defineProps<{
    status?: string;
}>();
const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;
const form = useForm({
    email: '',
    otp: '',
    password: '',
    password_confirmation: '',
    reset_token: '',
});

const currentStep = ref(1);
const totalSteps = 3;
const showPassword = ref(false);
const showConfirmPassword = ref(false);

const steps = [
    { number: 1, title: 'Send OTP', description: 'Enter your email to receive OTP' },
    { number: 2, title: 'Verify OTP', description: 'Enter the OTP sent to your email' },
    { number: 3, title: 'Reset Password', description: 'Create your new password' },
];

const sendOtp = async () => {
    try {
        const response = await axios.post(`${API_BASE}/forgot-password/send-otp`, {
            email: form.email
        });

        if (response.status === 200) {
            currentStep.value = 2;
        }
    } catch (error: any) {
        console.error('Error sending OTP:', error.response?.data);
        alert(error.response?.data?.message || 'Failed to send OTP');
    }
};

const verifyOtp = async () => {
    try {
        const response = await axios.post(`${API_BASE}/forgot-password/verify-otp`, {
            email: form.email,
            otp: form.otp
        });

        if (response.status === 200) {
            // Capture reset token from API response (if provided)
            // so it can be sent in the reset-password request
            if (response.data && (response.data.reset_token || response.data.token)) {
                form.reset_token = response.data.reset_token ?? response.data.token;
            }
            currentStep.value = 3;
        }
    } catch (error: any) {
        console.error('Error verifying OTP:', error.response?.data);
        alert(error.response?.data?.message || 'Invalid OTP');
    }
};

const resetPassword = async () => {
    try {
        const response = await axios.post(`${API_BASE}/forgot-password/reset-password`, {
            email: form.email,
            password: form.password,
            password_confirmation: form.password_confirmation,
            reset_token: form.reset_token
        });

        if (response.status === 200) {
            window.location.href = '/login';
        }
    } catch (error: any) {
        console.error('Error resetting password:', error.response?.data);
        alert(error.response?.data?.message || 'Failed to reset password');
    }
};

const prevStep = () => {
    if (currentStep.value > 1) {
        currentStep.value--;
    }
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
            return form.email && form.email.includes('@');
        case 2:
            return form.otp && form.otp.length >= 4;
        case 3:
            return form.password && form.password_confirmation && form.password === form.password_confirmation;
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
});
</script>

<template>
    <div class="min-h-screen relative overflow-hidden">
        <Head title="Forgot Password - Visit CamSur" />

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
                            Don't worry! We'll help you get back to exploring the beauty of CamSur. Follow the steps to reset your password securely.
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

            <!-- Right Side - Forgot Password Form -->
            <div class="w-full lg:w-1/2 flex items-center justify-center px-6 py-12">
                <div class="w-full max-w-md">
                    <!-- Mobile Logo -->
                    <div class="flex flex-col justify-center items-center lg:hidden text-center">
                        <img src="/images/logo_white.png" alt="Visit CamSur Logo" class="w-40 h-40 -mt-12" />
                    </div>

                    <!-- Forgot Password Card -->
                    <div class="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-8">
                        <div class="text-center mb-8">
                            <h3 class="text-md md:text-2xl font-bold text-gray-900 mb-2">Reset Your Password</h3>
                            <p class="text-gray-600 text-sm md:text-base">Follow the steps to securely reset your password</p>
                        </div>

                        <!-- Stepper Progress -->
                        <div class="mb-8">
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
                                             'w-22 md:w-32 h-1 mx-2',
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

                        <!-- Step 1: Send OTP -->
                        <div v-if="currentStep === 1" class="space-y-6">
                            <div class="space-y-2">
                                <Label for="email" class="text-sm font-semibold text-gray-700">Email Address</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    required
                                    autofocus
                                    autocomplete="email"
                                    v-model="form.email"
                                    placeholder="Enter your email address"
                                    class="w-full h-12 px-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                                />
                                <InputError :message="form.errors.email" />
                            </div>

                            <Button
                                type="button"
                                @click="sendOtp"
                                :disabled="!isStepValid(1)"
                                class="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl"
                            >
                                <LoaderCircle v-if="form.processing" class="w-5 h-5 animate-spin mr-2" />
                                <span v-if="!form.processing">Send OTP</span>
                                <span v-else>Sending OTP...</span>
                            </Button>
                        </div>

                        <!-- Step 2: Verify OTP -->
                        <div v-if="currentStep === 2" class="space-y-6">
                            <div class="space-y-2">
                                <Label for="otp" class="text-sm font-semibold text-gray-700">OTP Code</Label>
                                <Input
                                    id="otp"
                                    type="text"
                                    required
                                    autofocus
                                    maxlength="6"
                                    v-model="form.otp"
                                    placeholder="Enter 6-digit OTP"
                                    class="w-full h-12 px-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 text-center text-lg font-mono"
                                />
                                <p class="text-xs text-gray-500 text-center">We've sent a 6-digit code to {{ form.email }}</p>
                            </div>

                            <div class="flex gap-4">
                                <Button
                                    type="button"
                                    @click="prevStep"
                                    variant="outline"
                                    class="flex-1 h-12"
                                >
                                    <ChevronLeft class="w-4 h-4 mr-2" />
                                    Back
                                </Button>
                                <Button
                                    type="button"
                                    @click="verifyOtp"
                                    :disabled="!isStepValid(2)"
                                    class="flex-1 h-12 bg-blue-600 hover:bg-blue-700"
                                >
                                    <LoaderCircle v-if="form.processing" class="w-5 h-5 animate-spin mr-2" />
                                    <span v-if="!form.processing">Verify OTP</span>
                                    <span v-else>Verifying...</span>
                                </Button>
                            </div>
                        </div>

                        <!-- Step 3: Reset Password -->
                        <form v-if="currentStep === 3" class="space-y-6" @submit.prevent="resetPassword">
                            <div class="grid grid-cols-1 gap-6">
                                <div class="space-y-2">
                                    <Label for="password" class="text-sm font-semibold text-gray-700">New Password</Label>
                                    <div class="relative">
                                        <Input
                                            id="password"
                                            :type="showPassword ? 'text' : 'password'"
                                            required
                                            autocomplete="new-password"
                                            v-model="form.password"
                                            placeholder="Enter new password"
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
                                    <Label for="password_confirmation" class="text-sm font-semibold text-gray-700">Confirm New Password</Label>
                                    <div class="relative">
                                        <Input
                                            id="password_confirmation"
                                            :type="showConfirmPassword ? 'text' : 'password'"
                                            required
                                            autocomplete="new-password"
                                            v-model="form.password_confirmation"
                                            placeholder="Confirm new password"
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

                            <div class="flex gap-4">
                                <Button
                                    type="button"
                                    @click="prevStep"
                                    variant="outline"
                                    class="flex-1 h-12"
                                >
                                    <ChevronLeft class="w-4 h-4 mr-2" />
                                    Back
                                </Button>
                                <Button
                                    type="submit"
                                    :disabled="!isStepValid(3)"
                                    class="flex-1 h-12 bg-blue-600 hover:bg-blue-700"
                                >
                                    <LoaderCircle v-if="form.processing" class="w-5 h-5 animate-spin mr-2" />
                                    <span v-if="!form.processing">Reset Password</span>
                                    <span v-else>Resetting...</span>
                                </Button>
                            </div>
                        </form>

                        <!-- Back to Login Link -->
                        <div class="text-center mt-8 pt-6 border-t border-gray-100">
                            <p class="text-gray-600 text-sm mb-3">Remember your password?</p>
                            <TextLink
                                :href="route('login')"
                                class="text-blue-600 hover:text-blue-700 font-semibold text-sm"
                            >
                                Back to login →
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
