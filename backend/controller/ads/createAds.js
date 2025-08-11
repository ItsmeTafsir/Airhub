const AdsModel = require("../../models/adsModel");

async function createAds(req, res) {
    try {
        const { name, image } = req.body;

        if (!name || !image) {
            return res.status(400).json({
                message: "Name and Image are required",
                error: true,
                success: false
            });
        }

        const newAd = new AdsModel({ name, image });
        await newAd.save();

        res.json({
            message: "Ad created successfully",
            data: newAd,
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

module.exports = createAds;
