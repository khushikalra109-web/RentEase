# ⚙️ Configuration & Environment Setup

## Backend Environment Variables

Create a `.env` file in the `backend` directory with the following:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/rentease_lite
# For MongoDB Atlas (cloud):
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/rentease_lite

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345

# Server
PORT=5000
NODE_ENV=development

# CORS
CORS_ORIGIN=http://localhost:5173
```

### Explanation:
- **MONGODB_URI**: Local MongoDB or MongoDB Atlas connection string
- **JWT_SECRET**: Secret key for signing tokens (use a random string)
- **PORT**: Server port (don't conflict with other apps)
- **NODE_ENV**: development/production flag
- **CORS_ORIGIN**: Frontend URL for cross-origin requests

## Frontend Environment Variables

Create a `.env.local` file in the `frontend` directory with:

```env
VITE_API_URL=http://localhost:5000/api
```

### Explanation:
- **VITE_API_URL**: Backend API base URL

## 🗄️ Database Setup

### Option 1: Local MongoDB

**Windows:**
```bash
# Download MongoDB Community Edition
# https://www.mongodb.com/try/download/community

# Install and run MongoDB server
mongod
```

**Mac (with Homebrew):**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux:**
```bash
# Ubuntu/Debian
sudo apt-get install mongodb

# Start service
sudo systemctl start mongodb
```

**Connection String:**
```
mongodb://localhost:27017/rentease_lite
```

### Option 2: MongoDB Atlas (Cloud)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster
4. Get connection string
5. Replace username/password in connection string
6. Update `MONGODB_URI` in .env

**Connection String Format:**
```
mongodb+srv://username:password@cluster.mongodb.net/rentease_lite?retryWrites=true&w=majority
```

## 🔑 JWT Secret Generation

Generate a secure JWT secret:

**Online (quick):**
Visit https://generateprivatekeyexample.com/

**PowerShell:**
```powershell
$secret = -join ((48..57) + (65..90) + (97..122) | Get-Random -Count 32 | % {[char]$_})
Write-Host $secret
```

**Bash/Linux:**
```bash
openssl rand -base64 32
```

**Node.js:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## 📦 Dependencies

### Backend Dependencies

```json
{
  "express": "^4.18.2",      // Web framework
  "mongoose": "^7.0.0",      // MongoDB ODM
  "dotenv": "^16.0.3",       // Environment variables
  "jsonwebtoken": "^9.0.0",  // JWT tokens
  "bcryptjs": "^2.4.3",      // Password hashing
  "cors": "^2.8.5",          // Cross-origin requests
  "multer": "^1.4.5-lts.1"   // File upload (optional)
}
```

### Frontend Dependencies

```json
{
  "react": "^18.2.0",                 // UI library
  "react-dom": "^18.2.0",             // React DOM
  "react-router-dom": "^6.11.0",      // Routing
  "axios": "^1.3.4",                  // HTTP client
  "lucide-react": "^0.263.1"          // Icons
}
```

### Dev Dependencies

```json
{
  "tailwindcss": "^3.3.0",            // CSS framework
  "vite": "^4.3.9",                   // Build tool
  "@vitejs/plugin-react": "^3.1.0",   // React plugin
  "postcss": "^8.4.24",               // CSS processor
  "autoprefixer": "^10.4.14"          // Browser prefixes
}
```

## 🚀 Running the Application

### Terminal 1: Backend
```bash
cd backend
npm install
npm run dev
```

Expected output:
```
🚀 Server running on http://localhost:5000
MongoDB connected: localhost
```

### Terminal 2: Frontend
```bash
cd frontend
npm install
npm run dev
```

Expected output:
```
  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

## 🔍 Health Checks

### Backend Health
```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "success": true,
  "message": "Server is running"
}
```

### Frontend Health
Open browser: http://localhost:5173

## 🛡️ Security Best Practices

1. **Never commit .env files**
   - Add to .gitignore
   - Share .env.example instead

2. **JWT Secret**
   - Use a strong random string
   - Change for production
   - Never share

3. **Password Security**
   - Minimum 6 characters in code (increase for production)
   - Always hash with bcryptjs
   - Never store plain text

4. **CORS Configuration**
   - Specify exact origin for production
   - Don't use wildcard "*" in production

5. **Database**
   - Use strong MongoDB password
   - Whitelist IP in MongoDB Atlas
   - Enable authentication

## 📝 Important Notes

### Image Upload (Future Enhancement)
Currently using placeholder URLs. For production:
- Use Cloudinary, AWS S3, or similar
- Upload images before saving to database
- Store image URLs in database

### Email Notifications (Future)
- Add Nodemailer for email
- Send confirmation on booking
- Notify on booking approval

### Rate Limiting (Security)
- Add express-rate-limit to prevent abuse
- Limit login attempts
- Limit API calls

### Input Validation (Current)
- Basic validation in controllers
- Consider: joi or express-validator for production

### Error Handling
- Currently sending error messages to client
- Add logging for debugging
- Hide sensitive info in production

## 🐛 Common Configuration Issues

### Issue: Cannot find module 'dotenv'
**Solution:**
```bash
npm install dotenv
```

### Issue: MongoDB connection timeout
**Solution:**
- Check MONGODB_URI
- Ensure MongoDB is running
- For Atlas, whitelist your IP

### Issue: CORS errors
**Solution:**
- Check CORS_ORIGIN matches frontend URL
- Restart backend server after changing .env

### Issue: Port already in use
**Solution:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

## 📚 Resource Links

- [Node.js Documentation](https://nodejs.org/en/docs/)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [MongoDB Manual](https://docs.mongodb.com/manual/)
- [JWT.io](https://jwt.io/)
- [bcryptjs NPM](https://www.npmjs.com/package/bcryptjs)
- [React Environment Variables](https://vitejs.dev/guide/env-and-mode.html)
- [Tailwind CSS Setup](https://tailwindcss.com/docs/installation)

## ✅ Pre-deployment Checklist

- [ ] Update JWT_SECRET for production
- [ ] Use strong MongoDB password
- [ ] Update CORS_ORIGIN to production URL
- [ ] Change NODE_ENV to production
- [ ] Enable HTTPS for production
- [ ] Set up error logging
- [ ] Test all API endpoints
- [ ] Test authentication flow
- [ ] Test file uploads (if applicable)
- [ ] Review security settings

---

**Configuration complete! You're ready to develop! 🎉**
