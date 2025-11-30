const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// routes
const authRoutes = require("./routes/authRoutes");
app.use("/api", authRoutes);

const productRoutes = require("./routes/productRoutes");
app.use("/api/products", productRoutes);

const orderRoutes = require("./routes/orderRoutes");
app.use("/api/orders", orderRoutes);

// test
app.get("/", (req, res) => {
  res.send("Server is running");
});

// DB
mongoose.connect("mongodb+srv://bibaebrahim10_db_user:KEn69aQ6w2uRZFdY@cluster0.ymeajdd.mongodb.net/?appName=Cluster0")
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error("DB error:", err));

app.listen(5000, () => console.log("Server on 5000"));