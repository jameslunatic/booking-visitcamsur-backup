<script setup lang="ts">
import InputError from '@/components/InputError.vue';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/AuthLayout.vue';
import { useI18n } from '@/utils/i18n';
import { Head, useForm } from '@inertiajs/vue3';
import axios from 'axios';
import { LoaderCircle } from 'lucide-vue-next';
import { onMounted } from 'vue';

interface Props {
    token: string;
    email: string;
}

const props = defineProps<Props>();
const { t } = useI18n();

const form = useForm({
    token: props.token,
    email: props.email,
    password: '',
    password_confirmation: '',
});

const submit = () => {
    form.post(route('password.store'), {
        onFinish: () => {
            form.reset('password', 'password_confirmation');
        },
    });
};

const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;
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
    <AuthLayout :title="$t('authPages.resetPasswordTitle')" :description="$t('authPages.resetPasswordDescription')">
        <Head :title="$t('authPages.resetPasswordTitle')" />

        <form @submit.prevent="submit">
            <div class="grid gap-6">
                <div class="grid gap-2">
                    <Label for="email">{{ $t('authPages.email') }}</Label>
                    <Input id="email" type="email" name="email" autocomplete="email" v-model="form.email" class="mt-1 block w-full" readonly />
                    <InputError :message="form.errors.email" class="mt-2" />
                </div>

                <div class="grid gap-2">
                    <Label for="password">{{ $t('authPages.password') }}</Label>
                    <Input
                        id="password"
                        type="password"
                        name="password"
                        autocomplete="new-password"
                        v-model="form.password"
                        class="mt-1 block w-full"
                        autofocus
                        :placeholder="$t('authPages.passwordPlaceholder')"
                    />
                    <InputError :message="form.errors.password" />
                </div>

                <div class="grid gap-2">
                    <Label for="password_confirmation"> {{ $t('authPages.confirmPasswordTitle') }} </Label>
                    <Input
                        id="password_confirmation"
                        type="password"
                        name="password_confirmation"
                        autocomplete="new-password"
                        v-model="form.password_confirmation"
                        class="mt-1 block w-full"
                        :placeholder="$t('authPages.confirmPasswordPlaceholder')"
                    />
                    <InputError :message="form.errors.password_confirmation" />
                </div>

                <Button type="submit" class="mt-4 w-full" :disabled="form.processing">
                    <LoaderCircle v-if="form.processing" class="h-4 w-4 animate-spin" />
                    {{ $t('authPages.resetPasswordButton') }}
                </Button>
            </div>
        </form>
    </AuthLayout>
</template>
