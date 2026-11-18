import { computed, ref, watch } from 'vue';

export interface SeasonalTag {
    id: number;
    name: string;
    slug: string;
    description: string;
    color: string;
    type: string;
    is_active: boolean;
    created_at: string;
    updated_at: string;
    pivot: {
        taggable_type: string;
        taggable_id: number;
        tag_id: number;
    };
}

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
    cartItemId?: string;
    seasonal_tags: SeasonalTag[];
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
    const addToCart = (item: Omit<CartItem, 'quantity' | 'cartItemId'>) => {
        // Always add as a separate entry instead of merging
        const cartItemId = `${item.id}-${item.date || 'no-date'}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        cartItems.value.push({ ...item, quantity: 1, cartItemId });
    };

    const removeFromCart = (itemId: string, date?: string, cartItemId?: string) => {
        let index = -1;

        if (cartItemId) {
            // Remove by unique cartItemId (preferred method)
            index = cartItems.value.findIndex((item) => item.cartItemId === cartItemId);
        } else {
            // Fallback: remove by id and date (for backward compatibility)
            index = cartItems.value.findIndex((item) => item.id === itemId && item.date === date);
        }

        if (index !== -1) {
            cartItems.value.splice(index, 1);
        }
    };

    // Remove every cart entry of one package (the same package can be in the cart on several dates).
    const removeAllById = (itemId: string) => {
        cartItems.value = cartItems.value.filter((item) => item.id !== itemId);
    };

    const updateQuantity =(itemId: string, quantity: number, date?: string) => {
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
        // return cartItems.value.reduce((total, item) => total + item.price * item.quantity, 0);
        return cartItems.value.reduce((total, item) => {
            const pax = Number(item.pax) || 0;
            const pricePerPerson = Number(item.price) || 0;
            const qty = Number(item.quantity) || 0;
            return total + pricePerPerson * pax * qty;
        }, 0);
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
        removeAllById,
        updateQuantity,
        clearCart,
        getCartItemCount,
        getCartTotal,
        getCartItems,
        toggleCart,
        closeCart,
    };
}
