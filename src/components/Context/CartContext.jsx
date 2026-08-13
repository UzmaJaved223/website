import React, { createContext, useState } from "react";

export const cartContext = createContext();

const CartContext = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    const addItemsToCart = (item) => {
        setCartItems((prevItems) => {
            const itemIndex = prevItems.findIndex(
                (product) => product.id === item.id
            );
            if (itemIndex === -1) {
                return [...prevItems, { ...item, quantity: 1 }];
            }
            return prevItems.map((product, index) =>
                index === itemIndex
                    ? { ...product, quantity: product.quantity + 1 }
                    : product
            );
        });
    };

    const removeItemFromCart = (id) => {
        setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
    };

    const increaseQty = (id) => {
        setCartItems((prevItems) =>
            prevItems.map((item) =>
                item.id === id ? { ...item, quantity: item.quantity + 1 } : item
            )
        );
    };

    const decreaseQty = (id) => {
        setCartItems((prevItems) =>
            prevItems
                .map((item) =>
                    item.id === id ? { ...item, quantity: item.quantity - 1 } : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    return (
        <cartContext.Provider
            value={{
                cartItems,addItemsToCart,removeItemFromCart,increaseQty,decreaseQty,
            }}
        >
            {children}
        </cartContext.Provider>
    );
};

export default CartContext;