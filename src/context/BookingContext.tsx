import React, { createContext, useContext, useState } from 'react';

export type BookingEvent = {
  id: string;
  title: string;
  price: number;
  date: string;
  time: string;
  location: string;
  image: string;
};

export type CartItem = BookingEvent & {
  quantity: number;
};

type BookingContextType = {
  cart: CartItem[];
  addToCart: (event: BookingEvent, quantity?: number) => void;
  removeFromCart: (eventId: string) => void;
  calculateTotal: () => number;
  clearCart: () => void;
  updateQuantity: (eventId: string, quantity: number) => void;
  getCartCount: () => number;
};

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (event: BookingEvent, quantity: number = 1) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === event.id);

      if (existingItem) {
        // Prevent duplicate entries - just update quantity
        return prevCart.map((item) =>
          item.id === event.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // Add new item to cart
        return [...prevCart, { ...event, quantity }];
      }
    });
  };

  const removeFromCart = (eventId: string) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.id !== eventId)
    );
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const clearCart = () => {
    setCart([]);
  };

  const updateQuantity = (eventId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(eventId);
    } else {
      setCart((prevCart) =>
        prevCart.map((item) =>
          item.id === eventId ? { ...item, quantity } : item
        )
      );
    }
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <BookingContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        calculateTotal,
        clearCart,
        updateQuantity,
        getCartCount,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBookingCart = () => {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error('useBookingCart must be used within a BookingProvider');
  }
  return context;
};
