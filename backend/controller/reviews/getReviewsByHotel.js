const ReviewModel = require("../../models/reviewModel");

async function getReviewsByHotel(req, res) {
  try {
    const { hotelId } = req.body;

    if (!hotelId) {
      return res.status(400).json({
        message: "hotelId is required in the request body",
        error: true,
        success: false,
      });
    }

    const reviews = await ReviewModel.find({ hotelId });

    res.json({
      message: "Reviews fetched successfully",
      data: reviews,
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

module.exports = getReviewsByHotel;
