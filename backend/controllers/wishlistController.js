const Wishlist = require('../models/Wishlist');

// Get user's wishlist
const getWishlist = async (req, res) => {
  try {
    let wishlist = await Wishlist.findOne({ user: req.userId })
      .populate('properties', 'title location price images propertyType');

    // Create wishlist if doesn't exist
    if (!wishlist) {
      wishlist = new Wishlist({ user: req.userId, properties: [] });
      await wishlist.save();
    }

    res.status(200).json({
      success: true,
      wishlist,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Add property to wishlist
const addToWishlist = async (req, res) => {
  try {
    const { propertyId } = req.body;

    if (!propertyId) {
      return res.status(400).json({
        success: false,
        message: 'Please provide property ID',
      });
    }

    let wishlist = await Wishlist.findOne({ user: req.userId });

    // Create wishlist if doesn't exist
    if (!wishlist) {
      wishlist = new Wishlist({ user: req.userId, properties: [propertyId] });
    } else {
      // Add property if not already in wishlist
      if (!wishlist.properties.includes(propertyId)) {
        wishlist.properties.push(propertyId);
      } else {
        return res.status(400).json({
          success: false,
          message: 'Property already in wishlist',
        });
      }
    }

    await wishlist.save();
    await wishlist.populate('properties', 'title location price images propertyType');

    res.status(200).json({
      success: true,
      message: 'Property added to wishlist',
      wishlist,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Remove property from wishlist
const removeFromWishlist = async (req, res) => {
  try {
    const { propertyId } = req.body;

    if (!propertyId) {
      return res.status(400).json({
        success: false,
        message: 'Please provide property ID',
      });
    }

    const wishlist = await Wishlist.findOneAndUpdate(
      { user: req.userId },
      { $pull: { properties: propertyId } },
      { new: true }
    ).populate('properties', 'title location price images propertyType');

    if (!wishlist) {
      return res.status(404).json({
        success: false,
        message: 'Wishlist not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Property removed from wishlist',
      wishlist,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Check if property is in wishlist
const isPropertyInWishlist = async (req, res) => {
  try {
    const { propertyId } = req.params;

    const wishlist = await Wishlist.findOne({
      user: req.userId,
      properties: propertyId,
    });

    res.status(200).json({
      success: true,
      isInWishlist: !!wishlist,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
  isPropertyInWishlist,
};
