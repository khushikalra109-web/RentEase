# 🚀 Quick Start Guide

Get RentEase Lite running in 5 minutes!

## Step 1: Setup Backend

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
Copy .env.example and rename to .env

# Update .env with:
MONGODB_URI=mongodb://localhost:27017/rentease_lite
JWT_SECRET=your_secret_key_123
PORT=5000

# Start MongoDB (make sure it's running)
# Then run the server
npm run dev
```

✅ Backend running on http://localhost:5000

## Step 2: Setup Frontend

```bash
# In a new terminal, navigate to frontend
cd frontend

# Install dependencies
npm install

# Create .env.local file
Copy .env.example and rename to .env.local

# Start the dev server
npm run dev
```

✅ Frontend running on http://localhost:5173

## Step 3: Test the Application

1. Open http://localhost:5173 in your browser
2. Click "Register" to create account
3. Select role (Tenant or Owner)
4. Try browsing or adding properties

## 📝 Sample Test Data

### Owner Account
- Email: owner@test.com
- Password: owner123
- Role: Owner

### Tenant Account
- Email: tenant@test.com
- Password: tenant123
- Role: Tenant

## 🎯 Quick Actions

**As Tenant:**
- Browse properties on "Browse" page
- Add to wishlist by clicking heart icon
- Send booking requests on property details page
- View bookings on Dashboard

**As Owner:**
- Add properties from Dashboard
- View booking requests in Dashboard
- Approve/Reject bookings
- Edit or delete your properties

## 🆘 Troubleshooting

### Backend won't start
- [ ] Check if MongoDB is running
- [ ] Check if port 5000 is available
- [ ] Check .env file configuration

### Frontend won't load
- [ ] Check if backend is running
- [ ] Clear browser cache
- [ ] Check console for errors (F12)

### API calls failing
- [ ] Check network tab in DevTools
- [ ] Verify backend is running on port 5000
- [ ] Check CORS_ORIGIN in .env matches frontend URL

## 📚 Project Structure Overview

```
RentEase/
├── backend/          ← Node.js + Express + MongoDB
│   ├── models/       ← Database schemas
│   ├── routes/       ← API endpoints
│   ├── controllers/  ← Business logic
│   └── server.js     ← Main file
│
└── frontend/         ← React + Vite + Tailwind
    ├── src/
    │   ├── pages/    ← UI pages
    │   ├── components/ ← Reusable components
    │   └── App.jsx   ← Main app component
    └── index.html
```

## 🔑 Key Features to Try

1. **User Registration** - Try registering as both tenant and owner
2. **Property Listing** - Owners can add properties with details
3. **Search & Filter** - Use browse page to search by location/price
4. **Wishlist** - Save properties you like
5. **Booking Requests** - Tenants can request bookings, owners can approve/reject
6. **Responsive Design** - Try on mobile (use DevTools)

## 💻 Development Mode

Both servers watch for file changes and auto-reload.

### Backend Auto-Reload
```bash
npm run dev
```
Uses nodemon to restart on file changes

### Frontend Auto-Reload
```bash
npm run dev
```
Vite automatically reloads on file changes

## 📦 Production Build

### Build Frontend
```bash
cd frontend
npm run build
```

Creates optimized build in `dist/` folder

## 🎓 Learning Path

1. Understand the folder structure
2. Check out a simple page (like Home.jsx)
3. Look at API calls in services/api.js
4. Explore the backend routes
5. Try modifying styles in components
6. Build your own features!

## 🔗 Useful Links

- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- API Health Check: http://localhost:5000/api/health

## 📞 Need Help?

1. Check the main README.md for detailed info
2. Look at console errors (F12 in browser)
3. Check backend logs in terminal
4. Ensure all environment variables are set

---

**You're all set! Start building! 🚀**
