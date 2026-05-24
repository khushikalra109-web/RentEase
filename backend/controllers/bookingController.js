const Booking = require('../models/Booking');
const Property = require('../models/Property');

// Create booking request
const createBooking = async (req, res) => {
  try {
    const { propertyId, message, checkInDate, checkOutDate } = req.body;

    // Validation
    if (!propertyId) {
      return res.status(400).json({
        success: false,
        message: 'Please provide property ID',
      });
    }

    // Get property details
    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found',
      });
    }

    // Check if user is not the owner
    if (property.owner.toString() === req.userId) {
      return res.status(400).json({
        success: false,
        message: 'You cannot book your own property',
      });
    }

    // Create booking
    const booking = new Booking({
      property: propertyId,
      tenant: req.userId,
      owner: property.owner,
      message: message || '',
      checkInDate: checkInDate || null,
      checkOutDate: checkOutDate || null,
    });

    await booking.save();

    res.status(201).json({
      success: true,
      message: 'Booking request created successfully',
      booking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get owner's booking requests
const getOwnerBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ owner: req.userId })
      .populate('property', 'title location price images')
      .populate('tenant', 'name email phone')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get tenant's bookings
const getTenantBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ tenant: req.userId })
      .populate('property', 'title location price images')
      .populate('owner', 'name email phone')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update booking status
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const bookingId = req.params.id;

    // Validation
    if (!['approved', 'rejected', 'pending'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status',
      });
    }

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    // Check if user is owner
    if (booking.owner.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to update this booking',
      });
    }

    booking.status = status;
    await booking.save();

    res.status(200).json({
      success: true,
      message: 'Booking status updated successfully',
      booking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete booking
const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    // Check if user is tenant or owner
    if (booking.tenant.toString() !== req.userId && booking.owner.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to delete this booking',
      });
    }

    await Booking.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Booking deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createBooking,
  getOwnerBookings,
  getTenantBookings,
  updateBookingStatus,
  deleteBooking,
};
