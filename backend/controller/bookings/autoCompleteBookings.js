const BookingModel = require("../../models/bookingModel");

async function autoCompleteBookings(req, res) {
  try {
    const now = new Date();

    const result = await BookingModel.updateMany(
      { status: "confirmed", checkOut: { $lt: now } },
      { status: "completed" }
    );

    res.json({
      message: "Bookings auto-completed successfully",
      totalUpdated: result.modifiedCount,
      success: true,
      error: false,
    });
  } catch (err) {
    res.status(400).json({
      message: err.message || "Error auto-completing bookings",
      success: false,
      error: true,
    });
  }
}

module.exports = autoCompleteBookings;
