//CartContext.tsx

import React, { createContext, useContext, useMemo, useState } from 'react';

export type CarItem = {
    id: number;
    name: string;
    price: number;
    image: string;
};

type CartContextValue = {
    items: CarItem[];
    itemsCount: number;
    addItem: (item: CarItem) => void;
    removeItem: (id: number) => void;
    clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [items, setItems] = useState<CarItem[]>([]);

    const addItem = (item: CarItem) => {
        setItems((prev) => (prev.find((i) => i.id === item.id) ? prev : [...prev, item]));
    };
    const removeItem = (id: number) => setItems((prev) => prev.filter((i) => i.id !== id));
    const clear = () => setItems([]);

    const value = useMemo<CartContextValue>(
        () => ({ items, itemsCount: items.length, addItem, removeItem, clear }),
        [items]
    );

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = (): CartContextValue => {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCart must be used within CartProvider');
    return ctx;
};