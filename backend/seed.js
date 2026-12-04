const mongoose = require("mongoose");
require("dotenv").config();

const Test = require("./models/Test");

const tests = [
  {
    title: "Aptitude Basics Test",
    category: "Aptitude",
    duration: 10,
    questions: [
      {
        question: "What is 20% of 150?",
        options: ["20", "30", "40", "50"],
        correctAnswer: "30",
        category: "Percentage",
        difficulty: "Easy",
      },
      {
        question: "If 5 pens cost ₹50, what is the cost of 1 pen?",
        options: ["₹5", "₹10", "₹15", "₹20"],
        correctAnswer: "₹10",
        category: "Arithmetic",
        difficulty: "Easy",
      },
      {
        question: "What is the next number: 2, 4, 8, 16, ?",
        options: ["20", "24", "32", "36"],
        correctAnswer: "32",
        category: "Number Series",
        difficulty: "Easy",
      },
      {
        question: "A train travels 60 km in 2 hours. What is its speed?",
        options: ["20 km/h", "30 km/h", "40 km/h", "60 km/h"],
        correctAnswer: "30 km/h",
        category: "Time and Distance",
        difficulty: "Easy",
      },
      {
        question: "If x + 5 = 12, what is x?",
        options: ["5", "6", "7", "8"],
        correctAnswer: "7",
        category: "Algebra",
        difficulty: "Easy",
      },
    ],
  },
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    await Test.deleteMany();

    await Test.insertMany(tests);

    console.log("Aptitude test added successfully");

    await mongoose.connection.close();
  } catch (error) {
    console.log("Error:", error.message);
  }
}

seedDatabase();