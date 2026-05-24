const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/auth');
const {
  createBooking,
  getOwnerBookings,
  getTenantBookings,
  updateBookingStatus,
  deleteBooking,
} = require('../controllers/bookingController');

// Protected routes
router.post('/', verifyToken, createBooking);
router.get('/owner', verifyToken, getOwnerBookings);
router.get('/tenant', verifyToken, getTenantBookings);
router.put('/:id', verifyToken, updateBookingStatus);
router.delete('/:id', verifyToken, deleteBooking);

module.exports = router;
