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
import { ChevronLeft, Eye, EyeOff, LoaderCircle } from 'lucide-vue-next';
import { computed, onMounted, ref } from 'vue';

const { t } = useI18n();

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

const steps = computed(() => [
    { number: 1, title: t('authPages.sendOtp'), description: t('authPages.enterEmailToReceiveOtp') },
    { number: 2, title: t('authPages.verifyOtp'), description: t('authPages.enterOtpSentToEmail') },
    { number: 3, title: t('authPages.resetPassword'), description: t('authPages.createNewPassword') },
]);

const sendOtp = async () => {
    try {
        const response = await axios.post(`${API_BASE}/forgot-password/send-otp`, {
            email: form.email,
        });

        if (response.status === 200) {
            currentStep.value = 2;
        }
    } catch (error: any) {
        console.error('Error sending OTP:', error.response?.data);
        alert(error.response?.data?.message || t('authPages.failedToSendOtp'));
    }
};

const verifyOtp = async () => {
    try {
        const response = await axios.post(`${API_BASE}/forgot-password/verify-otp`, {
            email: form.email,
            otp: form.otp,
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
        alert(error.response?.data?.message || t('authPages.invalidOtp'));
    }
};

const resetPassword = async () => {
    try {
        const response = await axios.post(`${API_BASE}/forgot-password/reset-password`, {
            email: form.email,
            password: form.password,
            password_confirmation: form.password_confirmation,
            reset_token: form.reset_token,
        });

        if (response.status === 200) {
            window.location.href = '/login';
        }
    } catch (error: any) {
        console.error('Error resetting password:', error.response?.data);
        alert(error.response?.data?.message || t('authPages.failedToResetPassword'));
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
    <div class="relative min-h-screen overflow-hidden">
        <Head :title="$t('authPages.forgotPasswordPageTitle')" />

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
            <div class="hidden flex-col justify-center px-12 lg:flex lg:w-1/2 xl:px-64">
                <div class="max-w-lg">
                    <div class="mb-8">
                        <div class="flex items-center justify-center">
                            <img src="/images/logo_white.png" :alt="$t('authPages.logoAlt')" class="h-96 w-96" />
                        </div>

                        <p class="text-md mb-8 leading-relaxed text-white/90">
                            {{ $t('authPages.forgotPasswordDescription') }}
                        </p>
                    </div>

                    <div class="grid grid-cols-3 gap-4">
                        <div class="rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
                            <div class="mb-2 text-2xl">
                                <img src="/images/Mountains.svg" :alt="$t('authPages.mountainAdventures')" class="h-10 w-10" />
                            </div>
                            <p class="text-sm font-medium text-white">{{ $t('authPages.mountainAdventures') }}</p>
                        </div>
                        <div class="rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
                            <div class="mb-2 text-2xl">
                                <img src="/images/Beches.svg" :alt="$t('authPages.beachEscapes')" class="h-10 w-10" />
                            </div>
                            <p class="text-sm font-medium text-white">{{ $t('authPages.beachEscapes') }}</p>
                        </div>
                        <div class="rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
                            <div class="mb-2 text-2xl">
                                <img src="/images/What to do.svg" :alt="$t('authPages.activities')" class="h-10 w-10" />
                            </div>
                            <p class="text-sm font-medium text-white">{{ $t('authPages.activities') }}</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Right Side - Forgot Password Form -->
            <div class="flex w-full items-center justify-center px-6 py-12 lg:w-1/2">
                <div class="w-full max-w-md">
                    <!-- Mobile Logo -->
                    <div class="flex flex-col items-center justify-center text-center lg:hidden">
                        <img src="/images/logo_white.png" :alt="$t('authPages.logoAlt')" class="-mt-12 h-40 w-40" />
                    </div>

                    <!-- Forgot Password Card -->
                    <div class="relative rounded-3xl border border-white/50 bg-white/95 p-8 shadow-2xl backdrop-blur-xl">
                        <div class="absolute top-4 right-4 z-20">
                            <LanguageSelector />
                        </div>

                        <div class="mb-8 text-center">
                            <h3 class="text-md mt-7 mb-2 font-bold text-gray-900 md:text-2xl">{{ $t('authPages.resetYourPassword') }}</h3>
                            <p class="text-sm text-gray-600 md:text-base">{{ $t('authPages.followStepsToResetPassword') }}</p>
                        </div>

                        <!-- Stepper Progress -->
                        <div class="mb-8">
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
                                        :class="['mx-2 h-1 w-22 md:w-32', currentStep > step.number ? 'bg-blue-600' : 'bg-gray-200']"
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
                                <Label for="email" class="text-sm font-semibold text-gray-700">{{ $t('authPages.emailAddress') }}</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    required
                                    autofocus
                                    autocomplete="email"
                                    v-model="form.email"
                                    :placeholder="$t('authPages.enterEmailAddress')"
                                    class="h-12 w-full rounded-xl border-2 border-gray-200 px-4 transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                                />
                                <InputError :message="form.errors.email" />
                            </div>

                            <Button
                                type="button"
                                @click="sendOtp"
                                :disabled="!isStepValid(1)"
                                class="h-12 w-full rounded-xl bg-blue-600 font-semibold text-white shadow-lg transition-all duration-200 hover:bg-blue-700 hover:shadow-xl"
                            >
                                <LoaderCircle v-if="form.processing" class="mr-2 h-5 w-5 animate-spin" />
                                <span v-if="!form.processing">{{ $t('authPages.sendOtp') }}</span>
                                <span v-else>{{ $t('authPages.sendingOtp') }}</span>
                            </Button>
                        </div>

                        <!-- Step 2: Verify OTP -->
                        <div v-if="currentStep === 2" class="space-y-6">
                            <div class="space-y-2">
                                <Label for="otp" class="text-sm font-semibold text-gray-700">{{ $t('authPages.otpCode') }}</Label>
                                <Input
                                    id="otp"
                                    type="text"
                                    required
                                    autofocus
                                    maxlength="6"
                                    v-model="form.otp"
                                    :placeholder="$t('authPages.enterSixDigitOtp')"
                                    class="h-12 w-full rounded-xl border-2 border-gray-200 px-4 text-center font-mono text-lg transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                                />
                                <p class="text-center text-xs text-gray-500">{{ $t('authPages.otpSentToEmail', { email: form.email }) }}</p>
                            </div>

                            <div class="flex gap-4">
                                <Button type="button" @click="prevStep" variant="outline" class="h-12 flex-1">
                                    <ChevronLeft class="mr-2 h-4 w-4" />
                                    {{ $t('authPages.back') }}
                                </Button>
                                <Button
                                    type="button"
                                    @click="verifyOtp"
                                    :disabled="!isStepValid(2)"
                                    class="h-12 flex-1 bg-blue-600 hover:bg-blue-700"
                                >
                                    <LoaderCircle v-if="form.processing" class="mr-2 h-5 w-5 animate-spin" />
                                    <span v-if="!form.processing">{{ $t('authPages.verifyOtp') }}</span>
                                    <span v-else>{{ $t('authPages.verifying') }}</span>
                                </Button>
                            </div>
                        </div>

                        <!-- Step 3: Reset Password -->
                        <form v-if="currentStep === 3" class="space-y-6" @submit.prevent="resetPassword">
                            <div class="grid grid-cols-1 gap-6">
                                <div class="space-y-2">
                                    <Label for="password" class="text-sm font-semibold text-gray-700">{{ $t('authPages.newPassword') }}</Label>
                                    <div class="relative">
                                        <Input
                                            id="password"
                                            :type="showPassword ? 'text' : 'password'"
                                            required
                                            autocomplete="new-password"
                                            v-model="form.password"
                                            :placeholder="$t('authPages.enterNewPassword')"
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
                                        $t('authPages.confirmNewPassword')
                                    }}</Label>
                                    <div class="relative">
                                        <Input
                                            id="password_confirmation"
                                            :type="showConfirmPassword ? 'text' : 'password'"
                                            required
                                            autocomplete="new-password"
                                            v-model="form.password_confirmation"
                                            :placeholder="$t('authPages.confirmNewPasswordPlaceholder')"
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

                            <div class="flex gap-4">
                                <Button type="button" @click="prevStep" variant="outline" class="h-12 flex-1">
                                    <ChevronLeft class="mr-2 h-4 w-4" />
                                    {{ $t('authPages.back') }}
                                </Button>
                                <Button type="submit" :disabled="!isStepValid(3)" class="h-12 flex-1 bg-blue-600 hover:bg-blue-700">
                                    <LoaderCircle v-if="form.processing" class="mr-2 h-5 w-5 animate-spin" />
                                    <span v-if="!form.processing">{{ $t('authPages.resetPassword') }}</span>
                                    <span v-else>{{ $t('authPages.resetting') }}</span>
                                </Button>
                            </div>
                        </form>

                        <!-- Back to Login Link -->
                        <div class="mt-8 border-t border-gray-100 pt-6 text-center">
                            <p class="mb-3 text-sm text-gray-600">{{ $t('authPages.rememberPassword') }}</p>
                            <TextLink :href="route('login')" class="text-sm font-semibold text-blue-600 hover:text-blue-700">
                                {{ $t('authPages.backToLogin') }}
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
