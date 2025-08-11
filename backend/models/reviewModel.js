const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    userId: String,    // ID of the user who posted the review
    userName: String,  // Name of the user who posted the review
    hotelId: String,   // ID of the hotel being reviewed
    comment: String,   // Review text
    rating: Number,    // Rating (e.g., 1-5)
  },
  {
    timestamps: true, // Adds createdAt & updatedAt
  }
);

const reviewModel = mongoose.model("review", reviewSchema);

module.exports = reviewModel;
