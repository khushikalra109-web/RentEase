# 🛠️ Common Commands & Troubleshooting

## Quick Commands

### Backend Commands
```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Start development server (with auto-reload)
npm run dev

# Start production server
npm start

# Install a new package
npm install express-validator

# Remove a package
npm uninstall multer
```

### Frontend Commands
```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm preview

# Install a new package
npm install react-icons

# Remove a package
npm uninstall lucide-react
```

### Database Commands
```bash
# Check if MongoDB is running (Windows)
Get-Process mongod

# Start MongoDB (Windows)
mongod

# Stop MongoDB (Windows)
taskkill /IM mongod.exe /F

# Connect to MongoDB locally
mongosh

# Check all databases
show dbs

# Use specific database
use rentease_lite

# See collections
show collections

# Find all documents
db.users.find()
```

## 🔍 Debugging

### Browser DevTools (F12)
```
- Console: Check for JavaScript errors
- Network: See API calls
- Application → LocalStorage: Check token storage
- React DevTools: Inspect component state
```

### Backend Logs
Check terminal where `npm run dev` is running
```
Look for:
- MongoDB connected message
- Server running message
- Error messages in red
```

### API Testing with Curl
```bash
# Test backend health
curl http://localhost:5000/api/health

# Test registration
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","password":"123456","phone":"9876543210"}'

# Test login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"123456"}'
```

## 🐛 Common Issues & Solutions

### Issue: "Port 5000 already in use"
```bash
# Windows - Find and kill process
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux - Find and kill process
lsof -ti:5000 | xargs kill -9

# Or change port in .env
PORT=5001
```

### Issue: "Cannot find module"
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Issue: "MongoDB connection error"
```bash
# Check if MongoDB is running
# Windows: mongod should be in terminal
# Atlas: Check connection string and whitelist IP

# Test connection
mongosh "mongodb://localhost:27017/rentease_lite"
```

### Issue: "CORS error in browser"
```
Solutions:
1. Check CORS_ORIGIN in backend .env
2. Restart backend server
3. Clear browser cache
4. Check frontend URL matches CORS_ORIGIN
```

### Issue: "Cannot POST /api/auth/register" (404)
```
Solutions:
1. Check backend is running
2. Check API URL in frontend .env (VITE_API_URL)
3. Verify route exists in backend routes
4. Check typo in endpoint
```

### Issue: "Token is invalid or expired"
```
Solutions:
1. Clear localStorage in browser
2. Logout and login again
3. Check JWT_SECRET in .env
4. Tokens expire after 7 days (reset time in authController)
```

### Issue: "Image not loading"
```
Solutions:
1. Check image URL is correct
2. Image files might need to be uploaded to cloud
3. Currently using placeholder URLs
4. Implement image upload for production
```

## 📋 Useful NPM Commands

```bash
# List installed packages
npm list

# Update all packages
npm update

# Check for outdated packages
npm outdated

# Install specific version
npm install express@4.18.2

# Install with specific version range
npm install axios@^1.3.4

# Global package install
npm install -g nodemon

# Check package info
npm info express
```

## 🔄 Common Workflows

### Adding a New API Endpoint

1. **Create Controller Method** (controllers/propertyController.js)
```javascript
const newFeature = async (req, res) => {
  try {
    // Your logic
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
```

2. **Add Route** (routes/propertyRoutes.js)
```javascript
router.get('/new-feature', verifyToken, newFeature);
```

3. **Update API Service** (frontend/src/services/api.js)
```javascript
export const propertyAPI = {
  newFeature: () => api.get('/properties/new-feature'),
};
```

4. **Use in Component**
```javascript
const handleNewFeature = async () => {
  const response = await propertyAPI.newFeature();
  // Use response
};
```

### Adding a New Database Field

1. **Update Model** (backend/models/Property.js)
```javascript
const propertySchema = new mongoose.Schema({
  // ... existing fields
  newField: String,
});
```

2. **Update Controller** to handle new field
3. **Update Form** in frontend component
4. **Restart Backend** to ensure schema is updated

### Creating a New Page

1. **Create Page Component** (frontend/src/pages/NewPage.jsx)
```javascript
import React from 'react';

const NewPage = () => {
  return <div>New Page</div>;
};

export default NewPage;
```

2. **Add Route** (frontend/src/App.jsx)
```javascript
<Route path="/new-page" element={<NewPage />} />
```

3. **Add Navigation Link** (frontend/src/components/Navbar.jsx)
```javascript
<Link to="/new-page">New Page</Link>
```

## 📊 File Size & Performance

### Check build size
```bash
cd frontend
npm run build
# Check the dist/ folder size
```

### Monitor application performance
- Use browser DevTools Performance tab
- Check Network tab for API response times
- Use React DevTools Profiler

## 🚀 Deployment Checklist

### Before Deployment
- [ ] Test all features locally
- [ ] No console errors
- [ ] No broken links
- [ ] Images loading
- [ ] API working
- [ ] Authentication working

### Environment Setup
- [ ] Update production .env values
- [ ] Change JWT_SECRET
- [ ] Update CORS_ORIGIN
- [ ] Use MongoDB Atlas (not local)
- [ ] Change NODE_ENV to production

### Build & Deploy
- [ ] Run `npm run build` in frontend
- [ ] Test production build: `npm preview`
- [ ] Deploy backend (Heroku/Railway/Render)
- [ ] Deploy frontend (Vercel/Netlify)
- [ ] Test all endpoints after deployment

## 📝 Useful Git Commands

```bash
# Initialize git (first time)
git init

# Add files to staging
git add .

# Commit changes
git commit -m "Feature: Add property listing"

# Check status
git status

# View commit history
git log

# Create new branch
git checkout -b feature/wishlist

# Switch to main branch
git checkout main

# Merge branch to main
git merge feature/wishlist
```

## 🔧 Environment Variables Reference

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/rentease_lite
JWT_SECRET=random_secret_string_change_in_production
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env.local)
```
VITE_API_URL=http://localhost:5000/api
```

## 📖 Documentation Files

- `README.md` - Main documentation
- `QUICKSTART.md` - 5-minute setup
- `STRUCTURE.md` - Directory structure
- `CONFIGURATION.md` - Environment setup
- `PROJECT_SUMMARY.md` - Feature overview
- `COMMANDS.md` - This file (common commands)

## 🎯 Next Steps After Setup

1. ✅ Install dependencies
2. ✅ Setup MongoDB
3. ✅ Configure .env files
4. ✅ Start both servers
5. ✅ Register test accounts
6. ✅ Add test properties
7. ✅ Test booking flow
8. ✅ Explore codebase
9. ✅ Modify and extend features
10. ✅ Deploy to production

## 💡 Pro Tips

- Use VS Code REST Client to test APIs
- Use MongoDB Compass for visual database management
- Use React DevTools browser extension for debugging
- Keep `.env` files out of git (use .gitignore)
- Always restart server after changing .env
- Test on mobile device for responsive design
- Check browser console before asking for help

---

**Happy Coding! 🚀**
