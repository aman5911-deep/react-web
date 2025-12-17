import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { EventProvider } from './context/EventContext';
import { BookingProvider } from './context/BookingContext';
import Navigation from './components/Navigation';
import EventList from './pages/EventList';
import EventDetails from './pages/EventDetails';
import BookingCart from './pages/BookingCart';
import CreateEvent from './pages/CreateEvent';
import './index.css';

function App() {
  return (
    <Router>
      <EventProvider>
        <BookingProvider>
          <div className="min-h-screen bg-gray-50">
            <Navigation />
            <Routes>
              <Route path="/" element={<EventList />} />
              <Route path="/event/:id" element={<EventDetails />} />
              <Route path="/cart" element={<BookingCart />} />
              <Route path="/create-event" element={<CreateEvent />} />
            </Routes>
          </div>
        </BookingProvider>
      </EventProvider>
    </Router>
  );
}

export default App;
