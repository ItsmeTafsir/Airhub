const ReviewModel = require("../../models/reviewModel");
const HotelModel = require("../../models/hotelModel");

// Delete a review by _id (sent in body)
// Also updates hotel's ratingAverage and totalReviews after deletion.
async function deleteReview(req, res) {
  try {
    const { id } = req.body;

    if (!id) {
      return res.status(400).json({
        message: "Review id is required",
        error: true,
        success: false,
      });
    }

    // Delete review and get deleted document
    const deletedReview = await ReviewModel.findByIdAndDelete(id);

    if (!deletedReview) {
      return res.status(404).json({
        message: "Review not found",
        error: true,
        success: false,
      });
    }

    const hotelId = deletedReview.hotelId;
    const hotel = await HotelModel.findById(hotelId);

    if (!hotel) {
      // Review deleted, but hotel not found to update rating
      return res.json({
        message: "Review deleted successfully, but hotel not found to update rating",
        data: deletedReview,
        success: true,
        error: false,
      });
    }

    // Try incremental update using stored hotel totals
    const currentCount = Number(hotel.totalReviews || 0);
    const currentAvg = Number(hotel.ratingAverage || 0);
    const deletedRating = Number(deletedReview.rating || 0);

    let newCount = currentCount - 1;
    let newAvg;

    if (currentCount > 1) {
      // Normal incremental update
      const newAvgRaw = (currentAvg * currentCount - deletedRating) / newCount;
      newAvg = Number(newAvgRaw.toFixed(2));
    } else if (currentCount === 1) {
      // This was the only review
      newCount = 0;
      newAvg = 0;
    } else {
      // Inconsistent or missing hotel counts -> recompute from remaining reviews
      const reviews = await ReviewModel.find({ hotelId });
      newCount = reviews.length;
      if (newCount === 0) {
        newAvg = 0;
      } else {
        const sum = reviews.reduce((acc, r) => acc + (Number(r.rating) || 0), 0);
        newAvg = Number((sum / newCount).toFixed(2));
      }
    }

    // Update hotel doc
    const updatedHotel = await HotelModel.findByIdAndUpdate(
      hotelId,
      { ratingAverage: newAvg, totalReviews: newCount },
      { new: true }
    );

    res.json({
      message: "Review deleted and hotel rating updated successfully",
      data: {
        review: deletedReview,
        hotel: updatedHotel,
      },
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

module.exports = deleteReview;
