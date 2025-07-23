<script setup lang="ts">
import InputError from '@/components/InputError.vue';
import TextLink from '@/components/TextLink.vue';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthBase from '@/layouts/AuthLayout.vue';
import { Head, useForm } from '@inertiajs/vue3';
import { LoaderCircle, Eye, EyeOff } from 'lucide-vue-next';
import { ref } from 'vue';

defineProps<{
    status?: string;
    canResetPassword: boolean;
}>();

const form = useForm({
    email: '',
    password: '',
    remember: false,
});

const showPassword = ref(false);

const submit = () => {
    form.post(route('login'), {
        onFinish: () => form.reset('password'),
    });
};

const loginWithGoogle = () => {
    window.location.href = route('google.redirect');
};

const togglePasswordVisibility = () => {
    showPassword.value = !showPassword.value;
};
</script>

<template>
    <div class="min-h-screen relative overflow-hidden">
        <Head title="Log in - Visit CamSur" />

        <!-- Background Image -->
        <div class="absolute inset-0 z-0">
            <div class="w-full h-full bg-gradient-to-br from-blue-900/20 to-teal-900/20 relative">
                <img
                    src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                    alt="Beautiful mountain landscape"
                    class="w-full h-full object-cover"
                />
                <div class="absolute inset-0 bg-gradient-to-r from-blue-900/30 via-transparent to-blue-900/50"></div>
            </div>
        </div>

        <!-- Content -->
        <div class="relative z-10 min-h-screen flex">
            <!-- Left Side - Hero Content -->
            <div class="hidden lg:flex lg:w-1/2 flex-col justify-center px-12 xl:px-24">
                <div class="max-w-lg">
                    <div class="mb-8">
                        <div class="flex items-center space-x-3 mb-6">
                            <div class="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/30">
                                <span class="text-white font-bold text-lg">VC</span>
                            </div>
                            <div>
                                <h1 class="text-2xl font-bold text-white">Visit CamSur</h1>
                                <p class="text-white/80 text-sm">Your Gateway to Adventure</p>
                            </div>
                        </div>

                        <h2 class="text-5xl font-bold text-white mb-6 leading-tight">
                            DISCOVER
                            <br />
                            <span class="text-blue-300">CAMARINES SUR</span>
                        </h2>

                        <p class="text-xl text-white/90 mb-8 leading-relaxed">
                            From pristine beaches to thrilling adventures, experience the natural beauty and rich culture of CamSur. Book your perfect getaway today.
                        </p>
                    </div>

                    <div class="grid grid-cols-3 gap-4">
                        <div class="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                            <div class="text-2xl mb-2">🏔️</div>
                            <p class="text-white text-sm font-medium">Mountain Adventures</p>
                        </div>
                        <div class="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                            <div class="text-2xl mb-2">🏖️</div>
                            <p class="text-white text-sm font-medium">Beach Escapes</p>
                        </div>
                        <div class="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                            <div class="text-2xl mb-2">🎯</div>
                            <p class="text-white text-sm font-medium">Activities</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Right Side - Login Form -->
            <div class="w-full lg:w-1/2 flex items-center justify-center px-6 py-12">
                <div class="w-full max-w-md">
                    <!-- Mobile Logo -->
                    <div class="lg:hidden text-center mb-8">
                        <div class="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4 border border-white/30">
                            <span class="text-white font-bold text-xl">VC</span>
                        </div>
                        <h1 class="text-2xl font-bold text-white mb-2">Visit CamSur</h1>
                        <p class="text-white/80">Sign in to start your adventure</p>
                    </div>

                    <!-- Login Card -->
                    <div class="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-8">
                        <div class="text-center mb-8">
                            <h3 class="text-2xl font-bold text-gray-900 mb-2">Welcome Back!</h3>
                            <p class="text-gray-600">Sign in to continue your journey</p>
                        </div>

                        <!-- Status Message -->
                        <div v-if="status" class="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl">
                            <p class="text-sm font-medium text-green-700 text-center">{{ status }}</p>
                        </div>

                        <!-- Google Sign In -->
                        <Button
                            type="button"
                            @click="loginWithGoogle"
                            class="w-full h-12 bg-white border-2 border-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 mb-6 shadow-sm cursor-pointer"
                        >
                            <svg class="w-5 h-5 mr-3" viewBox="0 0 24 24">
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                            </svg>
                            Continue with Google
                        </Button>

                        <!-- Divider -->
                        <div class="relative mb-6">
                            <div class="absolute inset-0 flex items-center">
                                <div class="w-full border-t border-gray-200"></div>
                            </div>
                            <div class="relative flex justify-center text-sm">
                                <span class="px-4 bg-white text-gray-500 font-medium">Or continue with email</span>
                            </div>
                        </div>

                        <!-- Email/Password Form -->
                        <form @submit.prevent="submit" class="space-y-6">
                            <!-- Email Field -->
                            <div class="space-y-2">
                                <Label for="email" class="text-sm font-semibold text-gray-700">Email Address</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    required
                                    autofocus
                                    :tabindex="1"
                                    autocomplete="email"
                                    v-model="form.email"
                                    placeholder="Enter your email"
                                    class="w-full h-12 px-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                                />
                                <InputError :message="form.errors.email" />
                            </div>

                            <!-- Password Field -->
                            <div class="space-y-2">
                                <div class="flex items-center justify-between">
                                    <Label for="password" class="text-sm font-semibold text-gray-700">Password</Label>
                                    <TextLink
                                        v-if="canResetPassword"
                                        :href="route('password.request')"
                                        class="text-sm text-blue-600 hover:text-blue-700 font-medium"
                                        :tabindex="5"
                                    >
                                        Forgot password?
                                    </TextLink>
                                </div>
                                <div class="relative">
                                    <Input
                                        id="password"
                                        :type="showPassword ? 'text' : 'password'"
                                        required
                                        :tabindex="2"
                                        autocomplete="current-password"
                                        v-model="form.password"
                                        placeholder="Enter your password"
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

                            <!-- Remember Me -->
                            <div class="flex items-center">
                                <Label for="remember" class="flex items-center space-x-3 cursor-pointer">
                                    <Checkbox
                                        id="remember"
                                        v-model="form.remember"
                                        :tabindex="3"
                                        class="w-5 h-5 text-blue-600 border-2 border-gray-300 rounded focus:ring-2 focus:ring-blue-200"
                                    />
                                    <span class="text-sm text-gray-700">Keep me signed in</span>
                                </Label>
                            </div>

                            <!-- Sign In Button -->
                            <Button
                                type="submit"
                                class="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl"
                                :tabindex="4"
                                :disabled="form.processing"
                            >
                                <LoaderCircle v-if="form.processing" class="w-5 h-5 animate-spin mr-2" />
                                <span v-if="!form.processing">Sign In</span>
                                <span v-else>Signing In...</span>
                            </Button>
                        </form>

                        <!-- Sign Up Link -->
                        <div class="text-center mt-8 pt-6 border-t border-gray-100">
                            <p class="text-gray-600 text-sm mb-3">Don't have an account?</p>
                            <TextLink
                                :href="route('register')"
                                :tabindex="6"
                                class="text-blue-600 hover:text-blue-700 font-semibold text-sm"
                            >
                                Create your free account →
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