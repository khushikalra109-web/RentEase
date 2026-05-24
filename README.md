# RentEase Lite - PG/Flat Rental Platform

A modern, beginner-friendly MERN stack application for renting properties (PG, Flats, and more). Built with React, Vite, Express, MongoDB, and Tailwind CSS.

## 🚀 Features

### Authentication
- User Registration with role selection (Tenant/Owner)
- User Login with JWT authentication
- Protected routes
- Logout functionality
- Profile management

### Property Management
- List properties with detailed information
- Add, edit, and delete properties (Owners only)
- Search properties by location
- Filter by price range and property type
- View property details with multiple images

### Wishlist System
- Save favorite properties
- View wishlist
- Remove properties from wishlist

### Booking System
- Tenants can send booking requests
- Owners can view booking requests
- Approve or reject bookings
- Messages between tenants and owners

### User Interface
- Modern, responsive design inspired by Airbnb
- Tailwind CSS styling
- Toast notifications
- Loading spinners
- Professional card-based layout

## 📋 Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin requests

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **React Router DOM** - Routing
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

## 📁 Project Structure

```
RentEase/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js     # Auth logic
│   │   ├── propertyController.js # Property logic
│   │   ├── bookingController.js  # Booking logic
│   │   └── wishlistController.js # Wishlist logic
│   ├── middleware/
│   │   └── auth.js               # JWT middleware
│   ├── models/
│   │   ├── User.js               # User schema
│   │   ├── Property.js           # Property schema
│   │   ├── Booking.js            # Booking schema
│   │   └── Wishlist.js           # Wishlist schema
│   ├── routes/
│   │   ├── authRoutes.js         # Auth endpoints
│   │   ├── propertyRoutes.js     # Property endpoints
│   │   ├── bookingRoutes.js      # Booking endpoints
│   │   └── wishlistRoutes.js     # Wishlist endpoints
│   ├── server.js                 # Main server file
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Hero.jsx
    │   │   ├── PropertyCard.jsx
    │   │   ├── Spinner.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Browse.jsx
    │   │   ├── PropertyDetails.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── AddProperty.jsx
    │   │   ├── Wishlist.jsx
    │   │   └── NotFound.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── utils/
    │   │   └── helpers.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── package.json
    └── .env.example
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or MongoDB Atlas)

### Backend Setup

1. **Navigate to backend directory**
```bash
cd backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Create .env file** (copy from .env.example)
```bash
cp .env.example .env
```

4. **Update .env with your values**
```
MONGODB_URI=mongodb://localhost:27017/rentease_lite
JWT_SECRET=your_super_secret_jwt_key_change_in_production
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

5. **Start MongoDB** (if running locally)
```bash
# Windows (if using mongod.exe)
mongod

# Or use MongoDB Atlas (cloud)
```

6. **Start the server**
```bash
# Development mode with auto-reload
npm run dev

# Or production mode
npm start
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Create .env.local file** (copy from .env.example)
```bash
cp .env.example .env.local
```

4. **Start development server**
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## 📝 Usage

### First Time Setup

1. **Start Backend Server**
```bash
cd backend
npm run dev
```

2. **Start Frontend Server** (in another terminal)
```bash
cd frontend
npm run dev
```

3. **Create an Account**
   - Visit `http://localhost:5173`
   - Click "Register"
   - Choose role: Tenant or Owner
   - Fill in details and register

4. **For Owners - Add Properties**
   - Login as Owner
   - Go to Dashboard
   - Click "Add Property"
   - Fill in property details
   - Submit

5. **For Tenants - Browse & Book**
   - Login as Tenant
   - Go to "Browse"
   - Search/filter properties
   - Click on property to see details
   - Send booking request

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)
- `PUT /api/auth/profile` - Update profile (protected)

### Properties
- `GET /api/properties` - Get all properties (with filters)
- `GET /api/properties/:id` - Get property details
- `POST /api/properties` - Add property (protected)
- `PUT /api/properties/:id` - Edit property (protected)
- `DELETE /api/properties/:id` - Delete property (protected)
- `GET /api/properties/owner/my-properties` - Get owner's properties (protected)

### Bookings
- `POST /api/bookings` - Create booking request (protected)
- `GET /api/bookings/owner` - Get owner's booking requests (protected)
- `GET /api/bookings/tenant` - Get tenant's bookings (protected)
- `PUT /api/bookings/:id` - Update booking status (protected)
- `DELETE /api/bookings/:id` - Delete booking (protected)

### Wishlist
- `GET /api/wishlist` - Get user's wishlist (protected)
- `POST /api/wishlist/add` - Add to wishlist (protected)
- `POST /api/wishlist/remove` - Remove from wishlist (protected)
- `GET /api/wishlist/check/:propertyId` - Check if in wishlist (protected)

## 🎨 UI Features

- **Responsive Design** - Works on mobile, tablet, and desktop
- **Gradient Backgrounds** - Modern color gradients
- **Hover Effects** - Smooth transitions on cards
- **Toast Notifications** - Success/error messages
- **Loading States** - Spinners during data fetch
- **Error Handling** - User-friendly error messages
- **Protected Routes** - Redirect unauthenticated users

## 📱 Pages

1. **Home** - Landing page with featured properties
2. **Browse** - Search and filter all properties
3. **Property Details** - Full property information with booking
4. **Login/Register** - Authentication
5. **Dashboard** - Owner's properties and booking requests / Tenant's bookings
6. **Add/Edit Property** - List or modify properties (Owner only)
7. **Wishlist** - Saved properties (Tenant only)
8. **404** - Page not found

## 🔐 Security Features

- JWT token-based authentication
- Password hashing with bcryptjs
- Protected API routes
- CORS configuration
- Input validation
- Error handling middleware

## 🚀 Deployment

### Backend (Deploy to Heroku/Railway/Render)
1. Push code to GitHub
2. Connect to deployment platform
3. Set environment variables
4. Deploy

### Frontend (Deploy to Vercel/Netlify)
1. Push code to GitHub
2. Connect to Vercel/Netlify
3. Set build command: `npm run build`
4. Deploy

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Docs](https://docs.mongodb.com)
- [Tailwind CSS](https://tailwindcss.com)
- [JWT Introduction](https://jwt.io/introduction)

## 💡 Future Enhancements

- Image upload to cloud storage (AWS S3, Cloudinary)
- Email notifications
- Reviews and ratings
- Chat/messaging system
- Payment integration
- Admin panel
- Analytics dashboard
- Mobile app (React Native)

## 🐛 Common Issues

### Port Already in Use
```bash
# Kill process on port 5000
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- For MongoDB Atlas, whitelist IP address

### CORS Errors
- Check CORS_ORIGIN in backend .env
- Ensure frontend and backend ports match config

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created as a beginner-friendly MERN stack project template.

## 🤝 Contributing

Contributions are welcome! Feel free to fork and submit pull requests.

## 📞 Support

For issues or questions, please open an issue on GitHub.

---

**Happy Coding! 🎉**

Made with ❤️ for the learning community.
