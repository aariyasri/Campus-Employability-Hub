const express = require("express");
const mongoose = require("mongoose");
const Score = require("../models/Score");

const router = express.Router();

// =========================
// SAVE SCORE
// =========================
router.post("/", async (req, res) => {
  try {
    console.log("SCORE REQUEST RECEIVED:");
    console.log(req.body);

    const {
      studentId,
      testId,
      testTitle,
      score,
      totalQuestions,
    } = req.body;

    // Check required data
    if (
      !studentId ||
      !testId ||
      !testTitle ||
      score === undefined ||
      totalQuestions === undefined
    ) {
      console.log("MISSING SCORE DATA");

      return res.status(400).json({
        message: "Required score data is missing",
        receivedData: req.body,
      });
    }

    // Check MongoDB IDs
    if (!mongoose.Types.ObjectId.isValid(studentId)) {
      return res.status(400).json({
        message: "Invalid student ID",
        studentId,
      });
    }

    if (!mongoose.Types.ObjectId.isValid(testId)) {
      return res.status(400).json({
        message: "Invalid test ID",
        testId,
      });
    }

    const newScore = new Score({
      studentId,
      testId,
      testTitle,
      score,
      totalQuestions,
    });

    await newScore.save();

    console.log("SCORE SAVED SUCCESSFULLY");

    res.status(201).json({
      message: "Score saved successfully",
      score: newScore,
    });
  } catch (error) {
    console.log("================================");
    console.log("SCORE SAVE ERROR:");
    console.log(error);
    console.log("ERROR MESSAGE:", error.message);
    console.log("================================");

    res.status(500).json({
      message: "Failed to save score",
      error: error.message,
    });
  }
});

// =========================
// GET STUDENT SCORES
// =========================
router.get("/:studentId", async (req, res) => {
  try {
    const scores = await Score.find({
      studentId: req.params.studentId,
    }).sort({ createdAt: -1 });

    res.status(200).json(scores);
  } catch (error) {
    console.log("FETCH SCORE ERROR:", error.message);

    res.status(500).json({
      message: "Failed to fetch scores",
      error: error.message,
    });
  }
});

module.exports = router;