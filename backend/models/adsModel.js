const mongoose = require('mongoose');

const adsSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    image: {
      type: String, 
      required: true
    }
  },
  {
    timestamps: true
  }
);

const AdsModel = mongoose.model('Ad', adsSchema);

module.exports = AdsModel;
