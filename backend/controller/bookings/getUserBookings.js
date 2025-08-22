const BookingModel = require("../../models/bookingModel");

async function getUserBookings(req, res) {
  try {
    const { userId } = req.body; // get userId from request body
    if (!userId) throw new Error("User ID is required");

    const bookings = await BookingModel.find({ userId });

    res.json({
      message: "User bookings fetched successfully",
      data: bookings,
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

module.exports = getUserBookings;
