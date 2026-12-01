import Aptitude from "../models/Aptitude.js";

// SAVE APTITUDE QUIZ RESULT
export const saveAptitudeResult = async (req, res) => {
  try {
    const {
      category,
      totalQuestions,
      correctAnswers
    } = req.body;

    const allowedCategories = [
      "Quantitative",
      "Logical",
      "Verbal"
    ];

    if (!allowedCategories.includes(category)) {
      return res.status(400).json({
        success: false,
        message: "Invalid aptitude category"
      });
    }

    if (
      !Number.isInteger(totalQuestions) ||
      !Number.isInteger(correctAnswers) ||
      totalQuestions < 1 ||
      correctAnswers < 0 ||
      correctAnswers > totalQuestions
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid quiz result"
      });
    }

    const percentage = Number(
      ((correctAnswers / totalQuestions) * 100).toFixed(2)
    );

    const result = await Aptitude.create({
      user: req.user._id,
      category,
      totalQuestions,
      correctAnswers,
      score: correctAnswers,
      percentage
    });

    return res.status(201).json({
      success: true,
      message: "Aptitude result saved successfully",
      result
    });

  } catch (error) {
    console.error("Aptitude Save Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to save aptitude result"
    });
  }
};

// GET APTITUDE HISTORY
export const getAptitudeHistory = async (req, res) => {
  try {
    const results = await Aptitude.find({
      user: req.user._id
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      results
    });

  } catch (error) {
    console.error("Aptitude History Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch aptitude history"
    });
  }
};