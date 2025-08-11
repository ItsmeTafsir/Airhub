const ReviewModel = require("../../models/reviewModel");
const HotelModel = require("../../models/hotelModel");

// Update a review by _id (sent in body)
// Also updates hotel's ratingAverage when the rating is changed.
async function updateReview(req, res) {
  try {
    const { id, comment, rating } = req.body;

    if (!id) {
      return res.status(400).json({
        message: "Review id is required",
        error: true,
        success: false,
      });
    }

    // Fetch existing review first so we can compare the old rating and know the hotelId
    const oldReview = await ReviewModel.findById(id);
    if (!oldReview) {
      return res.status(404).json({
        message: "Review not found",
        error: true,
        success: false,
      });
    }

    const updateData = {};
    if (comment !== undefined) updateData.comment = comment;
    if (rating !== undefined) updateData.rating = rating;

    // Update the review
    const updatedReview = await ReviewModel.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    // If rating didn't change (or wasn't provided), return early
    const ratingProvided = rating !== undefined;
    const oldRatingNum = Number(oldReview.rating ?? 0);
    const newRatingNum = Number(ratingProvided ? rating : oldRatingNum);
    const ratingChanged = ratingProvided && newRatingNum !== oldRatingNum;

    if (!ratingChanged) {
      return res.json({
        message: "Review updated successfully",
        data: updatedReview,
        success: true,
        error: false,
      });
    }

    // Rating changed -> update hotel's average and totalReviews incrementally if possible
    const hotelId = oldReview.hotelId;
    const hotel = await HotelModel.findById(hotelId);

    if (!hotel) {
      // Hotel not found — still return updated review but notify rating wasn't updated
      return res.json({
        message: "Review updated, but hotel not found to update rating",
        data: { review: updatedReview },
        success: true,
        error: false,
      });
    }

    const currentCount = Number(hotel.totalReviews || 0);
    let newAvg = 0;
    let newCount = currentCount;

    if (currentCount >= 1) {
      // Incremental update: (avg * count - oldRating + newRating) / count
      const currentAvg = Number(hotel.ratingAverage || 0);
      const newAvgRaw = (currentAvg * currentCount - oldRatingNum + newRatingNum) / currentCount;
      newAvg = Number(newAvgRaw.toFixed(2));
    } else {
      // Fallback: recompute from reviews if hotel's count is missing / inconsistent
      const reviews = await ReviewModel.find({ hotelId });
      const totalReviews = reviews.length || 0;
      if (totalReviews === 0) {
        newAvg = newRatingNum;
        newCount = 1;
      } else {
        const sum = reviews.reduce((acc, r) => acc + (Number(r.rating) || 0), 0);
        newAvg = Number((sum / totalReviews).toFixed(2));
        newCount = totalReviews;
      }
    }

    // Update hotel document
    const updatedHotel = await HotelModel.findByIdAndUpdate(
      hotelId,
      { ratingAverage: newAvg, totalReviews: newCount },
      { new: true }
    );

    res.json({
      message: "Review and hotel rating updated successfully",
      data: { review: updatedReview, hotel: updatedHotel },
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

module.exports = updateReview;
