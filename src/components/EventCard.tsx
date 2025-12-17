import React from 'react';
import { Link } from 'react-router-dom';
import type { Event } from '../context/EventContext';

interface EventCardProps {
  event: Event;
}

const EventCard: React.FC<EventCardProps> = ({ event }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="h-40 sm:h-48 bg-gradient-to-r from-blue-500 to-purple-600 overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4 sm:p-6">
        <div className="flex items-center justify-between mb-2 gap-2 flex-wrap">
          <span className="text-xs sm:text-sm font-semibold text-blue-600 bg-blue-100 px-2 sm:px-3 py-1 rounded-full">
            {event.category}
          </span>
          <span className="text-lg sm:text-2xl font-bold text-gray-800">₹{event.price}</span>
        </div>
        <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">{event.title}</h3>
        <p className="text-gray-600 text-xs sm:text-sm mb-4 line-clamp-2">{event.description}</p>
        <div className="space-y-1 sm:space-y-2 mb-4 text-xs sm:text-sm text-gray-600">
          <p className="flex items-center">
            <span className="font-semibold mr-2">📅</span> {event.date}
          </p>
          <p className="flex items-center">
            <span className="font-semibold mr-2">🕐</span> {event.time}
          </p>
          <p className="flex items-center">
            <span className="font-semibold mr-2">📍</span> {event.location}
          </p>
        </div>
        <Link
          to={`/event/${event.id}`}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 block text-center"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default EventCard;
