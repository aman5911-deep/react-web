import React from 'react';
import { Link } from 'react-router-dom';
import { useBookingCart } from '../context/BookingContext';

const Navigation: React.FC = () => {
  const { getCartCount } = useBookingCart();
  const cartCount = getCartCount();

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <Link to="/" className="flex items-center space-x-1 sm:space-x-2">
            <span className="text-xl sm:text-2xl">🎫</span>
            <span className="text-white font-bold text-base sm:text-lg lg:text-xl">EventBook</span>
          </Link>
          
          <div className="flex items-center space-x-2 sm:space-x-4 lg:space-x-8">
            <Link
              to="/"
              className="text-white hover:bg-white hover:bg-opacity-20 px-2 sm:px-3 py-2 rounded-md transition-colors font-semibold text-sm sm:text-base"
            >
              Events
            </Link>
            <Link
              to="/create-event"
              className="text-white hover:bg-white hover:bg-opacity-20 px-2 sm:px-3 py-2 rounded-md transition-colors font-semibold text-xs sm:text-sm lg:text-base"
            >
              <span className="sm:hidden">Create</span>
              <span className="hidden sm:inline">Create Event</span>
            </Link>
            <Link
              to="/cart"
              className="relative text-white hover:bg-white hover:bg-opacity-20 px-2 sm:px-3 py-2 rounded-md transition-colors font-semibold flex items-center gap-1 sm:gap-2 text-sm sm:text-base"
            >
              <span className="text-lg sm:text-xl">🛒</span>
              <span className="hidden sm:inline">Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center shadow-lg text-xs">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
