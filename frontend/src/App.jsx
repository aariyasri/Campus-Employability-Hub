import { useEffect, useState } from "react";
import "./App.css";

function App() {
  // =====================================================
  // PAGE
  // =====================================================

  const [page, setPage] = useState(
    localStorage.getItem("student") ? "dashboard" : "login"
  );

  // =====================================================
  // LOGIN
  // =====================================================

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  // =====================================================
  // REGISTER
  // =====================================================

  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    rollNumber: "",
    department: "",
    year: "",
  });

  // =====================================================
  // STUDENT
  // =====================================================

  const [student, setStudent] = useState(
    JSON.parse(localStorage.getItem("student")) || null
  );

  const [message, setMessage] = useState("");

  // =====================================================
  // TEST
  // =====================================================

  const [test, setTest] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(0);
  const [testType, setTestType] = useState("aptitude");

  // =====================================================
  // SCORES
  // =====================================================

  const [scores, setScores] = useState([]);

  // =====================================================
  // COMPANY
  // =====================================================

  const [selectedCompany, setSelectedCompany] = useState(null);

  // =====================================================
  // LEARNING RESOURCES
  // =====================================================

  const [learningCategory, setLearningCategory] = useState("Java");

  // =====================================================
  // COMMUNICATION TEST
  // =====================================================

  const communicationQuestions = [
    {
      question:
        "How would you introduce yourself in a placement interview?",
      options: [
        "Give a clear and confident introduction about yourself",
        "Say only your name",
        "Remain silent",
        "Talk about unrelated personal matters",
      ],
      correctAnswer:
        "Give a clear and confident introduction about yourself",
    },
    {
      question:
        "What is the best way to answer an interview question you don't know?",
      options: [
        "Politely admit that you don't know and explain how you would learn it",
        "Make up an answer",
        "Ignore the interviewer",
        "Leave the interview",
      ],
      correctAnswer:
        "Politely admit that you don't know and explain how you would learn it",
    },
    {
      question:
        "Which communication style is most appropriate in a professional interview?",
      options: [
        "Clear, polite and confident",
        "Very casual",
        "Aggressive",
        "One-word answers only",
      ],
      correctAnswer: "Clear, polite and confident",
    },
    {
      question:
        "What should you do when an interviewer is speaking?",
      options: [
        "Listen carefully before responding",
        "Interrupt immediately",
        "Look at your phone",
        "Start talking about another topic",
      ],
      correctAnswer: "Listen carefully before responding",
    },
    {
      question:
        "Which is important for effective communication?",
      options: [
        "Clarity and active listening",
        "Speaking as fast as possible",
        "Using difficult words unnecessarily",
        "Avoiding eye contact",
      ],
      correctAnswer: "Clarity and active listening",
    },
    {
      question:
        "If you disagree with a teammate, what is the best approach?",
      options: [
        "Respectfully discuss the issue and find a solution",
        "Argue loudly",
        "Ignore the teammate",
        "Blame the teammate",
      ],
      correctAnswer:
        "Respectfully discuss the issue and find a solution",
    },
    {
      question:
        "What should you maintain during an interview?",
      options: [
        "Confidence, appropriate eye contact and professional body language",
        "Constantly looking at the floor",
        "Crossing your arms and avoiding the interviewer",
        "Using your phone",
      ],
      correctAnswer:
        "Confidence, appropriate eye contact and professional body language",
    },
    {
      question:
        "How should you answer a question about your weakness?",
      options: [
        "Mention a genuine weakness and explain how you are improving it",
        "Say you have no weaknesses",
        "Blame someone else",
        "Refuse to answer",
      ],
      correctAnswer:
        "Mention a genuine weakness and explain how you are improving it",
    },
    {
      question:
        "What is active listening?",
      options: [
        "Paying attention, understanding and responding appropriately",
        "Waiting only for your turn to speak",
        "Ignoring the speaker",
        "Changing the topic",
      ],
      correctAnswer:
        "Paying attention, understanding and responding appropriately",
    },
    {
      question:
        "What is the best way to end a professional interview?",
      options: [
        "Thank the interviewer politely",
        "Leave without saying anything",
        "Argue about the result",
        "Ask unrelated personal questions",
      ],
      correctAnswer: "Thank the interviewer politely",
    },
  ];

  // =====================================================
  // TECHNICAL TEST
  // =====================================================

  const technicalQuestions = [
    {
      question:
        "Which OOP concept allows the same method to behave differently?",
      options: [
        "Encapsulation",
        "Inheritance",
        "Polymorphism",
        "Abstraction",
      ],
      correctAnswer: "Polymorphism",
    },
    {
      question:
        "Which keyword is used to inherit a class in Java?",
      options: [
        "implements",
        "extends",
        "inherits",
        "super",
      ],
      correctAnswer: "extends",
    },
    {
      question:
        "Which data structure follows FIFO?",
      options: [
        "Stack",
        "Queue",
        "Tree",
        "Graph",
      ],
      correctAnswer: "Queue",
    },
    {
      question:
        "Which SQL command is used to retrieve data?",
      options: [
        "INSERT",
        "UPDATE",
        "SELECT",
        "DELETE",
      ],
      correctAnswer: "SELECT",
    },
    {
      question:
        "Which normal form removes partial dependency?",
      options: [
        "1NF",
        "2NF",
        "3NF",
        "BCNF",
      ],
      correctAnswer: "2NF",
    },
    {
      question:
        "Which protocol is used for secure web communication?",
      options: [
        "HTTP",
        "FTP",
        "HTTPS",
        "SMTP",
      ],
      correctAnswer: "HTTPS",
    },
    {
      question:
        "Which OSI layer is responsible for routing?",
      options: [
        "Transport",
        "Network",
        "Session",
        "Application",
      ],
      correctAnswer: "Network",
    },
    {
      question:
        "Which data type is immutable in Python?",
      options: [
        "List",
        "Dictionary",
        "Tuple",
        "Set",
      ],
      correctAnswer: "Tuple",
    },
    {
      question:
        "What is the time complexity of binary search?",
      options: [
        "O(n)",
        "O(log n)",
        "O(n²)",
        "O(1)",
      ],
      correctAnswer: "O(log n)",
    },
    {
      question:
        "Which memory is volatile?",
      options: [
        "ROM",
        "Hard Disk",
        "RAM",
        "SSD",
      ],
      correctAnswer: "RAM",
    },
    {
      question:
        "Which key uniquely identifies a record in a database?",
      options: [
        "Foreign Key",
        "Primary Key",
        "Candidate Key",
        "Composite Key",
      ],
      correctAnswer: "Primary Key",
    },
    {
      question:
        "Which Java collection does not allow duplicate elements?",
      options: [
        "List",
        "ArrayList",
        "Set",
        "Queue",
      ],
      correctAnswer: "Set",
    },
    {
      question:
        "What is the core component of an operating system?",
      options: [
        "Compiler",
        "Kernel",
        "Browser",
        "Database",
      ],
      correctAnswer: "Kernel",
    },
    {
      question:
        "What does HTTP status code 404 mean?",
      options: [
        "Server Error",
        "Unauthorized",
        "Not Found",
        "Bad Request",
      ],
      correctAnswer: "Not Found",
    },
    {
      question:
        "Which data structure is mainly used in recursion?",
      options: [
        "Queue",
        "Stack",
        "Tree",
        "Graph",
      ],
      correctAnswer: "Stack",
    },
  ];

  // =====================================================
  // COMPANY DATA
  // =====================================================

  const companies = [
    {
      name: "Wipro",
      logo: "🔵",
      role: "Project Engineer",
      description:
        "A good opportunity for students who combine problem-solving ability with technical and communication skills.",
      requirements: {
        aptitude: 70,
        communication: 70,
        technical: 70,
        problemSolving: 75,
        logical: 65,
      },
      focusAreas: [
        "Problem Solving",
        "Technical Skills",
        "Communication",
      ],
    },
    {
      name: "TCS",
      logo: "🏢",
      role: "Graduate Trainee",
      description:
        "A strong entry-level role for graduates with good aptitude, communication and problem-solving skills.",
      requirements: {
        aptitude: 75,
        communication: 70,
        technical: 65,
        problemSolving: 75,
        logical: 70,
      },
      focusAreas: [
        "Communication",
        "Problem Solving",
        "Aptitude",
      ],
    },
    {
      name: "Infosys",
      logo: "💙",
      role: "Systems Engineer",
      description:
        "Suitable for students with balanced aptitude, technical fundamentals and communication skills.",
      requirements: {
        aptitude: 75,
        communication: 70,
        technical: 75,
        problemSolving: 70,
        logical: 75,
      },
      focusAreas: [
        "Technical Skills",
        "Logical Reasoning",
        "Communication",
      ],
    },
    {
      name: "Accenture",
      logo: "🟣",
      role: "Associate Software Engineer",
      description:
        "A role that values aptitude, logical reasoning, communication and technical fundamentals.",
      requirements: {
        aptitude: 75,
        communication: 75,
        technical: 70,
        problemSolving: 70,
        logical: 80,
      },
      focusAreas: [
        "Logical Reasoning",
        "Communication",
        "Technical Skills",
      ],
    },
    {
      name: "Cognizant",
      logo: "🟠",
      role: "Programmer Analyst",
      description:
        "Best suited for students who demonstrate strong analytical and technical problem-solving ability.",
      requirements: {
        aptitude: 75,
        communication: 65,
        technical: 75,
        problemSolving: 80,
        logical: 75,
      },
      focusAreas: [
        "Problem Solving",
        "Technical Skills",
        "Aptitude",
      ],
    },
    {
      name: "Zoho",
      logo: "🔴",
      role: "Software Developer",
      description:
        "A technically focused role where problem solving, logical thinking and technical ability are important.",
      requirements: {
        aptitude: 80,
        communication: 65,
        technical: 85,
        problemSolving: 85,
        logical: 85,
      },
      focusAreas: [
        "Technical Skills",
        "Problem Solving",
        "Logical Reasoning",
      ],
    },
  ];

  // =====================================================
  // PLACEMENT PLATFORM SETTINGS
  // =====================================================

  const collegeName =
    "K. Ramakrishnan College of Technology";

  const getLocalPerformance = () => {
    try {
      return JSON.parse(
        localStorage.getItem("placementPerformance") || "[]"
      );
    } catch {
      return [];
    }
  };

  const saveLocalPerformance = (entry) => {
    const existing = getLocalPerformance();

    const updated = [
      ...existing,
      {
        ...entry,
        date: new Date().toISOString(),
      },
    ];

    localStorage.setItem(
      "placementPerformance",
      JSON.stringify(updated)
    );
  };

  const recordDailyActivity = () => {
    const today = new Date().toISOString().split("T")[0];

    let dates = [];

    try {
      dates = JSON.parse(
        localStorage.getItem("dailyActivityDates") || "[]"
      );
    } catch {
      dates = [];
    }

    if (!dates.includes(today)) {
      dates.push(today);
      localStorage.setItem(
        "dailyActivityDates",
        JSON.stringify(dates)
      );
    }
  };

  const calculateDailyStreak = () => {
    let dates = [];

    try {
      dates = JSON.parse(
        localStorage.getItem("dailyActivityDates") || "[]"
      );
    } catch {
      dates = [];
    }

    const uniqueDates = [
      ...new Set(dates),
    ].sort((a, b) => b.localeCompare(a));

    if (uniqueDates.length === 0) return 0;

    const today = new Date();
    const todayString =
      today.toISOString().split("T")[0];

    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const yesterdayString =
      yesterday.toISOString().split("T")[0];

    if (
      uniqueDates[0] !== todayString &&
      uniqueDates[0] !== yesterdayString
    ) {
      return 0;
    }

    let streak = 1;

    for (let i = 1; i < uniqueDates.length; i++) {
      const current = new Date(uniqueDates[i - 1]);
      const previous = new Date(uniqueDates[i]);

      const difference =
        (current - previous) /
        (1000 * 60 * 60 * 24);

      if (difference === 1) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  };

  // =====================================================
  // LOAD SCORES
  // =====================================================

  const loadScoresData = async () => {
    try {
      const studentId = student?._id || student?.id;

      if (!studentId) return;

      const response = await fetch(
        `http://localhost:5000/api/scores/${studentId}`
      );

      const data = await response.json();

      if (response.ok && Array.isArray(data)) {
        setScores(data);
      }
    } catch (error) {
      console.log("Could not load scores");
    }
  };

  useEffect(() => {
    if (student) {
      loadScoresData();
    }
  }, [student]);

  // =====================================================
  // LOGIN
  // =====================================================

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(loginData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem(
          "student",
          JSON.stringify(data.student)
        );

        setStudent(data.student);
        setPage("dashboard");
        setMessage("");

        setLoginData({
          email: "",
          password: "",
        });
      } else {
        setMessage(data.message || "Login failed");
      }
    } catch (error) {
      setMessage("Backend server is not running.");
    }
  };

  // =====================================================
  // REGISTER
  // =====================================================

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(registerData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("Registration successful! Please login.");
        setPage("login");

        setRegisterData({
          name: "",
          email: "",
          password: "",
          rollNumber: "",
          department: "",
          year: "",
        });
      } else {
        setMessage(data.message || "Registration failed");
      }
    } catch (error) {
      setMessage("Backend server is not running.");
    }
  };

  // =====================================================
  // START APTITUDE TEST
  // =====================================================

  const startAptitudeTest = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/tests"
      );

      const data = await response.json();

      if (response.ok) {
        if (!Array.isArray(data) || data.length === 0) {
          alert("No aptitude tests available.");
          return;
        }

        setTest(data[0]);
        setTestType("aptitude");
        setCurrentQuestion(0);
        setAnswers({});
        setScore(0);
        setPage("test");
      } else {
        alert("Failed to load aptitude tests.");
      }
    } catch (error) {
      alert("Backend server is not running.");
    }
  };

  // =====================================================
  // START COMMUNICATION TEST
  // =====================================================

  const startCommunicationTest = () => {
    setTest({
      id: "communication-test",
      title: "Communication & Interview Skills Test",
      questions: communicationQuestions,
    });

    setTestType("communication");
    setCurrentQuestion(0);
    setAnswers({});
    setScore(0);
    setPage("test");
  };

  // =====================================================
  // START TECHNICAL
  // =====================================================

  const startTechnicalTest = () => {
    setTest({
      id: "technical-test",
      title: "Technical Skills Test",
      questions: technicalQuestions,
    });

    setTestType("technical");
    setCurrentQuestion(0);
    setAnswers({});
    setScore(0);
    setPage("test");
  };

  // =====================================================
  // ANSWER
  // =====================================================

  const handleAnswer = (answer) => {
    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [currentQuestion]: answer,
    }));
  };

  // =====================================================
  // NEXT
  // =====================================================

  const nextQuestion = () => {
    if (
      test &&
      currentQuestion < test.questions.length - 1
    ) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  // =====================================================
  // PREVIOUS
  // =====================================================

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  // =====================================================
  // SUBMIT TEST
  // =====================================================

  const submitTest = async () => {
    if (!student) {
      alert("Please login again.");
      return;
    }

    if (!test) {
      alert("Test information is missing.");
      return;
    }

    let finalScore = 0;

    test.questions.forEach((question, index) => {
      if (
        answers[index] === question.correctAnswer
      ) {
        finalScore++;
      }
    });

    // =================================================
    // COMMUNICATION TEST RESULT
    // =================================================

    if (
      testType === "communication" ||
      testType === "technical"
    ) {
      const percentage = Math.round(
        (finalScore / test.questions.length) * 100
      );

      const updatedStudent = {
        ...student,
        ...(testType === "communication"
          ? { communicationScore: percentage }
          : { technicalScore: percentage }),
      };

      setStudent(updatedStudent);

      localStorage.setItem(
        "student",
        JSON.stringify(updatedStudent)
      );

      saveLocalPerformance({
        type: testType,
        title:
          test.title ||
          (testType === "technical"
            ? "Technical Skills Test"
            : "Communication & Interview Skills Test"),
        score: finalScore,
        totalQuestions: test.questions.length,
        percentage,
      });

      recordDailyActivity();

      setScore(finalScore);
      setPage("result");

      return;
    }

    // =================================================
    // APTITUDE TEST RESULT
    // =================================================

    const studentId = student._id || student.id;
    const testId = test._id || test.id;

    if (!studentId) {
      alert("Student ID is missing. Please login again.");
      return;
    }

    if (!testId) {
      alert("Test ID is missing.");
      return;
    }

    const scoreData = {
      studentId,
      testId,
      testTitle: test.title || "Aptitude Test",
      score: finalScore,
      totalQuestions: test.questions.length,
    };

    try {
      const response = await fetch(
        "http://localhost:5000/api/scores",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(scoreData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        recordDailyActivity();

        setScore(finalScore);

        await loadScoresData();

        setPage("result");
      } else {
        alert(
          data.message ||
            data.error ||
            "Failed to save score"
        );
      }
    } catch (error) {
      console.log("Score error:", error);

      alert(
        "Unable to connect to backend server."
      );
    }
  };

  // =====================================================
  // SHOW SCORES
  // =====================================================

  const showScores = async () => {
    await loadScoresData();
    setPage("scores");
  };

  // =====================================================
  // SHOW COMPANIES
  // =====================================================

  const showCompanies = () => {
    setSelectedCompany(null);
    setPage("companies");
  };

  // =====================================================
  // APTITUDE SCORE
  // =====================================================

  const aptitudeScore =
    scores.length > 0
      ? Math.max(
          ...scores.map((item) =>
            item.totalQuestions > 0
              ? Math.round(
                  (item.score /
                    item.totalQuestions) *
                    100
                )
              : 0
          )
        )
      : 60;

  // =====================================================
  // OTHER SKILLS
  // =====================================================

  const communicationScore =
    student?.communicationScore ?? 25;

  const technicalScore =
    student?.technicalScore ?? 68;

  const problemSolvingScore =
    student?.problemSolvingScore ?? 78;

  const logicalScore =
    student?.logicalScore ?? 74;

  // =====================================================
  // STUDENT SKILLS
  // =====================================================

  const studentSkills = {
    aptitude: aptitudeScore,
    communication: communicationScore,
    technical: technicalScore,
    problemSolving: problemSolvingScore,
    logical: logicalScore,
  };

  // =====================================================
  // COMPANY MATCH
  // =====================================================

  const calculateCompanyMatch = (company) => {
    const skillKeys = [
      "aptitude",
      "communication",
      "technical",
      "problemSolving",
      "logical",
    ];

    let totalMatch = 0;

    skillKeys.forEach((skill) => {
      const studentValue = studentSkills[skill];
      const requiredValue =
        company.requirements[skill];

      let match =
        (studentValue / requiredValue) * 100;

      if (match > 100) {
        match = 100;
      }

      totalMatch += match;
    });

    return Math.round(
      totalMatch / skillKeys.length
    );
  };

  // =====================================================
  // MATCH LEVEL
  // =====================================================

  const getMatchLevel = (match) => {
    if (match >= 90) {
      return {
        text: "Excellent Match",
        emoji: "🔥",
      };
    }

    if (match >= 80) {
      return {
        text: "Great Match",
        emoji: "🌟",
      };
    }

    if (match >= 70) {
      return {
        text: "Good Match",
        emoji: "✨",
      };
    }

    if (match >= 60) {
      return {
        text: "Potential Match",
        emoji: "💡",
      };
    }

    return {
      text: "Needs Improvement",
      emoji: "🎯",
    };
  };

  // =====================================================
  // WEAK AREAS
  // =====================================================

  const getWeakAreas = (company) => {
    const skillLabels = {
      aptitude: "Aptitude",
      communication: "Communication",
      technical: "Technical Skills",
      problemSolving: "Problem Solving",
      logical: "Logical Reasoning",
    };

    const weakAreas = [];

    Object.keys(company.requirements).forEach(
      (skill) => {
        const studentValue =
          studentSkills[skill];

        const requiredValue =
          company.requirements[skill];

        if (studentValue < requiredValue) {
          weakAreas.push({
            key: skill,
            name: skillLabels[skill],
            score: studentValue,
            required: requiredValue,
            gap:
              requiredValue -
              studentValue,
          });
        }
      }
    );

    return weakAreas.sort(
      (a, b) => b.gap - a.gap
    );
  };

  // =====================================================
  // STRONG AREAS
  // =====================================================

  const getStrongAreas = (company) => {
    const skillLabels = {
      aptitude: "Aptitude",
      communication: "Communication",
      technical: "Technical Skills",
      problemSolving: "Problem Solving",
      logical: "Logical Reasoning",
    };

    const strongAreas = [];

    Object.keys(company.requirements).forEach(
      (skill) => {
        const studentValue =
          studentSkills[skill];

        const requiredValue =
          company.requirements[skill];

        if (studentValue >= requiredValue) {
          strongAreas.push({
            key: skill,
            name: skillLabels[skill],
            score: studentValue,
          });
        }
      }
    );

    return strongAreas;
  };

  // =====================================================
  // DASHBOARD STATISTICS
  // =====================================================

  const localPerformance = getLocalPerformance();

  const allPerformance = [
    ...scores.map((item) => ({
      type: "aptitude",
      title: item.testTitle || "Aptitude Test",
      score: item.score,
      totalQuestions: item.totalQuestions,
      percentage:
        item.totalQuestions > 0
          ? Math.round(
              (item.score /
                item.totalQuestions) *
                100
            )
          : 0,
    })),
    ...localPerformance,
  ];

  const testsCompleted =
    allPerformance.length;

  const averageScore =
    allPerformance.length > 0
      ? Math.round(
          allPerformance.reduce(
            (total, item) =>
              total + (item.percentage || 0),
            0
          ) / allPerformance.length
        )
      : 0;

  const bestScore =
    allPerformance.length > 0
      ? Math.max(
          ...allPerformance.map(
            (item) => item.percentage || 0
          )
        )
      : 0;

  const currentStreak =
    calculateDailyStreak();

  // =====================================================
  // LOGOUT
  // =====================================================

  const logout = () => {
    localStorage.removeItem("student");

    setStudent(null);
    setPage("login");
    setTest(null);
    setAnswers({});
    setScore(0);
    setScores([]);
  };

  // =====================================================
  // LOGIN PAGE
  // =====================================================

  if (page === "login") {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <div className="logo-circle">🎓</div>

          <h1>Placement Platform</h1>

          <p className="subtitle">
            Your journey to career success
            starts here 🚀
          </p>

          <h2>Student Login</h2>

          <form onSubmit={handleLogin}>
            <div className="input-group">
              <label>Email</label>

              <input
                type="email"
                placeholder="Enter your email"
                value={loginData.email}
                onChange={(e) =>
                  setLoginData({
                    ...loginData,
                    email: e.target.value,
                  })
                }
                required
              />
            </div>

            <div className="input-group">
              <label>Password</label>

              <input
                type="password"
                placeholder="Enter your password"
                value={loginData.password}
                onChange={(e) =>
                  setLoginData({
                    ...loginData,
                    password: e.target.value,
                  })
                }
                required
              />
            </div>

            <button
              className="primary-btn"
              type="submit"
            >
              Login →
            </button>
          </form>

          {message && (
            <p className="message">
              {message}
            </p>
          )}

          <p className="switch-text">
            Don't have an account?
          </p>

          <button
            className="secondary-btn"
            onClick={() => {
              setMessage("");
              setPage("register");
            }}
          >
            Create Account
          </button>
        </div>
      </div>
    );
  }

  // =====================================================
  // REGISTER PAGE
  // =====================================================

  if (page === "register") {
    return (
      <div className="auth-page">
        <div className="auth-card register-card">
          <div className="logo-circle">✨</div>

          <h1>Create Account</h1>

          <p className="subtitle">
            Join the Placement Platform
          </p>

          <form onSubmit={handleRegister}>
            <div className="input-group">
              <label>Full Name</label>

              <input
                type="text"
                placeholder="Enter your name"
                value={registerData.name}
                onChange={(e) =>
                  setRegisterData({
                    ...registerData,
                    name: e.target.value,
                  })
                }
                required
              />
            </div>

            <div className="input-group">
              <label>Email</label>

              <input
                type="email"
                placeholder="Enter your email"
                value={registerData.email}
                onChange={(e) =>
                  setRegisterData({
                    ...registerData,
                    email: e.target.value,
                  })
                }
                required
              />
            </div>

            <div className="input-group">
              <label>Password</label>

              <input
                type="password"
                placeholder="Create a password"
                value={registerData.password}
                onChange={(e) =>
                  setRegisterData({
                    ...registerData,
                    password: e.target.value,
                  })
                }
                required
              />
            </div>

            <div className="input-group">
              <label>Roll Number</label>

              <input
                type="text"
                placeholder="Enter roll number"
                value={registerData.rollNumber}
                onChange={(e) =>
                  setRegisterData({
                    ...registerData,
                    rollNumber: e.target.value,
                  })
                }
                required
              />
            </div>

            <div className="input-group">
              <label>Department</label>

              <input
                type="text"
                placeholder="Eg: B.Tech IT"
                value={registerData.department}
                onChange={(e) =>
                  setRegisterData({
                    ...registerData,
                    department: e.target.value,
                  })
                }
                required
              />
            </div>

            <div className="input-group">
              <label>Year</label>

              <select
                value={registerData.year}
                onChange={(e) =>
                  setRegisterData({
                    ...registerData,
                    year: e.target.value,
                  })
                }
                required
              >
                <option value="">
                  Select Year
                </option>

                <option value="1st Year">
                  1st Year
                </option>

                <option value="2nd Year">
                  2nd Year
                </option>

                <option value="3rd Year">
                  3rd Year
                </option>

                <option value="Final Year">
                  Final Year
                </option>
              </select>
            </div>

            <button
              className="primary-btn"
              type="submit"
            >
              Create Account →
            </button>
          </form>

          {message && (
            <p className="message">
              {message}
            </p>
          )}

          <button
            className="link-btn"
            onClick={() => {
              setMessage("");
              setPage("login");
            }}
          >
            ← Back to Login
          </button>
        </div>
      </div>
    );
  }

  // =====================================================
  // DASHBOARD
  // =====================================================

  if (page === "dashboard" && student) {
    return (
      <div className="dashboard-page">
        <header className="topbar">
          <div className="brand">
            🎓 Placement Platform
          </div>

          <button
            className="logout-btn"
            onClick={logout}
          >
            Logout
          </button>
        </header>

        <main className="dashboard-container">
          <section className="welcome-card">
            <div>
              <p className="small-title">
                STUDENT DASHBOARD
              </p>

              <h1>
                Welcome, {student.name}! 👋
              </h1>

              <p>
                Keep learning, keep practicing
                and get placement ready.
              </p>
            </div>

            <div className="welcome-icon">
              🚀
            </div>
          </section>

          <section className="profile-card">
            <div className="profile-avatar">
              {student.name
                ?.charAt(0)
                ?.toUpperCase()}
            </div>

            <div className="profile-info">
              <h2>{student.name}</h2>

              <p>{student.email}</p>

              <div className="profile-tags">
                <span>
                  🎓 {student.department}
                </span>

                <span>
                  📚 {student.year}
                </span>

                <span>
                  🆔 {student.rollNumber}
                </span>
              </div>
            </div>
          </section>

          <h2 className="section-title">
            Your Progress 📊
          </h2>

          <section className="stats-grid">
            <div className="stat-card stat-purple">
              <div className="stat-icon">📝</div>

              <div>
                <p>Tests Completed</p>

                <h2>{testsCompleted}</h2>

                <span>
                  Keep practicing!
                </span>
              </div>
            </div>

            <div className="stat-card stat-blue">
              <div className="stat-icon">🎯</div>

              <div>
                <p>Average Score</p>

                <h2>{averageScore}%</h2>

                <span>
                  Overall performance
                </span>
              </div>
            </div>

            <div className="stat-card stat-orange">
              <div className="stat-icon">🔥</div>

              <div>
                <p>Current Streak</p>

                <h2>{currentStreak}</h2>

                <span>
                  Tests completed
                </span>
              </div>
            </div>

            <div className="stat-card stat-green">
              <div className="stat-icon">🏆</div>

              <div>
                <p>Best Score</p>

                <h2>{bestScore}%</h2>

                <span>
                  Personal best
                </span>
              </div>
            </div>
          </section>

          <h2 className="section-title">
            Placement Activities 🚀
          </h2>

          <section className="activity-grid">
            {/* APTITUDE */}

            <button
              className="activity-card purple"
              onClick={startAptitudeTest}
            >
              <span className="activity-icon">
                🧠
              </span>

              <h3>Aptitude Tests</h3>

              <p>
                Practice aptitude questions
              </p>

              <span className="card-arrow">
                →
              </span>
            </button>

            {/* TECHNICAL */}

            <button
              className="activity-card blue"
              onClick={startTechnicalTest}
            >
              <span className="activity-icon">
                💻
              </span>

              <h3>Technical Tests</h3>

              <p>
                Improve your technical skills
              </p>

              <span className="card-arrow">
                →
              </span>
            </button>

            {/* COMMUNICATION */}

            <button
              className="activity-card communication"
              onClick={startCommunicationTest}
            >
              <span className="activity-icon">
                💬
              </span>

              <h3>Communication Test</h3>

              <p>
                Evaluate your communication
                and interview skills
              </p>

              <span className="card-arrow">
                →
              </span>
            </button>

            {/* LEARNING HUB */}

            <button
              className="activity-card cyan"
              onClick={() => { setLearningCategory("Java"); setPage("learning"); }}
            >
              <span className="activity-icon">📚</span>
              <h3>Learning Hub</h3>
              <p>Learn Java, Python, technical concepts and communication</p>
              <span className="card-arrow">→</span>
            </button>

            {/* SCORES */}

            <button
              className="activity-card pink"
              onClick={showScores}
            >
              <span className="activity-icon">
                📊
              </span>

              <h3>My Scores</h3>

              <p>
                View your test performance
              </p>

              <span className="card-arrow">
                →
              </span>
            </button>

            {/* COMPANIES */}

            <button
              className="activity-card orange"
              onClick={showCompanies}
            >
              <span className="activity-icon">
                🏢
              </span>

              <h3>Company Suggestions</h3>

              <p>
                Find companies matching
                your skills
              </p>

              <span className="card-arrow">
                →
              </span>
            </button>

            {/* STREAK */}

            <button
              className="activity-card green"
              onClick={() => setPage("streak")}
            >
              <span className="activity-icon">
                🔥
              </span>

              <h3>Daily Streak</h3>

              <p>
                Maintain your daily learning streak
              </p>

              <span className="card-arrow">
                →
              </span>
            </button>

            {/* CERTIFICATES */}

            <button
              className="activity-card yellow"
              onClick={() => setPage("certificate")}
            >
              <span className="activity-icon">
                🏆
              </span>

              <h3>Certificates</h3>

              <p>
                Generate your placement certificate
              </p>

              <span className="card-arrow">
                →
              </span>
            </button>

            {/* REPORTS */}

            <button
              className="activity-card cyan"
              onClick={() => setPage("report")}
            >
              <span className="activity-icon">
                📈
              </span>

              <h3>Reports</h3>

              <p>
                Generate your placement report
              </p>

              <span className="card-arrow">
                →
              </span>
            </button>
          </section>
        </main>
      </div>
    );
  }

  // =====================================================
  // LEARNING HUB PAGE
  // =====================================================

  if (page === "learning") {
    const learningResources = {
      Java: [
        { title: "Java Basics and Syntax", description: "Variables, data types, operators and input/output", site: "W3Schools", url: "https://www.w3schools.com/java/" },
        { title: "Control Statements and Loops", description: "if/else, switch, for, while and do-while", site: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/java/loops-in-java/" },
        { title: "Object-Oriented Programming (OOP)", description: "Classes, objects, inheritance, polymorphism, abstraction and encapsulation", site: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/java/object-oriented-programming-oops-concept-in-java/" },
        { title: "Arrays and Strings", description: "Store collections of values and work with text", site: "W3Schools", url: "https://www.w3schools.com/java/java_arrays.asp" },
        { title: "Collections Framework", description: "List, Set, Map, ArrayList and HashMap", site: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/java/collections-in-java-2/" },
        { title: "Exception Handling", description: "try, catch, finally, throw and throws", site: "W3Schools", url: "https://www.w3schools.com/java/java_try_catch.asp" },
        { title: "Java Coding Practice", description: "Practice programming problems", site: "HackerRank", url: "https://www.hackerrank.com/domains/java" },
      ],
      Python: [
        { title: "Python Basics", description: "Syntax, variables, data types and input/output", site: "W3Schools", url: "https://www.w3schools.com/python/" },
        { title: "Conditions and Loops", description: "if/elif/else, for and while loops", site: "W3Schools", url: "https://www.w3schools.com/python/python_conditions.asp" },
        { title: "Functions", description: "Define functions, parameters and return values", site: "W3Schools", url: "https://www.w3schools.com/python/python_functions.asp" },
        { title: "Lists, Tuples and Dictionaries", description: "Work with Python collection types", site: "W3Schools", url: "https://www.w3schools.com/python/python_lists.asp" },
        { title: "Object-Oriented Python", description: "Classes, objects, inheritance and methods", site: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/python/python-oops-concepts/" },
        { title: "Python Coding Practice", description: "Solve beginner-to-intermediate coding challenges", site: "HackerRank", url: "https://www.hackerrank.com/domains/python" },
      ],
      "Computer Networks": [
        { title: "Networking Fundamentals", description: "Network types, devices and protocols", site: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/computer-network-tutorials/" },
        { title: "OSI and TCP/IP Models", description: "Understand network layers and their responsibilities", site: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/layers-of-osi-model/" },
        { title: "HTTP and HTTPS", description: "Learn how web communication works", site: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview" },
      ],
      "Operating Systems": [
        { title: "Operating System Fundamentals", description: "Processes, threads, memory and file systems", site: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/operating-systems/" },
        { title: "Process Management", description: "Process states, scheduling and context switching", site: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/cpu-scheduling-in-operating-systems/" },
        { title: "Memory Management", description: "Paging, virtual memory and allocation", site: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/operating-systems/" },
      ],
      DBMS: [
        { title: "DBMS Fundamentals", description: "Tables, keys, relationships and normalization", site: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/dbms/" },
        { title: "SQL Tutorial", description: "SELECT, INSERT, UPDATE, DELETE, joins and grouping", site: "W3Schools", url: "https://www.w3schools.com/sql/" },
        { title: "Normalization", description: "Understand 1NF, 2NF, 3NF and data redundancy", site: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/database-normalization-normal-forms/" },
      ],
      "Web Development": [
        { title: "HTML", description: "Build the structure of web pages", site: "W3Schools", url: "https://www.w3schools.com/html/" },
        { title: "CSS", description: "Style pages with layouts, colors and responsive design", site: "W3Schools", url: "https://www.w3schools.com/css/" },
        { title: "JavaScript", description: "Add interactivity and logic to websites", site: "W3Schools", url: "https://www.w3schools.com/js/" },
        { title: "React", description: "Build component-based user interfaces", site: "React Docs", url: "https://react.dev/learn" },
      ],
      Communication: [
        { title: "Speaking Skills", description: "Practise clear, confident everyday English", site: "British Council", url: "https://learnenglish.britishcouncil.org/skills/speaking" },
        { title: "Listening Skills", description: "Improve understanding of spoken English", site: "British Council", url: "https://learnenglish.britishcouncil.org/skills/listening" },
        { title: "Grammar", description: "Review grammar for clearer speaking and writing", site: "British Council", url: "https://learnenglish.britishcouncil.org/grammar" },
        { title: "Interview Preparation", description: "Practise common interview questions and answers", site: "Indeed Career Guide", url: "https://www.indeed.com/career-advice/interviewing" },
        { title: "Vocabulary Practice", description: "Build useful vocabulary for communication", site: "BBC Learning English", url: "https://www.bbc.co.uk/learningenglish" },
      ],
      "Aptitude & Reasoning": [
        { title: "Quantitative Aptitude", description: "Percentages, ratios, averages, profit and loss", site: "IndiaBIX", url: "https://www.indiabix.com/aptitude/questions-and-answers/" },
        { title: "Logical Reasoning", description: "Series, patterns, coding-decoding and arrangements", site: "IndiaBIX", url: "https://www.indiabix.com/logical-reasoning/questions-and-answers/" },
        { title: "Verbal Ability", description: "Grammar, sentence correction and comprehension", site: "IndiaBIX", url: "https://www.indiabix.com/verbal-ability/questions-and-answers/" },
      ],
    };

    const categories = Object.keys(learningResources);
    const currentResources = learningResources[learningCategory] || learningResources.Java;

    return (
      <div className="dashboard-page">
        <header className="topbar">
          <div className="brand">🎓 Placement Platform</div>
          <button className="logout-btn" onClick={logout}>Logout</button>
        </header>
        <main className="dashboard-container">
          <button className="back-btn dark-back" onClick={() => setPage("dashboard")}>← Dashboard</button>
          <section style={{ background: "white", borderRadius: "22px", padding: "28px", marginTop: "22px", boxShadow: "0 12px 35px rgba(0,0,0,0.07)" }}>
            <div style={{ marginBottom: "24px" }}>
              <p className="small-title">LEARN AND IMPROVE</p>
              <h1 style={{ margin: "8px 0" }}>📚 Learning Hub</h1>
              <p style={{ color: "#64748b", lineHeight: 1.6 }}>Choose a subject, select the concept you want to improve, and open a trusted learning resource directly from here.</p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "24px" }}>
              {categories.map((category) => (
                <button key={category} onClick={() => setLearningCategory(category)} style={{ border: learningCategory === category ? "1px solid #4338ca" : "1px solid #e2e8f0", background: learningCategory === category ? "#eef2ff" : "#fff", color: learningCategory === category ? "#3730a3" : "#334155", padding: "10px 15px", borderRadius: "999px", fontWeight: 600, cursor: "pointer" }}>
                  {category}
                </button>
              ))}
            </div>
            <h2 style={{ marginBottom: "16px" }}>{learningCategory} Learning Resources</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "16px" }}>
              {currentResources.map((resource) => (
                <article key={resource.title} style={{ border: "1px solid #e2e8f0", borderRadius: "16px", padding: "20px", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "10px", background: "#fff" }}>
                  <span style={{ fontSize: "12px", fontWeight: 700, color: "#4f46e5", background: "#eef2ff", padding: "5px 9px", borderRadius: "999px" }}>{resource.site}</span>
                  <h3 style={{ margin: 0, fontSize: "18px" }}>{resource.title}</h3>
                  <p style={{ margin: 0, color: "#64748b", lineHeight: 1.55, flex: 1 }}>{resource.description}</p>
                  <a href={resource.url} target="_blank" rel="noreferrer" style={{ display: "inline-flex", marginTop: "8px", textDecoration: "none", color: "#4338ca", fontWeight: 700 }}>Learn this concept ↗</a>
                </article>
              ))}
            </div>
            <p style={{ color: "#64748b", fontSize: "13px", marginTop: "22px" }}>Learning materials open on the selected provider's website in a new tab.</p>
          </section>
        </main>
      </div>
    );
  }

  // =====================================================
  // DAILY STREAK PAGE
  // =====================================================

  if (page === "streak") {
    const streak = calculateDailyStreak();

    let activityDates = [];

    try {
      activityDates = JSON.parse(
        localStorage.getItem("dailyActivityDates") || "[]"
      );
    } catch {
      activityDates = [];
    }

    const sortedDates = [
      ...new Set(activityDates),
    ].sort((a, b) => b.localeCompare(a));

    return (
      <div className="dashboard-page">
        <header className="topbar">
          <div className="brand">
            🎓 Placement Platform
          </div>

          <button
            className="logout-btn"
            onClick={logout}
          >
            Logout
          </button>
        </header>

        <main className="dashboard-container">
          <button
            className="back-btn dark-back"
            onClick={() => setPage("dashboard")}
          >
            ← Dashboard
          </button>

          <div
            style={{
              background: "white",
              borderRadius: "24px",
              padding: "40px",
              marginTop: "25px",
              textAlign: "center",
              boxShadow:
                "0 15px 40px rgba(0,0,0,0.08)",
            }}
          >
            <div style={{ fontSize: "60px" }}>🔥</div>

            <p className="small-title">
              DAILY LEARNING STREAK
            </p>

            <h1 style={{ fontSize: "48px", margin: "10px 0" }}>
              {streak} Day{streak === 1 ? "" : "s"}
            </h1>

            <p>
              Complete at least one placement activity
              every day to maintain your streak.
            </p>

            <div
              style={{
                marginTop: "25px",
                padding: "20px",
                borderRadius: "16px",
                background: "#fff7ed",
              }}
            >
              <strong>
                {sortedDates.length} active day
                {sortedDates.length === 1 ? "" : "s"}
              </strong>

              <p style={{ marginBottom: 0 }}>
                Your completed activity dates are saved
                on this device.
              </p>
            </div>

            <div
              style={{
                marginTop: "25px",
                textAlign: "left",
              }}
            >
              <h3>Recent Activity</h3>

              {sortedDates.length === 0 ? (
                <p>
                  No activity yet. Start a test today! 🚀
                </p>
              ) : (
                sortedDates
                  .slice(0, 10)
                  .map((date) => (
                    <div
                      key={date}
                      style={{
                        padding: "12px 0",
                        borderBottom:
                          "1px solid #eee",
                      }}
                    >
                      🔥 {date}
                    </div>
                  ))
              )}
            </div>

            <button
              className="primary-btn"
              style={{ marginTop: "25px" }}
              onClick={startTechnicalTest}
            >
              Continue Practicing →
            </button>
          </div>
        </main>
      </div>
    );
  }

  // =====================================================
  // CERTIFICATE PAGE
  // =====================================================

  if (page === "certificate") {
    const certificateDate =
      new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      });

    const certificateNumber =
      `KRCT-${new Date().getFullYear()}-${(
        student?.rollNumber || "STUDENT"
      ).toString().replace(/\s/g, "")}`;

    return (
      <div className="dashboard-page">
        <header className="topbar">
          <div className="brand">
            🎓 Placement Platform
          </div>

          <button
            className="logout-btn"
            onClick={logout}
          >
            Logout
          </button>
        </header>

        <main className="dashboard-container">
          <style>{`
            @media print {
              body * { visibility: hidden; }
              #certificate, #certificate * { visibility: visible; }
              #certificate {
                position: absolute;
                left: 0;
                top: 0;
                width: 100%;
                box-shadow: none !important;
              }
            }
          `}</style>

          <button
            className="back-btn dark-back"
            onClick={() => setPage("dashboard")}
          >
            ← Dashboard
          </button>

          <div
            id="certificate"
            style={{
              maxWidth: "900px",
              margin: "30px auto",
              background: "#fff",
              padding: "55px",
              border: "12px solid #f0c75e",
              outline: "3px solid #1f2937",
              outlineOffset: "-25px",
              textAlign: "center",
              minHeight: "560px",
              boxShadow:
                "0 20px 50px rgba(0,0,0,0.12)",
            }}
          >
            <p
              style={{
                fontSize: "16px",
                letterSpacing: "3px",
                fontWeight: "700",
              }}
            >
              K. RAMAKRISHNAN COLLEGE OF TECHNOLOGY
            </p>

            <h1
              style={{
                fontSize: "42px",
                margin: "35px 0 10px",
              }}
            >
              CERTIFICATE OF ACHIEVEMENT
            </h1>

            <p
              style={{
                fontSize: "18px",
                color: "#666",
              }}
            >
              This certificate is proudly presented to
            </p>

            <h2
              style={{
                fontSize: "38px",
                margin: "25px 0",
              }}
            >
              {student?.name || "Student"}
            </h2>

            <p style={{ fontSize: "17px" }}>
              Roll Number:{" "}
              <strong>
                {student?.rollNumber || "-"}
              </strong>
            </p>

            <p style={{ fontSize: "17px" }}>
              Department:{" "}
              <strong>
                {student?.department || "Information Technology"}
              </strong>
            </p>

            <p
              style={{
                maxWidth: "650px",
                margin: "25px auto",
                lineHeight: "1.7",
                fontSize: "17px",
              }}
            >
              In recognition of active participation
              and consistent performance in the
              Placement Preparation Program.
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: "55px",
                textAlign: "left",
              }}
            >
              <div>
                <strong>{certificateDate}</strong>
                <div>Date</div>
              </div>

              <div style={{ textAlign: "right" }}>
                <strong>{certificateNumber}</strong>
                <div>Certificate ID</div>
              </div>
            </div>
          </div>

          <div style={{ textAlign: "center" }}>
            <button
              className="primary-btn"
              onClick={() => window.print()}
            >
              🖨️ Print / Save as PDF
            </button>
          </div>
        </main>
      </div>
    );
  }

  // =====================================================
  // REPORT PAGE
  // =====================================================

  if (page === "report") {
    const reportPerformance = [
      ...scores.map((item) => ({
        type: "Aptitude",
        title:
          item.testTitle || "Aptitude Test",
        percentage:
          item.totalQuestions > 0
            ? Math.round(
                (item.score /
                  item.totalQuestions) *
                  100
              )
            : 0,
      })),
      ...localPerformance.map((item) => ({
        type:
          item.type === "technical"
            ? "Technical"
            : "Communication",
        title: item.title,
        percentage: item.percentage || 0,
      })),
    ];

    const reportAverage =
      reportPerformance.length > 0
        ? Math.round(
            reportPerformance.reduce(
              (sum, item) =>
                sum + item.percentage,
              0
            ) / reportPerformance.length
          )
        : 0;

    return (
      <div className="dashboard-page">
        <header className="topbar">
          <div className="brand">
            🎓 Placement Platform
          </div>

          <button
            className="logout-btn"
            onClick={logout}
          >
            Logout
          </button>
        </header>

        <main className="dashboard-container">
          <style>{`
            @media print {
              body * { visibility: hidden; }
              #placement-report, #placement-report * { visibility: visible; }
              #placement-report {
                position: absolute;
                left: 0;
                top: 0;
                width: 100%;
                box-shadow: none !important;
              }
            }
          `}</style>

          <button
            className="back-btn dark-back"
            onClick={() => setPage("dashboard")}
          >
            ← Dashboard
          </button>

          <div
            id="placement-report"
            style={{
              maxWidth: "1000px",
              margin: "30px auto",
              background: "white",
              padding: "40px",
              borderRadius: "20px",
              boxShadow:
                "0 15px 40px rgba(0,0,0,0.08)",
            }}
          >
            <div
              style={{
                borderBottom:
                  "2px solid #e5e7eb",
                paddingBottom: "20px",
              }}
            >
              <p className="small-title">
                PLACEMENT PREPARATION
              </p>

              <h1>
                Student Performance Report
              </h1>

              <h3>{collegeName}</h3>
            </div>

            <div
              style={{
                marginTop: "25px",
                lineHeight: "1.8",
              }}
            >
              <p>
                <strong>Name:</strong>{" "}
                {student?.name || "-"}
              </p>

              <p>
                <strong>Email:</strong>{" "}
                {student?.email || "-"}
              </p>

              <p>
                <strong>Roll Number:</strong>{" "}
                {student?.rollNumber || "-"}
              </p>

              <p>
                <strong>Department:</strong>{" "}
                {student?.department || "-"}
              </p>

              <p>
                <strong>Year:</strong>{" "}
                {student?.year || "-"}
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(3, 1fr)",
                gap: "15px",
                margin: "30px 0",
              }}
            >
              <div
                style={{
                  padding: "20px",
                  background: "#f3f4f6",
                  borderRadius: "14px",
                  textAlign: "center",
                }}
              >
                <strong>Tests Completed</strong>
                <h2>{testsCompleted}</h2>
              </div>

              <div
                style={{
                  padding: "20px",
                  background: "#f3f4f6",
                  borderRadius: "14px",
                  textAlign: "center",
                }}
              >
                <strong>Average Score</strong>
                <h2>{reportAverage}%</h2>
              </div>

              <div
                style={{
                  padding: "20px",
                  background: "#f3f4f6",
                  borderRadius: "14px",
                  textAlign: "center",
                }}
              >
                <strong>Daily Streak</strong>
                <h2>{currentStreak} 🔥</h2>
              </div>
            </div>

            <h2>Skill Summary</h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(2, 1fr)",
                gap: "12px",
                marginTop: "15px",
              }}
            >
              <p>
                🧠 Aptitude:{" "}
                <strong>{aptitudeScore}%</strong>
              </p>

              <p>
                💻 Technical:{" "}
                <strong>{technicalScore}%</strong>
              </p>

              <p>
                💬 Communication:{" "}
                <strong>
                  {communicationScore}%
                </strong>
              </p>

              <p>
                🧩 Problem Solving:{" "}
                <strong>
                  {problemSolvingScore}%
                </strong>
              </p>

              <p>
                🔎 Logical Reasoning:{" "}
                <strong>{logicalScore}%</strong>
              </p>
            </div>

            <h2 style={{ marginTop: "30px" }}>
              Test History
            </h2>

            {reportPerformance.length === 0 ? (
              <p>
                No tests completed yet.
              </p>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table
                  style={{
                    width: "100%",
                    borderCollapse:
                      "collapse",
                    marginTop: "15px",
                  }}
                >
                  <thead>
                    <tr>
                      <th
                        style={{
                          padding: "12px",
                          textAlign: "left",
                          borderBottom:
                            "1px solid #ddd",
                        }}
                      >
                        Test
                      </th>

                      <th
                        style={{
                          padding: "12px",
                          textAlign: "left",
                          borderBottom:
                            "1px solid #ddd",
                        }}
                      >
                        Type
                      </th>

                      <th
                        style={{
                          padding: "12px",
                          textAlign: "left",
                          borderBottom:
                            "1px solid #ddd",
                        }}
                      >
                        Score
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {reportPerformance.map(
                      (item, index) => (
                        <tr key={index}>
                          <td
                            style={{
                              padding: "12px",
                              borderBottom:
                                "1px solid #eee",
                            }}
                          >
                            {item.title}
                          </td>

                          <td
                            style={{
                              padding: "12px",
                              borderBottom:
                                "1px solid #eee",
                            }}
                          >
                            {item.type}
                          </td>

                          <td
                            style={{
                              padding: "12px",
                              borderBottom:
                                "1px solid #eee",
                              fontWeight: "700",
                            }}
                          >
                            {item.percentage}%
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>
            )}

            <div
              style={{
                marginTop: "35px",
                paddingTop: "20px",
                borderTop:
                  "1px solid #ddd",
                fontSize: "13px",
                color: "#666",
              }}
            >
              Report generated on{" "}
              {new Date().toLocaleDateString(
                "en-IN"
              )}
            </div>
          </div>

          <div style={{ textAlign: "center" }}>
            <button
              className="primary-btn"
              onClick={() => window.print()}
            >
              🖨️ Print / Save Report as PDF
            </button>
          </div>
        </main>
      </div>
    );
  }

  // =====================================================
  // TEST PAGE
  // =====================================================

  if (page === "test" && test) {
    const question =
      test.questions[currentQuestion];

    const progress =
      ((currentQuestion + 1) /
        test.questions.length) *
      100;

    return (
      <div className="test-page">
        <div className="test-header">
          <button
            className="back-btn"
            onClick={() =>
              setPage("dashboard")
            }
          >
            ← Dashboard
          </button>

          <span>
            {testType === "communication"
              ? "💬 Communication Test"
              : testType === "technical"
              ? "💻 Technical Test"
              : "🧠 Aptitude Test"}
          </span>
        </div>

        <main className="test-container">
          <div className="test-title-card">
            <p className="small-title">
              {testType === "communication"
                ? "COMMUNICATION ASSESSMENT"
                : testType === "technical"
                ? "TECHNICAL ASSESSMENT"
                : "APTITUDE ASSESSMENT"}
            </p>

            <h1>{test.title}</h1>

            <div className="progress-info">
              <span>
                Question{" "}
                {currentQuestion + 1} of{" "}
                {test.questions.length}
              </span>

              <span>
                {Math.round(progress)}%
              </span>
            </div>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${progress}%`,
                }}
              />
            </div>
          </div>

          <div className="question-card">
            <div className="question-number">
              Q{currentQuestion + 1}
            </div>

            <h2>{question.question}</h2>

            <div className="options-container">
              {question.options.map(
                (option, index) => (
                  <label
                    className={`option ${
                      answers[
                        currentQuestion
                      ] === option
                        ? "selected"
                        : ""
                    }`}
                    key={index}
                  >
                    <input
                      type="radio"
                      name={`question-${currentQuestion}`}
                      value={option}
                      checked={
                        answers[
                          currentQuestion
                        ] === option
                      }
                      onChange={() =>
                        handleAnswer(option)
                      }
                    />

                    <span className="option-letter">
                      {String.fromCharCode(
                        65 + index
                      )}
                    </span>

                    <span>{option}</span>
                  </label>
                )
              )}
            </div>

            <div className="test-navigation">
              <button
                className="secondary-btn"
                onClick={previousQuestion}
                disabled={
                  currentQuestion === 0
                }
              >
                ← Previous
              </button>

              {currentQuestion <
              test.questions.length - 1 ? (
                <button
                  className="primary-btn small-btn"
                  onClick={nextQuestion}
                >
                  Next →
                </button>
              ) : (
                <button
                  className="success-btn"
                  onClick={submitTest}
                >
                  Submit Test ✓
                </button>
              )}
            </div>
          </div>
        </main>
      </div>
    );
  }

  // =====================================================
  // RESULT
  // =====================================================

  if (page === "result") {
    const percentage =
      test?.questions.length
        ? Math.round(
            (score /
              test.questions.length) *
              100
          )
        : 0;

    return (
      <div className="result-page">
        <div className="result-card">
          <div className="trophy">🏆</div>

          <p className="small-title">
            TEST COMPLETED
          </p>

          <h1>Great Job! 🎉</h1>

          <p className="result-test-title">
            {test?.title}
          </p>

          <div className="score-circle">
            <strong>{score}</strong>

            <span>
              / {test?.questions.length}
            </span>
          </div>

          <h2>{percentage}% Score</h2>

          <p>
            You answered {score} questions
            correctly.
          </p>

          {testType === "communication" && (
            <p>
              💬 Your Communication Score is now{" "}
              <strong>{percentage}%</strong>
            </p>
          )}

          {testType === "technical" && (
            <p>
              💻 Your Technical Score is now{" "}
              <strong>{percentage}%</strong>
            </p>
          )}

          <div className="result-buttons">
            <button
              className="primary-btn"
              onClick={() =>
                setPage("dashboard")
              }
            >
              Dashboard
            </button>

            <button
              className="secondary-btn"
              onClick={
                testType === "communication"
                  ? startCommunicationTest
                  : testType === "technical"
                  ? startTechnicalTest
                  : startAptitudeTest
              }
            >
              Try Again
            </button>

            <button
              className="secondary-btn"
              onClick={showCompanies}
            >
              🏢 View Company Matches
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =====================================================
  // SCORES
  // =====================================================

  if (page === "scores") {
    return (
      <div className="dashboard-page">
        <header className="topbar">
          <div className="brand">
            🎓 Placement Platform
          </div>

          <button
            className="logout-btn"
            onClick={logout}
          >
            Logout
          </button>
        </header>

        <main className="scores-container">
          <button
            className="back-btn dark-back"
            onClick={() =>
              setPage("dashboard")
            }
          >
            ← Dashboard
          </button>

          <div className="scores-heading">
            <p className="small-title">
              PERFORMANCE
            </p>

            <h1>My Scores 📊</h1>

            <p>
              Track your placement test
              performance.
            </p>
          </div>

          {scores.length === 0 ? (
            <div className="empty-card">
              <div>📚</div>

              <h2>No Scores Yet</h2>

              <p>
                Complete an aptitude test
                to see your score here.
              </p>

              <button
                className="primary-btn"
                onClick={startAptitudeTest}
              >
                Take Aptitude Test
              </button>
            </div>
          ) : (
            <div className="scores-grid">
              {scores.map((item, index) => {
                const percentage =
                  item.totalQuestions
                    ? Math.round(
                        (item.score /
                          item.totalQuestions) *
                          100
                      )
                    : 0;

                return (
                  <div
                    className="score-card"
                    key={
                      item._id || index
                    }
                  >
                    <div className="score-card-top">
                      <div className="score-icon">
                        🧠
                      </div>

                      <span className="score-badge">
                        {percentage}%
                      </span>
                    </div>

                    <h2>
                      {item.testTitle}
                    </h2>

                    <div className="big-score">
                      {item.score}

                      <span>
                        /{" "}
                        {
                          item.totalQuestions
                        }
                      </span>
                    </div>

                    {item.createdAt && (
                      <p className="score-date">
                        📅{" "}
                        {new Date(
                          item.createdAt
                        ).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* COMMUNICATION SCORE */}

          <div className="communication-insight">
            <div className="communication-insight-header">
              <div className="communication-icon">
                💬
              </div>

              <div>
                <span className="insight-label">
                  COMMUNICATION PERFORMANCE
                </span>

                <h2>
                  Communication Score:{" "}
                  {communicationScore}%
                </h2>
              </div>
            </div>

            <p>
              Complete the Communication Test
              to improve and update this score.
            </p>

            <button
              className="communication-cta"
              onClick={
                startCommunicationTest
              }
            >
              Start Communication Test →
            </button>
          </div>
        </main>
      </div>
    );
  }

  // =====================================================
  // COMPANY SUGGESTIONS
  // =====================================================

  if (page === "companies") {
    const sortedCompanies = [
      ...companies,
    ].sort(
      (a, b) =>
        calculateCompanyMatch(b) -
        calculateCompanyMatch(a)
    );

    const communicationTarget = 70;

    const communicationGap = Math.max(
      0,
      communicationTarget -
        communicationScore
    );

    return (
      <div className="dashboard-page">
        <header className="topbar">
          <div className="brand">
            🎓 Placement Platform
          </div>

          <button
            className="logout-btn"
            onClick={logout}
          >
            Logout
          </button>
        </header>

        <main className="company-container">
          <button
            className="back-btn dark-back"
            onClick={() =>
              setPage("dashboard")
            }
          >
            ← Dashboard
          </button>

          <div className="company-heading">
            <div className="career-badge">
              ✨ PERSONALIZED CAREER MATCH
            </div>

            <p className="small-title">
              AI-STYLE PROFILE ANALYSIS
            </p>

            <h1>
              Your Best Company Matches 🏢
            </h1>

            <p>
              We analyzed your skills and
              identified companies and roles
              that best match your current
              placement profile.
            </p>
          </div>

          {/* SKILL PROFILE */}

          <section className="skill-analysis-card">
            <div className="analysis-header">
              <div>
                <p className="small-title">
                  YOUR CURRENT PROFILE
                </p>

                <h2>
                  Skill Performance 🎯
                </h2>
              </div>

              <div className="profile-score">
                <span>Overall</span>

                <strong>
                  {Math.round(
                    (studentSkills.aptitude +
                      studentSkills.communication +
                      studentSkills.technical +
                      studentSkills.problemSolving +
                      studentSkills.logical) /
                      5
                  )}
                  %
                </strong>
              </div>
            </div>

            <div className="skill-analysis-grid">
              {[
                [
                  "🧠 Aptitude",
                  studentSkills.aptitude,
                ],
                [
                  "💬 Communication",
                  studentSkills.communication,
                ],
                [
                  "💻 Technical",
                  studentSkills.technical,
                ],
                [
                  "🧩 Problem Solving",
                  studentSkills.problemSolving,
                ],
                [
                  "🔎 Logical Reasoning",
                  studentSkills.logical,
                ],
              ].map(([label, value]) => (
                <div
                  className="skill-analysis-item"
                  key={label}
                >
                  <div className="skill-analysis-top">
                    <span>{label}</span>

                    <strong>{value}%</strong>
                  </div>

                  <div className="skill-progress">
                    <div
                      style={{
                        width: `${value}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* COMMUNICATION INSIGHT */}

          <section className="communication-insight">
            <div className="communication-insight-header">
              <div className="communication-icon">
                💬
              </div>

              <div>
                <span className="insight-label">
                  COMMUNICATION INSIGHT
                </span>

                <h2>
                  Your Communication Score:{" "}
                  {communicationScore}%
                </h2>
              </div>
            </div>

            {communicationScore <
            communicationTarget ? (
              <>
                <p className="communication-message">
                  ⚠️ Your communication score
                  is currently below the
                  preferred level for several
                  roles.
                </p>

                <p className="communication-focus">
                  <strong>
                    Concentrate more on
                    communication practice
                  </strong>{" "}
                  to improve your company
                  compatibility.
                </p>

                <div className="communication-action-card">
                  <div className="communication-action-icon">
                    💬
                  </div>

                  <div className="communication-action-content">
                    <span className="action-label">
                      RECOMMENDED ACTION
                    </span>

                    <h3>
                      Strengthen Your
                      Communication
                    </h3>

                    <p>
                      Your current score is{" "}
                      <strong>
                        {communicationScore}%
                      </strong>
                      . Improving this skill
                      can increase your
                      compatibility with more
                      placement roles.
                    </p>

                    <div className="communication-action-meta">
                      <span>
                        Current{" "}
                        <strong>
                          {communicationScore}%
                        </strong>
                      </span>

                      <span>
                        Target{" "}
                        <strong>
                          {communicationTarget}%+
                        </strong>
                      </span>

                      <span>
                        Gap{" "}
                        <strong>
                          {communicationGap}%
                        </strong>
                      </span>
                    </div>

                    <button
                      className="communication-cta"
                      onClick={
                        startCommunicationTest
                      }
                    >
                      <span>
                        Start Communication
                        Practice
                      </span>

                      <span className="cta-arrow">
                        →
                      </span>
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="communication-positive">
                <div>🎉</div>

                <div>
                  <h3>
                    Strong Communication
                    Profile
                  </h3>

                  <p>
                    Your communication score
                    meets the preferred level
                    for many placement roles.
                    Keep practicing to maintain
                    your advantage.
                  </p>
                </div>
              </div>
            )}
          </section>

          {/* COMPANY RESULTS */}

          {!selectedCompany ? (
            <>
              <div className="company-result-heading">
                <div>
                  <h2>
                    Recommended Companies
                  </h2>

                  <p>
                    Ranked according to your
                    current skill compatibility.
                  </p>
                </div>

                <span>
                  {sortedCompanies.length} roles
                </span>
              </div>

              <div className="company-grid">
                {sortedCompanies.map(
                  (company, index) => {
                    const match =
                      calculateCompanyMatch(
                        company
                      );

                    const matchLevel =
                      getMatchLevel(match);

                    const weakAreas =
                      getWeakAreas(
                        company
                      );

                    const strongAreas =
                      getStrongAreas(
                        company
                      );

                    return (
                      <div
                        className="company-card"
                        key={index}
                      >
                        <div className="company-top">
                          <div className="company-logo">
                            {company.logo}
                          </div>

                          <div className="company-name-box">
                            {index === 0 && (
                              <span className="best-match-badge">
                                BEST MATCH
                              </span>
                            )}

                            <h2>
                              {company.name}
                            </h2>

                            <p>
                              {company.role}
                            </p>
                          </div>

                          <div className="company-ranking">
                            #{index + 1}
                          </div>
                        </div>

                        <div className="match-box">
                          <div className="match-header">
                            <span>
                              Role Compatibility
                            </span>

                            <strong>
                              {match}%
                            </strong>
                          </div>

                          <div className="match-bar">
                            <div
                              style={{
                                width: `${match}%`,
                              }}
                            />
                          </div>

                          <div className="match-level">
                            <span>
                              {
                                matchLevel.emoji
                              }{" "}
                              {
                                matchLevel.text
                              }
                            </span>
                          </div>
                        </div>

                        <div className="role-focus-box">
                          <h4>
                            🎯 Role Focus
                          </h4>

                          <div className="role-focus-tags">
                            {company.focusAreas.map(
                              (area) => (
                                <span
                                  key={area}
                                >
                                  {area}
                                </span>
                              )
                            )}
                          </div>
                        </div>

                        <div className="communication-role-check">
                          <div>
                            <span>
                              💬 Communication
                            </span>

                            <strong>
                              {
                                communicationScore
                              }
                              %
                            </strong>
                          </div>

                          <p>
                            Role requires{" "}
                            <strong>
                              {
                                company
                                  .requirements
                                  .communication
                              }
                              %
                            </strong>
                          </p>

                          {communicationScore <
                          company
                            .requirements
                            .communication ? (
                            <small>
                              ⚠️{" "}
                              {Math.max(
                                0,
                                company
                                  .requirements
                                  .communication -
                                  communicationScore
                              )}
                              % more needed
                              for stronger
                              compatibility
                            </small>
                          ) : (
                            <small className="role-skill-good">
                              ✓ Communication
                              requirement met
                            </small>
                          )}
                        </div>

                        <div className="company-skill-summary">
                          <h4>
                            Skill Snapshot
                          </h4>

                          <div className="mini-skills">
                            <span>
                              🧠{" "}
                              {
                                studentSkills
                                  .aptitude
                              }
                              %
                            </span>

                            <span>
                              💬{" "}
                              {
                                studentSkills
                                  .communication
                              }
                              %
                            </span>

                            <span>
                              💻{" "}
                              {
                                studentSkills
                                  .technical
                              }
                              %
                            </span>

                            <span>
                              🧩{" "}
                              {
                                studentSkills
                                  .problemSolving
                              }
                              %
                            </span>

                            <span>
                              🔎{" "}
                              {
                                studentSkills
                                  .logical
                              }
                              %
                            </span>
                          </div>
                        </div>

                        {strongAreas.length >
                          0 && (
                          <div className="company-strength">
                            <strong>
                              💪 Your Strength
                            </strong>

                            <p>
                              {
                                strongAreas[0]
                                  .name
                              }{" "}
                              is a strong area
                              for this role.
                            </p>
                          </div>
                        )}

                        {weakAreas.length >
                          0 && (
                          <div className="company-warning">
                            <strong>
                              ⚠️ Focus Area
                            </strong>

                            <p>
                              {
                                weakAreas[0]
                                  .name
                              }{" "}
                              needs{" "}
                              {
                                weakAreas[0]
                                  .gap
                              }
                              % improvement
                              for a stronger
                              match.
                            </p>
                          </div>
                        )}

                        <button
                          className="primary-btn"
                          onClick={() =>
                            setSelectedCompany(
                              company
                            )
                          }
                        >
                          View Skill Analysis →
                        </button>
                      </div>
                    );
                  }
                )}
              </div>
            </>
          ) : (
            // =================================================
            // COMPANY DETAIL
            // =================================================

            (() => {
              const match =
                calculateCompanyMatch(
                  selectedCompany
                );

              const weakAreas =
                getWeakAreas(
                  selectedCompany
                );

              const strongAreas =
                getStrongAreas(
                  selectedCompany
                );

              const matchLevel =
                getMatchLevel(match);

              return (
                <div className="company-detail-card">
                  <button
                    className="back-btn"
                    onClick={() =>
                      setSelectedCompany(
                        null
                      )
                    }
                  >
                    ← All Companies
                  </button>

                  <div className="detail-company-header">
                    <div className="detail-logo">
                      {selectedCompany.logo}
                    </div>

                    <div>
                      <p className="small-title">
                        COMPANY MATCH
                      </p>

                      <h1>
                        {
                          selectedCompany.name
                        }
                      </h1>

                      <h2>
                        {
                          selectedCompany.role
                        }
                      </h2>
                    </div>
                  </div>

                  <div className="detail-match-section">
                    <div className="detail-match-circle">
                      <strong>
                        {match}%
                      </strong>

                      <span>Match</span>
                    </div>

                    <div className="detail-match-content">
                      <h2>
                        {
                          matchLevel.emoji
                        }{" "}
                        {
                          matchLevel.text
                        }
                      </h2>

                      <p>
                        Your current profile
                        has a{" "}
                        <strong>
                          {match}%
                        </strong>{" "}
                        compatibility with
                        the{" "}
                        {
                          selectedCompany.role
                        }{" "}
                        role.
                      </p>
                    </div>
                  </div>

                  <div className="detail-info-box">
                    <h3>
                      💼 Why this role?
                    </h3>

                    <p>
                      {
                        selectedCompany.description
                      }
                    </p>
                  </div>

                  <div className="detail-info-box">
                    <h3>
                      🎯 Role Focus Areas
                    </h3>

                    <div className="detail-tags">
                      {selectedCompany.focusAreas.map(
                        (area) => (
                          <span key={area}>
                            ✓ {area}
                          </span>
                        )
                      )}
                    </div>
                  </div>

                  <div className="detail-section">
                    <h2>
                      📊 Your Skill Analysis
                    </h2>

                    <p className="section-description">
                      Compare your current
                      performance with the
                      expected skill level for
                      this role.
                    </p>

                    <div className="detail-skills">
                      {Object.entries(
                        selectedCompany.requirements
                      ).map(
                        ([key, required]) => {
                          const labels = {
                            aptitude:
                              "🧠 Aptitude",
                            communication:
                              "💬 Communication",
                            technical:
                              "💻 Technical Skills",
                            problemSolving:
                              "🧩 Problem Solving",
                            logical:
                              "🔎 Logical Reasoning",
                          };

                          const current =
                            studentSkills[key];

                          const gap =
                            required -
                            current;

                          const isGood =
                            gap <= 0;

                          return (
                            <div
                              className="detail-skill-row"
                              key={key}
                            >
                              <div className="detail-skill-name">
                                <span>
                                  {
                                    labels[
                                      key
                                    ]
                                  }
                                </span>

                                <strong>
                                  {current}%
                                </strong>
                              </div>

                              <div className="comparison-bar">
                                <div
                                  className="student-bar"
                                  style={{
                                    width: `${current}%`,
                                  }}
                                />

                                <div
                                  className="required-marker"
                                  style={{
                                    left: `${required}%`,
                                  }}
                                />
                              </div>

                              <div className="skill-status">
                                {isGood ? (
                                  <span className="skill-good">
                                    ✓ Meets role
                                    requirement
                                  </span>
                                ) : (
                                  <span className="skill-weak">
                                    ⚠ Need +
                                    {gap}%
                                    improvement
                                  </span>
                                )}
                              </div>
                            </div>
                          );
                        }
                      )}
                    </div>
                  </div>

                  <div className="detail-communication-card">
                    <div className="detail-communication-icon">
                      💬
                    </div>

                    <div>
                      <span className="small-title">
                        COMMUNICATION CHECK
                      </span>

                      <h3>
                        Communication:{" "}
                        {
                          communicationScore
                        }%
                      </h3>

                      <p>
                        This role expects
                        around{" "}
                        <strong>
                          {
                            selectedCompany
                              .requirements
                              .communication
                          }%
                        </strong>{" "}
                        communication
                        performance.
                      </p>

                      {communicationScore <
                      selectedCompany
                        .requirements
                        .communication ? (
                        <div className="communication-gap-message">
                          ⚠️ You are{" "}
                          <strong>
                            {
                              selectedCompany
                                .requirements
                                .communication -
                                communicationScore
                            }%
                          </strong>{" "}
                          below the preferred
                          communication level.
                          Concentrate on
                          speaking, confidence
                          and interview
                          communication
                          practice.
                        </div>
                      ) : (
                        <div className="communication-success-message">
                          🎉 Your communication
                          score meets the
                          requirement for this
                          role.
                        </div>
                      )}
                    </div>
                  </div>

                  {strongAreas.length >
                    0 && (
                    <div className="detail-success-box">
                      <h3>
                        💪 Your Strengths
                      </h3>

                      <div className="detail-tags">
                        {strongAreas.map(
                          (area) => (
                            <span
                              key={area.key}
                            >
                              ✓ {area.name}{" "}
                              {area.score}%
                            </span>
                          )
                        )}
                      </div>

                      <p>
                        These skills are already
                        at or above the expected
                        level for this role.
                      </p>
                    </div>
                  )}

                  {weakAreas.length >
                    0 && (
                    <div className="detail-warning-box">
                      <h3>
                        ⚠️ Areas You Need To
                        Improve
                      </h3>

                      <p>
                        Focus on these areas to
                        increase your role
                        compatibility.
                      </p>

                      <div className="weak-area-list">
                        {weakAreas.map(
                          (area) => (
                            <div
                              className="weak-area-item"
                              key={area.key}
                            >
                              <div>
                                <strong>
                                  {
                                    area.name
                                  }
                                </strong>

                                <span>
                                  Your score:{" "}
                                  {
                                    area.score
                                  }%
                                </span>
                              </div>

                              <div>
                                <span>
                                  Required:{" "}
                                  {
                                    area.required
                                  }%
                                </span>

                                <strong>
                                  +{area.gap}%
                                </strong>
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  )}

                  <div className="career-advice-card">
                    <div className="advice-icon">
                      🎯
                    </div>

                    <div>
                      <h3>
                        Your Preparation
                        Focus
                      </h3>

                      {weakAreas.length >
                      0 ? (
                        <p>
                          To improve your
                          chances for{" "}
                          <strong>
                            {
                              selectedCompany.name
                            }
                          </strong>
                          , concentrate more
                          on{" "}
                          <strong>
                            {weakAreas
                              .slice(0, 2)
                              .map(
                                (area) =>
                                  area.name
                              )
                              .join(
                                " and "
                              )}
                          </strong>
                          .
                        </p>
                      ) : (
                        <p>
                          Excellent! Your
                          current skill profile
                          meets the major
                          requirements for this
                          role.
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="preparation-section">
                    <h2>
                      🚀 Recommended
                      Preparation
                    </h2>

                    <div className="preparation-grid">
                      {weakAreas
                        .slice(0, 3)
                        .map(
                          (area) => (
                            <div
                              className="preparation-card"
                              key={area.key}
                            >
                              <div>
                                {area.key ===
                                  "aptitude" &&
                                  "🧠"}

                                {area.key ===
                                  "communication" &&
                                  "💬"}

                                {area.key ===
                                  "technical" &&
                                  "💻"}

                                {area.key ===
                                  "problemSolving" &&
                                  "🧩"}

                                {area.key ===
                                  "logical" &&
                                  "🔎"}
                              </div>

                              <h3>
                                {area.name}
                              </h3>

                              <p>
                                Improve your{" "}
                                {area.name.toLowerCase()}{" "}
                                skills through
                                regular practice.
                              </p>
                            </div>
                          )
                        )}
                    </div>
                  </div>

                  <button
                    className="primary-btn large-action-btn"
                    onClick={() =>
                      alert(
                        `${selectedCompany.name} preparation plan will be available soon 🚀`
                      )
                    }
                  >
                    Start Preparation 🚀
                  </button>
                </div>
              );
            })()
          )}
        </main>
      </div>
    );
  }

  return null;
}

export default App;