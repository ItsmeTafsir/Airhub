const AdsModel = require("../../models/adsModel");

async function deleteAds(req, res) {
    try {
        const { id } = req.body;

        if (!id) {
            return res.status(400).json({
                message: "Ad ID is required",
                error: true,
                success: false
            });
        }

        const deletedAd = await AdsModel.findByIdAndDelete(id);

        if (!deletedAd) {
            return res.status(404).json({
                message: "Ad not found",
                error: true,
                success: false
            });
        }

        res.json({
            message: "Ad deleted successfully",
            data: deletedAd,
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

module.exports = deleteAds;
