import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useEvents } from '../context/EventContext';
import { useBookingCart } from '../context/BookingContext';
import Button from '../components/Button';

const EventDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { events } = useEvents();
  const { addToCart } = useBookingCart();
  const [quantity, setQuantity] = useState(1);
  const [successMessage, setSuccessMessage] = useState('');

  const event = events.find((e) => e.id === id);

  if (!event) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Event Not Found</h1>
          <p className="text-gray-600 mb-8">The event you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg"
          >
            Back to Events
          </button>
        </div>
      </div>
    );
  }

  const handleBookNow = () => {
    addToCart(
      {
        id: event.id,
        title: event.title,
        price: event.price,
        date: event.date,
        time: event.time,
        location: event.location,
        image: event.image,
      },
      quantity
    );
    setSuccessMessage(`✓ Added ${quantity} ticket${quantity > 1 ? 's' : ''} to cart!`);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className="mb-4 sm:mb-6 text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-2 transition-colors text-sm sm:text-base"
        >
          ← Back to Events
        </button>

        {/* Success Toast */}
        {successMessage && (
          <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg animate-pulse z-50">
            {successMessage}
          </div>
        )}

        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          {/* Event Image */}
          <div className="h-48 sm:h-64 md:h-96 bg-gradient-to-r from-blue-500 to-purple-600 overflow-hidden">
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/800x400?text=' + encodeURIComponent(event.title);
              }}
            />
          </div>

          {/* Event Details */}
          <div className="p-4 sm:p-6 lg:p-8">
            <div className="flex flex-col sm:flex-row items-start justify-between gap-4 mb-4 sm:mb-6">
              <div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">{event.title}</h1>
                <span className="text-xs sm:text-sm font-semibold text-blue-600 bg-blue-100 px-3 py-1 rounded-full inline-block">
                  {event.category}
                </span>
              </div>
              <div className="text-right">
                <p className="text-xs sm:text-sm text-gray-600">Price per ticket</p>
                <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-600">₹{event.price}</p>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 leading-relaxed">
              {event.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8 pb-6 sm:pb-8 border-b-2">
              {/* Event Information */}
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Event Information</h2>
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="text-xl sm:text-2xl">📅</span>
                    <div>
                      <p className="text-xs sm:text-sm text-gray-600">Date</p>
                      <p className="text-sm sm:text-lg font-semibold text-gray-900">{event.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🕐</span>
                    <div>
                      <p className="text-sm text-gray-600">Time</p>
                      <p className="text-lg font-semibold text-gray-900">{event.time}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">📍</span>
                    <div>
                      <p className="text-sm text-gray-600">Location</p>
                      <p className="text-lg font-semibold text-gray-900">{event.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🎟️</span>
                    <div>
                      <p className="text-sm text-gray-600">Available Seats</p>
                      <p className="text-lg font-semibold text-gray-900">
                        {event.availableSeats} seats available
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Booking Section */}
              <div className="bg-gray-50 p-4 sm:p-6 rounded-lg h-fit md:sticky md:top-20">
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-6">Book Your Tickets</h2>

                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Number of Tickets
                  </label>
                  <div className="flex items-center gap-3 mb-4">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded transition-colors"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min="1"
                      max={event.availableSeats}
                      value={quantity}
                      onChange={(e) =>
                        setQuantity(Math.max(1, Math.min(event.availableSeats, parseInt(e.target.value) || 1)))
                      }
                      className="border-2 border-gray-300 rounded px-4 py-2 w-24 text-center font-semibold text-lg focus:outline-none focus:border-blue-600"
                    />
                    <button
                      onClick={() => setQuantity(Math.min(event.availableSeats, quantity + 1))}
                      className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <p className="text-xs text-gray-500">Max: {event.availableSeats} tickets</p>
                </div>

                {/* Price Summary */}
                <div className="bg-white p-4 rounded-lg mb-6 border-2 border-gray-200">
                  <div className="flex justify-between mb-3">
                    <span className="text-gray-600">Price per ticket:</span>
                    <span className="font-semibold text-gray-900">₹{event.price}</span>
                  </div>
                  <div className="flex justify-between mb-3">
                    <span className="text-gray-600">Quantity:</span>
                    <span className="font-semibold text-gray-900">×{quantity}</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between">
                    <span className="text-lg font-bold text-gray-900">Total:</span>
                    <span className="text-2xl font-bold text-blue-600">
                      ₹{(event.price * quantity).toFixed(2)}
                    </span>
                  </div>
                </div>

                <Button
                  onClick={handleBookNow}
                  disabled={event.availableSeats === 0}
                  variant="primary"
                  fullWidth
                >
                  {event.availableSeats === 0 ? 'Sold Out' : 'Book Now 🛒'}
                </Button>

                <Button
                  onClick={() => navigate('/cart')}
                  variant="secondary"
                  fullWidth
                  className="mt-3 py-2"
                >
                  View Cart
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
