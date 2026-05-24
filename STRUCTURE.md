# 📂 Complete Directory Structure

```
RentEase/
│
├── backend/
│   ├── config/
│   │   └── db.js                        # MongoDB connection setup
│   │
│   ├── controllers/
│   │   ├── authController.js            # Login, Register, Profile
│   │   ├── propertyController.js        # CRUD for properties
│   │   ├── bookingController.js         # Booking requests & management
│   │   └── wishlistController.js        # Wishlist operations
│   │
│   ├── middleware/
│   │   └── auth.js                      # JWT verification middleware
│   │
│   ├── models/
│   │   ├── User.js                      # User schema with password hashing
│   │   ├── Property.js                  # Property listing schema
│   │   ├── Booking.js                   # Booking request schema
│   │   └── Wishlist.js                  # User wishlist schema
│   │
│   ├── routes/
│   │   ├── authRoutes.js                # /api/auth endpoints
│   │   ├── propertyRoutes.js            # /api/properties endpoints
│   │   ├── bookingRoutes.js             # /api/bookings endpoints
│   │   └── wishlistRoutes.js            # /api/wishlist endpoints
│   │
│   ├── .env                             # Environment variables (create from .env.example)
│   ├── .env.example                     # Environment template
│   ├── .gitignore                       # Git ignore patterns
│   ├── package.json                     # Dependencies & scripts
│   ├── server.js                        # Main Express server
│   └── README.md                        # Backend documentation
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx               # Navigation bar with auth menu
│   │   │   ├── Hero.jsx                 # Hero section on home
│   │   │   ├── PropertyCard.jsx         # Reusable property card component
│   │   │   ├── Spinner.jsx              # Loading spinner
│   │   │   └── ProtectedRoute.jsx       # Route protection for logged-in users
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx                 # Home/landing page
│   │   │   ├── Browse.jsx               # Search & filter properties
│   │   │   ├── PropertyDetails.jsx      # Single property details page
│   │   │   ├── Login.jsx                # User login page
│   │   │   ├── Register.jsx             # User registration page
│   │   │   ├── Dashboard.jsx            # User dashboard (properties & bookings)
│   │   │   ├── AddProperty.jsx          # Add/edit property form
│   │   │   ├── Wishlist.jsx             # User's wishlist page
│   │   │   └── NotFound.jsx             # 404 error page
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx          # Global authentication state management
│   │   │
│   │   ├── services/
│   │   │   └── api.js                   # Axios API client & endpoints
│   │   │
│   │   ├── utils/
│   │   │   └── helpers.js               # Toast, formatting, date utilities
│   │   │
│   │   ├── App.jsx                      # Main app component with routes
│   │   ├── main.jsx                     # React DOM render entry point
│   │   └── index.css                    # Global styles + Tailwind
│   │
│   ├── .env.example                     # Environment template
│   ├── .env.local                       # Environment variables (create from .env.example)
│   ├── .gitignore                       # Git ignore patterns
│   ├── index.html                       # HTML template
│   ├── postcss.config.js                # PostCSS configuration
│   ├── tailwind.config.js               # Tailwind CSS configuration
│   ├── vite.config.js                   # Vite build configuration
│   ├── package.json                     # Dependencies & scripts
│   └── README.md                        # Frontend documentation
│
├── README.md                            # Main project documentation
├── QUICKSTART.md                        # Quick start guide
└── STRUCTURE.md                         # This file

```

## 📋 File Descriptions

### Backend Files

| File | Purpose |
|------|---------|
| `server.js` | Express server initialization, middleware setup, route mounting |
| `config/db.js` | MongoDB connection function |
| `controllers/*.js` | Business logic separated by feature |
| `middleware/auth.js` | JWT token verification |
| `models/*.js` | MongoDB schemas with validation |
| `routes/*.js` | API endpoint definitions |

### Frontend Files

| File | Purpose |
|------|---------|
| `App.jsx` | Main app with routing configuration |
| `main.jsx` | React root render point |
| `components/*.jsx` | Reusable UI components |
| `pages/*.jsx` | Full page components (routes) |
| `context/AuthContext.jsx` | Global state management |
| `services/api.js` | HTTP client setup and API calls |
| `utils/helpers.js` | Utility functions |
| `index.css` | Global styles |

## 🔄 Data Flow

```
User Action (e.g., Click Register)
    ↓
Frontend Component (Register.jsx)
    ↓
API Service (api.js)
    ↓
Backend Route (/api/auth/register)
    ↓
Controller (authController.js)
    ↓
Model (User.js) - Database
    ↓
Response back to Frontend
    ↓
Update State & UI
```

## 🔐 Authentication Flow

```
1. User registers/logs in
2. Backend hashes password (bcryptjs)
3. JWT token generated
4. Token stored in localStorage
5. Token sent in Authorization header
6. Middleware verifies token
7. Request proceeds if valid
8. Routes protected by ProtectedRoute component
```

## 📡 API Structure

```
/api
├── /auth
│   ├── POST /register
│   ├── POST /login
│   ├── GET /profile
│   └── PUT /profile
│
├── /properties
│   ├── GET / (search & filter)
│   ├── GET /:id
│   ├── POST /
│   ├── PUT /:id
│   ├── DELETE /:id
│   └── GET /owner/my-properties
│
├── /bookings
│   ├── POST /
│   ├── GET /owner
│   ├── GET /tenant
│   ├── PUT /:id
│   └── DELETE /:id
│
└── /wishlist
    ├── GET /
    ├── POST /add
    ├── POST /remove
    └── GET /check/:propertyId
```

## 💾 Database Schema

### User
- name, email, password (hashed), phone
- profileImage, userType (tenant/owner)
- timestamps

### Property
- title, description, price, location
- propertyType, contactNumber
- images (array), amenities (array)
- owner (ObjectId), available (boolean)
- timestamps

### Booking
- property, tenant, owner (ObjectIds)
- message, status (pending/approved/rejected)
- checkInDate, checkOutDate
- timestamps

### Wishlist
- user (ObjectId)
- properties (array of ObjectIds)
- timestamps

## 🎨 UI Components

```
App
├── Navbar (Header)
├── Routes
│   ├── Home
│   │   ├── Hero
│   │   └── PropertyCard (multiple)
│   ├── Browse
│   │   ├── Filters (sidebar)
│   │   └── PropertyCard (multiple)
│   ├── PropertyDetails
│   │   ├── Image Gallery
│   │   ├── Booking Form
│   │   └── Owner Info
│   ├── Login/Register
│   ├── Dashboard
│   ├── AddProperty (Form)
│   ├── Wishlist
│   │   └── PropertyCard (wishlist items)
│   └── NotFound
```

## 🔑 Key Technologies Used

| Technology | Purpose |
|-----------|---------|
| React | UI library |
| Vite | Frontend build tool |
| Express | Backend framework |
| MongoDB | NoSQL database |
| Tailwind CSS | Styling |
| Axios | HTTP requests |
| JWT | Authentication |
| bcryptjs | Password hashing |
| React Router | Navigation |

---

This structure keeps code organized, maintainable, and scalable! 🚀
