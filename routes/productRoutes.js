const express = require("express");
const router = express.Router();
const products = require("../data/products");

// GET semua produk
router.get("/", (req, res) => {
  res.json(products);
});

// GET detail produk
router.get("/:id", (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  res.json(product);
});

module.exports = router;
