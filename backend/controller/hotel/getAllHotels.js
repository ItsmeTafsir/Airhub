const HotelModel = require("../../models/hotelModel");

async function getAllHotels(req, res) {
  try {
    const hotels = await HotelModel.find();
    res.json({
      message: "All hotels",
      data: hotels,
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

module.exports = getAllHotels;
