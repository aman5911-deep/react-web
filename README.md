# 🎫 EventBook - Event Booking Web App

A modern, fully responsive React-based event booking platform built with Vite, Tailwind CSS, and Context API. EventBook allows users to browse events, filter by category, sort by price, manage a shopping cart, and create new events—all with a smooth, intuitive user interface optimized for mobile, tablet, and desktop devices.

## ✨ Features

- **Event Listing & Discovery**: Browse a curated list of events with detailed information including date, time, location, and pricing
- **Smart Filtering**: Filter events by category (Technology, Design, Business, Marketing, Education, Entertainment)
- **Price Sorting**: Sort events by price in both ascending and descending order for flexible browsing
- **Shopping Cart Management**: Add events to cart with quantity selection, view cart, remove items, and manage bookings using React Context API
- **Event Details Page**: View comprehensive event information with availability status and booking interface
- **Create Events**: Add new events to the platform with a validated form including title, description, date, time, location, price, and category
- **Real-time Cart Badge**: Dynamic cart counter in navigation updates instantly as items are added/removed
- **Responsive Design**: Fully optimized for mobile (320px+), tablet, and desktop with Tailwind CSS utility classes
- **Booking Cart**: Complete cart management system with tax calculation (10%), order summary, and checkout simulation
- **Indian Market Localization**: Currency in Indian Rupees (₹) and dates formatted as DD-MM-YYYY
- **Success Toast Notifications**: User feedback messages for cart additions and booking confirmations
- **Empty States**: Helpful messaging when no events are found or cart is empty

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React 19** | UI library with hooks and functional components |
| **TypeScript** | Type-safe development with comprehensive interface definitions |
| **Vite 7** | Lightning-fast build tool and dev server |
| **React Router v7** | Client-side routing and navigation |
| **Tailwind CSS v3** | Utility-first styling with responsive design utilities |
| **Context API** | State management for events and shopping cart |
| **PostCSS** | CSS processing with Autoprefixer support |

## 📦 Installation & Setup

### Prerequisites
- **Node.js** (v16 or higher recommended)
- **npm** (comes with Node.js)
- **Git** (for cloning the repository)

### Step-by-Step Installation

1. **Clone the Repository**
   ```bash
   git clone https://github.com/yourusername/eventbook.git
   cd eventbook
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```
   This will install all required packages including React, Vite, Tailwind CSS, React Router, and development dependencies.

3. **Start the Development Server**
   ```bash
   npm run dev
   ```
   The application will start on `http://localhost:5173` (or the next available port if 5173 is in use).

4. **Build for Production**
   ```bash
   npm run build
   ```
   Creates an optimized production bundle in the `dist/` directory.

5. **Preview Production Build**
   ```bash
   npm run preview
   ```
   Serves the production build locally for testing.

### Environment Setup Verification

After installation, verify everything is working:
```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173`. You should see:
- Navigation bar with EventBook logo, Events, Create, and Cart links
- Event listing page with sample events
- Filter and sort functionality working
- Cart functionality operational

## 📸 Screenshots

### Homepage - Event Listing
![Event Listing](https://via.placeholder.com/800x500?text=Event+Listing+Page)
*Browse all available events with category filtering and price sorting options*

### Event Details Page
![Event Details](https://via.placeholder.com/800x500?text=Event+Details+Page)
*View comprehensive event information and book tickets with quantity selection*

### Shopping Cart
![Shopping Cart](https://via.placeholder.com/800x500?text=Shopping+Cart+Page)
*Manage your bookings with item removal, quantity adjustment, and checkout*

### Mobile Responsive
![Mobile View](https://via.placeholder.com/400x700?text=Mobile+Responsive+Design)
*Fully optimized experience on mobile devices with responsive layouts*

### Create Event Form
![Create Event](https://via.placeholder.com/800x500?text=Create+Event+Form)
*Add new events to the platform with validated form inputs and image preview*

## 📁 Folder Structure

```
eventbook/
├── public/
│   └── events.json                 # Mock event data (6 sample events)
│
├── src/
│   ├── components/
│   │   ├── Navigation.tsx          # Header navigation with cart badge
│   │   ├── EventCard.tsx           # Reusable event card component
│   │   └── Button.tsx              # Reusable button with variants (primary, secondary, danger)
│   │
│   ├── context/
│   │   ├── EventContext.tsx        # Event state management
│   │   │   ├── Event type definition
│   │   │   ├── EventProvider component
│   │   │   ├── useEvents hook
│   │   │   └── addEvent function for creating new events
│   │   │
│   │   └── BookingContext.tsx      # Shopping cart state management
│   │       ├── CartItem type definition
│   │       ├── BookingProvider component
│   │       ├── useBookingCart hook
│   │       ├── addToCart (prevents duplicates, manages quantity)
│   │       ├── removeFromCart function
│   │       ├── updateQuantity function
│   │       └── calculateTotal function
│   │
│   ├── pages/
│   │   ├── EventList.tsx           # Main event listing with filters and sorting
│   │   ├── EventDetails.tsx        # Individual event details and booking
│   │   ├── BookingCart.tsx         # Shopping cart display and management
│   │   └── CreateEvent.tsx         # Form to create and add new events
│   │
│   ├── hooks/
│   │   └── useBooking.ts           # Custom hook for booking logic
│   │
│   ├── App.tsx                     # Main app component with routing
│   ├── main.tsx                    # React entry point
│   ├── App.css                     # Global app styles
│   ├── index.css                   # Global styles
│   └── types.ts                    # Centralized type definitions
│
├── package.json                    # Project dependencies and scripts
├── tailwind.config.js              # Tailwind CSS configuration
├── postcss.config.js               # PostCSS configuration
├── tsconfig.json                   # TypeScript configuration
├── tsconfig.app.json               # App-specific TypeScript settings
├── vite.config.ts                  # Vite bundler configuration
├── eslint.config.js                # ESLint configuration
└── README.md                        # This file
```

## 🎯 Component Architecture

### Context Providers
The app uses React Context API for global state management:

**EventContext**: Manages all event data
- Stores array of events fetched from `public/events.json`
- Provides `useEvents()` hook for accessing events throughout the app
- Supports adding new events via `addEvent()` function
- Initializes with 6 sample events in Indian cities

**BookingContext**: Manages shopping cart
- Stores cart items with quantity tracking
- Prevents duplicate items (increments quantity instead)
- Provides `useBookingCart()` hook for cart operations
- Calculates totals with 10% tax
- Updates cart badge in navigation in real-time

### Component Hierarchy
```
App
├── Navigation (uses useBookingCart)
├── Routes
│   ├── EventList
│   │   ├── EventCard (uses useEvents, links to EventDetails)
│   │   └── Sorting/Filtering controls
│   ├── EventDetails (uses useParams, useEvents, useBookingCart, Button)
│   ├── BookingCart (uses useBookingCart, Button)
│   └── CreateEvent (uses useEvents, Button)
```

## 🚀 Key Features Explained

### Smart Cart Management
- Prevents adding duplicate events (instead increases quantity)
- Calculates subtotal, tax (10%), and total automatically
- Real-time cart count displayed in navigation badge
- Quantity adjustment with +/- buttons
- One-click item removal
- Empty cart state with call-to-action

### Responsive Design Breakpoints
- **Mobile (< 640px)**: Optimized spacing, stacked layouts, touch-friendly buttons
- **Tablet (640px - 1024px)**: 2-column grids, adjusted padding
- **Desktop (> 1024px)**: Full 3-column grids, expanded sidebars, optimal spacing

### Form Validation
- Required field validation on Create Event form
- Image URL validation with fallback placeholder
- Date and time input validation
- Category selection dropdown
- Success message on form submission

## 💾 Sample Events Data

The app comes with 6 mock events in `public/events.json`:
- React Conference (Technology)
- UI/UX Workshop (Design)
- Business Networking (Business)
- Digital Marketing Summit (Marketing)
- JavaScript Masterclass (Education)
- Comedy Show (Entertainment)

All events are set in Indian cities (Bangalore, Mumbai, Delhi, Pune, Hyderabad, Kolkata) with rupee pricing.

## 🎨 Styling Approach

This project uses **Tailwind CSS v3** utility classes for styling:
- No custom CSS files required (except global index.css)
- Responsive utilities: `sm:`, `md:`, `lg:`, `xl:` prefixes
- Color scheme: Blue (#0066CC) and Purple gradients
- Consistent spacing scale: 4px base unit
- Pre-built component patterns: cards, buttons, forms, modals

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔄 Development Workflow

1. **Make Changes**: Edit files in `src/` directory
2. **Hot Module Replacement**: Changes automatically reflect in browser
3. **Type Checking**: TypeScript catches type errors in real-time
4. **Linting**: ESLint ensures code quality (run: `npm run lint`)
5. **Build**: Test production build with `npm run build`

## 📚 Learning Concepts Used

- **React Hooks**: `useState`, `useEffect`, `useContext`, `useParams`, `useNavigate`
- **Context API**: Global state management without prop drilling
- **React Router**: Dynamic routing with URL parameters
- **TypeScript**: Type safety with interfaces and types
- **Tailwind CSS**: Responsive design with utility classes
- **Component Composition**: Reusable components with props
- **Form Handling**: Controlled inputs and form validation

## 🐛 Troubleshooting

### Port Already in Use
If port 5173 is in use, Vite automatically tries 5174, 5175, etc.

### Styling Not Applying
- Clear browser cache: `Ctrl+Shift+Delete`
- Rebuild Tailwind: Already configured in `tailwind.config.js`

### Images Not Loading
- Check image URLs are valid and accessible
- Fallback placeholder automatically displays for broken images

### Cart Not Updating
- Ensure you're using the correct hook: `useBookingCart()`
- Check that BookingProvider wraps the app in `App.tsx`

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created as a comprehensive React learning project demonstrating modern web development practices with Vite, React Router, Tailwind CSS, and Context API state management.

---

**Happy booking! 🎉**

For questions or suggestions, feel free to open an issue or submit a pull request.
```
