const HotelModel = require("../../models/hotelModel");

async function createHotel(req, res) {
  try {
    // Directly create new hotel with req.body
    const newHotel = new HotelModel(req.body);
    await newHotel.save();

    res.json({
      message: "Hotel created successfully",
      data: newHotel,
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

module.exports = createHotel;
