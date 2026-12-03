const express = require("express");
const axios = require("axios");
const cheerio = require("cheerio");
const  ScrappedData = require("../models/Scrapped_data.js");

const router = express.Router();


router.post("/scrape", async (req, res) => {
    try {
        const { websiteUrl } = req.body;

        if (!websiteUrl) {
            return res.status(400).json({
                msg: "Website URL is required"
            });
        }

        
        const response = await axios.get(websiteUrl, {
            timeout: 15000,
            headers: {
                "User-Agent": "Mozilla/5.0"
            }
        });

       
        const $ = cheerio.load(response.data);

        
        let title = $("title").text().trim() || "No Title Found";

        
        let image = $("meta[property='og:image']").attr("content")
            || $(".product_pod img").first().attr("src")
            || $("img").first().attr("src")
            || "";

        
        if (image) {
            image = new URL(image, websiteUrl).href;
        }

        
        const price = $(".product_price .price_color").first().text().trim()
            || $("[itemprop='price'], .price, .product-price")
                .first().text().trim()
            || "Not Available";

        
        const ratingClass = $(".product_pod p.star-rating").first().attr("class");

        const rating = ratingClass
            ? ratingClass.replace("star-rating", "").trim()
            : $("[itemprop='ratingValue'], .rating, .product-rating")
                .first().text().trim() || "Not Available";

      
        title = $(".product_pod h3 a").first().attr("title") || title;

       
        const scrapedRecord = await ScrappedData.create({
            websiteUrl,
            title,
            image,
            price,
            rating
        });

        res.status(201).json({
            msg: "Website scraped successfully",
            data: scrapedRecord
        });

    } catch (error) {
        console.log("Scraping Error:", error.message);

        res.status(500).json({
            msg: "Unable to scrape website",
            error: error.message
        });
    }
});


router.get("/history", async (req, res) => {
    try {
        const data = await ScrappedData.find().sort({
            createdAt: -1
        });

        res.status(200).json({
            msg: "Scraped history fetched successfully",
            data
        });

    } catch (error) {
        res.status(500).json({
            msg: "Error fetching history",
            error: error.message
        });
    }
});



router.delete("/:id", async (req, res) => {
    try {
        const deletedData = await ScrappedData.findByIdAndDelete(
            req.params.id
        );

        if (!deletedData) {
            return res.status(404).json({
                msg: "Record not found"
            });
        }

        res.status(200).json({
            msg: "Record deleted successfully",
            data: deletedData
        });

    } catch (error) {
        res.status(500).json({
            msg: "Error deleting record",
            error: error.message
        });
    }
});

module.exports = router;