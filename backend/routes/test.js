const express = require("express");
const Test = require("../models/Test");

const router = express.Router();

// Get all aptitude tests
router.get("/", async (req, res) => {
  try {
    const tests = await Test.find();

    res.status(200).json(tests);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch tests",
      error: error.message,
    });
  }
});

// Get one test by ID
router.get("/:id", async (req, res) => {
  try {
    const test = await Test.findById(req.params.id);

    if (!test) {
      return res.status(404).json({
        message: "Test not found",
      });
    }

    res.status(200).json(test);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch test",
      error: error.message,
    });
  }
});

module.exports = router;