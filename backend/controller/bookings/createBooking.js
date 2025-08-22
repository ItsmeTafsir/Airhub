const BookingModel = require("../../models/bookingModel");

async function createBooking(req, res) {
  try {
    const newBooking = new BookingModel(req.body);
    await newBooking.save();

    res.json({
      message: "Booking created successfully",
      data: newBooking,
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

module.exports = createBooking;
