import { ref } from 'vue';

export interface Toast {
    id: string;
    title: string;
    message: string;
    duration?: number;
}

const toasts = ref<Toast[]>([]);

export function useToast() {
    const addToast = (toast: Omit<Toast, 'id'>) => {
        const id = Math.random().toString(36).substr(2, 9);
        toasts.value.push({ ...toast, id });
    };

    const removeToast = (id: string) => {
        const index = toasts.value.findIndex(toast => toast.id === id);
        if (index !== -1) {
            toasts.value.splice(index, 1);
        }
    };

    const showSuccess = (message: string, title = 'Success') => {
        addToast({ title, message, duration: 3000 });
    };

    const showError = (message: string, title = 'Error') => {
        addToast({ title, message, duration: 4000 });
    };

    const showInfo = (message: string, title = 'Info') => {
        addToast({ title, message, duration: 3000 });
    };

    return {
        toasts,
        addToast,
        removeToast,
        showSuccess,
        showError,
        showInfo,
    };
}
