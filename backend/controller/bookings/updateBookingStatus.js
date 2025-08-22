const BookingModel = require("../../models/bookingModel");
const PaymentModel = require("../../models/paymentModel");

async function updateBookingStatus(req, res) {
  try {
    const { bookingId, status, userId } = req.body;

    if (!bookingId || !status || !userId) {
      throw new Error("bookingId, status, and userId are required");
    }

    const booking = await BookingModel.findById(bookingId);
    if (!booking) throw new Error("Booking not found");

    // Users can only cancel their own booking
    if (status !== "cancelled") {
      throw new Error("Users can only cancel bookings");
    }

    if (booking.userId !== userId) {
      throw new Error("Not authorized to update this booking");
    }

    // Users can only cancel before check-in
    if (new Date() >= new Date(booking.checkIn)) {
      throw new Error("Cannot cancel booking after check-in date");
    }

    booking.status = "cancelled";
    await booking.save();

    // Update payment to refunded
    const payment = await PaymentModel.findOne({ bookingId });
    if (payment) {
      payment.paymentStatus = "refunded";
      await payment.save();
    }

    res.json({
      message: "Booking cancelled and payment refunded successfully",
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

module.exports = updateBookingStatus;
