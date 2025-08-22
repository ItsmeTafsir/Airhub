const PaymentModel = require("../../models/paymentModel");

const getAllPayments = async (req, res) => {
  try {
    const payments = await PaymentModel.find();
    res.json({
      message: "All payments fetched successfully",
      data: payments,
      success: true,
      error: false,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch payments",
      success: false,
      error: error.message,
    });
  }
};

module.exports = getAllPayments;
