import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBookingCart } from '../context/BookingContext';
import Button from '../components/Button';

const BookingCart: React.FC = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, calculateTotal, updateQuantity, clearCart } = useBookingCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleCheckout = () => {
    if (cart.length === 0) return;

    setIsProcessing(true);
    setTimeout(() => {
      clearCart();
      setIsProcessing(false);
      setSuccessMessage('Booking completed successfully! 🎉');
      setTimeout(() => {
        setSuccessMessage('');
        navigate('/');
      }, 2000);
    }, 1500);
  };

  const total = calculateTotal();

  return (
    <div className="min-h-screen bg-gray-50 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">Booking Cart</h1>
          <p className="text-sm sm:text-base text-gray-600 mt-2">Review and confirm your event bookings</p>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="mb-6 p-4 bg-green-100 border-2 border-green-400 text-green-700 rounded-lg font-semibold">
            {successMessage}
          </div>
        )}

        {cart.length === 0 ? (
          // Empty Cart State
          <div className="bg-white rounded-lg shadow-lg p-8 sm:p-12 lg:p-16 text-center">
            <div className="text-4xl sm:text-5xl lg:text-6xl mb-4">🛒</div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-2">No Events Booked</h2>
            <p className="text-gray-600 mb-6 sm:mb-8 text-sm sm:text-base lg:text-lg">
              Your booking cart is empty. Start exploring events and add some to your cart!
            </p>
            <button
              onClick={() => navigate('/')}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg inline-block transition-colors"
            >
              Browse Events
            </button>
          </div>
        ) : (
          // Cart with Items
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-3 sm:space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-lg shadow-lg p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 hover:shadow-xl transition-shadow"
                >
                  {/* Item Image */}
                  <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://via.placeholder.com/100x100?text=' + encodeURIComponent(item.title);
                      }}
                    />
                  </div>

                  {/* Item Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900">{item.title}</h3>
                    <div className="text-xs sm:text-sm text-gray-600 mt-2 space-y-1">
                      <p>📅 {item.date}</p>
                      <p>🕐 {item.time}</p>
                      <p>📍 {item.location}</p>
                    </div>
                  </div>

                  {/* Quantity and Price */}
                  <div className="flex flex-col items-end gap-3 sm:gap-4 w-full sm:w-auto">
                    <div className="text-right">
                      <p className="text-xs sm:text-sm text-gray-600">Price per ticket</p>
                      <p className="text-lg sm:text-2xl font-bold text-blue-600">₹{item.price}</p>
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center gap-1 sm:gap-2 bg-gray-50 rounded-lg p-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-1 px-2 sm:px-3 rounded transition-colors text-sm"
                      >
                        −
                      </button>
                      <span className="font-semibold text-gray-900 w-6 sm:w-8 text-center text-sm">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-1 px-2 sm:px-3 rounded transition-colors text-sm"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="text-xs sm:text-sm text-gray-600">Subtotal</p>
                      <p className="text-lg sm:text-xl font-bold text-gray-900">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>

                    <Button
                      onClick={() => removeFromCart(item.id)}
                      variant="danger"
                    >
                      Remove
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 lg:sticky lg:top-20">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>

                {/* Item List */}
                <div className="space-y-2 sm:space-y-3 mb-6 pb-6 border-b-2 border-gray-200">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between text-xs sm:text-sm gap-2">
                      <span className="text-gray-600 line-clamp-2">
                        {item.title} × {item.quantity}
                      </span>
                      <span className="font-semibold text-gray-900 flex-shrink-0">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Price Breakdown */}
                <div className="mb-6">
                  <div className="flex justify-between mb-3 text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-semibold text-gray-900">
                      ₹{total.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between mb-3 text-sm">
                    <span className="text-gray-600">Tax (10%)</span>
                    <span className="font-semibold text-gray-900">
                      ₹{(total * 0.1).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-3 border-t-2 border-gray-200">
                    <span className="text-base sm:text-lg font-bold text-gray-900">Total</span>
                    <span className="text-xl sm:text-2xl font-bold text-blue-600">
                      ₹{(total * 1.1).toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Checkout Button */}
                <Button
                  onClick={handleCheckout}
                  disabled={isProcessing || cart.length === 0}
                  variant="primary"
                  fullWidth
                  className="mb-3"
                >
                  {isProcessing ? 'Processing...' : 'Complete Booking'}
                </Button>

                {/* Continue Shopping Button */}
                <Button
                  onClick={() => navigate('/')}
                  variant="secondary"
                  fullWidth
                  className="py-2"
                >
                  Continue Shopping
                </Button>

                {/* Items Count */}
                <div className="mt-4 p-3 bg-blue-50 rounded-lg text-center">
                  <p className="text-xs sm:text-sm text-gray-600">
                    <span className="font-bold text-blue-600">{cart.length}</span> event
                    {cart.length !== 1 ? 's' : ''} in cart
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingCart;
