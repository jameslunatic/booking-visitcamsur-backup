import { computed, ref, watch } from 'vue';

export interface CartItem {
    id: string;
    title: string;
    image: string;
    price: number;
    pax: number;
    date?: string;
    adult?: number;
    child?: number;
    senior?: number;
    quantity: number;
    type: 'tour_package' | 'accommodation' | 'experience';
}

const cartItems = ref<CartItem[]>([]);
const isCartOpen = ref(false);

// Load cart from localStorage on initialization
if (typeof window !== 'undefined') {
    const savedCart = localStorage.getItem('tripCart');
    if (savedCart) {
        try {
            cartItems.value = JSON.parse(savedCart);
        } catch (e) {
            console.error('Failed to parse saved cart:', e);
            cartItems.value = [];
        }
    }
}

// Save cart to localStorage whenever it changes
watch(
    cartItems,
    (newItems) => {
        if (typeof window !== 'undefined') {
            localStorage.setItem('tripCart', JSON.stringify(newItems));
        }
    },
    { deep: true },
);

export function useCart() {
    const addToCart = (item: Omit<CartItem, 'quantity'>) => {
        const existingItemIndex = cartItems.value.findIndex((cartItem) => cartItem.id === item.id && cartItem.date === item.date);

        if (existingItemIndex !== -1) {
            // Update existing item
            cartItems.value[existingItemIndex].quantity += 1;
        } else {
            // Add new item
            cartItems.value.push({ ...item, quantity: 1 });
        }
    };

    const removeFromCart = (itemId: string, date?: string) => {
        const index = cartItems.value.findIndex((item) => item.id === itemId && item.date === date);
        if (index !== -1) {
            cartItems.value.splice(index, 1);
        }
    };

    const updateQuantity = (itemId: string, quantity: number, date?: string) => {
        const item = cartItems.value.find((item) => item.id === itemId && item.date === date);
        if (item) {
            if (quantity <= 0) {
                removeFromCart(itemId, date);
            } else {
                item.quantity = quantity;
            }
        }
    };

    const clearCart = () => {
        cartItems.value = [];
    };

    const getCartItemCount = computed(() => {
        return cartItems.value.reduce((total, item) => total + item.quantity, 0);
    });

    const getCartTotal = computed(() => {
        return cartItems.value.reduce((total, item) => total + item.price * item.quantity, 0);
    });

    const getCartItems = computed(() => cartItems.value);

    const toggleCart = () => {
        isCartOpen.value = !isCartOpen.value;
    };

    const closeCart = () => {
        isCartOpen.value = false;
    };

    return {
        cartItems,
        isCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartItemCount,
        getCartTotal,
        getCartItems,
        toggleCart,
        closeCart,
    };
}
