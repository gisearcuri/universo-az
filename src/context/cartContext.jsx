import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

const STORAGE_KEY = "universoAZ_cart";

    export function CartProvider({ children }) {
    // Recuperar el carrito guardado en localStorage
    const [cartItems, setCartItems] = useState(() => {
        try {
        const savedCart = localStorage.getItem(STORAGE_KEY);
        return savedCart ? JSON.parse(savedCart) : [];
        } catch {
        return [];
        }
    });

    // Guardar los cambios del carrito en localStorage
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    }, [cartItems]);

    // Agregar un producto
    const addToCart = (product) => {
        setCartItems((currentItems) => {
        const existingProduct = currentItems.find(
            (item) => item.id === product.id
        );

        if (existingProduct) {
            return currentItems.map((item) =>
            item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            );
        }

        return [...currentItems, { ...product, quantity: 1 }];
        });
    };

    // Eliminar un producto
    const removeFromCart = (productId) => {
        setCartItems((currentItems) =>
        currentItems.filter((item) => item.id !== productId)
        );
    };

    // Modificar la cantidad
    const updateQuantity = (productId, quantity) => {
        if (quantity <= 0) {
        removeFromCart(productId);
        return;
        }

        setCartItems((currentItems) =>
        currentItems.map((item) =>
            item.id === productId ? { ...item, quantity } : item
        )
        );
    };

    // Vaciar el carrito
    const clearCart = () => {
        setCartItems([]);
    };

    // Calcular cantidad total de unidades
    const totalItems = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    // Calcular importe total
    const totalPrice = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <CartContext.Provider
        value={{
            cartItems,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            totalItems,
            totalPrice,
        }}
        >
        {children}
        </CartContext.Provider>
    );
    }

    // Hook personalizado para acceder al carrito
    export function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error("useCart debe utilizarse dentro de CartProvider");
    }

    return context;
}