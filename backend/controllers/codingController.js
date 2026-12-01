import CodingSubmission from "../models/CodingSubmission.js";

// SAVE CODING SUBMISSION
export const saveSubmission = async (req, res) => {
  try {
    const {
      problemTitle,
      language,
      code
    } = req.body;

    const allowedLanguages = [
      "javascript",
      "python",
      "java",
      "cpp"
    ];

    if (
      typeof problemTitle !== "string" ||
      typeof code !== "string" ||
      !problemTitle.trim() ||
      !code.trim() ||
      typeof language !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Problem title, language and code are required"
      });
    }

    if (!allowedLanguages.includes(language)) {
      return res.status(400).json({
        success: false,
        message: "Unsupported programming language"
      });
    }

    if (
      problemTitle.trim().length > 150 ||
      code.length > 50000
    ) {
      return res.status(400).json({
        success: false,
        message: "Problem title or code exceeds the allowed limit"
      });
    }

    const submission = await CodingSubmission.create({
      user: req.user._id,
      problemTitle: problemTitle.trim(),
      language,
      code,
      status: "Attempted"
    });

    return res.status(201).json({
      success: true,
      message: "Coding submission saved successfully",
      submission
    });

  } catch (error) {
    console.error("Coding Submission Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to save coding submission"
    });
  }
};

// GET STUDENT CODING HISTORY
export const getCodingHistory = async (req, res) => {
  try {
    const submissions = await CodingSubmission.find({
      user: req.user._id
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      submissions
    });

  } catch (error) {
    console.error("Coding History Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch coding history"
    });
  }
};