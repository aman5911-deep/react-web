# 🎫 Event Booking Web App

A modern, fully responsive React event booking application built with **React 19**, **TypeScript**, **Vite**, **React Router**, **Tailwind CSS**, and **Context API**. This project demonstrates core React concepts including component composition, state management, routing, and responsive design.

---

## 📋 Project Overview

Event Booking Web App is a single-page application that allows users to:
- Browse a curated list of events
- Filter events by category and sort by price
- View detailed event information
- Add events to a shopping cart
- Manage cart items with quantity adjustments
- Create new events
- Complete a booking checkout process

**Perfect for**: Portfolio, internship assignment, and learning modern React development practices.

---

## ✅ Deliverables Checklist

- [x] **Event Listing Page** - Display events in a responsive grid with category filtering
- [x] **Event Details Page** - View complete event information with booking interface
- [x] **Shopping Cart Management** - Full cart functionality using React Context API
- [x] **Price Sorting** - Sort events by price (Low to High, High to Low)
- [x] **Create Event Feature** - Form to add new events to the platform
- [x] **Responsive Design** - Mobile, tablet, and desktop optimization with Tailwind CSS
- [x] **Real-time Cart Badge** - Dynamic cart counter in navigation
- [x] **Form Validation** - Input validation on Create Event form
- [x] **Success Notifications** - Toast messages for user feedback
- [x] **Context API State Management** - Global state for events and cart

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React 19** | UI library with hooks |
| **TypeScript** | Type-safe development |
| **Vite 7** | Fast build tool & dev server |
| **React Router v7** | Client-side routing |
| **Tailwind CSS v3** | Responsive styling |
| **Context API** | Global state management |

---

## 🚀 Setup Instructions

### Prerequisites
- **Node.js** (v16 or higher)
- **npm** (comes with Node.js)

### Installation & Running

**Step 1: Clone the Repository**
```bash
git clone https://github.com/your-username/react-web.git
cd react-web
```

**Step 2: Install Dependencies**
```bash
npm install
```

**Step 3: Start Development Server**
```bash
npm run dev
```

The app will open at `http://localhost:5173` (or next available port)

**Step 4: Build for Production** (Optional)
```bash
npm run build
```

---

## 📸 Screenshots

| Page | Preview |
|------|---------|
| **Home Page** | ![Home](https://github.com/aman5911-deep/react-web/raw/main/docs/screenshots/event_page.png) |
| **Event Details** | ![Details](https://github.com/aman5911-deep/react-web/raw/main/docs/screenshots/view_details.png) |
| **Booking Cart** | ![Cart](https://github.com/aman5911-deep/react-web/raw/main/docs/screenshots/cart.png) |
| **Create Event** | ![Create](https://github.com/aman5911-deep/react-web/raw/main/docs/screenshots/create_event.png) |

*Replace placeholder URLs above with actual screenshots of your app*

---

## 📁 Project Structure

```
react-web/
├── src/
│   ├── components/
│   │   ├── Navigation.tsx       # Header with cart badge
│   │   ├── EventCard.tsx        # Event card component
│   │   └── Button.tsx           # Reusable button component
│   │
│   ├── context/
│   │   ├── EventContext.tsx     # Event state management
│   │   └── BookingContext.tsx   # Cart state management
│   │
│   ├── pages/
│   │   ├── EventList.tsx        # Event listing & filtering
│   │   ├── EventDetails.tsx     # Event details & booking
│   │   ├── BookingCart.tsx      # Shopping cart page
│   │   └── CreateEvent.tsx      # Create event form
│   │
│   ├── App.tsx                  # Main app with routing
│   ├── main.tsx                 # Entry point
│   └── index.css                # Global styles
│
├── public/
│   └── events.json              # Mock event data
│
├── package.json
├── tailwind.config.js
├── vite.config.ts
├── tsconfig.json
└── README.md
```

---

## 🏗️ Architecture & Design Decisions

### Context API for State Management

The app uses **React Context API** for global state management instead of prop drilling:

**EventContext**
- Manages all event data
- Provides `useEvents()` hook
- Contains `addEvent()` function for creating new events
- Initializes with 6 sample events

**BookingContext**
- Manages shopping cart state
- Provides `useBookingCart()` hook
- Prevents duplicate items by incrementing quantity
- Calculates totals with 10% tax

```tsx
// Usage Example
const { events } = useEvents();
const { cart, addToCart } = useBookingCart();
```

### Tailwind CSS for Styling

All styling uses **Tailwind CSS v3** utility classes:
- Responsive design with `sm:`, `md:`, `lg:` breakpoints
- No custom CSS files needed (except global index.css)
- Color scheme: Blue (#0066CC) and Purple gradients
- Mobile-first approach for optimal performance

**Responsive Breakpoints**:
- Mobile: < 640px
- Tablet: 640px - 1024px  
- Desktop: > 1024px

### Component Architecture

```
App
├── Navigation (useBookingCart)
├── Routes
│   ├── EventList (useEvents)
│   ├── EventDetails (useParams, useEvents, useBookingCart)
│   ├── BookingCart (useBookingCart)
│   └── CreateEvent (useEvents)
```

---

## 🎯 Key Features Explained

### 1. **Event Listing & Filtering**
- Display events in a responsive 3-column grid
- Filter by category (Technology, Design, Business, etc.)
- Real-time filtering without page reload

### 2. **Price Sorting**
- Sort ascending: Low to High
- Sort descending: High to Low
- Works seamlessly with category filter

### 3. **Event Details Page**
- View complete event information
- Select ticket quantity
- Real-time price calculation
- Add to cart with success notification

### 4. **Shopping Cart**
- View all added events
- Adjust quantities with +/- buttons
- Remove individual items
- Calculate subtotal, tax (10%), and total
- Checkout simulation
- Empty cart state with helpful message

### 5. **Create Event**
- Form with validation
- Required fields: Title, Date, Time, Location, Price, Seats
- Category selection dropdown
- Image URL preview
- Success message on creation

### 6. **Responsive Design**
- Mobile-optimized navigation
- Touch-friendly buttons
- Adaptive spacing and sizing
- Works on all devices

---

## 💡 Learning Concepts Demonstrated

- ✅ React Hooks: `useState`, `useEffect`, `useContext`
- ✅ Context API: Global state management
- ✅ React Router: Dynamic routing with `useParams`
- ✅ TypeScript: Type-safe interfaces and types
- ✅ Form Handling: Controlled inputs and validation
- ✅ Responsive Design: Mobile-first Tailwind CSS
- ✅ Component Composition: Reusable components
- ✅ Conditional Rendering: Loading, error states
- ✅ Event Handling: Click, change, submit events
- ✅ Array Methods: map, filter, find, reduce

---

## 🐛 Troubleshooting

**Port 5173 is already in use**
- Vite will automatically use the next available port (5174, 5175, etc.)

**Styling not updating**
- Clear browser cache: `Ctrl+Shift+Delete`
- Restart dev server: `npm run dev`

**Images not loading**
- Check image URLs are valid
- Fallback placeholder displays for broken images

---

## 📦 Dependencies

```json
{
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "react-router-dom": "^7.10.1",
  "typescript": "^5.7.2",
  "tailwindcss": "^3.x"
}
```

---

## 📄 Sample Events

The app includes 6 mock events in `public/events.json`:

1. **React Conference 2025** (Technology) - Bangalore
2. **Web Design Workshop** (Design) - Mumbai
3. **JavaScript Masterclass** (Technology) - Delhi
4. **UX/UI Design Summit** (Design) - Pune
5. **Business Networking** (Business) - Hyderabad
6. **Comedy Show** (Entertainment) - Kolkata

All events feature:
- Realistic pricing in Indian Rupees (₹)
- Dates in DD-MM-YYYY format
- High-quality images from Unsplash
- Detailed descriptions

---

## 🚀 Future Enhancements

- [ ] Backend API integration
- [ ] User authentication & login
- [ ] Payment gateway integration
- [ ] Order history page
- [ ] Event search functionality
- [ ] User reviews & ratings
- [ ] Email confirmations
- [ ] Admin dashboard
- [ ] Database persistence
- [ ] Deployment to Vercel/Netlify

---

## 📚 Resources & References

- [React Documentation](https://react.dev)
- [React Router Guide](https://reactrouter.com)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vite Guide](https://vitejs.dev/guide/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

## 📝 Assignment Completion

This project was completed as a **React Internship Assignment** and includes:

✅ Multi-page application with React Router  
✅ Global state management with Context API  
✅ Responsive design with Tailwind CSS  
✅ TypeScript for type safety  
✅ Reusable components  
✅ Form handling & validation  
✅ Professional code structure  

---

## 👨‍💻 Author

Created as a comprehensive React learning project demonstrating modern web development practices.

---

## 📄 License

This project is open source and available under the MIT License.

---

## 🎉 Thank You!

Thank you for reviewing this project. Feel free to reach out with feedback or questions!

**Live Demo**: [Add deployed link here]  
**Repository**: [https://github.com/your-username/react-web](https://github.com/your-username/react-web)
```
