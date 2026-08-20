import React, { createContext, useContext, useState } from 'react';
import { toast } from 'react-toastify';

const CartContext = createContext();

export function CartProvider({ children }) {
    const [cartCount, setCartCount] = useState(0);

    const addToCart = (coffeeName) => {
        setCartCount(prevCount => prevCount + 1);

        toast.success(`Added ${coffeeName} to your cart!`, {
            position: "bottom-right",
            autoClose: 2000,
            hideProgressBar: true,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            icon: false,
            style: {
                backgroundColor: '#13100E',
                color: '#ECEBEB',
                border: '2px solid #c49a65',
                whiteSpace: 'nowrap',
                fontSize: '14px',
                fontWeight: '600',
            },
        });
    };

    return (
        <CartContext.Provider value={{ cartCount, addToCart }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    return useContext(CartContext);
}