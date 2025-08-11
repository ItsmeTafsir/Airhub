const AdsModel = require("../../models/adsModel");

async function getAllAds(req, res) {
    try {
        const ads = await AdsModel.find();

        res.json({
            message: "All Ads",
            data: ads,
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

module.exports = getAllAds;
