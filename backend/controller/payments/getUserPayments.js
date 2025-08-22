const PaymentModel = require("../../models/paymentModel");

const getUserPayments = async (req, res) => {
  try {
    const { userId } = req.body; // get userId from body
    if (!userId) {
      return res.status(400).json({
        message: "userId is required in the request body",
        success: false,
        error: true,
      });
    }

    const payments = await PaymentModel.find({ userId });

    res.json({
      message: `Payments for user ${userId} fetched successfully`,
      data: payments,
      success: true,
      error: false,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch user payments",
      success: false,
      error: error.message,
    });
  }
};

module.exports = getUserPayments;
