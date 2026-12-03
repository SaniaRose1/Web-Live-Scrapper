const mongoose = require("mongoose");

const scrapedDataSchema = new mongoose.Schema(
  {
    websiteUrl: {
      type: String,
      required: true,
      trim: true
    },

    title: {
      type: String,
      required: true,
      trim: true
    },

    image: {
      type: String,
      default: ""
    },

    price: {
      type: String,
      default: "Not Available"
    },

    rating: {
      type: String,
      default: "Not Available"
    },

    scrapedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

const ScrappedData = mongoose.model(
  "ScrappedData",
  scrapedDataSchema,
  "scraped_data"
);

module.exports = ScrappedData;