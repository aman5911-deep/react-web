import React, { useState, useEffect } from 'react';
import EventCard from '../components/EventCard';
import { useEvents } from '../context/EventContext';

type SortOption = 'default' | 'price-low' | 'price-high';

const EventList: React.FC = () => {
  const { events } = useEvents();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [sortedEvents, setSortedEvents] = useState(events);

  console.log('Events loaded:', events);

  // Apply sorting whenever events or sortBy changes
  useEffect(() => {
    let result = [...events];

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    }

    setSortedEvents(result);
  }, [events, sortBy]);

  const categories = ['All', ...new Set(events.map((e) => e.category))];
  const filteredEvents =
    selectedCategory === 'All'
      ? sortedEvents
      : sortedEvents.filter((e) => e.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2 sm:mb-4">Upcoming Events</h1>
          <p className="text-base sm:text-lg text-gray-600">
            Discover and book amazing events happening near you
          </p>
        </div>

        {/* Filter and Sort Section */}
        <div className="mb-8 space-y-4">
          {/* Category Filter */}
          <div className="flex justify-center gap-2 flex-wrap">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 sm:px-6 py-2 rounded-full font-semibold text-sm sm:text-base transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-blue-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <div className="flex justify-end px-2 sm:px-0">
            <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
              <label htmlFor="sort" className="font-semibold text-gray-700 text-sm sm:text-base">
                Sort by:
              </label>
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="px-2 sm:px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 bg-white font-medium text-gray-700 text-sm sm:text-base"
              >
                <option value="default">Default</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-12 col-span-full">
            <p className="text-base sm:text-lg lg:text-xl text-gray-600">No events found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventList;
