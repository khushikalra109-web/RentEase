const Property = require('../models/Property');

const normalizePropertyImages = (property) => {
  const prop = property.toObject ? property.toObject() : property;

  if (!Array.isArray(prop.images)) {
    prop.images = prop.images ? [prop.images] : [];
  }

  if ((!prop.images || prop.images.length === 0) && prop.image) {
    prop.images = Array.isArray(prop.image) ? prop.image : [prop.image];
  }

  return prop;
};

const getImageUrlsFromRequest = (req) => {
  const uploadedImages = req.files?.map(
    (file) => `${req.protocol}://${req.get('host')}/uploads/${file.filename}`
  ) || [];

  let bodyImages = [];
  if (req.body.images) {
    if (Array.isArray(req.body.images)) {
      bodyImages = req.body.images;
    } else if (typeof req.body.images === 'string') {
      try {
        const parsed = JSON.parse(req.body.images);
        bodyImages = Array.isArray(parsed) ? parsed : [parsed];
      } catch {
        bodyImages = [req.body.images];
      }
    }
  }

  return uploadedImages.length > 0 ? uploadedImages : bodyImages.filter(Boolean);
};

// Get all properties with filters
const getAllProperties = async (req, res) => {
  try {
    const { location, minPrice, maxPrice, propertyType } = req.query;
    
    // Build filter object
    let filter = {};
    
    if (location) {
      filter.$text = { $search: location };
    }
    
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    
    if (propertyType) {
      filter.propertyType = propertyType;
    }

    const properties = await Property.find(filter)
      .populate('owner', 'name email phone')
      .sort({ createdAt: -1 });

    const normalizedProperties = properties.map(normalizePropertyImages);

    res.status(200).json({
      success: true,
      count: normalizedProperties.length,
      properties: normalizedProperties,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get single property details
const getPropertyById = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id)
      .populate('owner', 'name email phone profileImage');

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found',
      });
    }

    res.status(200).json({
      success: true,
      property: normalizePropertyImages(property),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Add new property
const addProperty = async (req, res) => {
  try {
    console.log('📦 addProperty - req.body:', req.body);
    console.log('📦 addProperty - req.files:', req.files?.map(f => f.filename));
    
    const { title, description, price, location, propertyType, contactNumber, amenities } = req.body;

    // Validation
    if (!title || !description || !price || !location || !propertyType || !contactNumber) {
      console.log('❌ Validation failed:', { title, description, price, location, propertyType, contactNumber });
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    // Create property
    const images = getImageUrlsFromRequest(req);
    const property = new Property({
      title,
      description,
      price: Number(price),
      location,
      propertyType,
      contactNumber,
      amenities: amenities ? amenities.split(',').map(a => a.trim()) : [],
      images,
      owner: req.userId,
    });

    await property.save();

    res.status(201).json({
      success: true,
      message: 'Property added successfully',
      property,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Edit property
const editProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found',
      });
    }

    // Check if user is owner
    if (property.owner.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to edit this property',
      });
    }

    // Update property
    const updateData = { ...req.body };
    const images = getImageUrlsFromRequest(req);
    if (images.length > 0) {
      updateData.images = images;
    }

    const updatedProperty = await Property.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Property updated successfully',
      property: updatedProperty,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete property
const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found',
      });
    }

    // Check if user is owner
    if (property.owner.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to delete this property',
      });
    }

    await Property.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Property deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get owner's properties
const getOwnerProperties = async (req, res) => {
  try {
    const properties = await Property.find({ owner: req.userId })
      .sort({ createdAt: -1 });

    const normalizedProperties = properties.map(normalizePropertyImages);

    res.status(200).json({
      success: true,
      count: normalizedProperties.length,
      properties: normalizedProperties,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getAllProperties,
  getPropertyById,
  addProperty,
  editProperty,
  deleteProperty,
  getOwnerProperties,
};
