const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/auth');
const {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
  isPropertyInWishlist,
} = require('../controllers/wishlistController');

// Protected routes
router.get('/', verifyToken, getWishlist);
router.post('/add', verifyToken, addToWishlist);
router.post('/remove', verifyToken, removeFromWishlist);
router.get('/check/:propertyId', verifyToken, isPropertyInWishlist);

module.exports = router;
