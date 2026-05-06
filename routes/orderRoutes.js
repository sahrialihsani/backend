const express = require("express");
const router = express.Router();
const multer = require("multer");

let orders = [];

// konfigurasi upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// POST pemesanan
router.post("/", upload.single("bukti"), (req, res) => {
  const { name, product, qty } = req.body;

  const order = {
    id: Date.now(),
    name,
    product,
    qty,
    bukti: req.file.filename
  };

  orders.push(order);

  res.json({
    message: "Pesanan berhasil dikirim",
    data: order
  });
});

module.exports = router;
