const AdsModel = require("../../models/adsModel");

async function updateAds(req, res) {
    try {
        const { id, name, image } = req.body;

        if (!id) {
            return res.status(400).json({
                message: "Ad ID is required",
                error: true,
                success: false
            });
        }

        const updatedAd = await AdsModel.findByIdAndUpdate(
            id,
            { name, image },
            { new: true }
        );

        if (!updatedAd) {
            return res.status(404).json({
                message: "Ad not found",
                error: true,
                success: false
            });
        }

        res.json({
            message: "Ad updated successfully",
            data: updatedAd,
            success: true,
            error: false
        });
    } catch (err) {
        res.status(400).json({
            message: err.message || err,
            error: true,
            success: false
        });
    }
}

module.exports = updateAds;
