import React, { createContext, useContext, useState } from 'react';

export type Event = {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  price: number;
  image: string;
  category: string;
  availableSeats: number;
};

export type CartItem = Event & {
  quantity: number;
};

type EventContextType = {
  events: Event[];
  cart: CartItem[];
  addToCart: (event: Event, quantity: number) => void;
  removeFromCart: (eventId: string) => void;
  updateCartQuantity: (eventId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  addEvent: (event: Omit<Event, 'id'>) => void;
};

const EventContext = createContext<EventContextType | undefined>(undefined);

export const EventProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [events, setEvents] = useState<Event[]>([
    {
      id: '1',
      title: 'React Conference 2025',
      description: 'Join leading React developers for talks, workshops, and networking opportunities.',
      date: '15-05-2025',
      time: '09:00 AM',
      location: 'Bangalore, India',
      price: 299,
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop',
      category: 'Technology',
      availableSeats: 500,
    },
    {
      id: '2',
      title: 'Web Design Workshop',
      description: 'Learn modern web design principles and best practices from industry experts.',
      date: '20-04-2025',
      time: '02:00 PM',
      location: 'Mumbai, India',
      price: 149,
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop',
      category: 'Design',
      availableSeats: 80,
    },
    {
      id: '3',
      title: 'JavaScript Masterclass',
      description: 'Deep dive into advanced JavaScript concepts and modern ES6+ features.',
      date: '10-06-2025',
      time: '10:00 AM',
      location: 'Delhi, India',
      price: 199,
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop',
      category: 'Technology',
      availableSeats: 120,
    },
    {
      id: '4',
      title: 'UX/UI Design Summit',
      description: 'Explore the latest trends in user experience and interface design.',
      date: '05-07-2025',
      time: '01:00 PM',
      location: 'Pune, India',
      price: 249,
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop',
      category: 'Design',
      availableSeats: 200,
    },
  ]);

  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (event: Event, quantity: number) => {
    const existingItem = cart.find((item) => item.id === event.id);
    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === event.id ? { ...item, quantity: item.quantity + quantity } : item
        )
      );
    } else {
      setCart([...cart, { ...event, quantity }]);
    }
  };

  const removeFromCart = (eventId: string) => {
    setCart(cart.filter((item) => item.id !== eventId));
  };

  const updateCartQuantity = (eventId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(eventId);
    } else {
      setCart(
        cart.map((item) =>
          item.id === eventId ? { ...item, quantity } : item
        )
      );
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const addEvent = (eventData: Omit<Event, 'id'>) => {
    const newEvent: Event = {
      ...eventData,
      id: String(Date.now()), // Generate unique ID from timestamp
    };
    setEvents([...events, newEvent]);
  };

  return (
    <EventContext.Provider
      value={{
        events,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        getCartTotal,
        addEvent,
      }}
    >
      {children}
    </EventContext.Provider>
  );
};

export const useEvents = () => {
  const context = useContext(EventContext);
  if (context === undefined) {
    throw new Error('useEvents must be used within an EventProvider');
  }
  return context;
};
