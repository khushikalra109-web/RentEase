const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a property title'],
      trim: true,
      maxlength: [100, 'Title cannot be more than 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Please provide a description'],
      maxlength: [1000, 'Description cannot be more than 1000 characters'],
    },
    price: {
      type: Number,
      required: [true, 'Please provide a price'],
      min: [0, 'Price cannot be negative'],
    },
    location: {
      type: String,
      required: [true, 'Please provide a location'],
      trim: true,
    },
    propertyType: {
      type: String,
      enum: ['1BHK', '2BHK', '3BHK', 'PG', 'Studio'],
      required: true,
    },
    contactNumber: {
      type: String,
      required: [true, 'Please provide a contact number'],
    },
    images: {
      type: [String],
      required: [true, 'Please provide at least one image'],
      validate: {
        validator: function (v) {
          return v.length >= 1 && v.length <= 5;
        },
        message: 'Property must have between 1 and 5 images',
      },
    },
    amenities: [String],
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    available: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// Index for search and filter
propertySchema.index({ location: 'text', title: 'text' });
propertySchema.index({ price: 1 });
propertySchema.index({ propertyType: 1 });

module.exports = mongoose.model('Property', propertySchema);
