const express = require('express');
const multer = require('multer');
const path = require('path');
const router = express.Router();
const verifyToken = require('../middleware/auth');
const {
  getAllProperties,
  getPropertyById,
  addProperty,
  editProperty,
  deleteProperty,
  getOwnerProperties,
} = require('../controllers/propertyController');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '../uploads')),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});

const upload = multer({ storage });

// Debug middleware
const logRequest = (req, res, next) => {
  console.log('🔍 Request Details:');
  console.log('  Method:', req.method);
  console.log('  URL:', req.originalUrl);
  console.log('  Content-Type:', req.headers['content-type']);
  next();
};

// Public routes
router.get('/', getAllProperties);
router.get('/:id', getPropertyById);

// Protected routes
router.post('/', verifyToken, logRequest, upload.array('images', 5), addProperty);
router.put('/:id', verifyToken, logRequest, upload.array('images', 5), editProperty);
router.delete('/:id', verifyToken, deleteProperty);
router.get('/owner/my-properties', verifyToken, getOwnerProperties);

module.exports = router;
