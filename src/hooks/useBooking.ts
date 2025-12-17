import { useEvents } from '../context/EventContext';

export const useBooking = () => {
  const { cart, addToCart, removeFromCart, updateCartQuantity, clearCart, getCartTotal, events } = useEvents();

  const bookEvent = (eventId: string, quantity: number) => {
    const event = events.find((e) => e.id === eventId);
    if (event) {
      addToCart(event, quantity);
      return true;
    }
    return false;
  };

  const cancelBooking = (eventId: string) => {
    removeFromCart(eventId);
  };

  const updateBookingQuantity = (eventId: string, quantity: number) => {
    updateCartQuantity(eventId, quantity);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const completeBooking = () => {
    const total = getCartTotal();
    clearCart();
    return {
      success: true,
      totalAmount: total,
      itemsBooked: getTotalItems(),
      message: 'Booking completed successfully!',
    };
  };

  return {
    cart,
    bookEvent,
    cancelBooking,
    updateBookingQuantity,
    getTotalItems,
    completeBooking,
    getCartTotal,
  };
};
