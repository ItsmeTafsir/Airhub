const BookingModel = require("../../models/bookingModel");

async function getBookingById(req, res) {
  try {
    const { bookingId } = req.body; // get bookingId from request body
    if (!bookingId) throw new Error("Booking ID is required");

    const booking = await BookingModel.findById(bookingId);
    if (!booking) throw new Error("Booking not found");

    res.json({
      message: "Booking fetched successfully",
      data: booking,
      success: true,
      error: false,
    });
  } catch (err) {
    res.status(400).json({
      message: err.message || err,
      success: false,
      error: true,
    });
  }
}

module.exports = getBookingById;
