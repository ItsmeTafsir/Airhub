const mongoose = require("mongoose");
const BookingModel = require("../../models/bookingModel");

const getAllBookings = async (req, res) => {
  try {
    const bookings = await BookingModel.aggregate([
      {
        $addFields: {
          bookingIdStr: { $toString: "$_id" }, // Convert _id to string
        },
      },
      {
        $lookup: {
          from: "payments",
          localField: "bookingIdStr", // match string version
          foreignField: "bookingId",
          as: "paymentInfo",
        },
      },
      {
        $addFields: {
          paymentInfo: { $arrayElemAt: ["$paymentInfo", 0] }, // flatten array to object
        },
      },
      {
        $project: { bookingIdStr: 0 }, // remove helper field
      },
    ]);

    res.status(200).json({
      message: "All bookings fetched successfully",
      data: bookings,
      success: true,
      error: false,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message || "Something went wrong",
      success: false,
      error: true,
    });
  }
};

module.exports = getAllBookings;
