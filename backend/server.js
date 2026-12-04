const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const testRoutes = require("./routes/test");
const scoreRoutes = require("./routes/score");

console.log("TEST ROUTES LOADED");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/tests", testRoutes);
app.use("/api/scores", scoreRoutes);

console.log("TEST API REGISTERED");
console.log("SCORE API REGISTERED");

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully");
  })
  .catch((error) => {
    console.log(
      "MongoDB Connection Failed:",
      error.message
    );
  });

app.get("/", (req, res) => {
  res.send("Placement Platform Backend is Running!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server running on http://localhost:${PORT}`
  );
});