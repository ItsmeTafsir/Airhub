const HotelModel = require("../../models/hotelModel");

async function updateHotel(req, res) {
  try {
    const { id, ...updateData } = req.body;
    if (!id) {
      return res.status(400).json({
        message: "Hotel ID is required",
        error: true,
        success: false,
      });
    }

    const updatedHotel = await HotelModel.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    if (!updatedHotel) {
      return res.status(404).json({
        message: "Hotel not found",
        error: true,
        success: false,
      });
    }

    res.json({
      message: "Hotel updated successfully",
      data: updatedHotel,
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

module.exports = updateHotel;
