<script setup lang="ts">
import InputError from '@/components/InputError.vue';
import LanguageSelector from '@/components/LanguageSelector.vue';
import TextLink from '@/components/TextLink.vue';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useI18n } from '@/utils/i18n';
import { Head, useForm } from '@inertiajs/vue3';
import axios from 'axios';
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup } from 'firebase/auth';
import { Eye, EyeOff, LoaderCircle } from 'lucide-vue-next';
import { onMounted, ref } from 'vue';
const { t } = useI18n();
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
        const message = error.response?.data?.errors?.error?.[0] || error.response?.data?.message || t('authPages.invalidCredentials');
        form.errors.username = message;
        form.password = '';
    } finally {
        isLoading.value = false;
    }
};
const firebaseConfig = {
    apiKey: 'AIzaSyC1BztU_7i7hYSqumKdbAkPKDhNhrHkugA',
    authDomain: 'visit-camsur-fb423.firebaseapp.com',
    projectId: 'visit-camsur-fb423',
    storageBucket: 'visit-camsur-fb423.firebasestorage.app',
    messagingSenderId: '169423623556',
    appId: '1:169423623556:web:644c68d2b4d0617e9a79d1',
    measurementId: 'G-P1QFD219BQ',
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

auth.useDeviceLanguage();

const loginWithGoogle = async () => {
    const result = await signInWithPopup(auth, provider);
    const idToken = await result.user.getIdToken();

    const res = await axios.post(`${API_BASE}/google-auth`, {
        headers: { Accept: 'application/json' },
        id_token: idToken,
        is_web: 1,
    });
    if (res.status === 200 || res.statusText === 'OK') {
        localStorage.setItem('token', res.data.token);
        axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
        window.location.href = '/';
    }

    // The result is available immediately in the same function
    const user = result.user;

    console.log('Sign-in successful via Popup!', result);
};

async function checkRedirect() {
    onAuthStateChanged(auth, (user) => {
        if (user) {
            // User is signed in, see docs for a list of available properties
            // https://firebase.google.com/docs/reference/js/firebase.User
            const uid = user.uid;
            // ... Update your Vue/app state with the user object
            console.log('User is signed in:', user);
        } else {
            // User is signed out
            // ... Clear your Vue/app state
            console.log('User is signed out.');
        }
    });
}
// console.log(getRedirectResult(auth));

const togglePasswordVisibility = () => {
    showPassword.value = !showPassword.value;
};

async function redirectIfAuthenticated() {
    const token = localStorage.getItem('token');
    if (!token) return;
    try {
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        const res = await axios.get(`${API_BASE}/user`);
        console.log('Redirected');

        if (res && res.status === 200) {
            window.location.href = '/';
        }
    } catch {
        console.log('Nastuck');
    }
}
onMounted(() => {
    redirectIfAuthenticated();
    checkRedirect();
});
// onMounted(() => {
//   getRedirectResult(auth)
//     .then((result) => {
//         // result can be null according to types; ensure it's present before using it
//         if (!result) {
//             redirectIfAuthenticated();
//             return;
//         }

//         const credential = GoogleAuthProvider.credentialFromResult(result);
//         const token = credential?.accessToken;
//         const user = result.user;

//         if (token) localStorage.setItem('googleAccessToken', token);
//         if (user) localStorage.setItem('firebaseUser', JSON.stringify(user));

//         redirectIfAuthenticated();
//     })
//     .catch((error) => {
//       console.error("Redirect error:", error);
//     });
// });
</script>

<template>
    <div class="relative min-h-screen overflow-hidden">
        <Head :title="`${$t('authPages.loginTitle')} - Visit CamSur`" />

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
            <div class="mx-auto hidden flex-col justify-center px-12 lg:flex">
                <div class="max-w-lg">
                    <div class="mb-8">
                        <div class="flex items-center justify-center">
                            <img src="/images/logo_white.png" :alt="$t('authPages.logoAlt')" class="h-96 w-96" />
                        </div>
                        <p class="text-md mb-8 leading-relaxed text-white/90">
                            {{ $t('authPages.loginDescription') }}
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

            <!-- Right Side - Login Form -->
            <div class="flex w-full items-center justify-center px-6 py-12 lg:w-1/2">
                <div class="w-full max-w-md">
                    <!-- Mobile Logo -->
                    <div class="flex flex-col items-center justify-center text-center lg:hidden">
                        <img src="/images/logo_white.png" :alt="$t('authPages.logoAlt')" class="-mt-12 h-40 w-40" />
                    </div>

                    <!-- Login Card -->
                    <div class="relative rounded-3xl border border-white/50 bg-white/95 p-8 shadow-2xl backdrop-blur-xl">
                        <div class="absolute top-4 right-4 z-20">
                            <LanguageSelector />
                        </div>

                        <div class="mb-8 text-center">
                            <h3 class="text-md mt-7 mb-2 font-bold text-gray-900 md:text-2xl">{{ $t('authPages.welcomeBack') }}</h3>
                            <p class="text-sm text-gray-600 md:text-base">{{ $t('authPages.signInPrompt') }}</p>
                        </div>

                        <!-- Status Message -->
                        <div v-if="status" class="mb-6 rounded-xl border border-green-200 bg-green-50 p-4">
                            <p class="text-center text-sm font-medium text-green-700">{{ status }}</p>
                        </div>

                        <!-- Google Sign In -->
                        <Button
                            type="button"
                            @click="loginWithGoogle"
                            class="mb-6 h-12 w-full cursor-pointer rounded-xl border-2 border-gray-200 bg-white text-sm font-semibold text-gray-700 shadow-sm transition-all duration-200 hover:border-gray-300 hover:bg-gray-50 md:text-base"
                        >
                            <svg class="mr-3 h-5 w-5" viewBox="0 0 24 24">
                                <path
                                    fill="#4285F4"
                                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                />
                                <path
                                    fill="#34A853"
                                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                />
                                <path
                                    fill="#FBBC05"
                                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                />
                                <path
                                    fill="#EA4335"
                                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                />
                            </svg>
                            {{ $t('authPages.continueGoogle') }}
                        </Button>

                        <!-- Divider -->
                        <div class="relative mb-6">
                            <div class="absolute inset-0 flex items-center">
                                <div class="w-full border-t border-gray-200"></div>
                            </div>
                            <div class="relative flex justify-center text-sm">
                                <span class="rounded-xl bg-white px-4 text-xs font-medium text-gray-500">{{ $t('authPages.orUsername') }}</span>
                            </div>
                        </div>

                        <!-- Email/Password Form -->
                        <form @submit.prevent="submit" class="space-y-6">
                            <!-- Email Field -->
                            <div class="space-y-2">
                                <Label for="username" class="text-sm font-semibold text-gray-700">{{ $t('authPages.username') }}</Label>
                                <Input
                                    id="username"
                                    type="text"
                                    required
                                    autofocus
                                    :tabindex="1"
                                    autocomplete="email"
                                    v-model="form.username"
                                    :placeholder="$t('authPages.enterUsername')"
                                    class="h-12 w-full rounded-xl border-2 border-gray-200 px-4 transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                                    :class="{ 'border-red-500': form.errors.username }"
                                />
                                <InputError :message="form.errors.username" class="text-xs text-red-500" />
                            </div>

                            <!-- Password Field -->
                            <div class="space-y-2">
                                <div class="flex items-center justify-between">
                                    <Label for="password" class="text-sm font-semibold text-gray-700">{{ $t('authPages.password') }}</Label>
                                    <TextLink
                                        v-if="canResetPassword"
                                        :href="route('password.request')"
                                        class="text-sm font-medium text-blue-600 hover:text-blue-700"
                                        :tabindex="5"
                                    >
                                        {{ $t('authPages.forgotPassword') }}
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
                                        :placeholder="$t('authPages.enterPassword')"
                                        class="h-12 w-full rounded-xl border-2 border-gray-200 pr-12 pl-4 transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                                        :class="{ 'border-red-500': form.errors.password }"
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
                                <InputError :message="form.errors.password" class="text-xs text-red-500" />
                            </div>

                            <!-- Remember Me -->
                            <div class="flex items-center">
                                <Label for="remember" class="flex cursor-pointer items-center space-x-3">
                                    <Checkbox
                                        id="remember"
                                        v-model="form.remember"
                                        :tabindex="3"
                                        class="h-5 w-5 rounded border-2 border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-200"
                                    />
                                    <span class="text-sm text-gray-700">{{ $t('authPages.keepSignedIn') }}</span>
                                </Label>
                            </div>

                            <!-- Sign In Button -->
                            <Button
                                type="submit"
                                class="h-12 w-full rounded-xl bg-blue-600 font-semibold text-white shadow-lg transition-all duration-200 hover:bg-blue-700 hover:shadow-xl"
                                :tabindex="4"
                                :disabled="isLoading"
                            >
                                <LoaderCircle v-if="isLoading" class="mr-2 h-5 w-5 animate-spin" />
                                <span v-if="!isLoading">{{ $t('authPages.signIn') }}</span>
                                <span v-else>{{ $t('authPages.signingIn') }}</span>
                            </Button>
                        </form>

                        <!-- Sign Up Link -->
                        <div class="mt-8 border-t border-gray-100 pt-6 text-center">
                            <p class="mb-3 text-sm text-gray-600">{{ $t('authPages.noAccount') }}</p>
                            <TextLink :href="route('register')" :tabindex="6" class="text-sm font-semibold text-blue-600 hover:text-blue-700">
                                {{ $t('authPages.createFreeAccount') }}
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
