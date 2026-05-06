const express = require("express");
const router = express.Router();
const testimonials = require("../data/testimonials");

// GET semua testimoni
router.get("/", (req, res) => {
  res.json(testimonials);
});

module.exports = router;
