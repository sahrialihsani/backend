const express = require("express");
const cors = require("cors");

const productRoutes = require("./routes/productRoutes");
const testimonialRoutes = require("./routes/testimonialRoutes");
const orderRoutes = require("./routes/orderRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// akses file upload
app.use("/uploads", express.static("uploads"));

// routing API
app.use("/api/products", productRoutes);
app.use("/api/testimonials", testimonialRoutes);
app.use("/api/orders", orderRoutes);

app.listen(3000, () => {
  console.log("Server berjalan di http://localhost:3000");
});
