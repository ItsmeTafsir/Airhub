const mongoose = require('mongoose');

const hotelSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    city: { type: String, required: true },
    country: { type: String, required: true },
    images: { type: [String], default: [] },
    roomType: { type: String, required: true },
    pricePerNight: { type: Number, required: true },
    maxGuests: { type: Number, required: true },
    available: { type: Boolean, default: true },
    availabilityFrom: { type: Date, required: true },
    availabilityTo: { type: Date, required: true },
    ratingAverage: { type: Number, default: 0 },
    totalReviews: { type: Number, default: 0 },
    contactPhone: { type: String },
    contactEmail: { type: String },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  },
  {
    timestamps: true,
  }
);

const HotelModel = mongoose.model('Hotel', hotelSchema);

module.exports = HotelModel;
