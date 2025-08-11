const ReviewModel = require("../../models/reviewModel");
const HotelModel = require("../../models/hotelModel");

async function createReview(req, res) {
  try {
    const { userId, userName, hotelId, comment, rating } = req.body;

    if (!userId || !userName || !hotelId || !comment || rating == null) {
      return res.status(400).json({
        message: "userId, userName, hotelId, comment, and rating are required",
        error: true,
        success: false,
      });
    }

    // Create and save the review (including userName)
    const newReview = new ReviewModel({
      userId,
      userName,
      hotelId,
      comment,
      rating: Number(rating),
    });
    await newReview.save();

    // Try to update hotel's average and totalReviews incrementally
    const hotel = await HotelModel.findById(hotelId);

    if (!hotel) {
      // Hotel not found — return created review but indicate rating wasn't updated
      return res.json({
        message:
          "Review created successfully, but hotel not found to update rating",
        data: { review: newReview },
        success: true,
        error: false,
      });
    }

    // Compute new average without scanning all reviews:
    // newAvg = (currentAvg * currentCount + newRating) / (currentCount + 1)
    const currentCount = Number(hotel.totalReviews || 0);
    const currentAvg = Number(hotel.ratingAverage || 0);
    const newCount = currentCount + 1;
    const newAvgRaw = (currentAvg * currentCount + Number(rating)) / newCount;
    const newAvg = Number(newAvgRaw.toFixed(2)); // store with 2 decimals

    // Update the hotel
    const updatedHotel = await HotelModel.findByIdAndUpdate(
      hotelId,
      { ratingAverage: newAvg, totalReviews: newCount },
      { new: true }
    );

    res.json({
      message: "Review created and hotel rating updated successfully",
      data: { review: newReview, hotel: updatedHotel },
      success: true,
      error: false,
    });
  } catch (err) {
    res.status(400).json({
      message: err.message || err,
      error: true,
      success: false,
    });
  }
}

module.exports = createReview;
