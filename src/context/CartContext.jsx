import React, { createContext, useState } from 'react';

// 1. Create the context
export const CartContext = createContext();

// 2. Create the provider component
export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    // CRUD: Add to Cart
    const addToCart = (item) => {
        const existingItem = cartItems.find((cartItem) => cartItem.id === item.id);
        if (existingItem) {
            setCartItems(
                cartItems.map((cartItem) =>
                    cartItem.id === item.id
                        ? { ...cartItem, quantity: cartItem.quantity + 1 }
                        : cartItem
                )
            );
        } else {
            setCartItems([...cartItems, { ...item, quantity: 1 }]);
        }
    };

    // CRUD: Delete from Cart
    const deleteFromCart = (id) => {
        setCartItems(cartItems.filter((item) => item.id !== id));
    };

    // CRUD: Cancel Order (Clear Cart)
    const cancelOrder = () => {
        setCartItems([]);
    };

    // CRUD: Place Order (Clear cart and show message)
    const placeOrder = () => {
        alert('Order Placed Successfully!');
        setCartItems([]);
    };

    // Helper: Calculate Total Price
    const getTotalPrice = () => {
        return cartItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
    };

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                deleteFromCart,
                cancelOrder,
                placeOrder,
                getTotalPrice,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};