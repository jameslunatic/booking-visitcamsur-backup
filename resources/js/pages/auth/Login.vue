<script setup lang="ts">
import InputError from '@/components/InputError.vue';
import { initializeApp } from "firebase/app";
import { getAuth, onAuthStateChanged, GoogleAuthProvider, signInWithRedirect, getRedirectResult } from "firebase/auth";
import TextLink from '@/components/TextLink.vue';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Head, useForm } from '@inertiajs/vue3';
import { LoaderCircle, Eye, EyeOff } from 'lucide-vue-next';
import { onMounted, ref } from 'vue';
import axios from 'axios';
defineProps<{
    status?: string;
    canResetPassword: boolean;
}>();

const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

const form = useForm({
    username: '',
    password: '',
    remember: false,
    errors: {
        username: '',
        password: '',
    },
});

const showPassword = ref(false);
const isLoading = ref(false);
const submit = async () => {
    isLoading.value = true;

    try {
        const res = await axios.post(`${API_BASE}/login`, {
            username: form.username,
            password: form.password,
        });

        if (res && res.status === 200) {
            localStorage.setItem('token', res.data.token);
            axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
            window.location.href = '/';
        }
    } catch (error: any) {
        const message = error.response?.data?.errors?.error?.[0] || error.response?.data?.message || 'Invalid credentials';
        form.errors.username = message;
        form.password = '';
    } finally {
        isLoading.value = false;
    }
};


const firebaseConfig = {
  apiKey: "AIzaSyC1BztU_7i7hYSqumKdbAkPKDhNhrHkugA",
  authDomain: "visit-camsur-fb423.firebaseapp.com",
  projectId: "visit-camsur-fb423",
  storageBucket: "visit-camsur-fb423.firebasestorage.app",
  messagingSenderId: "169423623556",
  appId: "1:169423623556:web:644c68d2b4d0617e9a79d1",
  measurementId: "G-P1QFD219BQ"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
provider.addScope('https://www.googleapis.com/auth/contacts.readonly');
auth.languageCode = 'it';

const loginWithGoogle = async () => {
    signInWithRedirect(auth, provider);
};

 

console.log(getRedirectResult(auth));

const togglePasswordVisibility = () => {
    showPassword.value = !showPassword.value;
};

async function handleFirebaseUser(user: any) {
    if (!user) return;

    try {
        // Force refresh to get a fresh ID token
        const idToken = await getIdToken(user, true);

        // POST the Firebase ID token to backend to exchange for app token
        const res = await axios.post(`${API_BASE}/google-auth`, {
            id_token: idToken,
            email: user.email,
        });

        if (res && res.status === 200) {
            const appToken = res.data.token || res.data.access_token || res.data.data?.token;
            if (appToken) {
                localStorage.setItem('token', appToken);
                axios.defaults.headers.common['Authorization'] = `Bearer ${appToken}`;
                window.location.href = '/';
                return;
            }
        }

        console.error('Unexpected response from google-auth:', res?.data);
    } catch (err: any) {
        console.error('Error exchanging Firebase token with backend:', err?.response || err);
    }
}

async function redirectIfAuthenticated() {
    const token = localStorage.getItem('token');
    console.log(token);
    if (!token) return;
    try {
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        const res = await axios.get(`${API_BASE}/user`);
        console.log("Redirected");
        
        if (res && res.status === 200) {
            window.location.href = '/';
        }
    } catch {
        console.log("Nastuck");
    }
}

import { getIdToken } from "firebase/auth";

async function redirectGoogleAuth() {
    const token = localStorage.getItem('token');

    onAuthStateChanged(auth, async (user) => {
        if (user) {
            console.log("✅ User is logged in:", user);
            // Handle exchanging token with backend and redirect
            await handleFirebaseUser(user);

            localStorage.setItem("firebaseUser", JSON.stringify(user));
        } else {
            console.log("🚫 No user is logged in.");
            localStorage.removeItem("firebaseUser");
            localStorage.removeItem("googleAccessToken");
        }
    });
}

onMounted(() => {
    redirectGoogleAuth();
  getRedirectResult(auth)
    .then((result) => {
            if (result) {
                const credential = GoogleAuthProvider.credentialFromResult(result);
                const token = credential?.accessToken;
                const user = result.user;

                if (token) localStorage.setItem('googleAccessToken', token);
                if (user) {
                        localStorage.setItem('firebaseUser', JSON.stringify(user));
                        // Exchange token with backend and redirect
                        handleFirebaseUser(user);
                }
            } else {
                console.log('No redirect result — probably first visit or already processed.');
                console.log(result);
                redirectIfAuthenticated();
            }
    })
    .catch((error) => {
      console.error("Redirect error:", error);
    });
});

</script>

<template>
    <div class="min-h-screen relative overflow-hidden">
        <Head title="Log in - Visit CamSur" />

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
            <div class="hidden lg:flex flex-col justify-center mx-auto px-12 ">
                <div class="max-w-lg">
                    <div class="mb-8">
                        <div class="flex justify-center items-center">
                            <img src="/images/logo_white.png" alt="Visit CamSur Logo" class="w-96 h-96" />
                        </div>

                        <p class="text-md text-white/90 mb-8 leading-relaxed">
                            From pristine beaches to thrilling adventures, experience the natural beauty and rich culture of CamSur. Book your perfect getaway today.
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

            <!-- Right Side - Login Form -->
            <div class="w-full lg:w-1/2 flex items-center justify-center px-6 py-12">
                <div class="w-full max-w-md">
                    <!-- Mobile Logo -->
                    <div class="flex flex-col justify-center items-center lg:hidden text-center">
                        <img src="/images/logo_white.png" alt="Visit CamSur Logo" class="w-40 h-40 -mt-12" />
                    </div>

                    <!-- Login Card -->
                    <div class="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-8">
                        <div class="text-center mb-8">
                            <h3 class="text-md md:text-2xl font-bold text-gray-900 mb-2">Welcome Back!</h3>
                            <p class="text-gray-600 text-sm md:text-base">Sign in to continue your journey</p>
                        </div>

                        <!-- Status Message -->
                        <div v-if="status" class="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl">
                            <p class="text-sm font-medium text-green-700 text-center">{{ status }}</p>
                        </div>

                        <!-- Google Sign In -->
                        <Button
                            type="button"
                            @click="loginWithGoogle"
                            class="w-full h-12 bg-white border-2 border-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 mb-6 shadow-sm cursor-pointer text-sm md:text-base"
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
                                <span class="px-4 bg-white text-gray-500 font-medium rounded-xl text-xs">Or continue with username</span>
                            </div>
                        </div>

                        <!-- Email/Password Form -->
                        <form @submit.prevent="submit" class="space-y-6">
                            <!-- Email Field -->
                            <div class="space-y-2">
                                <Label for="username" class="text-sm font-semibold text-gray-700">Username</Label>
                                <Input
                                    id="username"
                                    type="text"
                                    required
                                    autofocus
                                    :tabindex="1"
                                    autocomplete="email"
                                    v-model="form.username"
                                    placeholder="Enter your username"
                                    class="w-full h-12 px-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                                    :class="{ 'border-red-500': form.errors.username }"
                                />
                                <InputError :message="form.errors.username" class="text-red-500 text-xs" />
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
                                        :class="{ 'border-red-500': form.errors.password }"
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
                                <InputError :message="form.errors.password" class="text-red-500 text-xs" />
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
                                :disabled="isLoading"
                            >
                                <LoaderCircle v-if="isLoading" class="w-5 h-5 animate-spin mr-2" />
                                <span v-if="!isLoading">Sign In</span>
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
