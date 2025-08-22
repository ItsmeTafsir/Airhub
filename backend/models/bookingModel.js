const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    hotelId: { type: String, required: true }, // hotel id as string
    userId: { type: String, required: true },  // user id as string
    hotelName: { type: String, required: true },
    roomType: { type: String, required: true },
    guestName: { type: String, required: true },
    guestEmail: { type: String, required: true },
    guests: { type: Number, required: true },
    checkIn: { type: Date, required: true },
    checkOut: { type: Date, required: true },
    totalPrice: { type: Number, required: true },
    status: { 
      type: String, 
      enum: ['pending', 'confirmed', 'cancelled', 'completed'], 
      default: 'pending' 
    },
  },
  {
    timestamps: true,
  }
);

const BookingModel = mongoose.model("Booking", bookingSchema);

module.exports = BookingModel;
