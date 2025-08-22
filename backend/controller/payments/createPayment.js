const PaymentModel = require("../../models/paymentModel");
const BookingModel = require("../../models/bookingModel"); // import booking model

const createPayment = async (req, res) => {
  try {
    const newPayment = new PaymentModel(req.body);
    await newPayment.save();

    // If payment is completed, update the booking status
    if (newPayment.paymentStatus === "completed") {
      await BookingModel.findByIdAndUpdate(
        newPayment.bookingId,
        { status: "confirmed" },
        { new: true } // return the updated booking
      );
    }

    res.json({
      message: "Payment created successfully",
      data: newPayment,
      success: true,
      error: false,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create payment",
      success: false,
      error: error.message,
    });
  }
};

module.exports = createPayment;
